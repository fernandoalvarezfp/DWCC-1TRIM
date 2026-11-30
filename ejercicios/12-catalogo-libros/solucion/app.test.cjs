// Ejecutar: node --test solucion/app.test.cjs
// Sin dependencias: el DOM mínimo de estas pruebas NO sustituye a un navegador.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { randomUUID } = require("node:crypto");
const vm = require("node:vm");

class Nodo {
  constructor(etiqueta = "div") {
    this.tagName = etiqueta.toUpperCase();
    this.children = [];
    this.parentNode = null;
    this.dataset = {};
    this.value = "";
    this.checked = false;
    this.hidden = false;
    this.listeners = {};
    this.atributos = {};
    this.clases = new Set();
    this.classList = {
      add: (clase) => this.clases.add(clase),
      toggle: (clase, activar) => activar ? this.clases.add(clase) : this.clases.delete(clase),
    };
    this._texto = "";
  }
  set textContent(texto) { this.replaceChildren(); this._texto = String(texto); }
  get textContent() { return this._texto + this.children.map((nodo) => nodo.textContent).join(""); }
  set innerHTML(valor) { throw new Error("No se debe interpretar HTML de usuarios"); }
  append(...nodos) {
    for (const nodo of nodos) { nodo.parentNode = this; this.children.push(nodo); }
  }
  replaceChildren(...nodos) {
    for (const nodo of this.children) nodo.parentNode = null;
    this.children = [];
    this._texto = "";
    this.append(...nodos);
  }
  setAttribute(nombre, valor) { this.atributos[nombre] = valor; }
  addEventListener(tipo, funcion) { (this.listeners[tipo] ??= []).push(funcion); }
  emitir(tipo, target = this) {
    const evento = { target, currentTarget: this, cancelado: false, preventDefault() { this.cancelado = true; } };
    for (const funcion of this.listeners[tipo] ?? []) funcion(evento);
    return evento;
  }
  contains(otro) {
    for (let nodo = otro; nodo; nodo = nodo.parentNode) if (nodo === this) return true;
    return false;
  }
  closest(selector) {
    assert.equal(selector, "button[data-id]");
    for (let nodo = this; nodo; nodo = nodo.parentNode) {
      if (nodo.tagName === "BUTTON" && nodo.dataset.id !== undefined) return nodo;
    }
    return null;
  }
}

function cargar() {
  const ids = ["formulario-libro", "busqueda", "precio-maximo", "solo-disponibles", "orden", "catalogo", "resumen", "sin-resultados", "mensaje-formulario", "titulo", "autor", "precio", "etiquetas", "disponible"];
  const nodos = Object.fromEntries(ids.map((id) => [id, new Nodo()]));
  nodos["precio-maximo"].validity = { badInput: false };
  nodos.orden.value = "original";
  nodos.disponible.checked = true;
  const formulario = nodos["formulario-libro"];
  formulario.elements = { namedItem: (nombre) => nodos[nombre] };
  formulario.reset = () => {
    for (const nombre of ["titulo", "autor", "precio", "etiquetas"]) nodos[nombre].value = "";
    nodos.disponible.checked = true;
  };
  const contexto = vm.createContext({
    console,
    crypto: { randomUUID },
    document: { querySelector: (selector) => nodos[selector.slice(1)] ?? null, createElement: (tag) => new Nodo(tag) },
  });
  vm.runInContext(readFileSync(join(__dirname, "app.js"), "utf8"), contexto);
  const evaluar = (codigo) => vm.runInContext(codigo, contexto);
  const dato = (codigo) => JSON.parse(JSON.stringify(evaluar(codigo)));
  return { nodos, evaluar, dato };
}

function rellenar(nodos, valores = {}) {
  const datos = { titulo: "Libro nuevo", autor: "Autora nueva", precio: "0", etiquetas: " JS, , DOM ", ...valores };
  for (const [campo, valor] of Object.entries(datos)) nodos[campo].value = valor;
}

