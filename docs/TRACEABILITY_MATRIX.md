# Requirements Traceability Matrix (RTM) — ForexQuantum

**Student:** Nupur Vijay Bhoir | **Roll No:** 150096724180 | **Cohort:** Elon Musk  
**Application Under Test:** ForexQuantum (React 18 + TypeScript + Vite + Firebase Auth/Firestore)

| Req ID | Requirement / User Story | Test Case ID | Automation Tool & Method | Page Object / Target | Verification Assertion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **REQ-01** | Registered users shall authenticate using valid email and password credentials. | **TC-01** | Selenium 4 + TestNG (`test02_UserLoginWithValidEmailAndPassword`) | `HeaderPage`, `AuthModalPage` | Modal closes; header displays user display name and Sign Out button. |
| **REQ-02** | New users shall register an account with full name, email, and password. | **TC-02** | Selenium 4 + TestNG (`test01_UserRegistrationWithNameEmailAndPassword`) | `HeaderPage`, `AuthModalPage` | Firebase creates user with `displayName`; header displays registered name. |
| **REQ-03** | Users shall convert an input monetary amount from USD to EUR accurately. | **TC-03** | Selenium 4 + TestNG (`test03_ConvertCurrencyAmountFromUsdToEur`) & Cypress (`TC-CY-01`) | `CurrencyConverterPage` / `#converter` | Amount `1000` USD converts to `930.00 €` at `1 USD = 0.930000 EUR`. |
| **REQ-04** | Users shall swap "From" and "To" currencies in one click and recalculate the rate. | **TC-04** | Selenium 4 + TestNG (`test04_SwapFromAndToCurrenciesUsingSwapButton`) & Cypress (`TC-CY-01`) | `CurrencyConverterPage` / `#converter` | Selectors swap to `EUR` -> `USD`; output updates to `1075.27 $` (`1 EUR = 1.075269 USD`). |
| **REQ-05** | Users shall view live exchange rates and 24h/7d changes for major currency pairs. | **TC-05** | Selenium 4 + TestNG (`test05_ViewLiveExchangeRatesForMajorCurrencyPairs`) | `LiveRatesPage` / `#rates` | `Live` badge visible; 6 featured cards (`USD/EUR`, `USD/GBP`, `USD/JPY`, `USD/AUD`, `USD/CAD`, `USD/CHF`) with positive rates. |
| **REQ-06** | Users shall view AI-driven 24h rate predictions, confidence scores, volatility, and trend. | **TC-06** | Selenium 4 + TestNG (`test06_ViewAiRatePredictionsAndConfidenceScores`) | `PredictionDashboardPage` / `#predictions` | Current rate, 24h predicted rate, confidence % (`50%–99%`), volatility, trend, and `Hybrid (Linear Regression + SMA + EMA)` model shown. |
| **REQ-07** | Application shall remain responsive and error-free under baseline, spike, and sustained load. | **PT-01..03** | Apache JMeter (`scenario1..3_*.jmx`) | HTTP endpoints (`/`, JS/CSS bundles, query routes) | 0% HTTP error rate (`HTTP 200`), acceptable p90/p95 latency across 10, 50, and 20 concurrent users. |
| **REQ-08** | Automated build, functional, E2E, and performance suites shall run in CI/CD. | **CI-01** | Jenkins Declarative Pipeline (`Jenkinsfile`) | All stages & archived reports | Build, Selenium POM, Cypress, and JMeter stages execute and archive ExtentReports, screenshots, logs, and `.jtl` dashboards. |
