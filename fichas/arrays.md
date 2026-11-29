## Creación y acceso

Un **array** es una colección ordenada. Para leer un elemento necesitas su posición, llamada **índice**, desde cero hasta `length - 1`. Para leer una propiedad de un objeto dentro del array hay dos pasos: primero se elige el elemento y luego, dentro de él, el dato. No confundas el índice con un identificador del objeto.

### Antes de recorrer: ¿qué resultado te piden?

Imagina un catálogo de productos. Elige el método por **la forma del resultado**, no por el hecho de que todos recorran un array.

| Enunciado | Método | Si no hay coincidencias |
| --- | --- | --- |
| «Dame el producto con este id» | `find()` | `undefined` |
| «¿En qué posición está?» | `findIndex()` | `-1` |
| «Dame todos los que cuestan menos de 10» | `filter()` | `[]` |
| «Dame el nombre de cada producto» | `map()` | Un nombre por elemento; si el catálogo está vacío, `[]`. |
| «¿Hay alguno agotado? ¿Están todos disponibles?» | `some()` / `every()` | En `[]`, `some()` da `false` y `every()` da `true`. |
| «¿Cuánto cuestan en total?» | `reduce()` | Con `0` como valor inicial, el total de `[]` es `0`. |

Si piden «muestra cada producto en la consola», no necesitas crear otro array: `for…of` o `forEach()` bastan.

```js
const carrito = [{ nombre: "Pan", uds: 2 }, { nombre: "Leche", uds: 1 }];
carrito[0].uds = 3;
console.log(carrito[0].uds, carrito[carrito.length - 1].nombre); // 3, "Leche"
console.log(carrito[2]); // undefined
```

Primero se elige la posición con corchetes y después la propiedad del objeto con un punto.

[MDN · Array](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array)

## Añadir y quitar elementos

Piensa en el array como una fila con dos extremos. `push` añade y `pop` quita por el final; `unshift` añade y `shift` quita por el principio. Los cuatro modifican la misma fila. Cuando añades, el resultado es su **nueva longitud**; cuando quitas, es **el elemento retirado**, o `undefined` si la fila estaba vacía.

```js
const cola = ["Ana"];
console.log(cola.push("Luis"));  // 2: nueva longitud
console.log(cola.unshift("Sol")); // 3; ahora ["Sol", "Ana", "Luis"]
console.log(cola.shift());        // "Sol": sale por el principio
console.log(cola.pop());          // "Luis": sale por el final
console.log(cola);                // ["Ana"]
```

No asignes `cola.push(...)` a la variable que debe guardar el array: el resultado es un número.

[MDN · push()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/push) · [MDN · shift()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/shift)

## Extraer, insertar y eliminar por posición

Para **consultar** una porción sin tocar la colección usa `slice(inicio, fin)`. Para **editar** el original a partir de una posición usa `splice(inicio, cantidad, ...nuevos)`. La diferencia decisiva es si el código que sigue debe encontrar el array original intacto o con la edición aplicada.

```js
const dias = ["L", "M", "X", "J"];
console.log(dias.slice(1, 3));       // ["M", "X"]; dias sigue igual
console.log(dias.splice(1, 2, "V")); // ["M", "X"]; dias pasa a ["L", "V", "J"]
dias.splice(1, 0, "S");              // insertar sin borrar: ["L", "S", "V", "J"]
```

El segundo argumento cambia de significado: en `slice` es el índice final excluido; en `splice`, cuántos elementos quitar.

[MDN · slice()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) · [MDN · splice()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)

## Buscar por valor

Si ya conoces el valor que buscas, no necesitas escribir una condición: `includes` responde si está en la colección e `indexOf` indica su primera posición. Ninguno convierte automáticamente el texto `"7"` en el número `7` para hacerlos coincidir.

```js
const ids = [7, 12, 7];
console.log(ids.includes(7), ids.indexOf(7));   // true, 0
console.log(ids.includes("7"), ids.indexOf(3)); // false, -1
```

Si el identificador llega desde `.value` o `dataset`, puede ser `"7"` en lugar de `7`. Convierte antes de buscar en un array de números.

[MDN · Array.includes()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)

## Buscar por condición

Una **condición de búsqueda** es una función que recibe un elemento y decide si cumple el requisito. Sirve cuando buscas por una propiedad o una regla en vez de por el valor completo. `find` se detiene en la primera coincidencia y la devuelve; `findIndex` se detiene en el mismo lugar pero devuelve la posición. `filter` sigue examinando elementos para reunir **todas** las coincidencias.

