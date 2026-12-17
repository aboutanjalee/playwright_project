# Playwright Test Automation Framework (UI + API)

A production-ready, portfolio-grade **Playwright** test automation framework built with **Page Object Model (POM)**, **Custom Fixtures**, **UI & API testing**, **Multi-browser execution**, and **GitHub Actions CI/CD**.

## Key Features
- **Page Object Model (POM)**: Clean separation of locators, page actions, and test assertions (`pages/`).
- **Custom Fixtures**: Automatic injection of initialized Page Objects into tests (`fixtures/testFixtures.js`).
- **UI & API Testing**: End-to-end browser tests (`tests/ui/`) alongside REST API validation (`tests/api/`) using Playwright's `request` context.
- **Tag-Based Execution**: Run `@smoke`, `@regression`, `@ui`, or `@api` suites independently.
- **Rich Reporting & Debugging**: HTML report, JUnit XML for CI, screenshots on failure, video retention, and trace on first retry.
- **CI/CD Ready**: GitHub Actions workflow (`.github/workflows/playwright.yml`) that runs tests on push/PR and archives HTML reports.

## Project Structure
```text
├── .github/workflows/
│   └── playwright.yml        # GitHub Actions CI pipeline
├── fixtures/
│   └── testFixtures.js       # Custom Playwright fixtures for Page Objects
├── pages/
│   ├── BasePage.js           # Shared browser helpers
│   ├── LoginPage.js          # Login page locators & actions
│   ├── InventoryPage.js      # Product catalog & sorting actions
│   ├── CartPage.js           # Shopping cart actions
│   └── CheckoutPage.js       # Checkout flow actions
├── test-data/
│   └── testData.js           # Centralized test data & env overrides
├── tests/
│   ├── ui/
│   │   ├── login.spec.js
│   │   └── e2e-checkout.spec.js
│   └── api/
│       └── users.api.spec.js
├── playwright.config.js      # Multi-browser & reporting configuration
└── package.json              # NPM scripts & dependencies
```

## Getting Started

### 1. Install Dependencies
```bash
npm install
npx playwright install
```

### 2. Run Tests
```bash
# Run all tests (Chromium, Firefox, WebKit)
npm test

# Run on Chromium only
npm run test:chromium

# Run tagged suites
npm run test:smoke
npm run test:regression
npm run test:ui
npm run test:api

# Run in headed mode
npm run test:headed
```

### 3. View HTML Report
```bash
npm run report
```
