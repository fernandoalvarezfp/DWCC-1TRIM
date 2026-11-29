const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  reporter: "list",
  workers: 2,
  timeout: 15000,
  expect: { timeout: 2000 },
  use: {
    browserName: "chromium",
    offline: true,
    actionTimeout: 2500,
    launchOptions: { executablePath: process.env.DWCC_CHROMIUM || undefined }
  }
});
