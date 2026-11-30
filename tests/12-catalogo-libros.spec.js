const { test, expect } = require("@playwright/test");
const { abrir } = require("./apoyo");

test.beforeEach(async ({ page }) => { await abrir(page, "12-catalogo-libros"); });

test("12 · Un precio máximo incompleto avisa; borrarlo recupera los resultados", async ({ page }) => {
  const limite = page.locator("#precio-maximo");
  const libros = page.locator("#catalogo li");
  const resumen = page.locator("#resumen");
  await limite.fill("0");
  await expect(libros).toHaveCount(0);
  await limite.press("ControlOrMeta+a");
  await limite.press("-");
  await expect(libros).toHaveCount(0);
  await expect(resumen).toContainText(/precio|importe|límite/i);
  await limite.press("Backspace");
  await expect(libros).toHaveCount(4);
  await expect(resumen).toContainText(/4.*90[.,]00.*22[.,]50/);
});

test("12 · Ordena sin alterar el orden original y recalcula el resumen al filtrar", async ({ page }) => {
  const titulos = page.locator("#catalogo li h3");
  const resumen = page.locator("#resumen");
  await expect(titulos).toHaveCount(4);
  await expect(resumen).toContainText(/4.*90[.,]00.*22[.,]50/);
  const originales = await titulos.allTextContents();
  await page.locator("#orden").selectOption("precio-asc");
  await expect(titulos).toHaveText(["DOM en acción", "JavaScript desde cero", "CSS moderno", "JavaScript avanzado"]);
  await page.locator("#orden").selectOption("original");
  await expect(titulos).toHaveText(originales);
  await page.locator("#solo-disponibles").check();
  await expect(titulos).toHaveCount(3);
  await expect(resumen).toContainText(/3.*65[.,]00/);
  await page.locator("#busqueda").fill(" ANA ");
  await page.locator("#precio-maximo").fill("25");
  await expect(titulos).toHaveText(["JavaScript desde cero"]);
  await expect(resumen).toContainText(/1.*20[.,]00.*20[.,]00/);
});

test("12 · Corrige un precio vacío, conserva el filtro y elimina el alta a precio cero", async ({ page }) => {
  const precioMaximo = page.locator("#precio-maximo");
  const busqueda = page.locator("#busqueda");
  const titulos = page.locator("#catalogo li h3");
  await busqueda.fill(" ANA ");
  await precioMaximo.fill("25");
  await page.locator("#titulo").fill("Guía de aula");
  await page.locator("#autor").fill("Luis");
  const guardar = page.getByRole("button", { name: "Añadir libro" });
  await guardar.click();
  await expect(page.locator("#mensaje-formulario")).toContainText(/\S/);
  await expect(page.locator("#titulo")).toHaveValue("Guía de aula");
  await page.locator("#precio").fill("0");
  await guardar.click();
  await expect(page.locator("#titulo")).toHaveValue("");
  await expect(busqueda).toHaveValue(" ANA ");
  await expect(precioMaximo).toHaveValue("25");
  await expect(titulos).toHaveText(["JavaScript desde cero"]);
  await busqueda.fill("");
  await precioMaximo.fill("0");
  await expect(titulos).toHaveText(["Guía de aula"]);
  await titulos.click();
  await page.locator("#catalogo").getByRole("button", { name: /Eliminar/i }).click();
  await expect(page.locator("#sin-resultados")).toBeVisible();
  await expect(titulos).toHaveCount(0);
  await expect(page.locator("#resumen")).toContainText(/0.*0[.,]00.*0[.,]00/);
  await precioMaximo.fill("");
  await expect(titulos).toHaveCount(4);
});
