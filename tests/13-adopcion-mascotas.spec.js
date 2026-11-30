const { test, expect } = require("@playwright/test");
const { abrir, formulario, observarEnvios, comprobarCampoNativo } = require("./apoyo");

test.describe("Validación nativa", () => {
  test.use({ javaScriptEnabled: false });

  test("13 · El mínimo de cuatro caracteres excluye los espacios exteriores sin JavaScript", async ({ page }) => {
    await abrir(page, "13-adopcion-mascotas");
    const form = await formulario(page);
    const nombre = form.locator('[name="nombre"]');
    for (const valor of ["    ", " Ana "]) {
      await nombre.fill(valor);
      await expect(form.locator('[name="nombre"]:invalid')).toHaveCount(1);
    }
    await nombre.fill(" Inés ");
    await expect(form.locator('[name="nombre"]:valid')).toHaveCount(1);
  });

  test("13 · HTML exige correo, código de cinco dígitos, edad entera de 18 a 99 y mascota", async ({ page }) => {
    await abrir(page, "13-adopcion-mascotas");
    const form = await formulario(page);
    const campo = nombre => form.locator(`[name="${nombre}"]`);
    await campo("nombre").fill("Laura");
    await comprobarCampoNativo(campo("email"), { invalidos: ["", "laura"], validos: ["laura@centro.es"] });
    await comprobarCampoNativo(campo("codigoPostal"), { invalidos: ["", "1501", "15A01"], validos: ["01501"] });
    await comprobarCampoNativo(campo("edad"), { invalidos: ["", "17", "18.5", "100"], validos: ["18", "99"] });
    await expect(form.locator('[name="mascota"]:invalid')).toHaveCount(1);
    const url = page.url();
    await form.locator('[type="submit"]').click();
    await expect(page).toHaveURL(url);
    await campo("mascota").selectOption("Gato");
    await expect(page.locator("form:valid")).toHaveCount(1);
  });
});

test("13 · Rechaza solicitudes inválidas y conserva el cero inicial y todas las condiciones", async ({ page }) => {
  await abrir(page, "13-adopcion-mascotas");
  const form = await formulario(page);
  const envios = await observarEnvios(page);
  const campo = nombre => form.locator(`[name="${nombre}"]`);
  const enviar = form.locator('[type="submit"]');
  await campo("nombre").fill("Laura");
  await campo("email").fill("laura@centro.es");
  await campo("codigoPostal").fill("01501");
  await campo("edad").fill("18");
  await enviar.click();
  expect(await envios()).toEqual([]);
  await campo("mascota").selectOption("Gato");
  for (const [nombre, invalido, valido] of [
    ["nombre", "    ", "Laura"], ["codigoPostal", "15A01", "01501"],
    ["email", "laura", "laura@centro.es"], ["edad", "17", "18"]
  ]) {
    await campo(nombre).fill(invalido);
    await enviar.click();
    expect(await envios()).toEqual([]);
    await campo(nombre).fill(valido);
  }
  const condiciones = ["Vivienda con terraza o jardín", "He tenido mascotas antes"];
  for (const valor of condiciones) await form.locator(`[name="condiciones"][value="${valor}"]`).check();
  await enviar.click();
  const solicitud = { nombre: "Laura", email: "laura@centro.es", codigoPostal: "01501", edad: 18, mascota: "Gato" };
  expect(await envios()).toEqual([{ ...solicitud, condiciones }]);
  for (const valor of condiciones) await form.locator(`[name="condiciones"][value="${valor}"]`).uncheck();
  await enviar.click();
  expect(await envios()).toEqual([{ ...solicitud, condiciones }, { ...solicitud, condiciones: [] }]);
  await campo("nombre").fill("    ");
  await form.locator('[type="reset"]').click();
  await expect(campo("nombre")).toHaveValue("");
  await expect(campo("mascota")).toHaveValue("");
  expect(await campo("nombre").evaluate(input => input.validity.customError)).toBe(false);
});
