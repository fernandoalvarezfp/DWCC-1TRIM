## Variables

Una **variable** da un nombre a un valor para poder reutilizarlo. Declararla crea el nombre; inicializarla le da su primer valor; reasignarla hace que ese mismo nombre pase a representar otro. El **ámbito** determina desde qué parte del programa puedes usarla: declarar un contador dentro de un bloque no equivale a declararlo antes de entrar en él.

### Del enunciado a las variables

«Calcula el importe de tres entradas de 6 € y aplica un descuento de 2 € al total». Separa **los datos que recibes** del **resultado que calculas**. Así puedes probar otra cantidad sin cambiar la fórmula.

```js
const entradas = 3;
const precio = 6;
const descuento = 2;
const total = entradas * precio - descuento;
console.log(total); // 16; no 12, porque el descuento se aplica una sola vez
```

Que `total` sea un resultado no obliga a declararlo con `let`: solo necesitas `let` si vas a asignar otro valor a **esa misma variable**. Declarar `let intentos;` crea el nombre con valor `undefined`; `intentos = 1` le asigna un valor sin declararlo de nuevo.

Elige `const` para un nombre que no vas a reasignar y `let` para un contador o un valor que cambia. `let` y `const` respetan las llaves del bloque; `var` tiene ámbito de función.

```js
function contar() {
  const notas = [6];
  if (notas.length) {
    let puntos = 2;
    var hayNotas = true;
    notas.push(8);               // permitido: cambia el array, no la referencia
    console.log(puntos);         // 2
  }
  console.log(hayNotas, notas);  // true, [6, 8]
  // Aquí puntos ya no existe. Reasignar notas = [] tampoco está permitido.
}
contar();
```

[MDN · Gramática y tipos](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Grammar_and_types)

## Tipos de datos

El **tipo** de un valor determina qué operaciones tienen sentido con él. Una cadena representa texto, un número permite calcular y un booleano expresa una decisión. Estos valores, junto con `undefined`, `null`, `bigint` y `symbol`, son primitivos. Un objeto, en cambio, agrupa propiedades; un array es un objeto pensado para trabajar con una secuencia.

`"12"` es texto, aunque se parezca a un número. `undefined` puede aparecer al declarar sin inicializar; `null` suele indicar que se ha dejado un valor vacío deliberadamente.

```js
let pendiente;
const datos = ["12", 12, true, pendiente, null, 12n, Symbol("id")];
console.log(datos.map(x => typeof x));
// ["string", "number", "boolean", "undefined", "object", "bigint", "symbol"]
console.log(Array.isArray(datos), Array.isArray({})); // true, false
```

El resultado histórico `typeof null === "object"` no convierte `null` en un objeto.

[MDN · Tipos y estructuras de datos](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Data_structures)

## Comprobación y conversión de tipos

**Comprobar** el tipo es averiguar qué valor tienes sin cambiarlo; **convertir** es obtener otro valor adecuado para la operación. Esto importa con los campos HTML: el usuario escribe dígitos, pero `.value` entrega texto. `typeof` te ayuda a diagnosticarlo y `Number()` permite intentar la conversión antes de sumar.

### Leer un número sin confundir «vacío» con cero

| Entrada | `Number(entrada)` | ¿Qué interpretar? |
| --- | --- | --- |
| `" 12 "` | `12` | Los espacios exteriores no impiden la conversión. |
| `"0"` | `0` | Es un número válido, aunque sea *falsy*. |
| `""` o `"   "` | `0` | La conversión por sí sola pierde la información «no se escribió nada». |
| `"7,5"` o `"7 €"` | `NaN` | `Number()` no reconoce esa coma decimal ni la unidad. |

```js
function leerNota(texto) {
  if (texto.trim() === "") return "Falta la nota";
  const n = Number(texto);
  if (Number.isNaN(n)) return "No es un número";
  if (n < 0 || n > 10) return "Fuera de rango";
  return n >= 5 ? "Aprobado" : "Suspenso";
}
console.log(leerNota(""), leerNota("0"), leerNota("5")); // Falta la nota, Suspenso, Aprobado
```

