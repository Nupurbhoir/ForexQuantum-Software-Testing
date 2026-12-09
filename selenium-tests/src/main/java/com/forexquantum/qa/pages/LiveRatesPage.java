package com.forexquantum.qa.pages;

import com.forexquantum.qa.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Page Object for the LiveExchangeRates section (#rates).
 */
public class LiveRatesPage extends BasePage {

    private final By sectionContainer = By.id("rates");
    private final By sectionHeading = By.xpath("//section[@id='rates']//h2[normalize-space()='Live Exchange Rates']");
    private final By liveBadge = By.xpath("//section[@id='rates']//span[normalize-space()='Live']");
    private final By pairCards = By.xpath("//section[@id='rates']//div[contains(@class,'grid')]/div");
    private final By pairTitles = By.xpath("//section[@id='rates']//div[contains(@class,'text-lg') and contains(@class,'font-bold')]");
    private final By pairRates = By.xpath("//section[@id='rates']//div[contains(@class,'text-3xl') and contains(@class,'font-bold')]");

    public LiveRatesPage(WebDriver driver) {
        super(driver);
    }

    public boolean isLiveSectionVisible() {
        scrollSectionToTop(sectionContainer);
        WebElement heading = waitForVisible(sectionHeading);
        pauseForDemo();
        return heading.isDisplayed() && isDisplayed(liveBadge);
    }

    public int getRateCardCount() {
        List<WebElement> cards = waitForAllVisible(pairCards);
        log.info("Live Exchange Rates displays {} featured currency pair cards", cards.size());
        return cards.size();
    }

    public List<String> getDisplayedCurrencyPairs() {
        List<String> pairs = wait.until(d -> {
            List<WebElement> els = d.findElements(pairTitles);
            if (els.size() < 6) return null;
            List<String> texts = els.stream()
                .map(el -> {
                    String txt = el.getText().trim();
                    if (txt.isEmpty()) {
                        txt = String.valueOf(el.getAttribute("textContent")).trim();
                    }
                    return txt;
                })
                .collect(Collectors.toList());
            return texts.stream().allMatch(t -> !t.isEmpty()) ? texts : null;
        });
        log.info("Displayed live currency pairs: {}", pairs);
        return pairs;
    }

    public List<String> getDisplayedRateValues() {
        List<String> values = wait.until(d -> {
            List<WebElement> els = d.findElements(pairRates);
            if (els.size() < 6) return null;
            List<String> texts = els.stream()
                .map(el -> {
                    String txt = el.getText().trim();
                    if (txt.isEmpty()) {
                        txt = String.valueOf(el.getAttribute("textContent")).trim();
                    }
                    return txt;
                })
                .collect(Collectors.toList());
            return texts.stream().allMatch(t -> !t.isEmpty()) ? texts : null;
        });
        log.info("Displayed live rates: {}", values);
        pauseForDemo();
        return values;
    }
}
