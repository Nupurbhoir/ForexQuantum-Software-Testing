package com.forexquantum.qa.pages;

import com.forexquantum.qa.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

/**
 * Page Object for the CurrencyConverter component (#converter).
 */
public class CurrencyConverterPage extends BasePage {

    private final By sectionContainer = By.id("converter");
    private final By amountInput = By.xpath("//section[@id='converter']//input[@type='number']");
    private final By fromSelect = By.xpath("(//section[@id='converter']//select)[1]");
    private final By toSelect = By.xpath("(//section[@id='converter']//select)[2]");
    private final By swapButton = By.xpath("//section[@id='converter']//button");
    private final By convertedResult = By.xpath("//section[@id='converter']//div[contains(@class,'text-4xl')]");
    private final By rateLine = By.xpath("//section[@id='converter']//div[contains(@class,'text-sm') and contains(@class,'text-gray-600') and contains(.,'=')]");
    private final By inputSummaryLine = By.xpath("//section[@id='converter']//span[contains(@class,'text-sm') and contains(@class,'text-gray-600') and contains(.,'=')]");

    public CurrencyConverterPage(WebDriver driver) {
        super(driver);
    }

    public CurrencyConverterPage enterAmount(String amount) {
        log.info("Entering conversion amount: {}", amount);
        WebElement input = waitForVisible(amountInput);
        scrollIntoView(input);
        input.click();
        String current = input.getAttribute("value");
        if (current != null) {
            for (int i = 0; i < current.length(); i++) {
                input.sendKeys(Keys.BACK_SPACE);
            }
        }
        input.sendKeys(amount);
        pauseForDemo();
        return this;
    }

    public CurrencyConverterPage selectFromCurrency(String currencyCode) {
        scrollSectionToTop(sectionContainer);
        log.info("Selecting From currency: {}", currencyCode);
        selectByValue(fromSelect, currencyCode);
        return this;
    }

    public CurrencyConverterPage selectToCurrency(String currencyCode) {
        log.info("Selecting To currency: {}", currencyCode);
        selectByValue(toSelect, currencyCode);
        return this;
    }

    public CurrencyConverterPage clickSwapButton() {
        log.info("Clicking currency Swap button");
        click(swapButton);
        return this;
    }

    public String getFromCurrency() {
        return getSelectedValue(fromSelect);
    }

    public String getToCurrency() {
        return getSelectedValue(toSelect);
    }

    public String getConvertedAmountText() {
        String text = getText(convertedResult);
        log.info("Converted output displays: {}", text);
        return text;
    }

    public String getExchangeRateText() {
        String text = getText(rateLine);
        log.info("Exchange rate line displays: {}", text);
        return text;
    }

    public String getInputSummaryText() {
        return getText(inputSummaryLine);
    }
}