El orden importa: primero comprueba el texto vacío, después convierte y por último compara el número.

```js
const precio = "12";
console.log(precio + 3);             // "123": concatenación
console.log(Number(precio) + 3);     // 15: suma
console.log(String(15), Boolean(0)); // "15", false
console.log(Number.isNaN(Number("dos"))); // true
console.log(Boolean("false"));       // true: es una cadena no vacía
```

Convierte antes de calcular. `Number.isNaN()` comprueba el valor recibido, no intenta convertir una cadena por su cuenta.

[MDN · Number](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Number) · [MDN · typeof](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/typeof)

## Ausencia de valor y valores por defecto

Un campo puede **faltar** o contener un valor que cuenta como falso. No son la misma situación: un saldo de cero es conocido, mientras que un saldo `undefined` puede estar pendiente de lectura. Usa `??` si quieres suplir solo `null` o `undefined`; usa `||` si cualquier valor *falsy* debe activar la alternativa. `?.` sirve para intentar leer una propiedad sin fallar si su objeto es nulo o indefinido.

```js
const perfil = { alias: "", puntos: 0 };
console.log(perfil.puntos ?? 10, perfil.puntos || 10); // 0, 10
console.log(perfil.alias ?? "Anónimo");               // ""
console.log(perfil.direccion?.ciudad ?? "Sin ciudad"); // "Sin ciudad"
console.log(NaN ?? 10);                               // NaN
```

`??` conserva `false`, cero y texto vacío. `?.` comprueba la parte inmediatamente anterior: si falta `direccion`, el acceso devuelve `undefined` sin intentar leer `ciudad`.

[MDN · Coalescencia nula](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) · [MDN · Encadenamiento opcional](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Optional_chaining)

## Operadores y control de flujo

Un **operador** calcula, compara o combina valores; una **estructura de control** decide cuándo se ejecuta una instrucción. Una comparación como `saldo >= coste` produce un booleano. `if` lo consulta una vez para elegir una rama; `while` lo vuelve a consultar antes de cada vuelta. Por eso un mismo cálculo puede servir para una decisión puntual o para controlar una repetición.

### Escoger entre condición, repetición y acumulación

| Enunciado | Estructura | Detalle |
| --- | --- | --- |
| «Si hay existencias, permite reservar; en caso contrario, avisa» | `if (stock > 0) … else …` | Solo se ejecuta una de las ramas. |
| «Asigna una etiqueta según una condición» | `const estado = nota >= 5 ? "apto" : "no apto"` | El operador ternario **produce un valor**. |
| «Muestra los números del 1 al 3» | `for (let i = 1; i <= 3; i++)` | Decide si el límite se incluye (`<=`) o no (`<`). |
| «Repite mientras quede saldo» | `while (saldo > 0)` | Algo dentro del bucle debe cambiar la condición. |
| «Suma las notas» | `for (const nota of notas)` | Recorre valores; inicializa la suma **antes** del bucle. |

```js
let saldo = 7;
const coste = 3;
let viajes = 0;
while (saldo >= coste) {
  saldo -= coste;
  viajes++;
}
console.log(viajes, saldo); // 2, 1
```

**Prueba de borde:** con un saldo inicial de `3` debe admitirse un viaje. `saldo > coste` lo rechazaría por error.

```js
let aprobadas = 0;
for (const nota of [4, 5, 8]) {
  if (nota >= 5 && nota <= 10) aprobadas += 1;
}
console.log(aprobadas);                // 2
console.log("5" == 5, "5" === 5);      // true, false
console.log(7 % 2, !0, Boolean("0")); // 1, true, true
```

`%` da el resto; `&&` exige que se cumplan las dos condiciones. El número `0` es *falsy*, pero la cadena `"0"` es *truthy*.

