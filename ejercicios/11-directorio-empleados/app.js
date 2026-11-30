"use strict";

/*
 * DIRECTORIO DE EMPLEADOS — 10 TODOs, sin soluciones ocultas ni dependencias.
 * Lee en orden: teoría → objetivo → pista → comprobación.
 * Los valores provisionales ('', null, etc.) solo permiten cargar el archivo sin errores.
 * Sustitúyelos al resolver cada paso: NO son implementaciones correctas.
 *
 * Bloque 1: Creación de nodos y componentes (01–04).
 * Bloque 2: Estado de la interfaz y utilidades (05–07).
 * Bloque 3: Eliminación y sincronización (08).
 * Bloque 4: Validación y flujo de envío (09–10).
 *
 * Abre index.html y las herramientas de desarrollo del navegador.
 */

// Selectores del DOM preparados: usa estas referencias directamente en los TODOs.
const formulario = document.querySelector("#formulario-empleado");
const campoNombre = document.querySelector("#nombre");
const campoPuesto = document.querySelector("#puesto");
const lista = document.querySelector("#lista-empleados");
const listaVacia = document.querySelector("#lista-vacia");
const estado = document.querySelector("#estado");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#guardar");
const RUTA_AVATAR = "recursos/avatar.svg";

// null significa «modo alta». Durante una edición almacenará la tarjeta elegida.
let tarjetaEnEdicion = null;

// =============================================================================
// BLOQUE 1: CREACIÓN DE NODOS Y COMPONENTES (TODOs 01–04)
// =============================================================================

function crearBoton(texto, alPulsar) {
  // TODO 01 — Crear botones con tipo y listener seguros.
  // TEORÍA: document.createElement("button") crea un botón; type="button" evita
  // que actúe como submit involuntario dentro de un <form>; addEventListener registra
  // la función callback que responderá al evento click.
  // OBJETIVO: asigna type="button", ponle `texto` en textContent y asocia la
  // función `alPulsar` al evento "click". Devuelve el nodo botón creado.
  // PISTA: pasa `alPulsar` directamente sin paréntesis para que se ejecute al pulsar,
  // no mientras se crea el botón.
  // COMPRUEBA: crearBoton("Test", () => {}).type devuelve "button".
  const boton = document.createElement("button");
  return boton;
}

function crearTarjeta() {
  // Este contenedor <li> representa la tarjeta del empleado.
  const nodo = document.createElement("li");
  nodo.className = "tarjeta";

  // TODO 02 — Crear nodos de texto y empaquetar referencias.
  // TEORÍA: createElement crea nodos en memoria; textContent asigna texto de forma
  // segura sin interpretar HTML (previniendo inyecciones XSS); append() añade nodos hijos.
  // OBJETIVO: sustituye los dos null creando un elemento <strong> para el nombre
  // y un elemento <span> para el puesto. Empaquétalos en el objeto `tarjeta`.
  // PISTA: no asignes texto aquí; conserva las referencias para actualizarlas en el envío.
  // COMPRUEBA: crearTarjeta().nodoNombre instanceof HTMLElement devuelve true.
  const nodoNombre = null;
  const nodoPuesto = null;
  const tarjeta = { nodo, nodoNombre, nodoPuesto };

  // TODO 03 — Crear y colocar la imagen del avatar.
  // TEORÍA: los elementos <img> cargan recursos mediante src; alt="" se utiliza cuando
  // la imagen es puramente decorativa (el nombre ya es accesible); prepend() inserta
  // un nodo al inicio de los hijos del contenedor.
  // OBJETIVO: crea un <img> con createElement. Asigna RUTA_AVATAR a su src, la clase
  // "avatar" a su className y deja alt como "". Insértalo al principio de `nodo` con prepend().
  // COMPRUEBA: crearTarjeta().nodo.firstElementChild.tagName devuelve "IMG".

  // TODO 04 — Crear botones de acción con closures y añadirlos a la tarjeta.
  // TEORÍA: pasar () => funcion(tarjeta) como callback crea una clausura (closure)
  // que retiene la referencia a la tarjeta concreta a la que pertenece el botón.
  // OBJETIVO: usa crearBoton para crear «Editar» con () => empezarEdicion(tarjeta)
  // y «Eliminar» con () => eliminarTarjeta(tarjeta). Añade nodoNombre, nodoPuesto,
  // el botón editar y el botón eliminar a `nodo` con append().
  // PISTA: el orden dentro de append debe ser: nodoNombre, nodoPuesto, editar, eliminar.
  // COMPRUEBA: crearTarjeta().nodo.querySelectorAll("button").length devuelve 2.

  return tarjeta;
}

// =============================================================================
// BLOQUE 2: ESTADO DE LA INTERFAZ Y UTILIDADES (TODOs 05–07)
// =============================================================================

function actualizarListaVacia() {
  // TODO 05 — Mostrar u ocultar el mensaje de lista vacía.
  // TEORÍA: la propiedad booleana `hidden` oculta o muestra un elemento en el DOM;
  // lista.children.length devuelve cuántas tarjetas existen en el contenedor <ul>.
  // OBJETIVO: pon listaVacia.hidden a true si hay elementos en lista (> 0);
  // ponlo a false si la lista no contiene tarjetas (=== 0).
  // COMPRUEBA: al añadir la primera tarjeta, el mensaje "Todavía no hay empleados" desaparece.
}

