"use strict";

// Solución de referencia: los números corresponden a los TODOs del alumno.
// Las funciones de datos se pueden probar por separado desde la consola.
const librosIniciales = [
  {
    id: "1",
    titulo: "  JavaScript desde cero  ",
    autor: "Ana López",
    precio: 20,
    disponible: true,
    etiquetas: "javascript, fundamentos, web",
    detalles: { idioma: "español" },
  },
  {
    id: "2",
    titulo: "CSS moderno",
    autor: "Luis Pérez",
    precio: 25,
    disponible: false,
    etiquetas: "css, diseño, web",
  },
  {
    id: "3",
    titulo: "DOM en acción",
    autor: "Marta Ruiz",
    precio: 15,
    disponible: true,
    etiquetas: "javascript, dom, web",
  },
  {
    id: "4",
    titulo: "JavaScript avanzado",
    autor: "Ana López",
    precio: 30,
    disponible: true,
    etiquetas: "javascript, avanzado",
  },
];

// 01: nuevo array; todavía comparte los objetos hasta normalizarlos al iniciar.
let libros = [...librosIniciales];

let siguienteIdLocal = 1;
function crearIdLibro() {
  return globalThis.crypto?.randomUUID?.() ?? `local-${siguienteIdLocal++}`;
}

function leerCampo(libro, campo) {
  // 02: libro.campo buscaría literalmente la propiedad "campo".
  return libro[campo];
}

function normalizarLibro(libro) {
  // 03: el alias permite distinguir el dato recibido del resultado limpio.
  const { titulo: tituloOriginal, autor, etiquetas, editorial = "Desconocida" } = libro;
  const titulo = tituloOriginal.trim();
  const autorLimpio = autor.trim();

  // 04: transformar un string no modifica el original.
  const slug = titulo.toLowerCase().replaceAll(" ", "-");

  // 05: map transforma cada etiqueta; filter elimina las vacías.
  const etiquetasLimpias = etiquetas
    .split(",")
    .map((etiqueta) => etiqueta.trim().toLowerCase())
    .filter((etiqueta) => etiqueta !== "");

  // 06: las propiedades posteriores a spread sobrescriben las anteriores.
  return { ...libro, titulo, autor: autorLimpio, etiquetas: etiquetasLimpias, slug, editorial };
}

function prepararLibros(datos) {
  // 07: cada callback devuelve otro objeto, además del nuevo array de map.
  return datos.map(normalizarLibro);
}

function resumirTitulo(titulo, limite = 24) {
  // 08: fin es exclusivo; el carácter de puntos suspensivos es adicional.
  return titulo.length > limite ? `${titulo.slice(0, limite)}…` : titulo;
}

function obtenerIniciales(autor) {
  // 09: eliminar palabras vacías evita pedir la inicial de un string vacío.
  return autor.trim().split(" ")
    .filter((palabra) => palabra !== "")
    .map((palabra) => palabra.at(0).toUpperCase())
    .join("");
}

function analizarTexto(texto) {
  // 10: normalizar una vez evita repetir trabajo en cada comprobación.
  const limpio = texto.trim().toLowerCase();
  return {
    empiezaPorJS: limpio.startsWith("javascript"),
    terminaEnPDF: limpio.endsWith(".pdf"),
    posicionDOM: limpio.indexOf("dom"),
  };
}

function quitarId(libro) {
  // 11: rest recoge el resto, sin borrar propiedades del objeto recibido.
  const { id, ...resto } = libro;
  return resto;
}

function inspeccionarObjeto(libro) {
  // 12: comprobar la existencia no es lo mismo que comprobar un valor truthy.
  return {
    claves: Object.keys(libro),
    valores: Object.values(libro),
    entradas: Object.entries(libro),
    tienePrecio: Object.hasOwn(libro, "precio"),
  };
}

function obtenerIdioma(libro) {
  // 13: se conserva ""; solo null y undefined activan la alternativa.
  return libro.detalles?.idioma ?? "Sin especificar";
}

function explorarCopia(libro) {
  // 14: compartir detalles es intencionado en esta demostración superficial.
  const copia = { ...libro };
  return {
    copia,
    esOtroObjeto: copia !== libro,
    comparteDetalles: copia.detalles === libro.detalles,
  };
}

