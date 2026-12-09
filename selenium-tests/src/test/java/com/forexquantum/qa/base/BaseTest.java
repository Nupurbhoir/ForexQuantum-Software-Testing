package com.forexquantum.qa.base;

import com.forexquantum.qa.utils.DriverFactory;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.testng.annotations.AfterClass;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.BeforeMethod;

import java.io.File;
import java.net.HttpURLConnection;
import java.net.Proxy;
import java.net.URI;

/**
 * BaseTest handles WebDriver lifecycle, optional local preview server auto-start,
 * and application navigation across test cases.
 */
public abstract class BaseTest {
    protected final Logger log = LogManager.getLogger(this.getClass());
    protected WebDriver driver;
    protected String baseUrl;
    private Process autoStartedServer;

    @BeforeClass(alwaysRun = true)
    public void setUpSuiteDriver() {
        String propUrl = System.getProperty("baseUrl");
        this.baseUrl = (propUrl == null || propUrl.isBlank()) ? "http://127.0.0.1:4173" : propUrl.trim();
        ensureLocalServerRunning(this.baseUrl);
        String propHeadless = System.getProperty("headless");
        boolean headless = (propHeadless == null || propHeadless.isBlank()) || Boolean.parseBoolean(propHeadless.trim());
        this.driver = DriverFactory.initDriver(headless);
        log.info("Initialized WebDriver for baseUrl={}", baseUrl);
    }

    @BeforeMethod(alwaysRun = true)
    public void navigateToApp() {
        log.info("Navigating to {}", baseUrl);
        driver.get(baseUrl);
    }

    @AfterClass(alwaysRun = true)
    public void tearDownSuiteDriver() {
        DriverFactory.quitDriver();
        if (autoStartedServer != null && autoStartedServer.isAlive()) {
            log.info("Stopping auto-started ForexQuantum preview server");
            autoStartedServer.destroyForcibly();
        }
    }

    private void ensureLocalServerRunning(String url) {
        if (isReachable(url)) {
            return;
        }
        try {
            URI uri = URI.create(url);
            String host = uri.getHost();
            if (!"127.0.0.1".equals(host) && !"localhost".equals(host)) {
                return;
            }
            int port = uri.getPort() > 0 ? uri.getPort() : 4173;
            File projectRoot = new File("..").getCanonicalFile();
            File viteBin = new File(projectRoot, "node_modules/.bin/vite");
            if (!viteBin.exists()) {
                return;
            }
            log.info("No server detected at {} — auto-starting vite preview on port {}", url, port);
            ProcessBuilder pb = new ProcessBuilder(
                viteBin.getAbsolutePath(), "preview", "--port", String.valueOf(port), "--host", "127.0.0.1"
            );
            pb.directory(projectRoot);
            pb.redirectErrorStream(true);
            pb.redirectOutput(new File(projectRoot, "selenium-tests/target/preview-autostart.log"));
            autoStartedServer = pb.start();

            for (int i = 0; i < 30; i++) {
                if (isReachable(url)) {
                    log.info("Auto-started preview server is ready at {}", url);
                    return;
                }
                Thread.sleep(500);
            }
        } catch (Exception e) {
            log.warn("Could not auto-start preview server: {}", e.getMessage());
        }
    }

    private boolean isReachable(String url) {
        try {
            HttpURLConnection conn = (HttpURLConnection) URI.create(url).toURL().openConnection(Proxy.NO_PROXY);
            conn.setConnectTimeout(1000);
            conn.setReadTimeout(1000);
            conn.setRequestMethod("GET");
            int code = conn.getResponseCode();
            return code >= 200 && code < 500;
        } catch (Exception e) {
            return false;
        }
    }
}
