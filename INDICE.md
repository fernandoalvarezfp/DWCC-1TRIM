# Desarrollo web en entorno cliente · Primer trimestre

**Índice de repaso para el examen · Ciclo Superior**

Todos los contenidos de los siete apartados son evaluables.

## 1. Fundamentos de JavaScript

- **Variables:** declaración, inicialización, asignación y reasignación. Diferencias entre `let`, `const` y `var`. Ámbito de bloque y de función. Una variable `const` no puede reasignarse, pero el objeto o array al que apunta sí puede modificarse.
- **Tipos de datos:** los siete tipos primitivos (`string`, `number`, `boolean`, `undefined`, `null`, `bigint` y `symbol`) y su diferencia con los objetos. Los arrays como objetos; comprobación con `Array.isArray()`.
- **Comprobación y conversión de tipos:** `typeof` y el caso de `typeof null`. Conversión explícita con `Number()`, `String()` y `Boolean()`. Conversión implícita al usar `+` con números y cadenas. `NaN` y `Number.isNaN()`.
- **Ausencia de valor y valores por defecto:** distinguir `undefined`, `null`, `""`, `0` y `NaN`. Encadenamiento opcional (`?.`) al acceder a una propiedad cuando el objeto puede ser `null` o `undefined`. Diferencia entre `??` y `||`: `0 ?? 10` da `0`, mientras que `0 || 10` da `10`.
- **Operadores y control de flujo:** operadores aritméticos, de asignación, comparación y lógicos. Igualdad con conversión (`==`) e igualdad estricta (`===`). Valores *truthy* y *falsy*. Condicionales y bucles básicos.
- **Funciones y callbacks:** parámetros, argumentos y valor de retorno. Funciones declaradas y funciones flecha. Diferencia entre pasar una función y ejecutarla. `return` devuelve un valor a quien llama a la función; `console.log()` lo muestra en la consola.
- **Retorno en funciones flecha:** `n => n * 2` y `n => { return n * 2; }` devuelven el doble. En cambio, `[1, 2].map(n => { n * 2; })` produce `[undefined, undefined]`: con un cuerpo entre llaves no hay retorno implícito.
- **Depuración en el navegador:** leer un mensaje de error, localizar el archivo y la línea, inspeccionar el DOM y comprobar valores y tipos en la consola. Distinguir un identificador no declarado, un selector que devuelve `null` y una operación sobre un valor del tipo equivocado.

## 2. Cadenas de texto (`String`)

- **Creación y composición:** comillas simples y dobles, concatenación con `+`, plantillas literales, interpolación con `${…}` y cadenas de varias líneas.
- **Longitud, acceso y comparación:** propiedad `length`, índices desde cero, primer y último carácter y cadena vacía. Comparación con `===`: tener la misma longitud no implica tener el mismo contenido. Distinción entre mayúsculas y minúsculas.
- **Búsqueda:** `includes()` para comprobar si aparece un texto; `indexOf()` para localizar su primera aparición (`0` si empieza en la primera posición, `-1` si no aparece); `startsWith()` y `endsWith()` para comprobar el inicio y el final.
- **Extracción:** `slice(inicio, fin)`, con el índice final excluido. Índices negativos para contar desde el final.
- **Normalización y sustitución:** `trim()`, `toLowerCase()` y `toUpperCase()`. Al buscar una cadena literal, `replace()` sustituye la primera coincidencia y `replaceAll()` las sustituye todas.
- **Conversión entre texto y arrays:** `split()` separa una cadena en un array; `join()` une los elementos de un array en una cadena.
- **Inmutabilidad:** los métodos de cadena no cambian el texto original. Para conservar el resultado de una transformación hay que usarlo o asignarlo.

## 3. Arrays y sus métodos