test("01–07: normaliza sin modificar los datos iniciales", () => {
  const { evaluar, dato } = cargar();
  assert.equal(evaluar('leerCampo(librosIniciales[0], "precio")'), 20);
  assert.equal(evaluar('libros !== librosIniciales && libros[0] !== librosIniciales[0]'), true);
  assert.equal(evaluar('librosIniciales[0].titulo'), "  JavaScript desde cero  ");
  assert.equal(evaluar('libros[0].titulo'), "JavaScript desde cero");
  assert.equal(evaluar('libros[0].slug'), "javascript-desde-cero");
  assert.equal(evaluar('libros[0].editorial'), "Desconocida");
  assert.deepEqual(dato('normalizarLibro({ ...librosIniciales[0], etiquetas: " JS, , DOM " }).etiquetas'), ["js", "dom"]);
  assert.equal(evaluar('normalizarLibro({ ...librosIniciales[0], editorial: null }).editorial'), null);
});

test("08–10: strings cortos, vacíos, iniciales y búsquedas", () => {
  const { evaluar, dato } = cargar();
  assert.equal(evaluar('resumirTitulo("JavaScript", 4)'), "Java…");
  assert.equal(evaluar('resumirTitulo("DOM", 3)'), "DOM");
  assert.equal(evaluar('obtenerIniciales("  ana   lópez  ")'), "AL");
  assert.equal(evaluar('obtenerIniciales("")'), "");
  assert.deepEqual(dato('analizarTexto(" JavaScript DOM.pdf ")'), { empiezaPorJS: true, terminaEnPDF: true, posicionDOM: 11 });
  assert.deepEqual(dato('analizarTexto("CSS")'), { empiezaPorJS: false, terminaEnPDF: false, posicionDOM: -1 });
});

test("11–14: rest, introspección, nullish y referencias superficiales", () => {
  const { evaluar, dato } = cargar();
  assert.deepEqual(dato('quitarId({ id: "1", titulo: "DOM" })'), { titulo: "DOM" });
  assert.equal(evaluar('libros[0].id'), "1");
  assert.deepEqual(dato('inspeccionarObjeto({ precio: 0 })'), { claves: ["precio"], valores: [0], entradas: [["precio", 0]], tienePrecio: true });
  assert.equal(evaluar('inspeccionarObjeto({ precio: undefined }).tienePrecio'), true);
  assert.equal(evaluar('inspeccionarObjeto({}).tienePrecio'), false);
  assert.equal(evaluar('obtenerIdioma({})'), "Sin especificar");
  assert.equal(evaluar('obtenerIdioma({ detalles: null })'), "Sin especificar");
  assert.equal(evaluar('obtenerIdioma({ detalles: { idioma: "" } })'), "");
  assert.equal(evaluar('explorarCopia(librosIniciales[0]).esOtroObjeto && explorarCopia(librosIniciales[0]).comparteDetalles'), true);
});

test("15–17: actualiza sin mutar, encuentra y comprueba disponibilidad", () => {
  const { evaluar, dato } = cargar();
  evaluar('const cambiados = cambiarPrecio(libros, "1", 0)');
  assert.equal(evaluar('cambiados !== libros && cambiados[0] !== libros[0] && cambiados[1] === libros[1]'), true);
  assert.equal(evaluar('cambiados[0].precio'), 0);
  assert.equal(evaluar('libros[0].precio'), 20);
  for (const invalido of ['-1', 'NaN', 'Infinity', '"20"']) {
    assert.equal(evaluar(`cambiarPrecio(libros, "1", ${invalido}) === libros`), true);
  }
  assert.equal(evaluar('buscarPorId(libros, "3").titulo'), "DOM en acción");
  assert.equal(evaluar('buscarPorId(libros, "999")'), undefined);
  assert.deepEqual(dato('comprobarDisponibilidad(libros)'), { hayDisponibles: true, todosDisponibles: false });
  assert.deepEqual(dato('comprobarDisponibilidad([])'), { hayDisponibles: false, todosDisponibles: true });
});