### Eliminar por id, no por posición

```js
const filas = [{ id: 10 }, { id: 20 }];
function quitar(id) {
  const i = filas.findIndex(fila => fila.id === id);
  if (i === -1) return false;
  filas.splice(i, 1);
  return true;
}
console.log(quitar(99), filas.length); // false, 2
console.log(quitar(10), filas);        // true, [{ id: 20 }]
```

!!! warning "Un elemento que no existe no debe borrar la última fila"

    `findIndex()` devuelve `-1` cuando no encuentra nada. Para `splice(-1, 1)`, en cambio, `-1` significa «empieza por el último elemento». Comprueba el índice antes de borrar. Si prefieres obtener un array nuevo, `filas.filter(fila => fila.id !== id)` conserva las demás filas.

```js
const notas = [4, 8, 6];
const aprobada = n => n >= 5;
console.log(notas.find(aprobada));      // 8
console.log(notas.findIndex(aprobada)); // 1
console.log(notas.filter(aprobada));    // [8, 6]
```

Antes de elegir método, decide si necesitas el primer valor, su posición o todas las coincidencias.

[MDN · find()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/find) · [MDN · findIndex()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex)

## Comprobar condiciones

`some` y `every` resumen una colección en un solo **sí o no**. Con `some` basta un elemento que cumpla la regla; con `every` basta un contraejemplo para que el resultado sea falso. Son adecuados para decidir si activar un botón o mostrar un aviso, no para recuperar las filas que lo provocan.

```js
const stock = [2, 0, 7];
console.log(stock.some(n => n === 0)); // true: hay algún producto agotado
console.log(stock.every(n => n > 0));  // false: no todos tienen existencias
```

Devuelven un booleano, no el producto. Para recuperar el primer producto agotado usarías `find()`.

[MDN · some()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/some) · [MDN · every()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/every)

## Recorrer

**Recorrer** es visitar los elementos para hacer algo con ellos. Con `for` controlas el índice y el avance; con `for…of` recibes directamente el valor. `forEach` llama a tu función con cada valor y, si lo necesitas, su índice. Escoge según lo que vayas a utilizar dentro del recorrido.

```js
const letras = ["A", "B"];
for (let i = 0; i < letras.length; i++) console.log(i); // 0, 1
for (const letra of letras) console.log(letra);         // A, B
letras.forEach((letra, i) => console.log(i, letra));    // 0 A; 1 B
```

`forEach()` sirve para hacer algo con cada elemento; su propio valor de retorno es `undefined`, aunque el callback devuelva algo.

[MDN · forEach()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)

## Transformar y filtrar

`map()` responde a «¿qué obtengo **de cada elemento**?» y genera un array con la misma longitud. `filter()` responde a «¿**qué elementos** me quedo?» y genera un array que puede ser más corto. Su callback no devuelve el nuevo elemento: devuelve la condición para conservar el original. En la lámina, compara transformar los tres números con descartar solo los impares.

```js
const cesta = [{ nombre: "Pan", precio: 2 }, { nombre: "Café", precio: 5 }];
const baratos = cesta.filter(p => p.precio < 3);
console.log(baratos.map(p => p.nombre)); // ["Pan"]
console.log(cesta.map(p => p.precio));   // [2, 5]
```

`filter()` decide qué elementos pasan; `map()` decide en qué se transforma cada uno. Tras extraer solo los nombres ya no puedes filtrar por `precio`.

[MDN · map()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map) · [MDN · filter()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)

## Acumular

`reduce` combina los valores para obtener **un único resultado**. El **acumulador** guarda lo conseguido hasta el momento: empieza en el valor inicial y, en cada vuelta, se sustituye por lo que devuelve el callback. Para sumar importes empieza en cero; para contar coincidencias suma uno solo cuando se cumpla la condición.

### Seguir el acumulador a mano

Para `const cantidades = [2, 3, 1]`, la operación `cantidades.reduce((total, uds) => total + uds, 0)` funciona así:

| Vuelta | `total` al entrar | `uds` | Valor devuelto al siguiente paso |
| --- | --- | --- | --- |
| 1 | 0 | 2 | 2 |
| 2 | 2 | 3 | 5 |
| 3 | 5 | 1 | 6 (resultado final) |

