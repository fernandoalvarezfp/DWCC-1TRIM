const { test, expect } = require("@playwright/test");
const { abrir } = require("./apoyo");
test.beforeEach(async ({ page }) => { await abrir(page, "05-dom"); });

test("05 · Tres sesiones visibles, títulos como texto y estado de confirmación", async ({ page }) => {
  const filas = page.locator("#cartelera article:visible");
  await expect(filas).toHaveCount(3);
  const primera = filas.filter({ hasText: "Laboratorio de <form>" });
  await expect(primera).toHaveAttribute("data-id", "10");
  await expect(primera.locator(".sala")).toContainText("B2");
  await expect(primera.locator(".estado")).toContainText(/confirmada/i);
  await expect(filas.filter({ hasText: "Diseño de iconos" }).locator(".estado")).toContainText(/pendiente/i);
  await expect(page.locator("#cartelera .destacada")).toHaveCount(2);
  await expect(page.locator("#modelo")).toHaveCount(1);
});

test("05 · El filtro, la vista vacía y el redibujo no acumulan tarjetas", async ({ page }) => {
  const filas = page.locator("#cartelera article:visible");
  await page.locator("#confirmadas").click();
  await expect(filas).toHaveCount(2);
  await expect(page.locator("#resumen")).toContainText("2");
  await page.locator("#vacia").click();
  await expect(filas).toHaveCount(0);
  await expect(page.locator("#resumen")).toContainText(/sin sesiones/i);
  await page.locator("#todas").click();
  await page.locator("#todas").click();
  await expect(filas).toHaveCount(3);
});
