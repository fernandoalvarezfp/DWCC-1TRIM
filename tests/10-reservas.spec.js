const { test, expect } = require("@playwright/test");
const { abrir, formulario } = require("./apoyo");
test.beforeEach(async ({ page }) => { await abrir(page, "10-reservas"); });

async function solicitud(form, nombre, correo, taller, materiales = []) {
  await form.locator('[name="nombre"]').fill(nombre);
  await form.locator('[name="correo"]').fill(correo);
  await form.locator('[name="taller"]').selectOption(taller);
  for (const valor of ["guía", "kit"]) {
    await form.locator(`[name="material"][value="${valor}"]`).setChecked(materiales.includes(valor));
  }
  await form.evaluate(f => f.requestSubmit());
}

const plazas = (page, taller) => page.locator("#plazas li").filter({ hasText: taller });

test("10 · Dos materiales, correo normalizado y rechazo de reserva duplicada", async ({ page }) => {
  const form = await formulario(page), reservas = page.locator("#reservas li");
  await solicitud(form, "Ana", "ANA@centro.es", "foto", ["guía", "kit"]);
  await expect(reservas).toHaveCount(1);
  for (const dato of [/Ana/, /fotografía/i, /guía/i, /kit/i]) await expect(reservas).toContainText(dato);
  await expect(form.locator('[name="nombre"]')).toHaveValue("");
  await solicitud(form, "Ana", "ana@centro.es", "foto");
  await expect(reservas).toHaveCount(1);
  await expect(plazas(page, /fotografía/i)).toContainText(/\b1\b/);
  await expect(form.locator('[name="correo"]')).toHaveValue("ana@centro.es");
  await expect(page.locator("#mensaje")).toContainText(/\S/);
  await solicitud(form, "Ana", "ana@centro.es", "radio");
  await expect(reservas).toHaveCount(2);
});

test("10 · El aforo limita las altas y cancelar libera solo la plaza del taller correcto", async ({ page }) => {
  const form = await formulario(page), reservas = page.locator("#reservas li");
  await solicitud(form, "   ", "sol@centro.es", "radio");
  await expect(reservas).toHaveCount(0);
  await solicitud(form, "Ana", "ana@centro.es", "radio");
  await expect(reservas).toHaveCount(1);
  await expect(plazas(page, /radio/i)).toContainText(/\b0\b/);
  await solicitud(form, "Sol", "sol@centro.es", "radio");
  await expect(reservas).toHaveCount(1);
  await expect(form.locator('[name="nombre"]')).toHaveValue("Sol");
  await reservas.filter({ hasText: "Ana" }).getByRole("button").click();
  await expect(plazas(page, /radio/i)).toContainText(/\b1\b/);
  await form.evaluate(f => f.requestSubmit());
  await expect(reservas).toHaveCount(1);
  await expect(reservas).toContainText("Sol");
  await expect(reservas).toContainText(/sin material/i);
  await expect(plazas(page, /fotografía/i)).toContainText(/\b2\b/);
});
