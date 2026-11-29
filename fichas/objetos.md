## Objetos literales

Un **objeto** describe algo mediante pares de clave y valor: en una ficha, `nombre` identifica qué dato se guarda y `"Ana"` es su valor. Un **literal de objeto** permite escribir esos pares entre llaves. El orden de los campos no determina su significado; los eliges por nombre.

### Elegir entre objeto y array

Un **objeto** describe una entidad con propiedades que tienen nombre. Un **array** guarda una secuencia. Para un listado de alumnos con varias notas por persona, combina ambos:

```js
const clase = [
  { id: 1, nombre: "Ana", notas: [6, 7] },
  { id: 2, nombre: "Sol", notas: [] }
];
console.log(clase[0].nombre);       // "Ana": posición del array, propiedad del objeto
console.log(clase[0].notas[1]);     // 7: otra posición, esta vez dentro de notas
console.log(clase[1].notas.length); // 0: esa propiedad sí existe y contiene []
```

| Si conoces… | Acceso | Por qué |
| --- | --- | --- |
| El nombre literal | `alumno.nombre` | Se lee siempre la propiedad `nombre`. |
| La clave en una variable | `alumno[clave]` | Si `clave` vale `"notas"`, se leen las notas. |
| Un nombre con espacios | `alumno["fecha de alta"]` | No se puede escribir con punto. |
| El id, no la posición | `clase.find(a => a.id === 2)?.nombre` | El id `2` no implica que el alumno esté en `clase[2]`. |

```js
const ficha = { nombre: "Ana", notas: [6, 8] };
const campo = "nombre";
console.log(ficha.nombre, ficha[campo], ficha.notas[1]); // Ana, Ana, 8
ficha.grupo = "B";      // añadir
ficha.nombre = "Eva";   // modificar
delete ficha.grupo;     // eliminar
console.log(ficha.campo); // undefined: busca literalmente "campo"
```

Usa corchetes si el nombre de la propiedad está en una variable, o si contiene espacios.

[MDN · Trabajar con objetos](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Working_with_objects)

## Métodos y `this`

Una propiedad que contiene una función se puede invocar como **método**. En la llamada ordinaria `caja.añadir(2)`, `this` permite que el método consulte o cambie la propia caja. Así la operación trabaja sobre el objeto que la recibe, sin tener que repetir su nombre dentro de la función.

```js
const caja = {
  unidades: 3,
  añadir(n) { this.unidades += n; }
};
caja.añadir(2);
console.log(caja.unidades); // 5
```

En la llamada `caja.añadir(2)`, `this` es `caja`. Leer `caja.añadir` obtiene la función sin ejecutarla. Una función flecha no recibe un `this` propio al invocarla de esta manera.

[MDN · this](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/this)

## Enumeración

**Enumerar** permite trabajar con las propiedades de un objeto aunque no conozcas de antemano todas sus claves. `Object.keys()` recoge nombres; `Object.values()`, valores; `Object.entries()`, pares `[clave, valor]`. Los tres devuelven arrays de propiedades propias enumerables con clave de texto, de modo que después puedes recorrerlos o filtrarlos.

### Mostrar solo las propiedades que cumplen una condición

```js
const existencias = { lapices: 0, gomas: 5, reglas: 0 };
const agotados = Object.entries(existencias)
  .filter(([producto, unidades]) => unidades === 0)
  .map(([producto]) => producto);
console.log(agotados); // ["lapices", "reglas"]
```

Con `Object.values()` podrías contar ceros, pero no sabrías a qué productos pertenecen. `entries()` mantiene juntas la clave y la cantidad.

```js
const puntos = { Ana: 7, Luis: 9 };
console.log(Object.keys(puntos));    // ["Ana", "Luis"]
console.log(Object.values(puntos));  // [7, 9]
for (const [nombre, nota] of Object.entries(puntos)) {
  console.log(`${nombre}: ${nota}`); // Ana: 7 / Luis: 9
}
```

Cada entrada es un par de valores. Desestructurar ese par en el bucle evita escribir `par[0]` y `par[1]`.

[MDN · Object.entries()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)

## Asignación y referencias

Al asignar un objeto a otra variable, ambas guardan una **referencia al mismo objeto**. Una modificación hecha desde cualquiera de las dos se verá desde la otra. Esto es distinto de crear otro objeto con el mismo contenido: `===` comprueba la identidad del objeto, no si sus propiedades se parecen.

```js
const primero = { nombre: "Ana" };
const alias = primero;
const copia = { ...primero };
alias.nombre = "Sol";
console.log(primero.nombre, copia.nombre); // Sol, Ana
console.log(primero === alias, primero === copia); // true, false
```

Dos objetos pueden tener las mismas propiedades sin ser el mismo objeto. La asignación comparte el objeto; el literal con *spread* crea otro.