- **Creación y acceso:** arrays literales `[]`, índices, `length`, primer y último elemento, lectura y modificación por posición. Arrays de objetos.
- **Añadir y quitar elementos:** `push()` y `pop()` actúan al final; `unshift()` y `shift()`, al principio. Los métodos que añaden devuelven la nueva longitud; los que quitan devuelven el elemento retirado o `undefined` si el array está vacío.
- **Extraer, insertar y eliminar por posición:** `slice()` devuelve una porción sin modificar el original. `splice()` modifica el original, permite insertar, eliminar o reemplazar y devuelve un array con los elementos retirados.
- **Buscar por valor:** `includes()` devuelve un booleano; `indexOf()` devuelve el índice de la primera coincidencia o `-1`.
- **Buscar por condición:** `find()` devuelve el primer elemento que cumple la condición o `undefined`; `findIndex()` devuelve su índice o `-1`. `filter()`, en cambio, devuelve un array con todas las coincidencias, que puede estar vacío.
- **Comprobar condiciones:** `some()` comprueba si al menos un elemento cumple la condición; `every()`, si la cumplen todos.
- **Recorrer:** `for`, `for…of` y `forEach()`. Diferencia entre índice y elemento. `forEach()` recorre el array, pero no construye otro con los valores que devuelve su callback.
- **Transformar y filtrar:** `map()` genera un nuevo array con el resultado de transformar cada elemento; `filter()` selecciona los que cumplen una condición. Aplicación a arrays de objetos.
- **Acumular:** `reduce()`, elemento actual, acumulador, valor inicial y retorno del acumulador en cada iteración. Sumas y recuentos. En un array vacío, `reduce()` devuelve el valor inicial si se ha indicado; sin él, lanza un error.
- **Ordenar e invertir:** `sort()` ordena; `reverse()` invierte el orden actual. Ambos modifican el array original. Sin comparador, `sort()` no garantiza el orden numérico: `[2, 10].sort()` da `[10, 2]`. Comparadores numéricos: `(a, b) => a - b` en ascendente y `(a, b) => b - a` en descendente.
- **Copiar, combinar y encadenar:** copia superficial con `slice()` o `[...array]` y combinación con *spread*. Elegir y encadenar métodos según el resultado buscado. Un array nuevo puede compartir objetos con el original.

## 4. Objetos, desestructuración, *spread* y *rest*

- **Objetos literales:** propiedades y métodos. Acceso con punto y con corchetes; uso de claves dinámicas. Añadir, modificar y eliminar propiedades. Objetos anidados y objetos dentro de arrays.
- **Métodos y `this`:** distinguir entre leer una propiedad e invocar un método; identificar el objeto al que se refiere `this` en una llamada como `persona.saludar()`.
- **Enumeración:** `Object.keys()` para obtener las claves, `Object.values()` para los valores y `Object.entries()` para los pares `[clave, valor]`.
- **Asignación y referencias:** diferencia entre asignar un objeto a otra variable y crear una copia. Efecto de modificar una propiedad cuando dos variables comparten el mismo objeto.
- **Desestructuración de arrays:** extracción por posición, omisión de elementos y valores por defecto.
- **Desestructuración de objetos:** extracción por nombre de propiedad, renombrado, valores por defecto y propiedades anidadas. Desestructuración en parámetros de funciones.
- **`...` como *spread*:** expandir, copiar y combinar arrays u objetos. Al combinar objetos, la última propiedad prevalece si la clave se repite. Copia superficial y referencias compartidas en estructuras anidadas.
- **`...` como *rest*:** recoger los elementos o propiedades restantes al desestructurar y agrupar en un array los argumentos restantes de una función.

## 5. Manipulación del DOM

- **Estructura y navegación:** `document`, árbol del DOM y diferencia entre nodo y elemento. Padres, hijos y hermanos: `parentElement`, `children`, `childNodes`, `firstElementChild`, `lastElementChild`, `nextElementSibling` y `previousElementSibling`.
- **Selección:** `getElementById()`, `getElementsByClassName()`, `getElementsByTagName()`, `querySelector()` y `querySelectorAll()`. Selectores CSS por etiqueta, clase, `id` y atributo. Diferencia entre obtener un elemento y una colección; `null` frente a una colección vacía cuando no hay coincidencias.
- **Colecciones vivas y estáticas:** las de `getElementsByClassName()` y `getElementsByTagName()` reflejan los cambios en el DOM; la lista de `querySelectorAll()` conserva las coincidencias de la consulta original. `Array.from()` convierte la colección en un array sin clonar los nodos.
- **Contenido:** diferencias entre `textContent`, `innerText` e `innerHTML`. Uso de `textContent` para mostrar datos introducidos por el usuario sin interpretarlos como HTML.
- **Atributos y clases:** `getAttribute()`, `setAttribute()`, `hasAttribute()` y `removeAttribute()`. Métodos de `classList`: `add()`, `remove()`, `toggle()`, `contains()` y `replace()`.
- **Atributos `data-*`:** asociar datos a un elemento y acceder a ellos mediante `dataset`. Correspondencia entre `data-producto-id` y `dataset.productoId`. Los valores se leen como cadenas.
- **Creación, inserción y eliminación:** `createElement()`, `appendChild()`, `insertBefore()`, `remove()` y `removeChild()`. Diferencia entre crear un elemento e insertarlo en el documento.
- **Clonación:** `cloneNode()` copia el nodo sin sus descendientes; `cloneNode(true)` también copia los descendientes. Los manejadores añadidos con `addEventListener()` no se copian. Evitar identificadores `id` duplicados al insertar la copia.
- **Carga del documento:** distinguir entre un selector incorrecto y una selección ejecutada antes de que exista el elemento. Uso de `defer` o `DOMContentLoaded`.
- **Separación entre datos y DOM:** mantener los datos en un array de objetos y usar una función para mostrarlos. Borrar un `<li>` no elimina el objeto del array: si se reconstruye la lista con los datos originales, el elemento reaparece.