test("18–20: ordena, combina filtros y resume incluidos arrays vacíos", () => {
  const { evaluar, dato } = cargar();
  assert.deepEqual(dato('ordenarLibros(libros, "precio-asc").map(libro => libro.precio)'), [15, 20, 25, 30]);
  assert.deepEqual(dato('ordenarLibros(libros, "titulo-asc").map(libro => libro.id)'), ["2", "3", "4", "1"]);
  assert.deepEqual(dato('libros.map(libro => libro.id)'), ["1", "2", "3", "4"]);
  assert.deepEqual(dato('calcularResumen(libros)'), { cantidad: 4, total: 90, media: 22.5 });
  assert.deepEqual(dato('calcularResumen([])'), { cantidad: 0, total: 0, media: 0 });
  assert.deepEqual(dato('filtrarLibros(libros, { busqueda: " ANA ", soloDisponibles: true, precioMaximo: "25" }).map(libro => libro.id)'), ["1"]);
  for (const limite of ["0", "-1", "Infinity", "hola"]) {
    assert.equal(evaluar(`filtrarLibros(libros, { busqueda: "", soloDisponibles: false, precioMaximo: ${JSON.stringify(limite)} }).length`), 0);
  }
  assert.equal(evaluar('filtrarLibros(libros, { busqueda: "", soloDisponibles: false, precioMaximo: "" }).length'), 4);
});

test("21–26 y 32: pinta el estado inicial y no duplica tarjetas", () => {
  const { nodos, evaluar } = cargar();
  assert.equal(nodos.catalogo.children.length, 4);
  assert.equal(nodos.resumen.textContent, "4 libros · Total: 90.00 € · Media: 22.50 €");
  assert.equal(nodos["sin-resultados"].hidden, true);
  const primera = nodos.catalogo.children[0];
  assert.equal(primera.tagName, "LI");
  assert.equal(primera.children[0].textContent, "JavaScript desde cero");
  assert.match(primera.textContent, /Ana López \(AL\)/);
  assert.match(primera.textContent, /javascript · fundamentos · web/);
  assert.match(primera.textContent, /Idioma: español/);
  assert.equal(primera.children.at(-1).dataset.id, "1");
  evaluar('actualizarVista(); actualizarVista()');
  assert.equal(nodos.catalogo.children.length, 4);
  assert.equal(nodos.catalogo.listeners.click.length, 1);
});

test("26 y 29: los controles filtran, ordenan y muestran el estado vacío", () => {
  const { nodos } = cargar();
  nodos["solo-disponibles"].checked = true;
  nodos["solo-disponibles"].emitir("change");
  assert.match(nodos.resumen.textContent, /3 libros · Total: 65.00/);
  nodos["solo-disponibles"].checked = false;
  nodos["solo-disponibles"].emitir("change");
  nodos.orden.value = "precio-asc";
  nodos.orden.emitir("change");
  assert.equal(nodos.catalogo.children[0].children[0].textContent, "DOM en acción");
  nodos.orden.value = "original";
  nodos.orden.emitir("change");
  assert.equal(nodos.catalogo.children[0].children.at(-1).dataset.id, "1");
  nodos.busqueda.value = " JAVASCRIPT ";
  nodos.busqueda.emitir("input");
  assert.match(nodos.resumen.textContent, /2 libros · Total: 50.00/);
  nodos["precio-maximo"].value = "25";
  nodos["precio-maximo"].emitir("input");
  assert.equal(nodos.catalogo.children.length, 1);
  nodos.busqueda.value = "no-existe";
  nodos.busqueda.emitir("input");
  assert.equal(nodos.catalogo.children.length, 0);
  assert.equal(nodos["sin-resultados"].hidden, false);
  assert.equal(nodos.catalogo.clases.has("sin-libros"), true);
  assert.match(nodos.resumen.textContent, /Total: 0.00 € · Media: 0.00/);
});

