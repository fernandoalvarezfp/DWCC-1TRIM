## Creación y composición

Una **cadena** es texto, aunque contenga dígitos. Puedes crearla con comillas, unirla a otra mediante `+` o usar una **plantilla literal**: un texto entre comillas invertidas en el que `${…}` reserva un lugar para el resultado de una expresión. Las plantillas son útiles cuando el mensaje combina etiquetas fijas y datos que cambian.

### Del dato al mensaje

Para una etiqueta como «Grupo B: 3 plazas», conserva el número como número hasta terminar los cálculos y forma el texto al final.

```js
const grupo = "B", ocupadas = 2, capacidad = 5;
console.log(`Grupo ${grupo}: ${capacidad - ocupadas} plazas`); // Grupo B: 3 plazas
console.log("Disponibles: " + 2 + 1);   // Disponibles: 21
console.log("Disponibles: " + (2 + 1)); // Disponibles: 3
```

Con `+`, una vez que el resultado parcial es texto, el siguiente valor se concatena. En una plantilla, cada `${…}` evalúa su expresión antes de insertarla.

```js
const nombre = "Eva";
const grupo = 'DAW';
const ficha = `${nombre}
Grupo: ${grupo}`;
console.log("Hola, " + nombre); // Hola, Eva
console.log(ficha);             // dos líneas: Eva y Grupo: DAW
```

Las comillas invertidas permiten interpolar expresiones y conservar saltos de línea. Con comillas normales, `"${nombre}"` contiene literalmente esos caracteres.

[MDN · Plantillas literales](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Template_literals)

## Longitud, acceso y comparación

`length` indica la longitud de la cadena (en unidades UTF-16). Los índices empiezan por cero: en un texto sencillo de longitud tres, las posiciones son 0, 1 y 2. Para decidir si dos cadenas son iguales, `===` compara su contenido completo, incluidas mayúsculas y espacios, no solo la longitud.

```js
const palabra = "DOM";
console.log(palabra.length, palabra[0], palabra[palabra.length - 1]); // 3, "D", "M"
console.log(palabra[3]);                    // undefined
console.log("DOM".length === "dom".length); // true
console.log("DOM" === "dom", "".length);    // false, 0
```

La longitud no es el índice del último carácter. `length` es una propiedad, así que se escribe sin paréntesis.

[MDN · String](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String)

## Búsqueda

Buscar texto puede responder a dos preguntas: **si aparece** y **dónde aparece**. La primera pide un booleano; la segunda, una posición. Si el lugar también forma parte del requisito («al principio» o «al final»), comprueba ese extremo en vez de aceptar una coincidencia en cualquier sitio.

### Elegir el método por la pregunta

| Pregunta sobre `"repaso.js"` | Expresión | Resultado |
| --- | --- | --- |
| ¿Contiene ese fragmento en cualquier posición? | `"repaso.js".includes("paso")` | `true` |
| ¿Dónde empieza la extensión? | `"repaso.js".indexOf(".")` | `6` |
| ¿Empieza por ese prefijo? | `"repaso.js".startsWith("re")` | `true` |
| ¿Es un nombre que termina en `.js`? | `"repaso.js".endsWith(".js")` | `true` |

!!! tip "Prueba con un nombre que contenga dos puntos"

    Para `"tema.js.txt"`, `includes(".js")` da `true` y `endsWith(".js")` da `false`. Este caso te permite comprobar si has buscado un fragmento o una extensión.

```js
const archivo = "tema-dom.html";
console.log(archivo.includes("dom"));       // true
console.log(archivo.indexOf("tema"));       // 0
console.log(archivo.indexOf("react"));      // -1
console.log(archivo.startsWith("tema-"));   // true
console.log(archivo.endsWith(".html"));     // true
```

Para preguntar «¿aparece?», usa `includes()`. No uses `if (archivo.indexOf("tema"))`: la posición `0` cuenta como falsa y `-1` como verdadera.

[MDN · includes()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/includes) · [MDN · indexOf()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf)

## Extracción

**Extraer** es obtener un tramo de la cadena sin cambiar el texto de partida. `slice(inicio, fin)` incluye la posición inicial y se detiene justo antes de la final. Puedes usar posiciones conocidas o calcular el límite buscando un separador.

### Cortar a partir de un separador

```js
function parteLocal(correo) {
  const arroba = correo.indexOf("@");
  if (arroba === -1) return ""; // criterio de este ejercicio: falta el separador
  return correo.slice(0, arroba);
}
console.log(parteLocal("ana@centro.es")); // "ana"
console.log(parteLocal("ana"));           // ""
```