function cambiarPrecio(datos, id, nuevoPrecio) {
  // 15: esta función recibe un número; no convierte strings silenciosamente.
  if (!Number.isFinite(nuevoPrecio) || nuevoPrecio < 0) return datos;
  return datos.map((libro) => libro.id === id ? { ...libro, precio: nuevoPrecio } : libro);
}

function buscarPorId(datos, id) {
  // 16: si no hay coincidencia, find devuelve undefined.
  return datos.find((libro) => libro.id === id);
}

function comprobarDisponibilidad(datos) {
  // 17: en [] no hay ningún disponible, pero tampoco existe un contraejemplo de every.
  return {
    hayDisponibles: datos.some((libro) => libro.disponible),
    todosDisponibles: datos.every((libro) => libro.disponible),
  };
}

function ordenarLibros(datos, orden) {
  // 18: toSorted no cambia datos; comparar números requiere una resta.
  if (orden === "precio-asc") return datos.toSorted((a, b) => a.precio - b.precio);
  if (orden === "titulo-asc") return datos.toSorted((a, b) => a.titulo.localeCompare(b.titulo, "es"));
  return datos;
}

function filtrarLibros(datos, filtros) {
  // 19: distinguir vacío de cero antes de convertir el límite.
  const { busqueda, soloDisponibles, precioMaximo } = filtros;
  const consulta = busqueda.trim().toLowerCase();
  const limiteTexto = precioMaximo.trim();
  const limite = limiteTexto === "" ? Infinity : Number(limiteTexto);
  if (limiteTexto !== "" && (!Number.isFinite(limite) || limite < 0)) return [];

  return datos.filter((libro) => {
    const coincideTexto = libro.titulo.toLowerCase().includes(consulta)
      || libro.autor.toLowerCase().includes(consulta);
    const coincideDisponibilidad = !soloDisponibles || libro.disponible;
    return coincideTexto && coincideDisponibilidad && libro.precio <= limite;
  });
}

function calcularResumen(datos) {
  // 20: el 0 inicial hace que reduce también funcione con un array vacío.
  const total = datos.reduce((acumulado, libro) => acumulado + libro.precio, 0);
  const cantidad = datos.length;
  return { cantidad, total, media: cantidad === 0 ? 0 : total / cantidad };
}

const elementos = {};

function conectarDOM() {
  // 21: las referencias se buscan una sola vez, después de cargar el HTML.
  elementos.formulario = document.querySelector("#formulario-libro");
  elementos.busqueda = document.querySelector("#busqueda");
  elementos.precioMaximo = document.querySelector("#precio-maximo");
  elementos.soloDisponibles = document.querySelector("#solo-disponibles");
  elementos.orden = document.querySelector("#orden");
  elementos.catalogo = document.querySelector("#catalogo");
  elementos.resumen = document.querySelector("#resumen");
  elementos.sinResultados = document.querySelector("#sin-resultados");
  elementos.mensaje = document.querySelector("#mensaje-formulario");
}

function crearTarjeta(libro) {
  // 22: crear nodos, no interpretar el texto del usuario como HTML.
  const { id, titulo, autor, precio, disponible, etiquetas, editorial, slug } = libro;
  const tarjeta = document.createElement("li");
  tarjeta.classList.add("tarjeta");
  const encabezado = document.createElement("h3");
  const autoria = document.createElement("p");
  const importe = document.createElement("p");
  const edicion = document.createElement("p");
  const estado = document.createElement("p");
  const temas = document.createElement("p");
  const detalle = document.createElement("p");
  const eliminar = document.createElement("button");

  // 23: title permite consultar el título completo cuando está abreviado.
  encabezado.textContent = resumirTitulo(titulo);
  encabezado.title = titulo;
  autoria.textContent = `${autor} (${obtenerIniciales(autor)})`;
  importe.textContent = `${precio.toFixed(2)} €`;
  edicion.textContent = `Editorial: ${editorial} · Idioma: ${obtenerIdioma(libro)}`;
  estado.textContent = disponible ? "Disponible" : "No disponible";
  temas.textContent = `Etiquetas: ${etiquetas.join(" · ")}`;
  detalle.textContent = `Slug: ${slug} · ${titulo.length} caracteres`;
  eliminar.textContent = "Eliminar";
  eliminar.type = "button";
  eliminar.dataset.id = id;
  eliminar.setAttribute("aria-label", `Eliminar ${titulo}`);
  tarjeta.append(encabezado, autoria, importe, edicion, estado, temas, detalle, eliminar);
  return tarjeta;
}

