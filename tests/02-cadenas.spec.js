const { test, expect } = require("@playwright/test");
const { cargar } = require("./apoyo");

for (const [archivo, esperado] of [
  ["  AULA_NORTE.MP3  ", "aula norte · MP3"], ["UNO_DOS_TRES.WaV", "uno dos tres · WAV"],
  ["SIN.UNO.wav", "sin.uno · WAV"], ["tema.mp3.txt", "Formato no admitido"],
  ["___.wav", "Falta el título"], [".mp3", "Falta el título"]
]) {
  test(`02 · Etiquetar ${JSON.stringify(archivo)}`, () => {
    expect(cargar("02-cadenas").resolver({ archivo })).toBe(esperado);
  });
}
