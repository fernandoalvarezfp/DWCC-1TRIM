## Registro y retirada de manejadores

Un **evento** es un aviso de que algo ha ocurrido en el navegador. Un **manejador** es la función que debe ejecutarse cuando un elemento recibe ese aviso. Registrar el manejador conecta el aviso con la respuesta; no ejecuta la respuesta en ese instante. Para retirarlo más tarde necesitas conservar su referencia.

### Del enunciado al manejador

«Al pulsar el botón, aumenta el contador». Antes de programar, identifica **dónde escuchar** (el botón), **qué evento esperar** (`click`), **qué dato cambiar** (un número) y **dónde reflejarlo** (la salida). Solo la parte que debe repetirse va dentro del manejador.

```html
<button id="sumar" type="button">Sumar uno</button>
<output id="cuenta">0</output>
```

```js
const sumar = document.querySelector("#sumar");
const cuenta = document.querySelector("#cuenta");
let n = 0;
function incrementar() {
  n += 1;
  cuenta.textContent = String(n);
}
sumar.addEventListener("click", incrementar);
// Al cargar: 0. Tras dos pulsaciones: 2.
```

Si declaras `let n = 0` dentro de `incrementar`, verás siempre `1`. Si registras `incrementar()` con paréntesis, ejecutarás la función **al cargar** en vez de pasarla como respuesta al clic.

```js
const boton = document.createElement("button");
function avisar() { console.log("Pulsado"); }
boton.addEventListener("click", avisar);
boton.click(); // Pulsado
boton.removeEventListener("click", avisar);
boton.click(); // ya no imprime nada
```

Se pasa `avisar`, no `avisar()`. Dos funciones flecha que contienen el mismo código siguen siendo dos referencias distintas. Si registraste el manejador en captura, indica captura también al retirarlo.

