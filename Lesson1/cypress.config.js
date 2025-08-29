const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: 'https://www.saucedemo.com/',
    viewportHeight: 1440,
    viewportWidth: 900,
    specPattern: 'cypress/e2e/**/*.cy.js',
    chromeWebSecurity: false,
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',
    video: true,
    videosFolder: 'cypress/videos',
    pageLoadTimeout: 10000,
    defaultCommandTimeout: 10000
  },
  reporter: "mochawesome",
  reporterOptions: {
    reporterEnabled: "mochawesome",
    mochawesomeReporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false,
      html: true,
      json: true,
      timestamp: "mmddyyyy_HHMMss"
    }
  }
});
