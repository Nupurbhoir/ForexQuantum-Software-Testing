package com.forexquantum.qa.tests;

import com.forexquantum.qa.base.BaseTest;
import com.forexquantum.qa.pages.AuthModalPage;
import com.forexquantum.qa.pages.CurrencyConverterPage;
import com.forexquantum.qa.pages.HeaderPage;
import com.forexquantum.qa.pages.LiveRatesPage;
import com.forexquantum.qa.pages.PredictionDashboardPage;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.Test;

import java.util.List;

/**
 * Automates the 6 critical SQA scenarios for ForexQuantum using Page Object Model (POM).
 */
public class ForexQuantumTests extends BaseTest {

    private String registeredName;
    private String registeredEmail;
    private String registeredPassword;

    @AfterMethod(alwaysRun = true)
    public void ensureSignedOutAfterAuthTest() {
        if (driver != null) {
            HeaderPage header = new HeaderPage(driver);
            if (header.isUserLoggedIn()) {
                header.signOut();
            }
        }
    }

    @Test(priority = 1, description = "TC02: User registration with name, email, and password")
    public void test01_UserRegistrationWithNameEmailAndPassword() {
        registeredName = "Nupur Bhoir";
        registeredEmail = "nupur.qa." + System.currentTimeMillis() + "@forexquantum.test";
        registeredPassword = "Password@123";

        HeaderPage header = new HeaderPage(driver);
        if (header.isUserLoggedIn()) {
            header.signOut();
        }

        AuthModalPage authModal = header.clickCreateAccount();
        authModal.switchToSignUpTab();
        authModal.register(registeredName, registeredEmail, registeredPassword);

        Assert.assertTrue(header.isUserLoggedIn(), "User should be logged in after registration");
        Assert.assertEquals(header.getLoggedInUserName(), registeredName,
            "Header should display registered user's full name");
    }

    @Test(priority = 2, dependsOnMethods = "test01_UserRegistrationWithNameEmailAndPassword",
          description = "TC01: User login with valid email and password")
    public void test02_UserLoginWithValidEmailAndPassword() {
        HeaderPage header = new HeaderPage(driver);
        if (header.isUserLoggedIn()) {
            header.signOut();
            Assert.assertFalse(header.isUserLoggedIn(), "User should be signed out before login test");
        }

        AuthModalPage authModal = header.clickSignIn();
        authModal.switchToSignInTab();
        authModal.login(registeredEmail, registeredPassword);

        Assert.assertTrue(header.isUserLoggedIn(), "User should be logged in after valid credentials");
        Assert.assertEquals(header.getLoggedInUserName(), registeredName,
            "Header should display logged-in user's name");
    }

    @Test(priority = 3, description = "TC03: Convert currency amount from USD to EUR")
    public void test03_ConvertCurrencyAmountFromUsdToEur() {
        CurrencyConverterPage converter = new CurrencyConverterPage(driver);
        converter.selectFromCurrency("USD");
        converter.selectToCurrency("EUR");
        converter.enterAmount("1000");

        String converted = converter.getConvertedAmountText();
        String rateText = converter.getExchangeRateText();
        String inputSummary = converter.getInputSummaryText();

        Assert.assertTrue(inputSummary.contains("1000 USD ="),
            "Input summary should show '1000 USD =', actual: " + inputSummary);
        Assert.assertEquals(converted, "930.00 €",
            "1000 USD at 0.93 rate should convert to 930.00 €");
        Assert.assertEquals(rateText, "1 USD = 0.930000 EUR",
            "Exchange rate text should show 1 USD = 0.930000 EUR");
    }

