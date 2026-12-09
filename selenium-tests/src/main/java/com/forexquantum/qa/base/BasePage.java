package com.forexquantum.qa.base;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.List;

/**
 * BasePage provides reusable WebDriver wait, scroll, click, input, and select helpers
 * inherited by all Page Object classes in the POM framework.
 */
public abstract class BasePage {
    protected final WebDriver driver;
    protected final WebDriverWait wait;
    protected final Logger log = LogManager.getLogger(this.getClass());
    private final long demoDelayMs;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        this.demoDelayMs = resolveDemoDelay();
    }

    private long resolveDemoDelay() {
        String explicit = System.getProperty("demoDelayMs");
        if (explicit != null && !explicit.isBlank()) {
            try {
                return Math.max(0, Long.parseLong(explicit.trim()));
            } catch (NumberFormatException ignored) {
            }
        }
        String headlessProp = System.getProperty("headless", "true");
        boolean isHeadless = headlessProp.isBlank() || Boolean.parseBoolean(headlessProp.trim());
        return isHeadless ? 0L : 650L;
    }

    protected void pauseForDemo() {
        if (demoDelayMs > 0) {
            try {
                Thread.sleep(demoDelayMs);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }

    protected WebElement waitForVisible(By locator) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
    }

    protected WebElement waitForClickable(By locator) {
        return wait.until(ExpectedConditions.elementToBeClickable(locator));
    }

    protected List<WebElement> waitForAllVisible(By locator) {
        return wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(locator));
    }

    protected boolean waitForInvisible(By locator) {
        return wait.until(ExpectedConditions.invisibilityOfElementLocated(locator));
    }

    protected void scrollIntoView(WebElement element) {
        ((JavascriptExecutor) driver).executeScript(
            "const rect = arguments[0].getBoundingClientRect();" +
            "if (rect.top < 80 || rect.bottom > (window.innerHeight - 40)) {" +
            "  arguments[0].scrollIntoView({behavior: 'instant', block: 'center'});" +
            "}",
            element
        );
    }

    protected void scrollSectionToTop(By locator) {
        WebElement el = waitForVisible(locator);
        ((JavascriptExecutor) driver).executeScript(
            "const y = arguments[0].getBoundingClientRect().top + window.scrollY - 84;" +
            "window.scrollTo({top: Math.max(0, y), behavior: 'instant'});",
            el
        );
        pauseForDemo(350L);
    }

    protected void pauseForDemo(long ms) {
        if (demoDelayMs > 0 && ms > 0) {
            try {
                Thread.sleep(ms);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }

    protected void click(By locator) {
        WebElement el = waitForClickable(locator);
        scrollIntoView(el);
        pauseForDemo();
        try {
            waitForClickable(locator).click();
        } catch (org.openqa.selenium.StaleElementReferenceException e) {
            waitForClickable(locator).click();
        }
        pauseForDemo();
    }

    protected void type(By locator, String text) {
        WebElement el = waitForVisible(locator);
        scrollIntoView(el);
        el.clear();
        el.sendKeys(text);
        pauseForDemo();
    }

    protected String getText(By locator) {
        WebElement el = waitForVisible(locator);
        return el.getText().trim();
    }

    protected void selectByValue(By locator, String value) {
        WebElement el = waitForVisible(locator);
        scrollIntoView(el);
        new Select(el).selectByValue(value);
        pauseForDemo();
    }

    protected String getSelectedValue(By locator) {
        WebElement el = waitForVisible(locator);
        return new Select(el).getFirstSelectedOption().getAttribute("value");
    }

    protected boolean isDisplayed(By locator) {
        List<WebElement> found = driver.findElements(locator);
        return !found.isEmpty() && found.get(0).isDisplayed();
    }
}
