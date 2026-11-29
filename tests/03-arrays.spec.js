const { test, expect } = require("@playwright/test");
const { cargar } = require("./apoyo");

for (const [zona, paradas, paquetes] of [
  ["Norte", ["Colegio", "Mercado"], 5], ["Sur", ["Estación"], 4], ["Oeste", [], 0]
]) {
  test(`03 · Ruta de la zona ${zona}`, () => {
    const taller = cargar("03-arrays");
    const antes = taller.leer("JSON.stringify(envios)");
    expect(taller.resolver({ zona })).toEqual({ paradas, paquetes });
    expect(taller.leer("JSON.stringify(envios)"), "La ruta no modifica los envíos de partida.").toBe(antes);
  });
}
