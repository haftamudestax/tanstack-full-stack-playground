
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    specPattern: "e2e/**/*.cy.{js,jsx,ts,tsx}",
    supportFile: "support/e2e.ts",
    fixturesFolder: "fixtures",

    baseUrl: "http://127.0.0.1:8080",

    video: true,
    screenshotOnRunFailure: true,

    videosFolder: "../../../test/coverage/cypress/videos",
    screenshotsFolder: "../../../test/coverage/cypress/screenshots",

    setupNodeEvents(on, config) {
      return config;
    },
  },
});