## 6. Eventos del navegador

- **Registro y retirada de manejadores:** `addEventListener()` y `removeEventListener()`. Funciones nombradas y funciones flecha. Para retirar un manejador del mismo elemento hay que indicar el mismo tipo de evento, la misma referencia a la función y el mismo valor de captura.
- **Eventos habituales:** ratón (`click`, `dblclick`, `mouseenter`, `mouseleave`), teclado (`keydown`, `keyup`) y formularios (`input`, `change`, `focus`, `blur`, `submit`). Diferencia entre `input` y `change`.
- **Objeto `event`:** `type`, `target`, `currentTarget` y `key`. Diferencia entre el elemento que origina el evento y aquel en el que está registrado el manejador que se ejecuta.
- **Acción por defecto y propagación:** `preventDefault()` cancela la acción por defecto de un evento cancelable; `stopPropagation()` detiene su propagación. Cancelar la acción no equivale a detener la propagación.
- **Fases:** captura, objetivo y burbujeo. Registro en captura con `addEventListener(tipo, manejador, { capture: true })`. Orden de ejecución de los manejadores en elementos anidados.
- **Delegación:** registrar un manejador en un contenedor e identificar el elemento mediante `matches()` o `closest()`. Aplicación a elementos añadidos dinámicamente. Reconocer que no todos los eventos burbujean.

## 7. Formularios HTML y JavaScript

- **Estructura y controles:** `<form>`, `<label>`, `<input>`, `<select>`, `<option>`, `<textarea>` y `<button>`. Relación entre `for` e `id`. Uso de `name` para identificar los datos y agrupar botones de radio.
- **Tipos de botón:** `submit` para enviar, `reset` para restablecer y `button` para una acción propia. Dentro de un formulario, un `<button>` sin `type` normalmente intenta enviarlo. Para una acción como «añadir fila», usar `type="button"`.
- **Lectura de campos:** acceso directo o mediante `form.elements`. Diferencia entre `.value` y `.checked`. `.value` devuelve texto incluso en un campo de tipo `number`. Comprobar si está vacío antes de convertirlo: `Number("")` da `0`.
- **Datos recogidos por `FormData`:** `new FormData(form)`, `get()` y `getAll()` para nombres repetidos. Un campo sin `name` no aporta un valor, aunque tenga `id`. Una casilla sin marcar tampoco aporta una entrada: no se recibe el booleano `false`.
- **Campos deshabilitados y de solo lectura:** diferencias entre `disabled` y `readonly`. Los campos deshabilitados no se incluyen en el envío ni en `FormData`; los de solo lectura sí pueden incluirse.
- **Envío:** escuchar `submit` en el formulario, no solo `click` en el botón. Uso de `preventDefault()` para procesar los datos con JavaScript sin realizar el envío por defecto.
- **Validación nativa:** tipos de campo y atributos `required`, `minlength`, `maxlength`, `min`, `max`, `step` y `pattern`. Si la validación nativa bloquea el envío, no se dispara `submit`. Uso de `novalidate` para desactivar la validación automática al enviar.
- **Validación con JavaScript:** consultar `validity`, comprobar restricciones con `checkValidity()` y mostrar avisos con `reportValidity()`. Establecer un mensaje personalizado con `setCustomValidity()` y borrarlo con `setCustomValidity("")`. Mostrar errores junto a los campos y retirarlos cuando se corrijan.
- **Restablecimiento:** `form.reset()` recupera los valores iniciales del formulario; no equivale a vaciar los campos.