Sin la comprobación, `slice(0, -1)` devolvería `"an"` en el segundo caso. El mismo `-1` que en `indexOf()` significa «no encontrado» en `slice()` designa la última posición. Este fragmento extrae texto; no valida el formato completo de un correo.

```js
const codigo = "DAW-204";
console.log(codigo.slice(0, 3)); // "DAW"
console.log(codigo.slice(4));    // "204"
console.log(codigo.slice(-2));   // "04"
```

`slice(0, 3)` lee los índices 0, 1 y 2. Sin segundo argumento, continúa hasta el final.

[MDN · String.slice()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/slice)

## Normalización y sustitución

**Normalizar** es llevar dos textos al mismo formato para compararlos, por ejemplo sin espacios exteriores y en minúsculas. **Sustituir** es construir otro texto cambiando unas coincidencias por otras. No siempre interesa aplicar la transformación al texto que verá el usuario: una clave de búsqueda y una etiqueta visible tienen propósitos distintos.

### Buscar sin alterar el nombre que se muestra

```js
const etiqueta = "  Aula Norte ";
const consulta = " NOR ";
const coincide = etiqueta.trim().toLowerCase()
  .includes(consulta.trim().toLowerCase());
console.log(coincide, etiqueta.trim()); // true, "Aula Norte"
```

Normaliza **ambos lados** al comparar. Conserva aparte la etiqueta con las mayúsculas originales para mostrarla. Una búsqueda vacía coincide con cualquier cadena (`"abc".includes("")`): decide si eso debe mostrar todos los resultados o ninguno.

```js
const entrada = "  Ana De Ana  ".trim();
console.log(entrada.toLowerCase());           // "ana de ana"
console.log(entrada.toUpperCase());           // "ANA DE ANA"
console.log(entrada.replace("Ana", "Eva"));   // "Eva De Ana"
console.log(entrada.replaceAll("Ana", "Eva")); // "Eva De Eva"
```

`trim()` no borra los espacios interiores. Para una búsqueda que ignore mayúsculas, convierte tanto el texto como el término al mismo formato.

[MDN · trim()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/trim) · [MDN · replaceAll()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll)

## Conversión entre texto y arrays

Usa `split()` cuando una sola cadena representa varios datos y necesitas tratarlos por separado. El **separador** indica dónde cortar y no pasa a formar parte de los trozos. `join()` recorre el camino contrario: toma varios valores y coloca entre ellos el separador que elijas.

### De una entrada separada por comas a una lista limpia

```js
const entrada = " DOM, , eventos ,";
const etiquetas = entrada.split(",")
  .map(parte => parte.trim())
  .filter(parte => parte !== "");
console.log(etiquetas);             // ["DOM", "eventos"]
console.log(etiquetas.join(" · ")); // "DOM · eventos"
```

Haz la limpieza después de separar: `entrada.trim()` solo quitaría los espacios de los dos extremos del texto completo. Si la entrada fuera `""`, `split(",")` daría `[""]`, no `[]`; el filtro resuelve también ese caso.

```js
const partes = "rojo,verde,azul".split(",");
console.log(partes[1]);          // "verde"
console.log(partes.join(" / ")); // "rojo / verde / azul"
```

El separador de entrada y el de salida no tienen por qué coincidir. `split()` se llama sobre texto y `join()` sobre un array.

[MDN · split()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/split) · [MDN · join()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/join)

## Inmutabilidad

Una cadena es **inmutable**: ninguna operación cambia sus caracteres en el sitio. Cuando limpias, cortas o sustituyes texto, obtienes un resultado nuevo. Puedes guardarlo en otra variable o reasignarlo; si lo descartas, el texto que tenías seguirá igual.

### Si el texto no queda como esperabas

| Síntoma | Qué comprobar |
| --- | --- |
| `texto.length()` falla. | `length` es una propiedad: `texto.length`. |
| Una búsqueda falla solo con la primera palabra. | La posición `0` es *falsy*. Compara el índice con `-1` o usa `includes()`. |
| Siguen quedando espacios en mitad del nombre. | `trim()` solo limpia los extremos. Si piden sustituir cada espacio literal, usa `replaceAll(" ", "-")`. |
| `texto.split(",").trim()` falla. | Después de `split()` ya tienes un array; aplica `trim()` a cada parte. |

```js
let nombre = " Ana ";
nombre.trim();
console.log(nombre.length); // 5: se descartó el resultado
nombre = nombre.trim();
console.log(nombre.length); // 3: la variable contiene la nueva cadena
```

Reasignar una variable no modifica la cadena anterior. Esta diferencia importa al limpiar datos de un formulario.

[MDN · Valores primitivos](https://developer.mozilla.org/es/docs/Glossary/Primitive)
