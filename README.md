## Заметки
1. Многие локаторы привязаны к тексту элементов, это не хорошо, но классы в тестируемом приложении являются хешируемыми + отсутсвие тестовых или других чётких атрибутов для локаторов.
2. Многие тесты можно расширить, добавить проверку полей и нотификаций, я могу это сделать, но на это потратиться ещё время. Я буду надеятся что для того чтобы показать мой уровень программирования этого достаточно. 
3. Некоторые тесты можно было бы сделать API, но так как их немного и они все базовые - не совсем понятно нужно ли это. В качестве примера работы с API я добавил логин через API перед тестами, сохранение токена авторизации в coockies, и удаление создаваемых сушностей в тестах subscription.
4. При необходимости могу ещё подключить Allure, добавить Docker-конфигурацию и настроить запуск в контейнере, но на это уйдёт какое-то время. 
5. На всякий случай добавлю что в основном по привычке проверял стабильность тестов в headed режиме, при запуске в headless тоже всё прошло хорошо, но тут я менее уверен в стабильности.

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

Cкрипты:
- `npm run test:headed` - с окном браузера
- `npm run test:report` - json-репорт в `reports/cucumber-report.json`
- `npm run test:parallel` - параллельный прогон (2 воркера по умолчанию)
- `npm run test:headed -- --tags @logout` - запуск тестов с определённым тегом

## Настройки
- Базовый URL берётся из `support/env.ts` (`ENV.baseURL` = `https://portal.servers.com`), логин/пароль - из переменных окружения `TEST_EMAIL` / `TEST_PASSWORD`, иначе дефолты из `support/test-users.ts`.
- Для сценариев `@subscriptions and @api-setup` создаётся контакт через REST до UI-шага и удаляется в `After`.