test("27–28: valida antes de convertir y admite cero", () => {
  const { evaluar } = cargar();
  for (const precio of ["", "   ", "hola", "Infinity", "-1"]) {
    assert.notEqual(evaluar(`validarLibro({ titulo: "Libro", autor: "Ana", precio: ${JSON.stringify(precio)} })`), "");
  }
  for (const campo of ["titulo", "autor"]) {
    assert.notEqual(evaluar(`validarLibro({ titulo: "Libro", autor: "Ana", precio: "0", ${campo}: "  " })`), "");
  }
  assert.equal(evaluar('validarLibro({ titulo: "Libro", autor: "Ana", precio: "0" })'), "");
});

test("30: conserva el formulario ante error y añade texto sin interpretarlo como HTML", () => {
  const { nodos, evaluar } = cargar();
  rellenar(nodos, { precio: " " });
  const evento = nodos["formulario-libro"].emitir("submit");
  assert.equal(evento.cancelado, true);
  assert.equal(evaluar('libros.length'), 4);
  assert.equal(nodos.titulo.value, "Libro nuevo");
  assert.match(nodos["mensaje-formulario"].textContent, /precio/);
  rellenar(nodos, { titulo: "<img src=x>" });
  nodos["formulario-libro"].emitir("submit");
  assert.equal(evaluar('libros.length'), 5);
  assert.equal(nodos.catalogo.children.at(-1).children[0].textContent, "<img src=x>");
  assert.equal(evaluar('libros.at(-1).precio'), 0);
  assert.equal(evaluar('libros.at(-1).etiquetas.join("|")'), "js|dom");
  assert.match(evaluar('libros.at(-1).id'), /^[0-9a-f-]{36}$/);
  assert.equal(nodos.titulo.value, "");
});

test("30: mantiene filtros activos tras añadir", () => {
  const { nodos, evaluar } = cargar();
  nodos.busqueda.value = "no-existe";
  nodos.busqueda.emitir("input");
  rellenar(nodos);
  nodos["formulario-libro"].emitir("submit");
  assert.equal(evaluar('libros.length'), 5);
  assert.equal(nodos.busqueda.value, "no-existe");
  assert.equal(nodos.catalogo.children.length, 0);
  nodos.busqueda.value = "";
  nodos.busqueda.emitir("input");
  assert.equal(nodos.catalogo.children.length, 5);
});

test("30: sin randomUUID se pueden añadir dos libros con identificadores distintos", () => {
  const { nodos, evaluar } = cargar();
  evaluar('crypto.randomUUID = undefined');
  rellenar(nodos);
  nodos["formulario-libro"].emitir("submit");
  rellenar(nodos);
  nodos["formulario-libro"].emitir("submit");
  assert.equal(evaluar('libros.length'), 6);
  assert.equal(evaluar('new Set(libros.map(libro => libro.id)).size'), 6);
});

test("31: delega en tarjetas nuevas e ignora otros clicks", () => {
  const { nodos, evaluar } = cargar();
  rellenar(nodos);
  nodos["formulario-libro"].emitir("submit");
  const tarjeta = nodos.catalogo.children.at(-1);
  nodos.catalogo.emitir("click", tarjeta.children[0]);
  assert.equal(evaluar('libros.length'), 5);
  const boton = tarjeta.children.at(-1);
  const icono = new Nodo("span");
  boton.append(icono);
  nodos.catalogo.emitir("click", icono);
  assert.equal(evaluar('libros.length'), 4);
  assert.equal(nodos.catalogo.children.length, 4);
  const ajeno = new Nodo("button");
  ajeno.dataset.id = "1";
  nodos.catalogo.emitir("click", ajeno);
  assert.equal(evaluar('libros.length'), 4);
});