Si en una vuelta escribes `{ total + uds; }` sin `return`, el siguiente `total` será `undefined`. Si `uds` llega como cadena, la suma puede concatenar. Comprueba el tipo del acumulador **y** el del elemento.

```js
const cesta = [{ uds: 2, precio: 3 }, { uds: 1, precio: 4 }];
const total = cesta.reduce((suma, p) => suma + p.uds * p.precio, 0);
console.log(total); // 10: el acumulador pasa de 0 a 6 y luego a 10
console.log([4, 7, 8].reduce((n, nota) => n + (nota >= 5 ? 1 : 0), 0)); // 2
```

El callback debe devolver el acumulador para la siguiente vuelta. Con el valor inicial `0`, una cesta vacía cuesta cero.

[MDN · reduce()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)

## Ordenar e invertir

**Ordenar** requiere un criterio para decidir qué elemento va antes. **Invertir** solo da la vuelta al orden que ya había. Tanto `sort` como `reverse` cambian el array sobre el que se llaman. Si hay que mostrar una vista ordenada y mantener otra en el orden de entrada, haz la copia antes de ordenar.

### Ordenar objetos con un criterio

```js
const stock = [{ ref: "A", uds: 20 }, { ref: "B", uds: 3 }];
const porUnidades = [...stock].sort((a, b) => a.uds - b.uds);
console.log(porUnidades.map(p => p.ref)); // ["B", "A"]
console.log(stock.map(p => p.ref));       // ["A", "B"]
```

El comparador recibe **dos productos**, no sus cantidades. Un resultado negativo sitúa `a` antes de `b`, uno positivo después y cero indica empate. `[...stock]` protege el orden original, no duplica los productos.

```js
const nums = [2, 10, 3];
console.log([...nums].sort());            // [10, 2, 3]: orden de cadenas
console.log([...nums].sort((a,b) => a-b)); // [2, 3, 10]
console.log([...nums].sort((a,b) => b-a)); // [10, 3, 2]
console.log(nums.reverse());              // [3, 10, 2]; nums también cambia
```

`reverse()` invierte el orden existente; no lo ordena de mayor a menor. El comparador numérico devuelve un número, no un booleano.

[MDN · sort()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) · [MDN · reverse()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse)

## Copiar, combinar y encadenar

Una **cadena de métodos** pasa el resultado de un paso al siguiente. El orden importa: al extraer una propiedad con `map` ya no quedan objetos completos para consultar después. Copiar el array con `slice()` o *spread* separa la colección, pero no duplica los objetos que contiene.

### Resolver una consulta en tres pasos

«De las líneas disponibles, calcula el total del pedido». Comprueba cada resultado intermedio antes de encadenar los métodos:

```js
const pedido = [
  { nombre: "Libro", unidades: 2, precio: 8, disponible: true },
  { nombre: "Mapa", unidades: 1, precio: 5, disponible: false },
  { nombre: "Bolígrafo", unidades: 3, precio: 2, disponible: true }
];
const disponibles = pedido.filter(p => p.disponible);           // dos objetos
const importes = disponibles.map(p => p.unidades * p.precio);  // [16, 6]
const total = importes.reduce((suma, importe) => suma + importe, 0);
console.log(total); // 22
```

**Prueba de borde:** cambia todos los `disponible` a `false`. El resultado debe ser `0`, sin condiciones especiales. Si primero conviertes cada producto en un importe, pierdes el campo `disponible` necesario para filtrar.

### Qué cambia el original

| Para… | Si quieres cambiar el array | Si necesitas conservarlo |
| --- | --- | --- |
| Añadir al final | `items.push(nuevo)` | `[...items, nuevo]` |
| Quitar por posición | `items.splice(i, 1)` con índice válido | `items.filter((_, indice) => indice !== i)` |
| Ordenar números | `items.sort((a, b) => a - b)` | `[...items].sort((a, b) => a - b)` |
| Invertir el orden | `items.reverse()` | `items.slice().reverse()` |

```js
const a = [{ uds: 1 }];
const b = [...a, { uds: 3 }];
b[0].uds = 2;
console.log(a.length, a[0].uds); // 1, 2: arrays distintos, primer objeto compartido
console.log(b.filter(p => p.uds > 1).map(p => p.uds)); // [2, 3]
```

`a.slice()` también crea una copia superficial. Para cambiar una propiedad sin tocar el objeto original, copia ese objeto, no solo el array que lo contiene.

[MDN · Copia superficial](https://developer.mozilla.org/es/docs/Glossary/Shallow_copy)
