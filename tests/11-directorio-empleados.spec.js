const { test, expect } = require("@playwright/test");
const { abrir } = require("./apoyo");

test.beforeEach(async ({ page }) => { await abrir(page, "11-directorio-empleados"); });

async function alta(page, nombre, puesto) {
  await page.getByLabel("Nombre").fill(nombre);
  await page.getByLabel("Puesto").fill(puesto);
  await page.getByRole("button", { name: "Añadir" }).click();
}

test("11 · Rechaza espacios y permite corregir el nombre para dar de alta", async ({ page }) => {
  await alta(page, "   ", "Recepción");
  await expect(page.locator("#estado")).toHaveText("Introduce un nombre y un puesto.");
  await expect(page.locator("#lista-empleados li")).toHaveCount(0);
  await expect(page.locator("#lista-vacia")).toBeVisible();
  await page.getByLabel("Nombre").fill("Ana");
  await page.getByRole("button", { name: "Añadir" }).click();
  const tarjeta = page.locator("#lista-empleados li");
  await expect(tarjeta).toContainText("Ana");
  await expect(tarjeta).toContainText("Recepción");
  await expect(tarjeta.locator("img")).toHaveAttribute("src", /recursos\/avatar\.svg$/);
  await expect(page.locator("#lista-vacia")).toBeHidden();
});

test("11 · Edita sin duplicar y cancela la edición solo si se elimina la ficha activa", async ({ page }) => {
  await alta(page, "Ana", "Recepción");
  await alta(page, "Leo", "Taller");
  const tarjetas = page.locator("#lista-empleados li");
  const ana = tarjetas.filter({ hasText: "Ana" });
  const leo = tarjetas.filter({ hasText: "Leo" });
  await ana.getByRole("button", { name: "Editar" }).click();
  await expect(page.getByLabel("Puesto")).toHaveValue("Recepción");
  await page.getByLabel("Puesto").fill("Biblioteca");
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(tarjetas).toHaveCount(2);
  await expect(ana).toContainText("Biblioteca");
  await expect(leo).toContainText("Taller");
  await ana.getByRole("button", { name: "Editar" }).click();
  await leo.getByRole("button", { name: "Eliminar" }).click();
  await expect(page.locator("#titulo-formulario")).toHaveText("Editar empleado");
  await expect(page.getByLabel("Nombre")).toHaveValue("Ana");
  await ana.getByRole("button", { name: "Eliminar" }).click();
  await expect(tarjetas).toHaveCount(0);
  await expect(page.locator("#lista-vacia")).toBeVisible();
  await expect(page.locator("#titulo-formulario")).toHaveText("Añadir empleado");
  await expect(page.getByLabel("Nombre")).toHaveValue("");
});
