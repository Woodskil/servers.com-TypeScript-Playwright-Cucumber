module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: [
      'step-definitions/**/*.ts',
      'support/**/*.ts'
    ],
    format: [
      'progress-bar',
      'json:reports/cucumber-report.json',
      '@cucumber/pretty-formatter'
    ],
    forceExit: true,
    formatOptions: {
      snippetInterface: 'async-await'
    },
    worldParameters: {
      browser: process.env.BROWSER || 'chromium',
      headed: process.env.HEADED === 'true',
      baseURL: process.env.BASE_URL || 'https://example.com'
    }
  }
};


