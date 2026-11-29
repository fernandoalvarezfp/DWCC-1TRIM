const { test, expect } = require("@playwright/test");
const { abrir } = require("./apoyo");
test.beforeEach(async ({ page }) => { await abrir(page, "08-prestamos"); });
const tarjeta = (page, nombre) => page.locator("#equipos article:visible").filter({ hasText: nombre });

test("08 · Existencias iniciales y límites de préstamo y devolución", async ({ page }) => {
  await expect(page.locator("#equipos article:visible")).toHaveCount(3);
  await expect(tarjeta(page, "Cámara").getByRole("button", { name: "Prestar" })).toBeDisabled();
  await expect(tarjeta(page, "Proyector").getByRole("button", { name: "Devolver" })).toBeDisabled();
  const prestar = tarjeta(page, "Portátil").getByRole("button", { name: "Prestar" });
  await prestar.click(); await prestar.click();
  await expect(prestar).toBeDisabled();
});

test("08 · Filtrar y redibujar conserva los préstamos y suma solo lo visible", async ({ page }) => {
  const buscar = page.locator("#consulta"), resumen = page.locator("#resumen");
  await buscar.fill(" PORTÁTIL ");
  await expect(page.locator("#equipos article:visible")).toHaveCount(1);
  await expect(resumen).toContainText(/\b2\b/);
  await tarjeta(page, "Portátil").getByRole("button", { name: "Prestar" }).click();
  await expect(resumen).toContainText(/\b1\b/);
  await buscar.fill("");
  await expect(resumen).toContainText(/\b2\b/);
  await tarjeta(page, "Portátil").getByRole("button", { name: "Devolver" }).click();
  await expect(resumen).toContainText(/\b3\b/);
  await buscar.fill("escáner");
  await expect(page.locator("#equipos article:visible")).toHaveCount(0);
  await expect(page.locator("main section.panel")).toContainText(/sin equipos/i);
  await expect(resumen).toContainText(/\b0\b/);
});
