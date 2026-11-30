const { test, expect } = require("@playwright/test");
const { abrir } = require("./apoyo");

test("00 · Instalación: Chromium abre las catorce actividades sin conexión", async ({ page }) => {
  await abrir(page, "");
  const enlaces = await page.locator("a.tarjeta").evaluateAll(els => els.map(e => e.href));
  expect(new Set(enlaces).size).toBe(14);
  for (const url of enlaces) {
    await page.goto(url);
    await expect(page.locator("h1")).toBeVisible();
  }
});
