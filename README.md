# Playwright + OWASP ZAP Proxy Security Pipeline

An automated "shift-left" DAST pipeline in **GitHub Actions** that routes **Playwright** end-to-end and API test traffic through an **OWASP ZAP** proxy to detect vulnerabilities across authenticated user journeys on every push.

## 🔍 Architecture & Flow
1. **Target Application (`server.js`):** A lightweight Node.js/Express portal and REST endpoint (`/api/profile`) intentionally configured with reflected input and missing security headers.
2. **OWASP ZAP Daemon:** Launches in headless Docker mode on port `8080` inside the CI runner.
3. **Proxy-Driven Discovery (`playwright.config.ts` & `tests/security-flow.spec.ts`):** Playwright executes user flows with traffic routed through `http://localhost:8080`, allowing ZAP to passively capture routes, forms, and parameters without needing an OpenAPI spec.
4. **Active Scan & Reporting (`.github/workflows/playwright-zap.yml`):** Triggers ZAP's active scanner via its REST API against captured routes and archives `zap-playwright-report.html` as a GitHub Actions build artifact.

## 🛠️ Tech Stack
* **Test Automation:** Playwright (TypeScript)
* **Security Testing (DAST):** OWASP ZAP (Docker Daemon & REST API)
* **CI/CD:** GitHub Actions
* **Target Service:** Node.js, Express
