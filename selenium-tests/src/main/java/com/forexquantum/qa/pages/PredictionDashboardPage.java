package com.forexquantum.qa.pages;

import com.forexquantum.qa.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

/**
 * Page Object for the AI Prediction Analysis dashboard (#predictions).
 */
public class PredictionDashboardPage extends BasePage {

    private final By sectionContainer = By.id("predictions");
    private final By sectionHeading = By.xpath("//section[@id='predictions']//h2[normalize-space()='AI Prediction Analysis']");
    private final By baseCurrencySelect = By.xpath("(//section[@id='predictions']//select)[1]");
    private final By targetCurrencySelect = By.xpath("(//section[@id='predictions']//select)[2]");
    private final By currentRateValue = By.xpath("//section[@id='predictions']//span[normalize-space()='Current Rate']/ancestor::div[contains(@class,'rounded-xl')]//div[contains(@class,'text-3xl')]");
    private final By predictedRateValue = By.xpath("//section[@id='predictions']//span[normalize-space()='Predicted Rate (24h)']/ancestor::div[contains(@class,'rounded-xl')]//div[contains(@class,'text-3xl')]");
    private final By confidenceScoreValue = By.xpath("//section[@id='predictions']//span[normalize-space()='Prediction Confidence']/following-sibling::span");
    private final By volatilityValue = By.xpath("//section[@id='predictions']//div[normalize-space()='Volatility']/following-sibling::div");
    private final By trendValue = By.xpath("//section[@id='predictions']//div[normalize-space()='Trend']/following-sibling::div");
    private final By algorithmModelText = By.xpath("//section[@id='predictions']//span[normalize-space()='Model:']/following-sibling::span");

    public PredictionDashboardPage(WebDriver driver) {
        super(driver);
    }

    public PredictionDashboardPage scrollToDashboard() {
        scrollSectionToTop(sectionContainer);
        waitForVisible(sectionHeading);
        pauseForDemo();
        return this;
    }

    public PredictionDashboardPage selectPair(String base, String target) {
        log.info("Selecting AI prediction pair: {}/{}", base, target);
        selectByValue(baseCurrencySelect, base);
        selectByValue(targetCurrencySelect, target);
        return this;
    }

    public String getCurrentRate() {
        String val = getText(currentRateValue);
        log.info("Prediction current rate: {}", val);
        return val;
    }

    public String getPredictedRate() {
        String val = getText(predictedRateValue);
        log.info("Prediction 24h predicted rate: {}", val);
        return val;
    }

    public String getConfidenceScore() {
        String val = getText(confidenceScoreValue);
        log.info("Prediction confidence score: {}", val);
        return val;
    }

    public String getVolatility() {
        return getText(volatilityValue);
    }

    public String getTrend() {
        return getText(trendValue);
    }

    public String getAlgorithmModel() {
        String model = getText(algorithmModelText);
        log.info("Prediction algorithm model: {}", model);
        return model;
    }
}
