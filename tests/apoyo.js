const { readFileSync } = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const vm = require("node:vm");
const { expect } = require("@playwright/test");

const base = path.resolve(__dirname, "../ejercicios");

// Contexto nuevo por prueba. No hay que exportar funciones ni cambiar el HTML.
function cargar(actividad) {
  const archivo = path.join(base, actividad, "app.js");
  const contexto = vm.createContext({ console });
  vm.runInContext(readFileSync(archivo, "utf8"), contexto, { filename: archivo });
  return {
    resolver(datos) { return contexto.resolver(datos); },
    leer(expresion) { return vm.runInContext(expresion, contexto); }
  };
}

async function abrir(page, actividad) {
  await page.goto(pathToFileURL(path.join(base, actividad, "index.html")).href);
}

async function formulario(page) {
  const form = page.locator("form");
  await expect(form, "Escribe primero el formulario en el index.html de esta actividad.").toHaveCount(1);
  return form;
}

module.exports = { cargar, abrir, formulario };
