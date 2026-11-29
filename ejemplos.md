## fundamentos

Un campo admite una cantidad de cero. ¿Cuál de las dos expresiones conserva ese valor?

```js
const pedido = { cantidad: 0 };
console.log(pedido.cantidad || 1);   // 1
console.log(pedido.cantidad ?? 1);   // 0
console.log(pedido.envio?.importe);  // undefined
```

`||` evalúa si el valor es *falsy*. `??` solo usa la alternativa con `null` o `undefined`. `?.` evita acceder a `importe` si falta `envio`.

## cadenas

Para limpiar una lista escrita en una sola línea, elige primero qué debe seguir siendo texto y en qué paso necesitas un array. Sigue el tipo del resultado después de cada operación y comprueba si cambia la entrada original.

```js
const entrada = "  Ana,LUIS  ";
const nombres = entrada.trim().toLowerCase().split(",");
console.log(nombres.join(" / ")); // ana / luis
console.log(entrada.length);      // 12
```

El texto original conserva sus cuatro espacios exteriores. `trim()` devuelve otra cadena y `split()` cambia el tipo del resultado: ahora tenemos un array y podemos usar `join()`.

## arrays

Partimos siempre de los mismos tres números. Antes de ejecutar el código, predice qué operación mantendrá tres posiciones, cuál puede quedarse con menos y cuál devolverá un número en vez de un array.

```js
const valores = [2, 3, 2];
console.log(valores.map(n => n * 2));                 // [4, 6, 4]
console.log(valores.filter(n => n % 2 === 0));        // [2, 2]
console.log(valores.reduce((suma, n) => suma + n, 0)); // 7
```

Prueba con `[]`: los dos primeros resultados son arrays vacíos. La suma devuelve `0` porque ese es el acumulador inicial.

## objetos

Una desestructuración puede separar datos y una copia superficial puede sustituir una propiedad, pero ninguna de las dos duplica automáticamente los objetos interiores. Sigue la referencia a `stock` para predecir qué ficha verá el cambio.

```js
const libro = { titulo: "JavaScript", precio: 20, stock: { aula: 3 } };
const { titulo: nombre, ...datos } = libro;
const oferta = { ...libro, precio: 15 };
oferta.stock.aula = 1;
console.log(nombre, datos.precio, libro.precio); // JavaScript 20 20
console.log(libro.stock.aula);                  // 1
```

`...datos` recoge las propiedades restantes. `...libro` expande las propiedades en otro objeto: el precio se puede cambiar por separado, pero ambas referencias a `stock` siguen apuntando al mismo objeto.

## dom

Con una lista `<ul id="lista"></ul>` ya presente en el documento:

```js
const lista = document.querySelector("#lista");
const viva = lista.children;
const fija = lista.querySelectorAll("li");
const elemento = document.createElement("li");
elemento.textContent = "Repasar eventos";
lista.appendChild(elemento);
console.log(viva.length, fija.length); // 1, 0
```

Crear el nodo no lo inserta. La colección viva refleja la inserción, pero la selección que se hizo antes con `querySelectorAll()` sigue vacía.

## eventos

En un manejador registrado sobre un contenedor, el lugar del clic y el lugar donde se atiende pueden ser distintos. Compara un clic en el botón con otro en el espacio del artículo para distinguir ambos valores.

```html
<article id="tarjeta"><button type="button">Guardar</button></article>
<script>
  const tarjeta = document.querySelector("#tarjeta");
  tarjeta.addEventListener("click", event => {
    console.log(event.target.tagName, event.currentTarget.tagName);
  });
</script>
```

Pulsa el botón: verás `BUTTON ARTICLE`. El clic nace en el botón y llega por burbujeo al manejador de la tarjeta. Pulsar directamente en el artículo produce `ARTICLE ARTICLE`.

## formularios

Dos controles con el mismo `name` permiten enviar varias respuestas a una pregunta. Antes de probar las casillas, predice qué lista de valores se recogerá al marcar una, las dos o ninguna.

```html
<form id="turnos">
  <label><input type="checkbox" name="turno" value="mañana" checked> Mañana</label>
  <label><input type="checkbox" name="turno" value="tarde"> Tarde</label>
  <button type="submit">Comprobar</button>
</form>
<script>
  document.querySelector("#turnos").addEventListener("submit", event => {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    console.log(datos.getAll("turno"));
  });
</script>
```

El primer envío muestra `["mañana"]`. Marca también «Tarde» y vuelve a enviar: verás ambos valores. Si desmarcas las dos casillas, el resultado será `[]`; no se envía un `false` por cada casilla.
