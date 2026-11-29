const { test, expect } = require("@playwright/test");
const { cargar } = require("./apoyo");

for (const [entrada, esperado] of [
  ["0", 0], ["10", 100], ["11", 106], ["12", 112], [" 20 ", 160],
  ["   ", "Falta la cantidad"], ["-1", "Cantidad no válida"],
  ["2.5", "Cantidad no válida"], ["dos", "Cantidad no válida"]
]) {
  test(`01 · Copias ${JSON.stringify(entrada)} → ${esperado}`, () => {
    expect(cargar("01-fundamentos").resolver({ copias: entrada })).toBe(esperado);
  });
}