[MDN · Copia superficial](https://developer.mozilla.org/es/docs/Glossary/Shallow_copy)

## Desestructuración de arrays

La **desestructuración** declara nombres para partes de un dato. En un array extrae **por posición**: el primer nombre recibe el primer elemento, aunque ese nombre no tenga ninguna relación con su contenido. Puedes saltarte posiciones y definir qué usar cuando una posición no aporta valor.

```js
const [lunes, , miercoles, jueves = "libre"] = ["JS", "CSS", "DOM"];
console.log(lunes, miercoles, jueves); // JS, DOM, libre
```

La coma vacía salta una posición. El valor por defecto se aplica si falta la posición o contiene `undefined`, no si contiene `null`.

[MDN · Desestructuración](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Destructuring)

## Desestructuración de objetos

En un objeto se desestructura **por clave**, no por posición. El patrón indica tres decisiones independientes: qué propiedad leer, cómo se llamará su variable local y qué valor usar si la propiedad es `undefined`. No estás cambiando el objeto; estás eligiendo qué información extraer de él.

### Leer un patrón sin confundirlo con un objeto nuevo

```js
const ficha = { nombre: "Iria", grupo: null };
const { nombre: alumna, grupo = "A", turno = "mañana" } = ficha;
console.log(alumna, grupo, turno); // "Iria", null, "mañana"
console.log(ficha.nombre);         // "Iria": la propiedad no se renombra
```

A la izquierda de `:` está la **propiedad que se busca**; a la derecha, el **nombre local que se crea**. El valor por defecto funciona para `undefined`, no para `null`. Si ambos significan «sin grupo», usa `grupo ?? "A"` al mostrarlo.

```js
const alumno = { nombre: "Iria", curso: { grupo: "B" } };
function etiqueta({ nombre: alias, curso: { grupo }, turno = "mañana" }) {
  return `${alias} · ${grupo} · ${turno}`;
}
console.log(etiqueta(alumno)); // Iria · B · mañana
```

Se extrae por **nombre**, no por posición. `nombre: alias` lee `nombre` y crea la variable local `alias`. En este ejemplo `curso` debe existir para poder extraer `grupo`.

[MDN · Desestructuración](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Destructuring)

## `...` como *spread*

*Spread* expande los elementos de un array o las propiedades de un objeto dentro de uno nuevo. Es útil para expresar «la misma ficha, salvo este cambio». La copia llega solo al primer nivel: las propiedades anidadas siguen apuntando a lo que había antes, a menos que también las copies.

### Actualizar un registro sin modificar el anterior

```js
const fichas = [
  { id: 1, nombre: "Ana", notas: [6] },
  { id: 2, nombre: "Sol", notas: [8] }
];
const revisadas = fichas.map(f => f.id === 2
  ? { ...f, notas: [...f.notas, 9] }
  : f);
console.log(fichas[1].notas, revisadas[1].notas); // [8], [8, 9]
console.log(fichas[0] === revisadas[0]);           // true
```

Lee la expresión de fuera hacia dentro: `map()` crea otra lista; `{ ...f }` copia la ficha que cambia; `[...f.notas, 9]` copia sus notas. No necesitas copiar la ficha de Ana cuando no la modificas.

!!! note "Al combinar propiedades, prevalece la última"

    `{ ...f, nombre: "Eva" }` aplica el cambio después de copiar la ficha. En `{ nombre: "Eva", ...f }`, la copia se hace después: si `f` tenía `nombre`, recuperas el antiguo.

```js
const base = { grupo: "A", notas: [5] };
const cambio = { ...base, grupo: "B" };
console.log(cambio.grupo, base.grupo); // B, A
console.log(cambio.notas === base.notas); // true
const ampliado = { ...base, notas: [...base.notas, 8] };
console.log(ampliado.notas, base.notas); // [5, 8], [5]
```

Para cambiar un array anidado sin compartirlo hay que copiar también ese nivel. La propiedad escrita después de `...base` sustituye al valor que se había copiado.

[MDN · Sintaxis spread](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Spread_syntax)

## `...` como *rest*

*Rest* significa «el resto»: en vez de expandir una colección, reúne valores bajo un solo nombre. En la desestructuración recoge la parte que no has nombrado; en una función, reúne los argumentos restantes en un array. El contexto te dice cuál de los dos significados tiene `...`.

### Cómo reconocer qué significan los tres puntos

| Lugar | Ejemplo | Lectura |
| --- | --- | --- |
| En un array u objeto que construyes | `[...anteriores, nueva]` | «Expande los valores aquí». |
| En una llamada | `sumar(...[2, 3])` | «Llama como si hubiera escrito `sumar(2, 3)`». |
| En parámetros de función | `function sumar(...nums) { /* … */ }` | «Recoge los argumentos en un array». |
| A la izquierda de una asignación por desestructuración | `const { clave, ...publico } = perfil` | «Separa `clave`; reúne las demás propiedades en otro objeto». |

**Comprueba tu razonamiento:** si quitas `clave` mediante desestructuración, `perfil.clave` sigue existiendo. No es lo mismo que ejecutar `delete perfil.clave`.

```js
const [primera, ...otras] = [7, 8, 9];
const { id, ...datos } = { id: 3, nombre: "Sol" };
function sumar(...nums) { return nums.reduce((a, b) => a + b, 0); }
console.log(primera, otras, datos); // 7, [8, 9], { nombre: "Sol" }
console.log(sumar(1, 2, 3));        // 6
```

*Rest* recoge lo que queda y va al final del patrón o de la lista de parámetros. *Spread* hace lo contrario: expande valores.

[MDN · Parámetros rest](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/rest_parameters)
