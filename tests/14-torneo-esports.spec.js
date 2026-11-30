const { test, expect } = require("@playwright/test");
const { abrir, formulario, observarEnvios, comprobarCampoNativo } = require("./apoyo");

test.describe("Validación nativa", () => {
  test.use({ javaScriptEnabled: false });

  test("14 · El mínimo de cinco caracteres excluye los espacios exteriores sin JavaScript", async ({ page }) => {
    await abrir(page, "14-torneo-esports");
    const form = await formulario(page);
    const nombre = form.locator('[name="nombre"]');
    for (const valor of ["     ", " Inés "]) {
      await nombre.fill(valor);
      await expect(form.locator('[name="nombre"]:invalid')).toHaveCount(1);
    }
    await nombre.fill(" Li Bo ");
    await expect(form.locator('[name="nombre"]:valid')).toHaveCount(1);
  });

  test("14 · HTML exige alias válido, edad entera de 14 a 30 y una modalidad", async ({ page }) => {
    await abrir(page, "14-torneo-esports");
    const form = await formulario(page);
    const campo = nombre => form.locator(`[name="${nombre}"]`);
    await campo("nombre").fill("Carlos Vega");
    await comprobarCampoNativo(campo("alias"), {
      invalidos: ["", "ab", "pixel-7", "píxel"],
      validos: ["A_7", "a".repeat(15)]
    });
    await comprobarCampoNativo(campo("edad"), { invalidos: ["", "13", "14.5", "31"], validos: ["14", "30"] });
    await expect(form.locator('[name="modalidad"]:invalid').first()).toBeVisible();
    const url = page.url();
    await form.locator('[type="submit"]').click();
    await expect(page).toHaveURL(url);
    await form.locator('[name="modalidad"][value="Parejas"]').check();
    await expect(page.locator("form:valid")).toHaveCount(1);
  });
});

test("14 · Valida el alias, exige una modalidad y recoge varios materiales o ninguno", async ({ page }) => {
  await abrir(page, "14-torneo-esports");
  const form = await formulario(page);
  const envios = await observarEnvios(page);
  const campo = nombre => form.locator(`[name="${nombre}"]`);
  const enviar = form.locator('[type="submit"]');
  const material = ["Necesito ratón", "Juego con mando"];
  const inscripcion = { nombre: "Carlos Vega", alias: "pixel_7", edad: 14, modalidad: "Parejas" };
  await campo("nombre").fill(inscripcion.nombre);
  await campo("alias").fill(inscripcion.alias);
  await campo("edad").fill("14");
  await enviar.click();
  expect(await envios()).toEqual([]);
  await form.locator('[name="modalidad"][value="Individual"]').check();
  await form.locator('[name="modalidad"][value="Parejas"]').check();
  for (const [nombre, invalido, valido] of [
    ["alias", "pixel-7", "pixel_7"], ["edad", "31", "14"], ["nombre", "     ", "Carlos Vega"]
  ]) {
    await campo(nombre).fill(invalido);
    await enviar.click();
    expect(await envios()).toEqual([]);
    await campo(nombre).fill(valido);
  }
  await enviar.click();
  const sinMaterial = { ...inscripcion, observaciones: "", material: [] };
  expect(await envios()).toEqual([sinMaterial]);
  for (const valor of material) await form.locator(`[name="material"][value="${valor}"]`).check();
  await campo("observaciones").fill("Turno de tarde");
  await enviar.click();
  expect(await envios()).toEqual([sinMaterial, { ...inscripcion, material, observaciones: "Turno de tarde" }]);
  await campo("nombre").fill("     ");
  await form.locator('[type="reset"]').click();
  await expect(form.locator(":checked")).toHaveCount(0);
  await expect(campo("observaciones")).toHaveValue("");
  expect(await campo("nombre").evaluate(input => input.validity.customError)).toBe(false);
});
