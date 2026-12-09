package com.forexquantum.qa.utils;

import org.apache.commons.io.FileUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.SimpleDateFormat;
import java.util.Date;

/**
 * Captures PNG screenshots on test pass/failure and returns relative paths for ExtentReports.
 */
public final class ScreenshotUtil {
    private static final Logger log = LogManager.getLogger(ScreenshotUtil.class);
    private static final String SCREENSHOT_DIR = "target/extent-reports/screenshots";

    private ScreenshotUtil() {
    }

    public static String capture(WebDriver driver, String testName) {
        if (driver == null) {
            return null;
        }
        try {
            Path dirPath = Paths.get(SCREENSHOT_DIR);
            Files.createDirectories(dirPath);

            String timestamp = new SimpleDateFormat("yyyyMMdd_HHmmss_SSS").format(new Date());
            String safeName = testName.replaceAll("[^a-zA-Z0-9_-]", "_");
            String fileName = safeName + "_" + timestamp + ".png";
            File destination = dirPath.resolve(fileName).toFile();

            File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            FileUtils.copyFile(src, destination);
            log.info("Screenshot saved: {}", destination.getPath());
            return "screenshots/" + fileName;
        } catch (IOException e) {
            log.error("Failed to save screenshot for {}: {}", testName, e.getMessage());
            return null;
        }
    }
}