function renderizarLibros(datos) {
  // 24: reemplazar, no acumular tarjetas de renders anteriores.
  elementos.catalogo.replaceChildren(...datos.map(crearTarjeta));
  elementos.sinResultados.hidden = datos.length !== 0;
  elementos.catalogo.classList.toggle("sin-libros", datos.length === 0);
}

function renderizarResumen(datos) {
  // 25: toFixed es solo presentación; total y media siguen siendo números.
  const { cantidad, total, media } = calcularResumen(datos);
  elementos.resumen.textContent = `${cantidad} libros · Total: ${total.toFixed(2)} € · Media: ${media.toFixed(2)} €`;
}

function actualizarVista() {
  // 26: partir siempre del estado completo permite deshacer cualquier filtro.
  // Un signo «-» suelto y un campo borrado exponen el mismo value: "".
  if (elementos.precioMaximo.validity.badInput) {
    renderizarLibros([]);
    elementos.resumen.textContent = "Completa el precio máximo o borra el campo.";
    return;
  }
  const filtros = {
    busqueda: elementos.busqueda.value,
    soloDisponibles: elementos.soloDisponibles.checked,
    precioMaximo: elementos.precioMaximo.value,
  };
  const visibles = ordenarLibros(filtrarLibros(libros, filtros), elementos.orden.value);
  renderizarLibros(visibles);
  renderizarResumen(visibles);
}

function leerFormulario(formulario) {
  // 27: value es string; checked es booleano.
  return {
    titulo: formulario.elements.namedItem("titulo").value,
    autor: formulario.elements.namedItem("autor").value,
    precio: formulario.elements.namedItem("precio").value,
    etiquetas: formulario.elements.namedItem("etiquetas").value,
    disponible: formulario.elements.namedItem("disponible").checked,
  };
}

function validarLibro(datos) {
  // 28: validar el vacío antes de convertir evita aceptar Number("") === 0.
  if (datos.titulo.trim() === "") return "Escribe un título.";
  if (datos.autor.trim() === "") return "Escribe un autor.";
  if (datos.precio.trim() === "") return "Escribe un precio.";
  const precio = Number(datos.precio);
  if (!Number.isFinite(precio) || precio < 0) return "El precio debe ser un número finito mayor o igual que cero.";
  return "";
}

function registrarEventos() {
  // 29: pasar la función, no ejecutarla al registrar el listener.
  elementos.busqueda.addEventListener("input", actualizarVista);
  elementos.precioMaximo.addEventListener("input", actualizarVista);
  elementos.soloDisponibles.addEventListener("change", actualizarVista);
  elementos.orden.addEventListener("change", actualizarVista);
  elementos.catalogo.addEventListener("click", manejarClickCatalogo);
  elementos.formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    manejarEnvio(evento);
  });
}

function manejarEnvio(evento) {
  // 30: ante un error no se modifica el estado ni se limpia el formulario.
  const formulario = evento.currentTarget;
  const datos = leerFormulario(formulario);
  const error = validarLibro(datos);
  if (error !== "") {
    elementos.mensaje.textContent = error;
    return;
  }
  const nuevo = normalizarLibro({ ...datos, id: crearIdLibro(), precio: Number(datos.precio) });
  libros = [...libros, nuevo];
  formulario.reset();
  elementos.mensaje.textContent = "Libro añadido. Si no lo ves, revisa los filtros activos.";
  actualizarVista();
}

function manejarClickCatalogo(evento) {
  // 31: el listener del contenedor también recibe clicks de futuras tarjetas.
  const boton = evento.target.closest("button[data-id]");
  if (!boton || !evento.currentTarget.contains(boton)) return;
  const { id } = boton.dataset;
  libros = libros.filter((libro) => libro.id !== id);
  actualizarVista();
}

function iniciar() {
  // 32: normalizar una vez; no registrar eventos durante el render.
  conectarDOM();
  libros = prepararLibros(libros);
  registrarEventos();
  actualizarVista();
}

iniciar();
