## Estructura y navegación

El **DOM** es la representación en memoria que crea el navegador al interpretar el HTML. Es un árbol: un elemento puede tener padre, hijos y hermanos. **Nodo** es el término más amplio; incluye también el texto y los comentarios. Cuando buscas «la primera fila», te interesan los elementos, no los saltos de línea que hay entre etiquetas.

### Del HTML a una modificación visible

«Muestra cuántas tareas hay». Separa tres operaciones: **localizar** el contenedor y el destino, **leer** los elementos que cuentan y **escribir** el resultado. Coloca el JS debajo del HTML o en un archivo externo cargado con `defer`.

```html
<section id="pendientes">
  <h2>Pendientes</h2>
  <ul><li>Leer</li><li>Repasar</li></ul>
  <p class="total"></p>
</section>
```

```js
const panel = document.querySelector("#pendientes");
const lista = panel.querySelector("ul");
const salida = panel.querySelector(".total");
salida.textContent = `Tareas: ${lista.children.length}`; // se ve «Tareas: 2»
```

`panel.children.length` daría `3`: contaría el título, la lista y el párrafo, no las tareas. Antes de elegir un método de navegación, identifica **de qué padre** necesitas los hijos.

Con esta lista, el salto de línea que sigue a `<ul>` también es un nodo, aunque no sea un elemento:

```html
<ul id="grupo">
  <li>Ana</li><li>Sol</li>
</ul>
```

```js
const grupo = document.querySelector("#grupo");
console.log(grupo.children.length); // 2 elementos
console.log(grupo.childNodes[0].nodeName); // "#text"
const ana = grupo.firstElementChild;
console.log(ana.parentElement === grupo); // true
console.log(ana.nextElementSibling === grupo.lastElementChild); // true
console.log(grupo.lastElementChild.previousElementSibling.textContent); // Ana
```

