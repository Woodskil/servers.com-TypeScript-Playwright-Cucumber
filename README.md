## Notes
1. Many locators are tied to the text of elements, which is not ideal, but classes in the tested application are hashed + there are no test attributes or other reliable locator identifiers.
2. Many tests can be extended by adding field validation and notification checks. I can do this, but it will require additional time. I hope that this is sufficient to demonstrate my programming level.
3. Some tests could be implemented via API, but since there are only a few and they are basic, it’s unclear whether this is necessary. As an example of API usage, I added: login via API before test execution, saving the authorization token into cookies, and deleting created entities in the subscription tests.
4. If needed, I can also integrate Allure, add Docker configuration, and set up execution inside a container, but this will take some time.
5. Just to mention: mostly out of habit, I checked test stability in headed mode. Tests also passed in headless mode, but I'm slightly less confident about stability there.


## Step-by-Step Installation

### 1. Install Node.js
Install actual Node.js from https://nodejs.org/en/download or make sure you have Node.js v18 or higher installed:
```bash
node --version
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Playwright Browsers
```bash
npx playwright install
```

### 4. Verify Installation
```bash
npm run test
```

Scripts:
- `npm run test:headed` - с окном браузера
- `npm run test:report` - json-репорт в `reports/cucumber-report.json`
- `npm run test:parallel` - параллельный прогон (2 воркера по умолчанию)
- `npm run test:headed -- --tags @logout` - запуск тестов с определённым тегом

## Configuration
- Base URL is taken from `support/env.ts` (`ENV.baseURL` = `https://portal.servers.com`), login/password from environment variables `TEST_EMAIL` / `TEST_PASSWORD`, otherwise defaults from `support/test-users.ts`.
- For scenarios `@subscriptions` and `@api-setup`, a contact is created via REST before the UI step and removed in `After`.
