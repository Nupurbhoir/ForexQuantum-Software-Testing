package com.forexquantum.qa.utils;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import com.aventstack.extentreports.reporter.configuration.Theme;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

/**
 * Singleton manager configuring ExtentReports 5 Spark HTML output.
 */
public final class ExtentReportManager {
    private static ExtentReports extent;
    private static final String REPORT_PATH = "target/extent-reports/ForexQuantum-ExtentReport.html";

    private ExtentReportManager() {
    }

    public static synchronized ExtentReports getInstance() {
        if (extent == null) {
            try {
                Path parent = Paths.get(REPORT_PATH).getParent();
                if (parent != null) {
                    Files.createDirectories(parent);
                }
            } catch (Exception ignored) {
            }

            ExtentSparkReporter spark = new ExtentSparkReporter(REPORT_PATH);
            spark.config().setTheme(Theme.STANDARD);
            spark.config().setDocumentTitle("ForexQuantum SQA Automation Report");
            spark.config().setReportName("ForexQuantum Selenium POM Test Execution Report");
            spark.config().setTimeStampFormat("dd MMM yyyy HH:mm:ss");

            extent = new ExtentReports();
            extent.attachReporter(spark);
            extent.setSystemInfo("Application", "ForexQuantum (React + TypeScript + Firebase)");
            extent.setSystemInfo("Student", "Nupur Vijay Bhoir (Roll No: 150096724180)");
            extent.setSystemInfo("Cohort", "Elon Musk");
            extent.setSystemInfo("Framework", "Selenium 4 + TestNG + Page Object Model");
            extent.setSystemInfo("Browser", "Google Chrome");
            extent.setSystemInfo("OS", System.getProperty("os.name"));
            extent.setSystemInfo("Java Version", System.getProperty("java.version"));
        }
        return extent;
    }
}