[MDN · Element.children (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/Element/children) · [MDN · Node.childNodes](https://developer.mozilla.org/es/docs/Web/API/Node/childNodes)

## Selección

**Seleccionar** consiste en obtener desde JavaScript una referencia a uno o más elementos que ya existen. Un selector CSS describe qué buscar; el método determina si recibes la primera coincidencia o una colección. Empieza por decidir **dentro de qué contenedor** y **cuántos elementos** quieres modificar.

### Traducir un selector al castellano

| Expresión | Qué devuelve |
| --- | --- |
| `document.getElementById("menu")` | El elemento con ese id; el argumento no lleva `#`. |
| `document.querySelector("#menu .activo")` | El primer descendiente de `#menu` con la clase `activo`. El espacio indica descendencia. |
| `document.querySelector("li.activo")` | El primer elemento que es **a la vez** `li` y de clase `activo`. |
| `document.querySelectorAll("#menu > li")` | Los `li` que son **hijos directos** del menú; no incluye los de una sublista. |
| `document.querySelectorAll('[data-estado="pendiente"]')` | Todos los elementos con ese valor de atributo. |

Si no hay coincidencia, un selector de un solo elemento devuelve `null` y uno múltiple devuelve una colección vacía. Para cambiar varios títulos, recorre la colección; asignar `textContent` a la colección no cambia el texto de sus nodos.

```html
<ul id="lista"><li class="tarea" data-id="7">Leer</li></ul>
```

```js
const lista = document.getElementById("lista"); // sin #
console.log(lista.querySelector('[data-id="7"]').textContent); // Leer
console.log(lista.getElementsByClassName("tarea").length);     // 1
console.log(lista.getElementsByTagName("li").length);          // 1
console.log(lista.querySelector(".hecha"));                    // null
console.log(lista.querySelectorAll(".hecha").length);          // 0
```

Busca dentro de `lista` si solo te interesan sus descendientes. Con un selector CSS, `#lista` busca un id y `.lista`, una clase.

[MDN · querySelector()](https://developer.mozilla.org/es/docs/Web/API/Document/querySelector) · [MDN · querySelectorAll()](https://developer.mozilla.org/es/docs/Web/API/Document/querySelectorAll)

## Colecciones vivas y estáticas

Una colección **viva** actualiza sus miembros cuando cambia el árbol. Una colección **estática** recuerda qué nodos coincidían al hacer la consulta; no congela el contenido de esos nodos. Esta diferencia resulta importante si modificas o quitas elementos mientras los recorres.

### Borrar varios elementos sin saltarse ninguno

```html
<ul id="avisos"><li>Uno</li><li>Dos</li><li>Tres</li></ul>
```

```js
const avisos = document.querySelector("#avisos");
const iniciales = Array.from(avisos.children);
iniciales.forEach(li => li.remove());
console.log(avisos.children.length, iniciales.length); // 0, 3
```

Si recorres `avisos.children` con un índice creciente y eliminas a la vez, el segundo hijo pasa al índice cero en cuanto quitas el primero. Al avanzar a uno, te lo saltas. `Array.from()` conserva la lista de referencias que querías recorrer.

```js
const lista = document.createElement("ul");
lista.appendChild(document.createElement("li"));
const viva = lista.getElementsByTagName("li");
const fija = lista.querySelectorAll("li");
const copia = Array.from(viva);
lista.appendChild(document.createElement("li"));
console.log(viva.length, fija.length, copia.length); // 2, 1, 1
console.log(copia[0] === viva[0]); // true: sigue siendo el mismo nodo
```

La diferencia no es si cambia el texto de los nodos, sino si **cambia qué nodos pertenecen a la colección**.

[MDN · HTMLCollection](https://developer.mozilla.org/es/docs/Web/API/HTMLCollection) · [MDN · NodeList](https://developer.mozilla.org/es/docs/Web/API/NodeList)

## Contenido

Un mismo párrafo tiene **texto**, una **representación visible** y una **estructura HTML**. `textContent` trabaja con el texto de sus nodos; `innerText` tiene en cuenta cómo se representa; `innerHTML` lee o interpreta etiquetas. Elige la propiedad por el tipo de contenido que necesitas, no por el aspecto que tenga el resultado en un caso simple.

```html
<p id="aviso">Hola<span hidden> secreto</span></p>
```

```js
const aviso = document.querySelector("#aviso");
console.log(aviso.textContent); // "Hola secreto"
console.log(aviso.innerText);   // "Hola" si el párrafo está visible
console.log(aviso.innerHTML);   // incluye las etiquetas del span
aviso.textContent = "<b>Hola</b>"; // se ven los signos < y > como texto
```

`innerText` tiene en cuenta la representación visual; `textContent` lee el texto del árbol. Para mostrar lo escrito por el usuario, inserta texto, no HTML.

[MDN · textContent](https://developer.mozilla.org/es/docs/Web/API/Node/textContent) · [MDN · innerText (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/innerText)

## Atributos y clases

Un **atributo** configura o describe un elemento, por ejemplo `title` o `href`. Las **clases** forman una lista dentro del atributo `class`: un elemento puede tener varias a la vez. `classList` permite trabajar con cada nombre sin perder los demás; cuando una regla CSS usa esa clase, cambiarla modifica el aspecto.

### Reflejar un dato en la presentación

Con `<li id="entrega" class="tarea">Entregar práctica</li>`, el enunciado pide «resalta la tarea **si está pendiente**». Eso es fijar un estado, no invertirlo en cada llamada.

```js
const entrega = document.querySelector("#entrega");
function mostrarEstado(pendiente) {
  entrega.classList.toggle("pendiente", pendiente);
  entrega.setAttribute("title", pendiente ? "Por entregar" : "Entregada");
}
mostrarEstado(true);
mostrarEstado(true);
console.log(entrega.className); // "tarea pendiente", no vuelve a quitar la clase
```

Con un segundo argumento booleano, `toggle` añade o quita según el dato; sin él, alterna. La clase afecta al aspecto si hay una regla CSS como `.pendiente { font-weight: bold; }`.

```js
const boton = document.createElement("button");
boton.setAttribute("title", "Abrir");
console.log(boton.getAttribute("title"), boton.hasAttribute("title")); // Abrir, true
boton.removeAttribute("title");
boton.classList.add("activo", "grande");
boton.classList.toggle("activo");           // la quita, porque ya existe
boton.classList.replace("grande", "mini");
console.log(boton.classList.contains("mini")); // true
boton.classList.remove("mini");
```

`classList` permite cambiar una clase sin borrar las demás. `toggle()` también sirve para añadirla si no estaba presente.

[MDN · classList](https://developer.mozilla.org/es/docs/Web/API/Element/classList) · [MDN · setAttribute()](https://developer.mozilla.org/es/docs/Web/API/Element/setAttribute)

## Atributos `data-*`

Los atributos `data-*` vinculan un pequeño dato propio de la aplicación con un elemento del DOM. Sirven, por ejemplo, para recordar **qué producto representa una fila** sin intentar deducirlo de su texto o posición. `dataset` expone esos valores como cadenas y convierte los nombres con guiones a nombres como `productoId`.

```html
<button type="button" data-producto-id="7">Ver producto</button>
```

```js
const boton = document.querySelector("[data-producto-id]");
console.log(boton.dataset.productoId === 7); // false
console.log(Number(boton.dataset.productoId) === 7); // true
boton.dataset.productoId = "8"; // actualiza data-producto-id en el HTML
```

El guion de `producto-id` se convierte en mayúscula dentro de `dataset`. Es una forma de relacionar un botón con un objeto de un array.

[MDN · dataset (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset)

## Creación, inserción y eliminación

**Crear** reserva un nodo, **configurarlo** establece su contenido y atributos, e **insertarlo** le da un lugar en el árbol. Son pasos distintos: puedes preparar una fila entera antes de añadirla a la página. Al quitarla desaparece de la vista, pero no se borra automáticamente ningún dato de tu array.

### Una función para construir una fila

```js
function crearFila({ id, nombre }) {
  const li = document.createElement("li");
  li.dataset.id = String(id);
  li.textContent = nombre;
  return li;
}
const fila = crearFila({ id: 7, nombre: "Repasar <form>" });
console.log(fila.tagName, fila.dataset.id, fila.textContent);
// "LI", "7", "Repasar <form>": los signos < y > forman parte del texto
```

La función **devuelve un elemento**, no una cadena de HTML ni el resultado de `console.log()`. Si ya tienes `<ul id="agenda"></ul>`, puedes insertarlo con `document.querySelector("#agenda").appendChild(fila)`. Insertar ese mismo nodo en otro padre **lo mueve**; para tener dos nodos distintos, crea otro o clónalo.

```js
const lista = document.createElement("ul");
const a = document.createElement("li");
const b = document.createElement("li");
a.textContent = "Ana"; b.textContent = "Sol";
lista.appendChild(a);
lista.insertBefore(b, a);
document.body.appendChild(lista); // ahora se ve «Sol» antes de «Ana»
lista.removeChild(a);             // se llama sobre el padre
b.remove();                       // se llama sobre el propio elemento
```

Crear un nodo no lo muestra en la página. Se hace visible cuando él o un contenedor suyo se inserta en el documento.

[MDN · createElement()](https://developer.mozilla.org/es/docs/Web/API/Document/createElement) · [MDN · insertBefore()](https://developer.mozilla.org/es/docs/Web/API/Node/insertBefore)

## Clonación

**Clonar** es obtener otro nodo a partir de uno existente. La copia superficial conserva el propio elemento y sus atributos; la profunda incluye también sus descendientes y su texto. Ninguna de las dos se inserta por sí sola ni hereda los manejadores registrados con `addEventListener()`.

```html
<p id="modelo"><strong>Hola</strong></p>
```

```js
const modelo = document.querySelector("#modelo");
console.log(modelo.cloneNode().textContent); // ""
const copia = modelo.cloneNode(true);
copia.removeAttribute("id");
copia.firstElementChild.textContent = "Adiós";
modelo.parentElement.appendChild(copia);
console.log(modelo.textContent, copia.textContent); // Hola, Adiós
```

La copia es otro nodo. Revisa también los identificadores de sus hijos; los manejadores registrados mediante `addEventListener()` no se clonan.

[MDN · cloneNode()](https://developer.mozilla.org/es/docs/Web/API/Node/cloneNode)

## Carga del documento

El navegador construye el árbol a medida que lee el HTML. Si el script se ejecuta antes de llegar a una etiqueta, el selector puede ser correcto y aun así devolver `null`. `defer` retrasa la ejecución de un script externo clásico hasta que el HTML está analizado; `DOMContentLoaded` permite reaccionar cuando el documento ya está preparado.

```html
<!-- En el head: app.js se ejecutará después de analizar el HTML -->
<script defer src="app.js"></script>
```

```js
// Alternativa para un script que se ejecuta mientras se analiza la página:
document.addEventListener("DOMContentLoaded", () => {
  console.log(document.querySelector("#titulo")?.textContent);
});
```

Si el documento contiene `<h1 id="titulo">Repaso</h1>`, la alternativa imprime `Repaso`. No hace falta combinar ambas técnicas. `defer` en este ejemplo se aplica a un archivo externo.

[MDN · DOMContentLoaded (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event)

## Separación entre datos y DOM

El array guarda **qué información existe**; el DOM muestra **una representación** de ella. Cuando una función dibuja la lista a partir del array, el próximo dibujo volverá a usar esos datos, no lo que haya quedado en pantalla. Por eso una eliminación persistente debe actualizar el array antes de redibujar.

??? question "Si quitas una tarea con remove() y reaparece al filtrar, ¿dónde buscarías el fallo?"

    Comprueba primero si su id sigue en el array. Si sigue allí, `remove()` funcionó: quitó el nodo de la vista anterior. La función que dibuja la vista filtrada ha creado un nodo nuevo para un dato que nunca se eliminó.

### Diagnóstico: el dato cambia, pero la pantalla no

| Síntoma | Prueba corta | Causa probable |
| --- | --- | --- |
| Aparece «Cannot read properties of null». | Evalúa el selector por sí solo. | Id equivocado, `#` o `.` incorrectos, o script ejecutado demasiado pronto. |
| Solo cambia la primera fila. | Compara `querySelector("li")` con `querySelectorAll("li").length`. | Se eligió un elemento cuando había que recorrer varios. |
| Las filas aparecen duplicadas después de filtrar. | Cuenta los hijos antes y después de dibujar dos veces los mismos datos. | Se añaden filas nuevas sin limpiar el contenedor. |
| La lista recupera una fila eliminada. | Comprueba si el id sigue en el array. | Solo se eliminó el nodo; la siguiente actualización vuelve a crearlo. |
| El texto `<b>Ana</b>` aparece literalmente. | Mira si estás asignando a `textContent`. | Es el comportamiento correcto para texto. Si necesitas negrita, crea un elemento `strong` y asigna `Ana` a su contenido. |

```js
let tareas = ["Leer", "Repasar"];
const lista = document.createElement("ul");
document.body.appendChild(lista);
function mostrar() {
  lista.textContent = "";
  tareas.forEach(texto => {
    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
  });
}
mostrar();
lista.firstElementChild.remove(); // solo se ha borrado de la pantalla
mostrar();                       // «Leer» reaparece
tareas = tareas.filter(t => t !== "Leer");
mostrar();                       // ahora solo queda «Repasar»
```

El array es la fuente de los datos. Para que un cambio sobreviva al siguiente dibujo, actualiza primero el array.

[MDN · Introducción al DOM](https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model/Introduction)
