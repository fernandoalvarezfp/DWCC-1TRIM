const { test, expect } = require("@playwright/test");
const { abrir } = require("./apoyo");
test.beforeEach(async ({ page }) => { await abrir(page, "08-prestamos"); });
const tarjeta = (page, nombre) => page.locator("#equipos article:visible").filter({ hasText: nombre });

test("08 · Con Intro se repite la acción y al alcanzar un límite el foco cambia dentro de la ficha", async ({ page }) => {
  const portatil = tarjeta(page, "Portátil");
  const prestar = portatil.getByRole("button", { name: "Prestar" });
  const devolver = portatil.getByRole("button", { name: "Devolver" });
  await prestar.focus();
  await page.keyboard.press("Enter");
  await expect(prestar).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(prestar).toBeDisabled();
  await expect(devolver).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(prestar).toBeEnabled();
  await expect(devolver).toBeFocused();

  const proyector = tarjeta(page, "Proyector");
  const prestarProyector = proyector.getByRole("button", { name: "Prestar" });
  await prestarProyector.focus();
  await page.keyboard.press("Enter");
  await expect(proyector.getByRole("button", { name: "Devolver" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(prestarProyector).toBeFocused();
});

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