function volverAAlta() {
  // TODO 06 — Resetear el formulario al modo alta.
  // TEORÍA: formulario.reset() limpia los valores de los controles; restablecer
  // la variable de estado `tarjetaEnEdicion = null` indica que finalizó la edición.
  // OBJETIVO: pon tarjetaEnEdicion a null, reinicia el formulario con reset(),
  // cambia tituloFormulario.textContent a "Añadir empleado", botonGuardar.textContent
  // a "Añadir" y borra el aviso en estado.textContent ("").
  // COMPRUEBA: tras llamar a volverAAlta(), tarjetaEnEdicion es null y el botón dice "Añadir".
}

function empezarEdicion(tarjeta) {
  // TODO 07 — Cargar datos en el formulario y activar modo edición.
  // TEORÍA: volcar el textContent de los nodos en la propiedad value de los <input>
  // permite editar datos existentes; cambiar los textos del formulario comunica el modo actual.
  // OBJETIVO: guarda `tarjeta` en `tarjetaEnEdicion`. Copia el textContent de
  // tarjeta.nodoNombre y tarjeta.nodoPuesto a los value de campoNombre y campoPuesto.
  // Cambia tituloFormulario.textContent a "Editar empleado", botonGuardar.textContent a
  // "Guardar cambios", limpia estado.textContent ("") y enfoca campoNombre.
  // PISTA: utiliza campoNombre.focus() para dirigir el cursor del usuario.
  // COMPRUEBA: pulsar "Editar" rellena los inputs y cambia el botón a "Guardar cambios".
}

// =============================================================================
// BLOQUE 3: ELIMINACIÓN Y SINCRONIZACIÓN (TODO 08)
// =============================================================================

function eliminarTarjeta(tarjeta) {
  // TODO 08 — Eliminar nodo del DOM y sincronizar el estado.
  // TEORÍA: el método nodo.remove() extrae el elemento del árbol DOM; si se elimina
  // la tarjeta que actualmente se estaba editando (comparación estricta ===), el formulario
  // debe cancelar la edición pendiente.
  // OBJETIVO: invoca remove() sobre tarjeta.nodo. Llama a actualizarListaVacia().
  // Si tarjetaEnEdicion === tarjeta, llama a volverAAlta(). Devuelve el foco con campoNombre.focus().
  // COMPRUEBA: borrar la última tarjeta hace reaparecer el aviso de lista vacía.
}

// =============================================================================
// BLOQUE 4: VALIDACIÓN Y FLUJO DE ENVÍO (TODOs 09–10)
// =============================================================================

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // TODO 09 — Validar entradas sin espacios innecesarios.
  // TEORÍA: trim() elimina espacios en blanco en ambos extremos de un string;
  // !cadena evalúa a true si está vacía (""); return interrumpe la ejecución del listener.
  // OBJETIVO: lee campoNombre.value y campoPuesto.value aplicando trim().
  // Si falta el nombre O el puesto, muestra "Introduce un nombre y un puesto." en
  // estado.textContent y ejecuta un return para no continuar.
  // COMPRUEBA: enviar solo espacios en nombre o puesto muestra el aviso y no crea tarjetas.
  const nombre = "";
  const puesto = "";

  // TODO 10 — Alta o edición en la lista.
  // TEORÍA: el operador nullish coalescing (tarjetaEnEdicion ?? crearTarjeta())
  // reutiliza la tarjeta en edición o genera una nueva si es null.
  // OBJETIVO: obtén la tarjeta correspondiente. Actualiza su nodoNombre.textContent
  // con `nombre` y nodoPuesto.textContent con `puesto`.
  // Si NO estábamos editando (!tarjetaEnEdicion), añade tarjeta.nodo a `lista` con
  // append() y llama a actualizarListaVacia().
  // Finalmente, llama a volverAAlta() y pon el foco en campoNombre con campoNombre.focus().
  // COMPRUEBA: añadir a "Ana" y "Leo" crea dos tarjetas; editar a Ana actualiza su
  // información sin duplicar tarjetas ni alterar el avatar.
});

/*
 * AUTOCOMPROBACIÓN OPCIONAL
 * Ejecuta comprobarEjercicio() en la consola del navegador tras completar los TODOs.
 * Estos asserts verifican la creación de nodos y la estructura esperada.
 */
function comprobarEjercicio() {
  console.assert(typeof crearBoton === "function", "01: crearBoton debe estar definida");
  const btn = crearBoton("Prueba", () => {});
  console.assert(btn instanceof HTMLButtonElement, "01: crearBoton debe devolver un HTMLButtonElement");
  console.assert(btn.type === "button", "01: el botón debe tener type='button'");
  console.assert(btn.textContent === "Prueba", "01: el texto del botón no coincide");

  console.assert(typeof crearTarjeta === "function", "02: crearTarjeta debe estar definida");
  const t = crearTarjeta();
  console.assert(t?.nodo instanceof HTMLLIElement, "02: nodo debe ser un <li>");
  console.assert(t?.nodoNombre instanceof HTMLElement, "02: nodoNombre debe ser un elemento HTMLElement");
  console.assert(t?.nodoPuesto instanceof HTMLElement, "02: nodoPuesto debe ser un elemento HTMLElement");

  const img = t?.nodo?.querySelector("img.avatar");
  console.assert(img !== null, "03: debe crearse un img con clase 'avatar'");
  console.assert(img?.getAttribute("alt") === "", "03: el alt de la imagen debe ser ''");

  const botones = t?.nodo?.querySelectorAll("button");
  console.assert(botones?.length === 2, "04: la tarjeta debe contener 2 botones (Editar y Eliminar)");

  console.info("Fin de las comprobaciones. Revisa los mensajes 'Assertion failed' y los casos visuales del README.");
}
