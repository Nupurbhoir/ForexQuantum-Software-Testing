package com.forexquantum.qa.pages;

import com.forexquantum.qa.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/**
 * Page Object for the AuthModal overlay supporting Sign In and Sign Up flows.
 */
public class AuthModalPage extends BasePage {

    private final By modalOverlay = By.xpath("//div[contains(@class,'fixed') and contains(@class,'inset-0')]");
    private final By signInTab = By.xpath("//div[contains(@class,'fixed')]//button[normalize-space()='Sign In']");
    private final By signUpTab = By.xpath("//div[contains(@class,'fixed')]//button[normalize-space()='Sign Up']");
    private final By nameInput = By.xpath("//div[contains(@class,'fixed')]//input[@placeholder='Your name']");
    private final By emailInput = By.xpath("//div[contains(@class,'fixed')]//input[@type='email']");
    private final By passwordInput = By.xpath("//div[contains(@class,'fixed')]//input[@type='password']");
    private final By submitButton = By.xpath("//div[contains(@class,'fixed')]//form//button[@type='submit']");
    private final By errorBanner = By.xpath("//div[contains(@class,'fixed')]//div[contains(@class,'bg-red-50')]");

    public AuthModalPage(WebDriver driver) {
        super(driver);
        waitForVisible(modalOverlay);
    }

    public AuthModalPage switchToSignInTab() {
        log.info("Switching AuthModal to Sign In tab");
        click(signInTab);
        return this;
    }

    public AuthModalPage switchToSignUpTab() {
        log.info("Switching AuthModal to Sign Up tab");
        click(signUpTab);
        waitForVisible(nameInput);
        return this;
    }

    public void login(String email, String password) {
        log.info("Submitting login form for email={}", email);
        type(emailInput, email);
        type(passwordInput, password);
        click(submitButton);
        waitForInvisible(modalOverlay);
    }

    public void register(String name, String email, String password) {
        log.info("Submitting registration form for name={}, email={}", name, email);
        waitForVisible(nameInput);
        type(nameInput, name);
        type(emailInput, email);
        type(passwordInput, password);
        click(submitButton);
        waitForInvisible(modalOverlay);
    }

    public boolean isErrorDisplayed() {
        return isDisplayed(errorBanner);
    }

    public String getErrorMessage() {
        return getText(errorBanner);
    }
}