[MDN · Expresiones y operadores](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Expressions_and_operators) · [MDN · Bucles](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Loops_and_iteration)

## Funciones y callbacks

Una **función** reúne instrucciones que puedes ejecutar por su nombre. Sus parámetros nombran las entradas y `return` entrega el resultado al código que la llamó. Un **callback** no es otra sintaxis de función: es la función que pasas como argumento para que otra operación decida cuándo llamarla.

### Diseñar una función que se pueda reutilizar

Escribe primero **qué recibe y qué devuelve**. Para «calcular el precio final» hacen falta dos números, y el resultado debe ser otro número que se pueda sumar o mostrar más tarde.

```js
function precioFinal(precio, rebaja = 0) {
  return precio - rebaja;
}
const ticket = precioFinal(12, 2) + precioFinal(3);
console.log(ticket); // 13
```

Si la función solo imprimiese el precio, sumar sus dos resultados daría `NaN` (`undefined + undefined`). El parámetro por defecto se usa al omitir el argumento o pasar `undefined`, no al pasar `null`.

```js
function doble(n) { return n * 2; }
function aplicar(valor, operacion) { return operacion(valor); }
console.log(aplicar(4, doble)); // 8
```

`n` es un parámetro; `4` es el argumento que recibe la operación. En `aplicar(4, doble)` pasamos la función. Si escribiésemos `doble(4)` en su lugar, pasaríamos el número `8`, que no se puede invocar.

[MDN · Funciones](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Functions)

## Retorno en funciones flecha

Una función flecha puede tener una sola **expresión** como cuerpo: en ese caso devuelve su resultado sin escribir `return`. Si añades llaves, el cuerpo pasa a ser un **bloque de instrucciones**. Puedes calcular o imprimir valores dentro, pero para devolver uno tienes que indicarlo. Predice qué guardará `map()` en cada uno de estos tres casos.

```js
const a = [1, 2].map(n => n * 2);
const b = [1, 2].map(n => { return n * 2; });
const c = [1, 2].map(n => { console.log(n * 2); });
console.log(a, b, c); // [2, 4], [2, 4], [undefined, undefined]
```

!!! warning "Ver un número en consola no significa haberlo devuelto"

    El tercer callback imprime `2` y `4`, pero su resultado en cada llamada es `undefined`. `map()` guarda ese resultado, no lo que se ve en consola.

[MDN · Funciones flecha](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

## Depuración en el navegador

**Depurar** consiste en encontrar la primera instrucción en la que lo que ocurre deja de coincidir con lo que esperabas. La consola sirve para inspeccionar valores; un punto de interrupción te permite hacerlo justo antes de que una línea se ejecute. Es útil incluso cuando no hay ningún mensaje de error.

### Seguir un resultado incorrecto paso a paso

Si dos unidades más una producen `"21"` en vez de `3`, puede que no haya ningún error rojo: el programa ha ejecutado una concatenación válida.

1. En las herramientas de desarrollo, abre **Fuentes / Sources** y coloca un punto de interrupción en la línea donde calculas el resultado.
2. Repite la acción que falla. Cuando se detenga, consulta `cantidad` y `typeof cantidad` en la consola. Compara `"2"` con `2`.
3. Avanza una línea y mira el resultado. Corrige la conversión **donde entra el dato**, no al final: `Number("21")` ya no recupera la suma que querías.

Abre las herramientas de desarrollo y compara qué ocurre con este HTML. Ejecuta cada línea de JavaScript por separado en la consola:

```html
<p id="nota">7</p>
```

```js
document.querySelector("#nota").textContent;  // "7"
document.querySelector("nota");               // null: busca la etiqueta <nota>
document.querySelector("nota").textContent;   // TypeError: se intenta leer null
notaInexistente;                              // ReferenceError: no está declarada
```

Empieza por el archivo y la línea del primer error. Inspecciona el elemento y evalúa solo el selector antes de encadenar propiedades.

[MDN · ¿Qué salió mal?](https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/What_went_wrong)
