const { test, expect } = require("@playwright/test");
const { abrir, formulario } = require("./apoyo");
test.beforeEach(async ({ page }) => { await abrir(page, "07-formularios"); });

test("07 · Intro envía el aviso con los dos días; reset borra el resumen", async ({ page }) => {
  const form = await formulario(page);
  await form.locator('[name="objeto"]').fill("USB");
  const email = form.locator('[name="email"]');
  await email.fill("ana@centro.es");
  for (const dia of ["lunes", "jueves"]) await form.locator(`[name="dia"][value="${dia}"]`).check();
  await email.press("Enter");
  const aviso = page.locator("#aviso");
  for (const dato of ["USB", "ana@centro.es", /lunes/i, /jueves/i]) await expect(aviso).toContainText(dato);
  await form.locator('[type="reset"]').click();
  await expect(aviso).toBeEmpty();
});

test("07 · Rechaza espacios o un correo inválido; admite una corrección sin días", async ({ page }) => {
  const form = await formulario(page);
  const objeto = form.locator('[name="objeto"]');
  const email = form.locator('[name="email"]');
  const aviso = page.locator("#aviso");
  await objeto.fill("   ");
  await email.fill("ana@centro.es");
  await email.press("Enter");
  await expect(aviso).not.toContainText("ana@centro.es");
  await objeto.fill("Llaves");
  await email.fill("ana");
  await email.press("Enter");
  await expect(aviso).not.toContainText("Llaves");
  await email.fill("ana@centro.es");
  await email.press("Enter");
  await expect(aviso).toContainText("Llaves");
  await expect(aviso).toContainText(/sin preferencia/i);
});
