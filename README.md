# ForexQuantum — Software Testing & Quality Assurance (Capstone)

**Student:** Nupur Vijay Bhoir  
**Roll No:** 150096724180  
**Cohort:** Elon Musk  

Automated functional, end-to-end, performance, and CI/CD testing suite for **ForexQuantum** (React + TypeScript + Vite + Firebase Authentication & Cloud Firestore).

---

## Automated Deliverables

| Deliverable | Marks | Technology | Location |
| :--- | :---: | :--- | :--- |
| **Selenium POM Framework (6 Scenarios)** | 10 | Java 17+, Selenium 4.25, TestNG 7.10, ExtentReports 5, Log4j2 | [`selenium-tests/`](selenium-tests/) |
| **JMeter Performance Testing (3 Scenarios)** | 4 | Apache JMeter 5.6.3 | [`jmeter/`](jmeter/) |
| **Cypress Automation Testing** | 3 | Cypress 16.5 | [`cypress/`](cypress/) |
| **Jenkins CI/CD Pipeline** | 3 | Declarative `Jenkinsfile` | [`Jenkinsfile`](Jenkinsfile) |
| **Reports & Documentation** | — | Defect Report, RTM, B&W Submission Report (HTML & PDF) | [`docs/`](docs/) |

---

## 6 Automated Selenium POM Test Cases

1. **TC-01:** User login with valid email and password (`test02_UserLoginWithValidEmailAndPassword`)
2. **TC-02:** User registration with name, email, and password (`test01_UserRegistrationWithNameEmailAndPassword`)
3. **TC-03:** Convert currency amount from USD to EUR (`test03_ConvertCurrencyAmountFromUsdToEur`)
4. **TC-04:** Swap "From" and "To" currencies using swap button (`test04_SwapFromAndToCurrenciesUsingSwapButton`)
5. **TC-05:** View live exchange rates for major currency pairs (`test05_ViewLiveExchangeRatesForMajorCurrencyPairs`)
6. **TC-06:** View AI rate predictions and confidence scores (`test06_ViewAiRatePredictionsAndConfidenceScores`)

---

## Quick Start

```bash
# 1. Install dependencies & build ForexQuantum
npm install && npm run build

# 2. Run Selenium POM suite (auto-starts preview server if not already running)
cd selenium-tests
mvn test -Dheadless=false   # Visible Chrome demo mode
mvn test                    # Fast headless mode

# 3. Run Cypress E2E test
cd ..
npm run cy:run -- --config baseUrl=http://127.0.0.1:4173

# 4. Run full SQA pipeline locally (Build + Selenium + Cypress + JMeter)
./scripts/run-all-sqa.sh
```

---

## Documentation
- [Black & White Submission Report (PDF)](docs/ForexQuantum_SQA_Submission_Report.pdf)
- [Black & White Submission Report (HTML)](docs/ForexQuantum_SQA_Submission_Report.html)
- [Requirements Traceability Matrix](docs/TRACEABILITY_MATRIX.md)
- [Defect Report](docs/DEFECT_REPORT.md)
