# ForexQuantum — Automated Testing, Performance Benchmarking & CI/CD

> A currency-exchange and AI rate-prediction web app, verified by a complete automated QA pipeline: **Selenium (Page Object Model) · Cypress · Apache JMeter · Jenkins**, plus a standalone **C++ DSA library**.

| | |
| :--- | :--- |
| **Student** | Nupur Vijay Bhoir |
| **Roll No.** | 150096724180 |
| **Cohort** | Elon Musk |
| **Project** | ForexQuantum — End-to-End Automated Testing, Performance Benchmarking & CI/CD Pipeline |

![Selenium](https://img.shields.io/badge/Selenium-6%2F6%20pass-black) ![Cypress](https://img.shields.io/badge/Cypress-1%2F1%20pass-black) ![JMeter](https://img.shields.io/badge/JMeter-900%20req%200%25%20error-black) ![Jenkins](https://img.shields.io/badge/Jenkins-6%20stages-black)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Features](#3-features)
4. [Tech Stack](#4-tech-stack)
5. [Architecture](#5-architecture)
6. [Repository Structure](#6-repository-structure)
7. [Approach: How the Testing Was Done](#7-approach-how-the-testing-was-done)
8. [Prediction Algorithm (DSA Component)](#8-prediction-algorithm-dsa-component)
9. [C++ DSA Module](#9-c-dsa-module)
10. [Automated Deliverables](#10-automated-deliverables)
11. [Test Cases](#11-test-cases)
12. [Results](#12-results)
13. [Getting Started](#13-getting-started)
14. [Jenkins CI/CD Pipeline](#14-jenkins-cicd-pipeline)
15. [Known Defects & Limitations](#15-known-defects--limitations)
16. [Future Scope](#16-future-scope)
17. [Documentation](#17-documentation)

---

## 1. Project Overview

**ForexQuantum** is a single-page web application that lets users:

- convert an amount between **10 currencies** (USD, EUR, GBP, JPY, AUD, CAD, CHF, CNY, INR, MXN),
- view a **live-rates board** with daily and weekly change,
- see an **AI-style prediction** of the next 24-hour rate with a **confidence score**,
- **register and log in** with Firebase Authentication and keep a transaction history in Cloud Firestore.

This repository contains the application **and** the full quality-assurance suite that proves it works: functional tests, an end-to-end test, three load tests and a CI/CD pipeline that runs all of them automatically.

> **Note:** exchange-rate data is simulated in `src/data/mockData.ts` (base rates plus 31 days of generated history per pair). It is not a live market feed.

## 2. Problem Statement

A financial web app is only useful if its numbers are right and it stays fast and available. Checking it by hand after every change is slow and error-prone.

**Goal:** design and implement an automated QA system that proves, repeatably and without manual effort, that ForexQuantum

1. works **functionally** (login, registration, conversion, swap, rates, prediction),
2. behaves correctly **end to end**,
3. stays **responsive under load** (baseline, spike, endurance), and
4. can be **built and verified automatically** on every change (CI/CD).

## 3. Features

| Area | Feature |
| :--- | :--- |
| Converter | Amount conversion between 10 currencies, one-click swap of From/To |
| Live rates | Six featured pairs (USD vs EUR, GBP, JPY, AUD, CAD, CHF) with 24h / 7d change |
| Prediction | Hybrid Linear Regression + SMA + EMA, volatility, trend and confidence (50–99%) |
| Accounts | Register / log in / log out with Firebase Authentication |
| History | Per-user transactions in Cloud Firestore |
| QA | Selenium POM, ExtentReports, Log4j2, Cypress, JMeter dashboards, Jenkins |

## 4. Tech Stack

| Layer | Technology |
| :--- | :--- |
| Front end | React 18, TypeScript, Vite 5, Tailwind CSS 3, lucide-react |
| Backend services | Firebase Authentication, Cloud Firestore |
| Functional testing | Java 17+, Selenium 4.25, TestNG 7.10, ExtentReports 5, Log4j2, Maven |
| End-to-end testing | Cypress 16.5 |
| Performance testing | Apache JMeter 5.6.3 (non-GUI) |
| CI/CD | Jenkins declarative pipeline (`Jenkinsfile`) |
| DSA library | C++17, header-only (`dsa_cpp/dsa.hpp`) |

## 5. Architecture

```mermaid
flowchart LR
    U[User / Browser] --> UI[React UI<br/>Converter · Live Rates · Predictions · Auth]
    UI --> P[Prediction Engine<br/>SMA · EMA · Regression]
    UI --> D[(Rate Data<br/>mockData.ts)]
    UI --> F[(Firebase<br/>Auth + Firestore)]
    subgraph QA[Automated QA]
      S[Selenium POM] --> UI
      C[Cypress E2E] --> UI
      J[JMeter Load] --> UI
    end
    JK[Jenkins Pipeline] --> S & C & J
```

**Selenium framework layers (Page Object Model):**

```
Test layer          BaseTest · ForexQuantumTests (TC-01…TC-06) · ExtentTestNGListener
Page-object layer   HeaderPage · AuthModalPage · CurrencyConverterPage · LiveRatesPage · PredictionDashboardPage
Core / utilities    BasePage (explicit waits) · DriverFactory · ExtentReportManager · ScreenshotUtil · Log4j2
```

A UI change only requires editing one page class, never the tests.

## 6. Repository Structure

```
ForexQuantum-Software-Testing/
├── src/                         # React + TypeScript application
│   ├── components/              # Header, AuthModal, CurrencyConverter, LiveRates, PredictionDashboard, …
│   ├── auth/AuthContext.tsx     # Firebase Auth context
│   ├── services/transactions.ts # Firestore transaction history
│   ├── data/mockData.ts         # Simulated rates + 31-day history
│   └── utils/predictionAlgorithm.ts
├── selenium-tests/              # Maven + TestNG + POM framework (6 scenarios)
├── cypress/e2e/                 # Cypress end-to-end spec
├── jmeter/                      # 3 load-test plans (.jmx)
├── dsa_cpp/                     # Standalone C++ DSA library + demo
├── docs/                        # Report, Defect Report, Traceability Matrix
├── scripts/run-all-sqa.sh       # One-command local pipeline
├── Jenkinsfile                  # CI/CD pipeline
└── README.md
```

## 7. Approach: How the Testing Was Done

1. **Understand the application** — read components and services, list what a user can do, derive 8 requirements (REQ-01 … REQ-08).
2. **Design test cases first** — decide exact expected values before coding (e.g. 1000 USD → `930.00 €`, swap → `1075.27 $`).
3. **Build the Selenium POM framework** — locators and actions in page classes, tests contain only steps and assertions, 15-second explicit waits.
4. **Add Cypress** — one end-to-end spec repeats the convert-and-swap journey as a cross-check with a second tool.
5. **Measure performance with JMeter** — baseline, spike and endurance plans, HTTP 200 assertions, hashed bundle names extracted with a RegexExtractor.
6. **Automate with Jenkins** — build, start server, run all suites, archive evidence.
7. **Report and trace** — Requirements Traceability Matrix, Defect Report, submission report.

**Repeatable authentication:** Firebase is a live service, so test 1 (registration) creates a unique account (`nupur.qa.<timestamp>@forexquantum.test`) and test 2 (login) logs in with exactly those credentials using TestNG `dependsOnMethods`.

## 8. Prediction Algorithm (DSA Component)

Implemented in `src/utils/predictionAlgorithm.ts` and mirrored in C++ (`dsa_cpp/dsa.hpp`). Needs at least 7 data points.

```
SMA(p)            = average of the last p values
EMA[i]            = (x[i] − EMA[i−1]) · k + EMA[i−1],   k = 2 / (p + 1)
Linear regression : slope = (n·Σxy − Σx·Σy) / (n·Σx² − (Σx)²),  next = slope·n + intercept
Hybrid prediction = 0.4 · LinearRegression + 0.3 · SMA(7) + 0.3 · EMA(7)
Confidence        = clamp(0.4·volatilityScore + 0.3·trendScore + 0.3·dataScore, 0.50, 0.99)
```

**Worked example** (9 days: 1.12, 1.14, 1.13, 1.15, 1.16, 1.18, 1.17, 1.19, 1.20):
SMA(7) = 1.16857, EMA(7) = 1.17254, regression next = 1.20833 → **hybrid = 1.18567**.

| Algorithm | Time | Space |
| :--- | :--- | :--- |
| SMA (C++ sliding window) | O(n) | O(1) extra |
| EMA, regression, volatility | O(n) | O(1) |

## 9. C++ DSA Module

`dsa_cpp/` is a standalone, header-only library; it does not change the React UI or Firebase code.

| Category | Contents | Complexity |
| :--- | :--- | :--- |
| Time series | SMA, EMA, regression, hybrid predictor | O(n) |
| Searching | Binary search | O(log n) |
| Sorting / selection | Merge sort, Quick sort, Quickselect | O(n log n), avg O(n log n), avg O(n) |
| Graphs | Dijkstra, BFS, iterative DFS, Topological sort | O((V+E) log V), O(V+E) |
| Structures | DSU, LRU cache, Segment tree | ~O(1) amortised, O(1), O(log n) |
| Strings / arrays | KMP, sliding-window max, Kadane, prefix sums | O(n+m), O(n), O(n), O(1) query |

```bash
g++ -std=c++17 -O2 -Wall -Wextra -pedantic dsa_cpp/main.cpp -o dsa_demo && ./dsa_demo
```

See [`dsa_cpp/README.md`](dsa_cpp/README.md) for details. These are library demos; only the time-series functions mirror what the UI uses.

## 10. Automated Deliverables

| Deliverable | Marks | Technology | Location |
| :--- | :---: | :--- | :--- |
| Selenium POM Framework (6 scenarios) | 10 | Java 17+, Selenium 4.25, TestNG 7.10, ExtentReports 5, Log4j2 | [`selenium-tests/`](selenium-tests/) |
| JMeter Performance Testing (3 scenarios) | 4 | Apache JMeter 5.6.3 | [`jmeter/`](jmeter/) |
| Cypress Automation Testing | 3 | Cypress 16.5 | [`cypress/`](cypress/) |
| Jenkins CI/CD Pipeline | 3 | Declarative `Jenkinsfile` | [`Jenkinsfile`](Jenkinsfile) |
| Reports & Documentation | — | Report, Defect Report, RTM | [`docs/`](docs/) |

## 11. Test Cases

| ID | Scenario | Key assertions |
| :--- | :--- | :--- |
| TC-01 | User login with valid email and password | Header shows user name and Sign Out |
| TC-02 | User registration with name, email, password | Account created; header shows registered name |
| TC-03 | Convert currency amount from USD to EUR | `930.00 €`, `1 USD = 0.930000 EUR` |
| TC-04 | Swap "From" and "To" currencies | EUR→USD, `1075.27 $`, `1 EUR = 1.075269 USD` |
| TC-05 | View live exchange rates for major pairs | 6 pair cards, all rates > 0 |
| TC-06 | View AI rate predictions and confidence scores | Confidence within 50–99%, model name shown |
| TC-CY-01 | Cypress: convert and swap end to end | Same values as TC-03 / TC-04, 2 screenshots |

Method names in `ForexQuantumTests.java`: `test01_UserRegistration…`, `test02_UserLogin…`, `test03_ConvertCurrency…`, `test04_SwapFromAndTo…`, `test05_ViewLiveExchangeRates…`, `test06_ViewAiRatePredictions…`.

## 12. Results

**Selenium** — 6/6 passed, suite total 68.90 s.

| Test | Time |
| :--- | ---: |
| TC-01 Login | 15.69 s |
| TC-02 Registration | 27.30 s |
| TC-03 USD → EUR | 3.15 s |
| TC-04 Swap | 3.87 s |
| TC-05 Live rates | 3.01 s |
| TC-06 AI prediction | 3.44 s |

**Cypress** — 1 passing (about 20 s), 0 failing, 2 screenshots.

**JMeter** — 900 samples, 0.00% errors, every response HTTP 200.

| Scenario | Users × loops | Samples | Mean | p95 | Max | Throughput |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: |
| 1 Baseline | 10 × 5 | 100 | 4.24 ms | 10.95 ms | 36 ms | 22.55 req/s |
| 2 Spike / Stress | 50 × 4 | 400 | 25.22 ms | 108 ms | 365 ms | 80.86 req/s |
| 3 Endurance / Soak | 20 × 10 | 400 | 84.81 ms | 516 ms | 900 ms | 45.71 req/s |

## 13. Getting Started

### Prerequisites

- Node.js 18+ and npm
- Java 17+ and Maven
- Google Chrome
- Apache JMeter 5.6.3 (on `PATH`, or at `~/.local/tools/apache-jmeter-5.6.3`)
- (Optional) g++ or clang++ for the C++ module, Jenkins for CI

### Run the app

```bash
npm install
npm run dev          # development server
npm run build        # production build
npm run preview      # preview on http://localhost:4173
```

### Run the tests

```bash
# Selenium POM suite (6 scenarios)
cd selenium-tests
mvn test                     # fast headless mode
mvn test -Dheadless=false    # visible Chrome demo mode
cd ..

# Cypress E2E
npm run cy:run -- --config baseUrl=http://127.0.0.1:4173

# Everything: build + Selenium + Cypress + JMeter
./scripts/run-all-sqa.sh
```

### Where the evidence is created

| Output | Path |
| :--- | :--- |
| ExtentReports HTML | `selenium-tests/target/extent-reports/` |
| Test screenshots | `selenium-tests/target/extent-reports/screenshots/` |
| Log4j2 log | `selenium-tests/target/logs/selenium-execution.log` |
| Cypress screenshots | `cypress/screenshots/` |
| JMeter results / dashboards | `jmeter/results/` |

## 14. Jenkins CI/CD Pipeline

| # | Stage | What it does |
| :-: | :--- | :--- |
| 1 | Checkout | Git SCM |
| 2 | Install & Build | `npm ci`, `npm run typecheck`, `npm run build` |
| 3 | Start server | `vite preview` on port 4173 |
| 4 | Selenium | `mvn test` (6 scenarios) |
| 5 | Cypress | Headless Chrome |
| 6 | JMeter | 3 non-GUI plans with HTML dashboards |

A `post` block always stops the server and archives ExtentReports, logs, Cypress screenshots and JMeter dashboards, and publishes JUnit XML.

## 15. Known Defects & Limitations

| ID | Defect | Severity |
| :--- | :--- | :--- |
| DEF-001 | Clearing the Amount field shows `NaN €` | Medium |
| DEF-002 | Same From and To currency keeps a stale rate | Medium |
| DEF-003 | Header "Analysis" link targets `#analysis` but the section id is `rates` | Low |
| DEF-004 | Prediction fails for inverse pairs such as EUR→USD | Medium |
| DEF-005 | Auth modal says credentials are stored locally while Firebase is used | Low |
| DEF-006 | Hero claims "150+ Currency Pairs" but only 10 currencies exist | Low |

Details: [`docs/DEFECT_REPORT.md`](docs/DEFECT_REPORT.md).

**Limitations**

- Rate data is simulated, not a live feed.
- The confidence score uses absolute standard deviation, so pairs with large rate values (JPY, INR, MXN, CNY) are pulled toward the 50% floor. Using relative volatility (std dev ÷ mean) would fix this.
- Prediction uses classical statistics (regression and moving averages), not machine learning.

## 16. Future Scope

- Fix DEF-001 to DEF-006 and add regression tests for them.
- Use relative volatility in the confidence score.
- Connect a real exchange-rate API; add negative tests (empty amount, same currency, wrong password).
- Add unit tests (Jest for TypeScript, GoogleTest for C++); compile `dsa_cpp` to WebAssembly.
- Run Selenium on several browsers with Selenium Grid; add accessibility checks.

## 17. Documentation

- [Submission Report (PDF)](docs/ForexQuantum_SQA_Submission_Report.pdf)
- [Requirements Traceability Matrix](docs/TRACEABILITY_MATRIX.md)
- [Defect Report](docs/DEFECT_REPORT.md)
- [C++ DSA module](dsa_cpp/README.md)

---

**Author:** Nupur Vijay Bhoir · Roll No. 150096724180 · Cohort: Elon Musk