[MDN · addEventListener()](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener) · [MDN · removeEventListener()](https://developer.mozilla.org/es/docs/Web/API/EventTarget/removeEventListener)

## Eventos habituales

El **tipo de evento** indica qué sucedió, no qué quieres hacer a continuación. Para elegirlo, pregunta qué cambio debe observar la interfaz: no es lo mismo «se pulsó una tecla» que «cambió el contenido del campo». Una misma edición puede ocurrir con teclado, ratón o pegado y conviene que produzca el mismo resultado.

### Escoger el evento por el efecto deseado

| Enunciado | Escucha en… | Por qué |
| --- | --- | --- |
| «Filtra conforme se escribe o pega texto». | `input` del campo | Reacciona a la edición del valor, no solo a pulsaciones. |
| «Actualiza el precio al elegir un tamaño». | `change` del `select` | Interesa la nueva opción confirmada. |
| «Al pulsar Escape, cierra el panel». | `keydown` en el elemento con foco o en un ancestro | Comprueba `e.key === "Escape"`, no `e.target.value`. |
| «Muestra una pista al entrar en el campo; comprueba al salir». | `focus` y `blur` del campo | El foco puede cambiar con el teclado, sin un clic. |
| «Muestra una pista al entrar el puntero en la tarjeta». | `mouseenter` / `mouseleave` de la tarjeta | No se disparan de nuevo por moverse entre sus hijos. |
| «Al confirmar, añade la tarea pulsando Intro o el botón». | `submit` del formulario | Un clic en un botón no es la única forma de enviar. |

```html
<label>Filtrar <input id="consulta"></label>
<p id="coincidencias"></p>
```

```js
const nombres = ["Ana", "Sol", "Andrea"];
const consulta = document.querySelector("#consulta");
const coincidencias = document.querySelector("#coincidencias");
function filtrar() {
  const texto = consulta.value.trim().toLowerCase();
  const visibles = nombres.filter(n => n.toLowerCase().includes(texto));
  coincidencias.textContent = visibles.join(", ") || "Sin coincidencias";
}
consulta.addEventListener("input", filtrar);
filtrar(); // primera vista, antes de que haya un evento
```

**Prueba:** pega `AN`: deben quedar «Ana, Andrea». Pega `zzz`: debe aparecer «Sin coincidencias». Al vaciar el campo, se recuperan los tres nombres.

Con `<input id="nombre">`, escribe, confirma el cambio y sal del campo:

```js
const campo = document.querySelector("#nombre");
for (const tipo of ["focus", "keydown", "input", "keyup", "change", "blur"]) {
  campo.addEventListener(tipo, e => console.log(e.type, campo.value));
}
```

`input` permite filtrar mientras se edita, incluso al pegar texto. En un campo de texto, `change` se produce al confirmar el cambio, normalmente al perder el foco. `focus` y `blur` indican entrada y salida del foco. Para el ratón, distingue pulsar (`click`), pulsar dos veces (`dblclick`) y entrar o salir (`mouseenter`, `mouseleave`). Para enviar un formulario, escucha `submit`.

[MDN · Evento input](https://developer.mozilla.org/es/docs/Web/API/Element/input_event) · [MDN · Evento change](https://developer.mozilla.org/es/docs/Web/API/HTMLElement/change_event)

## Objeto `event`

El navegador entrega al manejador un objeto con información sobre **esa ocurrencia concreta**. `type` identifica el suceso; `target`, dónde empezó; `currentTarget`, el elemento cuyo manejador está en ejecución. Un evento de teclado aporta además `key`. No necesitas inventar ese objeto: nombra el parámetro de la función y consulta lo que necesitas.

```html
<div id="zona"><input aria-label="Buscar"></div>
```

```js
document.querySelector("#zona").addEventListener("keydown", e => {
  console.log(e.type, e.key, e.target.tagName, e.currentTarget.tagName);
});
// Al pulsar Enter dentro del input: keydown Enter INPUT DIV
```

`target` identifica dónde se originó el evento y `currentTarget` dónde se está ejecutando este manejador. `key` indica la tecla, no el texto completo del campo.

[MDN · Event.target](https://developer.mozilla.org/es/docs/Web/API/Event/target) · [MDN · Event.currentTarget](https://developer.mozilla.org/es/docs/Web/API/Event/currentTarget)

## Acción por defecto y propagación

Una interacción puede tener dos consecuencias distintas: el navegador realiza una **acción por defecto** (como seguir un enlace), y el **evento se propaga** para que otros elementos puedan reaccionar. `preventDefault()` pide cancelar la acción si es cancelable. `stopPropagation()` impide que el evento continúe su recorrido. Decide cuál de las dos consecuencias quieres cambiar.

### Dos preguntas distintas antes de cancelar algo

En un enlace situado dentro de una tarjeta que también escucha clics:

| Dentro del manejador del enlace | ¿Sigue el enlace? | ¿Llega el clic al manejador de burbujeo de la tarjeta? |
| --- | --- | --- |
| No se cancela nada | Sí | Sí |
| `e.preventDefault()` | No | Sí |
| `e.stopPropagation()` | Sí | No |
| Ambos métodos | No | No |

La tabla supone un `click` cancelable y un manejador normal. Si la tarjeta ya recibió el evento **en captura**, detenerlo después en el enlace no deshace lo que ocurrió. En una lista que usa delegación, detener el burbujeo en cada botón puede impedir que el manejador común funcione.

```html
<div id="caja"><a href="#destino">Ir al destino</a></div>
```

```js
const caja = document.querySelector("#caja");
caja.addEventListener("click", () => console.log("Clic en la caja"));
caja.querySelector("a").addEventListener("click", e => e.preventDefault());
// Al pulsar el enlace: no cambia el fragmento de la URL; la caja sí recibe el clic.
```

Si sustituyes `preventDefault()` por `stopPropagation()`, el enlace conserva su navegación, pero el clic ya no llega al manejador de burbujeo de la caja.

[MDN · preventDefault()](https://developer.mozilla.org/es/docs/Web/API/Event/preventDefault) · [MDN · stopPropagation()](https://developer.mozilla.org/es/docs/Web/API/Event/stopPropagation)

## Fases

Para un clic en un botón anidado, el recorrido pasa primero por los ancestros hacia el botón (**captura**), llega al **objetivo** y después vuelve hacia los ancestros (**burbujeo**). Un ancestro puede escuchar durante la bajada con `{ capture: true }` o durante la subida con el registro habitual. En la lámina, la flecha representa la subida desde el botón a la tarjeta.

```html
<section id="panel"><button type="button">Probar</button></section>
```

```js
const panel = document.querySelector("#panel");
panel.addEventListener("click", () => console.log("1. Panel"), { capture: true });
panel.querySelector("button").addEventListener("click", () => console.log("2. Botón"));
panel.addEventListener("click", () => console.log("3. Panel"));
```

Al pulsar el botón, se imprime **1, 2, 3**. El primer manejador escucha durante la bajada; el último, cuando el clic vuelve a subir. Si pulsas el panel fuera del botón, el manejador del botón no interviene.

[MDN · Propagación de eventos](https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Event_bubbling)

## Delegación

**Delegar** consiste en registrar el manejador en un ancestro estable y aprovechar el burbujeo para atender desde allí interacciones de sus hijos. Después hay que identificar qué hijo corresponde a la acción. Así un botón recién añadido funciona sin registrar otro manejador, y un clic fuera de los botones puede ignorarse.

### Botones creados después de registrar el manejador

Si cada fila tendrá un botón «Elegir», registra el manejador **una sola vez** en la lista. Guarda el id del dato en la fila y averigua qué botón se pulsó en cada evento.

```html
<ul id="opciones"></ul>
<p id="elegida"></p>
```

```js
const opciones = document.querySelector("#opciones");
const elegida = document.querySelector("#elegida");
opciones.addEventListener("click", e => {
  const boton = e.target.closest('button[data-accion="elegir"]');
  if (!boton || !opciones.contains(boton)) return;
  const fila = boton.closest("li");
  elegida.textContent = `Elegida: ${fila.dataset.id}`;
});

// Se añade DESPUÉS del listener. El HTML del ejemplo es fijo.
opciones.innerHTML = `<li data-id="42">Taller de DOM
  <button type="button" data-accion="elegir"><span>Elegir</span></button></li>`;
```

Pulsa sobre el `span`: debe leerse **Elegida: 42**. Pulsa sobre «Taller de DOM» fuera del botón: no debe pasar nada. `e.currentTarget` siempre es la lista, por eso no sirve para saber qué fila eligió el usuario. Si los nombres proceden de un formulario, construye los nodos con `createElement()` y `textContent`, como en el tema de DOM.

### Cuando el evento falla solo en algunos casos

| Síntoma | Qué revisar |
| --- | --- |
| Funciona al pulsar el borde del botón, pero no el icono interior. | El `target` puede ser el icono. Busca el botón con `closest()` antes de leer `dataset`. |
| Los botones iniciales funcionan; los recién creados, no. | Los listeners se registraron sobre una selección inicial. Delega en el contenedor que permanece. |
| Cada acción se ejecuta dos veces después de redibujar. | Comprueba si registras nuevas funciones flecha en cada dibujo sobre el mismo contenedor. Regístralas una vez. |
| Cambiar `campo.value` desde JS no actualiza la vista. | Esa asignación no dispara un `input` de usuario. Tras cambiar el dato, llama también a la función que actualiza la vista. |

```html
<ul id="tareas"><li>Leer <button type="button" class="quitar"><span>×</span></button></li></ul>
```

```js
const tareas = document.querySelector("#tareas");
tareas.addEventListener("click", e => {
  const boton = e.target.closest("button.quitar");
  if (boton && tareas.contains(boton)) boton.closest("li").remove();
});
```

!!! tip "Prueba tanto el texto como el borde del botón"

    `matches("button.quitar")` solo comprueba el elemento exacto. `closest()` también encuentra el botón al pulsar su `span`. Esta técnica depende de que el evento llegue al contenedor: `click` burbujea, pero `blur` no.

[MDN · closest()](https://developer.mozilla.org/es/docs/Web/API/Element/closest) · [MDN · matches()](https://developer.mozilla.org/es/docs/Web/API/Element/matches)
