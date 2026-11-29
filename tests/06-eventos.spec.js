const { test, expect } = require("@playwright/test");
const { abrir } = require("./apoyo");
test.beforeEach(async ({ page }) => { await abrir(page, "06-eventos"); });

test("06 · El clic interior llega en orden de captura y selección", async ({ page }) => {
  const mensajes = [];
  page.on("console", m => { if (m.type() === "log") mensajes.push(m.text().trim().toLowerCase()); });
  await page.locator('[data-pista="Voces"] span').click();
  await expect(page.locator("#estado")).toHaveText("Preparada: Voces");
  expect(mensajes.filter(m => ["captura", "selección"].includes(m))).toEqual(["captura", "selección"]);
});

test("06 · Una pista añadida responde; solo Escape limpia la selección", async ({ page }) => {
  const estado = page.locator("#estado");
  await page.locator("#nueva").click();
  await page.locator('[data-pista="Directo 1"] span').click();
  await expect(estado).toHaveText("Preparada: Directo 1");
  await page.locator("#pistas p").click();
  await page.keyboard.press("a");
  await expect(estado).toHaveText("Preparada: Directo 1");
  await page.keyboard.press("Escape");
  await expect(estado).toHaveText("Ninguna pista");
});
