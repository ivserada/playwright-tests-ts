import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

export default defineConfig({
  testDir: "./tests",
  testIgnore: ["tests/auth/**"],
  globalSetup: "./GlobalSetup.js",
  globalTeardown: "./GlobalTeardown.js",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: 8,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  use: {
    browserName: "chromium",
    headless: true,
    baseURL: "https://the-internet.herokuapp.com",
    trace: "on",
    screenshot: "only-on-failure",
  },
  projects: [
    // Существующие тесты (the-internet, herokuapp, login) — без изменений.
    {
      name: "default",
      testMatch: ["tests/**/*.spec.ts", "tests/**/*.spec.js"],
      testIgnore: ["tests/auth/**", "tests/problem/**", "tests/hw25/**"],
    },
    // ДЗ 26: тесты SauceDemo (E2E заказ + негативная авторизация).
    {
      name: "hw25",
      testMatch: "tests/hw25/**/*.spec.ts",
      use: { baseURL: "https://www.saucedemo.com" },
    },
    // ДЗ 21: setup-проект — логинит problem_user и сохраняет сессию.
    {
      name: "setup-problem",
      testDir: ".",
      testMatch: "global-setup.ts",
      use: { baseURL: "https://www.saucedemo.com" },
    },
    // ДЗ 21: тесты problem-tests в сохранённом состоянии problem_user.
    // Порядок гарантирован dependencies: setup-problem выполняется первым и
    // создаёт problem-user-state.json; при его падении problem-tests будут
    // skipped, а не падать с ошибкой "storageState file not found".
    // Корректно работает и отдельный запуск: npx playwright test --project problem-tests
    {
      name: "problem-tests",
      dependencies: ["setup-problem"],
      testMatch: "tests/problem/**",
      use: {
        baseURL: "https://www.saucedemo.com",
        storageState: "problem-user-state.json",
      },
    },
  ],
});
