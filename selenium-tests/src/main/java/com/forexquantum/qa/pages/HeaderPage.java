package com.forexquantum.qa.pages;

import com.forexquantum.qa.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/**
 * Page Object for the sticky navigation Header (Sign In, Create Account, Logged-in User, Sign Out).
 */
public class HeaderPage extends BasePage {

    private final By signInButton = By.xpath("//header//button[normalize-space()='Sign In']");
    private final By createAccountButton = By.xpath("//header//button[normalize-space()='Create account']");
    private final By userNameBadge = By.xpath("//header//div[contains(@class,'border-gray-200')]//span[contains(@class,'text-gray-800')]");
    private final By signOutButton = By.xpath("//header//button[@title='Sign out']");

    public HeaderPage(WebDriver driver) {
        super(driver);
    }

    public AuthModalPage clickSignIn() {
        log.info("Clicking Header 'Sign In' button");
        click(signInButton);
        return new AuthModalPage(driver);
    }

    public AuthModalPage clickCreateAccount() {
        log.info("Clicking Header 'Create account' button");
        click(createAccountButton);
        return new AuthModalPage(driver);
    }

    public String getLoggedInUserName() {
        String name = getText(userNameBadge);
        log.info("Logged in user badge displays: {}", name);
        return name;
    }

    public boolean isUserLoggedIn() {
        return isDisplayed(signOutButton) && isDisplayed(userNameBadge);
    }

    public void signOut() {
        if (isDisplayed(signOutButton)) {
            pauseForDemo();
            log.info("Clicking Header 'Sign Out' button");
            click(signOutButton);
            waitForVisible(signInButton);
        }
    }
}
