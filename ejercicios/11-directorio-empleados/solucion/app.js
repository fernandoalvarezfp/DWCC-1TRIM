"use strict";

const formulario = document.querySelector("#formulario-empleado");
const campoNombre = document.querySelector("#nombre");
const campoPuesto = document.querySelector("#puesto");
const lista = document.querySelector("#lista-empleados");
const listaVacia = document.querySelector("#lista-vacia");
const estado = document.querySelector("#estado");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#guardar");
const RUTA_AVATAR = "../recursos/avatar.svg";

// null significa «modo alta». Durante una edición almacenará la tarjeta elegida.
let tarjetaEnEdicion = null;

function crearBoton(texto, alPulsar) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = texto;
  boton.addEventListener("click", alPulsar);
  return boton;
}

function crearTarjeta() {
  const nodo = document.createElement("li");
  nodo.className = "tarjeta";

  const nodoNombre = document.createElement("strong");
  const nodoPuesto = document.createElement("span");

  const avatar = document.createElement("img");
  avatar.className = "avatar";
  avatar.src = RUTA_AVATAR;
  avatar.alt = "";

  const tarjeta = { nodo, nodoNombre, nodoPuesto };

  const editar = crearBoton("Editar", () => empezarEdicion(tarjeta));
  const eliminar = crearBoton("Eliminar", () => eliminarTarjeta(tarjeta));

  nodo.append(nodoNombre, nodoPuesto, editar, eliminar);
  nodo.prepend(avatar);

  return tarjeta;
}

function actualizarListaVacia() {
  listaVacia.hidden = lista.children.length > 0;
}

function volverAAlta() {
  tarjetaEnEdicion = null;
  formulario.reset();
  tituloFormulario.textContent = "Añadir empleado";
  botonGuardar.textContent = "Añadir";
  estado.textContent = "";
}

function empezarEdicion(tarjeta) {
  tarjetaEnEdicion = tarjeta;
  campoNombre.value = tarjeta.nodoNombre.textContent;
  campoPuesto.value = tarjeta.nodoPuesto.textContent;
  tituloFormulario.textContent = "Editar empleado";
  botonGuardar.textContent = "Guardar cambios";
  estado.textContent = "";
  campoNombre.focus();
}

function eliminarTarjeta(tarjeta) {
  tarjeta.nodo.remove();
  actualizarListaVacia();
  if (tarjetaEnEdicion === tarjeta) {
    volverAAlta();
  }
  campoNombre.focus();
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = campoNombre.value.trim();
  const puesto = campoPuesto.value.trim();

  if (!nombre || !puesto) {
    estado.textContent = "Introduce un nombre y un puesto.";
    return;
  }

  const tarjeta = tarjetaEnEdicion ?? crearTarjeta();
  tarjeta.nodoNombre.textContent = nombre;
  tarjeta.nodoPuesto.textContent = puesto;

  if (!tarjetaEnEdicion) {
    lista.append(tarjeta.nodo);
    actualizarListaVacia();
  }

  volverAAlta();
  campoNombre.focus();
});
