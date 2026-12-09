package com.forexquantum.qa.listeners;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.MediaEntityBuilder;
import com.aventstack.extentreports.Status;
import com.forexquantum.qa.utils.DriverFactory;
import com.forexquantum.qa.utils.ExtentReportManager;
import com.forexquantum.qa.utils.ScreenshotUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.testng.ITestContext;
import org.testng.ITestListener;
import org.testng.ITestResult;

/**
 * TestNG listener integrating Log4j2 execution logs, ExtentReports Spark output, and PNG screenshots.
 */
public class ExtentTestNGListener implements ITestListener {
    private static final Logger log = LogManager.getLogger(ExtentTestNGListener.class);
    private static final ExtentReports extent = ExtentReportManager.getInstance();
    private static final ThreadLocal<ExtentTest> testThread = new ThreadLocal<>();

    @Override
    public void onTestStart(ITestResult result) {
        String testName = result.getMethod().getMethodName();
        String description = result.getMethod().getDescription();
        log.info("=== START TEST: {} ({}) ===", testName, description);
        ExtentTest extentTest = extent.createTest(testName, description);
        testThread.set(extentTest);
    }

    @Override
    public void onTestSuccess(ITestResult result) {
        String testName = result.getMethod().getMethodName();
        log.info("=== PASS TEST: {} ===", testName);
        ExtentTest extentTest = testThread.get();
        if (extentTest != null) {
            extentTest.log(Status.PASS, "Scenario passed successfully.");
            attachScreenshot(extentTest, testName, Status.PASS);
        }
    }

    @Override
    public void onTestFailure(ITestResult result) {
        String testName = result.getMethod().getMethodName();
        log.error("=== FAIL TEST: {} - {} ===", testName, result.getThrowable());
        ExtentTest extentTest = testThread.get();
        if (extentTest != null) {
            extentTest.log(Status.FAIL, result.getThrowable());
            attachScreenshot(extentTest, testName, Status.FAIL);
        }
    }

    @Override
    public void onTestSkipped(ITestResult result) {
        String testName = result.getMethod().getMethodName();
        log.warn("=== SKIP TEST: {} ===", testName);
        ExtentTest extentTest = testThread.get();
        if (extentTest != null) {
            extentTest.log(Status.SKIP, "Test skipped: " + result.getThrowable());
        }
    }

    @Override
    public void onFinish(ITestContext context) {
        log.info("Flushing ExtentReports HTML output");
        extent.flush();
    }

    private void attachScreenshot(ExtentTest extentTest, String testName, Status status) {
        WebDriver driver = DriverFactory.getDriver();
        String relativePath = ScreenshotUtil.capture(driver, testName);
        if (relativePath != null) {
            String caption = status == Status.PASS ? "Execution Evidence Screenshot" : "Failure Screenshot";
            extentTest.log(status, caption, MediaEntityBuilder.createScreenCaptureFromPath(relativePath).build());
        }
    }
}