    @Test(priority = 4, description = "TC04: Swap 'From' and 'To' currencies using swap button")
    public void test04_SwapFromAndToCurrenciesUsingSwapButton() {
        CurrencyConverterPage converter = new CurrencyConverterPage(driver);
        converter.selectFromCurrency("USD");
        converter.selectToCurrency("EUR");
        converter.enterAmount("1000");

        converter.clickSwapButton();

        Assert.assertEquals(converter.getFromCurrency(), "EUR", "From currency should become EUR after swap");
        Assert.assertEquals(converter.getToCurrency(), "USD", "To currency should become USD after swap");

        String converted = converter.getConvertedAmountText();
        String rateText = converter.getExchangeRateText();

        Assert.assertEquals(converted, "1075.27 $",
            "1000 EUR at inverse rate (1/0.93) should convert to 1075.27 $");
        Assert.assertEquals(rateText, "1 EUR = 1.075269 USD",
            "Inverse exchange rate should display 1 EUR = 1.075269 USD");
    }

    @Test(priority = 5, description = "TC05: View live exchange rates for major currency pairs")
    public void test05_ViewLiveExchangeRatesForMajorCurrencyPairs() {
        LiveRatesPage liveRates = new LiveRatesPage(driver);

        Assert.assertTrue(liveRates.isLiveSectionVisible(), "Live Exchange Rates heading and Live badge should be visible");
        Assert.assertEquals(liveRates.getRateCardCount(), 6, "Live Rates section should render 6 featured currency cards");

        List<String> pairs = liveRates.getDisplayedCurrencyPairs();
        Assert.assertTrue(pairs.contains("USD/EUR"), "USD/EUR card should be displayed");
        Assert.assertTrue(pairs.contains("USD/GBP"), "USD/GBP card should be displayed");
        Assert.assertTrue(pairs.contains("USD/JPY"), "USD/JPY card should be displayed");
        Assert.assertTrue(pairs.contains("USD/AUD"), "USD/AUD card should be displayed");
        Assert.assertTrue(pairs.contains("USD/CAD"), "USD/CAD card should be displayed");
        Assert.assertTrue(pairs.contains("USD/CHF"), "USD/CHF card should be displayed");

        List<String> values = liveRates.getDisplayedRateValues();
        for (String val : values) {
            double parsed = Double.parseDouble(val);
            Assert.assertTrue(parsed > 0, "Exchange rate must be positive, got: " + val);
        }
    }

    @Test(priority = 6, description = "TC06: View AI rate predictions and confidence scores")
    public void test06_ViewAiRatePredictionsAndConfidenceScores() {
        PredictionDashboardPage predictionPage = new PredictionDashboardPage(driver);
        predictionPage.scrollToDashboard();
        predictionPage.selectPair("USD", "EUR");

        double currentRate = Double.parseDouble(predictionPage.getCurrentRate());
        double predictedRate = Double.parseDouble(predictionPage.getPredictedRate());
        String confidenceText = predictionPage.getConfidenceScore();
        String volatilityText = predictionPage.getVolatility();
        String trendText = predictionPage.getTrend();
        String modelText = predictionPage.getAlgorithmModel();

        Assert.assertTrue(currentRate > 0, "Current rate should be positive");
        Assert.assertTrue(predictedRate > 0, "Predicted 24h rate should be positive");
        Assert.assertTrue(confidenceText.endsWith("%"), "Confidence score should end with '%', got: " + confidenceText);
        double confidencePct = Double.parseDouble(confidenceText.replace("%", "").trim());
        Assert.assertTrue(confidencePct >= 50.0 && confidencePct <= 99.0,
            "Confidence score should be between 50% and 99%, got: " + confidencePct);
        Assert.assertTrue(volatilityText.endsWith("%"), "Volatility metric should be displayed");
        Assert.assertTrue(trendText.contains("%"), "Trend metric should be displayed");
        Assert.assertEquals(modelText, "Hybrid (Linear Regression + SMA + EMA)",
            "Algorithm model should match Hybrid predictor");

        // Verify switching to another major pair updates predictions
        predictionPage.selectPair("USD", "INR");
        double inrCurrentRate = Double.parseDouble(predictionPage.getCurrentRate());
        Assert.assertTrue(inrCurrentRate > 70.0, "USD/INR rate should be > 70, got: " + inrCurrentRate);
    }
}
