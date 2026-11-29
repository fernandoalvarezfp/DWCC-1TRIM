const { test, expect } = require("@playwright/test");
const { abrir } = require("./apoyo");
test.beforeEach(async ({ page }) => { await abrir(page, "09-cafeteria"); });

test("09 · Agrupa productos repetidos y calcula sus subtotales en el ticket", async ({ page }) => {
  const lineas = page.locator("#lineas li:visible");
  await page.locator('[data-id="C"]').click();
  await page.locator('#carta [data-id="C"]').click();
  await page.locator('#carta [data-id="T"]').click();
  await expect(lineas).toHaveCount(2);
  await expect(lineas.filter({ hasText: /café/i })).toContainText(/2,40\s*€/);
  await expect(lineas.filter({ hasText: /tostada/i })).toContainText(/2,50\s*€/);
  await expect(page.locator("#total")).toContainText(/4,90\s*€/);
});

test("09 · El cobro cierra la comanda; quitar la última unidad no borra el cobro anterior", async ({ page }) => {
  const cobrar = page.locator("#cobrar"), ultimo = page.locator("#ultimo");
  const lineas = page.locator("#lineas li:visible");
  await expect(cobrar).toBeDisabled();
  for (const id of ["C", "C", "T"]) await page.locator(`#carta [data-id="${id}"]`).click();
  await lineas.filter({ hasText: /café/i }).getByRole("button").click();
  await cobrar.click();
  await expect(ultimo).toContainText(/3,70\s*€/);
  await expect(lineas).toHaveCount(0);
  await expect(cobrar).toBeDisabled();
  await page.locator('#carta [data-id="Z"]').click();
  await lineas.getByRole("button").click();
  await expect(lineas).toHaveCount(0);
  await expect(page.locator("#total")).toContainText(/0,00\s*€/);
  await expect(ultimo).toContainText(/3,70\s*€/);
});
