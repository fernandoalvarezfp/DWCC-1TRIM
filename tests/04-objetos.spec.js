const { test, expect } = require("@playwright/test");
const { cargar } = require("./apoyo");

test("04 · La copia pública conserva los datos permitidos y cambia de aula", () => {
  const taller = cargar("04-objetos");
  for (const aula of ["B2", "C3", "C3"]) {
    expect(taller.resolver({ aula })).toEqual({
      id: 17, titulo: "El navegador por dentro", ubicacion: { aula, estante: 3 },
      etiquetas: ["web", "préstamo"]
    });
  }
});

test("04 · Editar las etiquetas o la ubicación de la copia no cambia el original", () => {
  const taller = cargar("04-objetos");
  const antes = taller.leer("JSON.stringify(original)");
  const copia = taller.resolver({ aula: "B2" });
  expect(copia, "Devuelve la nueva ficha con return.").toBeDefined();
  copia.etiquetas.push("revisada");
  copia.ubicacion.estante = 9;
  expect(taller.leer("JSON.stringify(original)")).toBe(antes);
});
