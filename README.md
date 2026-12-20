# Test Automation Template

This project is a **Test Automation Template** designed for the course at **Tallinn Learning School**. It is intended for learning and practicing:

- The **Page Object Pattern**.
- Writing **End-to-End (E2E) Tests**.
- Using **Mocks** with **Playwright**.

## Configuration Instructions

### Step 1: Rename the File
Rename the provided `prod.env.example` file to `prod.env` in the root directory of the project.

### Step 2: Fill in the Values
Open the `prod.env` file and fill in the following fields with the required configuration values:

- **TEST_USERNAME**: The username for the service.
- **TEST_PASSWORD**: The password for the service.
- **URL**: The base URL for the service.

Example:
```plaintext
TEST_USERNAME=myUsername
TEST_PASSWORD=myPassword
URL=https://example.com
```

## Running Tests on Mocks

`tests/ui/uiOnMocks.spec.ts` contains UI tests in which the backend responses are replaced with `page.route`, so no real account or test data on the server is needed. Covered scenarios:

- **TL-22-1**: sign-in with a mocked `POST /login/student` response; the Status and Create order buttons are visible.
- **TL-22-2**: creating an order with a mocked `POST /orders` response; the popup shows the tracking code.
- **TL-22-3**: searching for an order with a mocked `GET /orders/{id}` response; status `OPEN` is active.
- **TL-22-4**: order not found (empty response body); the "not found" page is shown.
- **TL-22-5**: server error 500 on order search; the server error page is shown.
- **TL-22-6**: searching for an order with a mocked `GET /orders/{id}` response; status `DELIVERED` is active.

Run in all browsers:
```bash
npx playwright test tests/ui/uiOnMocks.spec.ts
```

Run in Chromium only:
```bash
npx playwright test tests/ui/uiOnMocks.spec.ts --project chromium
```

`config/env-data.ts` checks that `URL`, `TEST_USERNAME`, `TEST_PASSWORD` and `BASE_API` are set, so `env/prod.env` must exist even for mocked tests (the credentials are not used by them).
