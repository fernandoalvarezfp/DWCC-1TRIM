## Estructura y controles

Un **formulario** agrupa controles para recoger una respuesta del usuario. Cada control representa una decisión o un dato; su etiqueta explica qué introducir y su `name` identifica la respuesta al recogerla. Diseña primero qué respuestas necesitas y después elige las etiquetas HTML que mejor las expresen.

### Del enunciado al primer campo

Si el enunciado dice «elige **un** turno, marca **varios** días e indica **cuántas** plazas», ya tienes tres decisiones: radios para el turno, casillas para los días y un número para las plazas. Antes de escribir JavaScript, anota para cada dato **qué control lo recoge, con qué `name` lo leerás y qué valor sería inválido**.

1. Crea `index.html` y `app.js` en la misma carpeta. En el `<head>` del HTML coloca `<script src="app.js" defer></script>` para que el script pueda encontrar los controles.
2. En el `<body>`, abre un `<form>` con un `id` y coloca dentro las etiquetas, los campos y un botón de envío. Empieza con un único campo.
3. Comprueba que pulsar la etiqueta enfoca el campo y que el navegador rechaza un envío vacío si el campo es obligatorio.
4. Añade los demás controles. Por último, escucha `submit` en **ese formulario** para leer los datos y mostrar el resultado.

```html
<form id="inscripcion">
  <label for="correo">Correo de contacto (obligatorio)</label>
  <input type="email" id="correo" name="email" required
         autocomplete="email" placeholder="nombre@ejemplo.es">
  <button type="submit">Inscribirme</button>
</form>
```

| Pieza | Qué hace en este fragmento |
| --- | --- |
| `id="inscripcion"` | Permite seleccionar **el formulario** con `document.querySelector("#inscripcion")`. |
| `for="correo"` e `id="correo"` | Asocian el texto visible al campo. Cada `id` debe ser único en el documento. |
| `name="email"` | Da nombre al **dato**: se lee con `form.elements.email` o `datos.get("email")`, no con `datos.get("correo")`. |
| `value` | Es el contenido del control. En este ejemplo comienza vacío; al escribir, se lee el valor actual en `.value`. |
| `placeholder` y `autocomplete` | El primero da una pista que desaparece al escribir; el segundo ayuda al navegador a sugerir un correo. Ninguno sustituye al `<label>`. |

### Elegir el tipo de `input`

Los fragmentos de la tabla muestran solo el control: al usarlos, añade una etiqueta como en el ejemplo anterior.

| Si necesitas… | Fragmento mínimo | Detalle que cambia el resultado |
| --- | --- | --- |
| Un nombre o un término de búsqueda | `<input type="text" name="nombre" maxlength="40">` o `<input type="search" name="q">` | Ambos devuelven texto. Usa `trim()` si sobran espacios en los extremos. |
| Un correo o una dirección web | `<input type="email" name="email">` o `<input type="url" name="web">` | El navegador comprueba el formato de un valor no vacío, no que el buzón o la web existan. |
| Una contraseña | `<input type="password" name="clave" minlength="8">` | Oculta el texto en pantalla. Añade `required` si tampoco se admite vacío. |
| Un teléfono | `<input type="tel" name="tel" pattern="[0-9]{9}">` | El ejemplo pide exactamente nueve dígitos. Un teléfono es texto: los ceros iniciales cuentan. |
| Una cantidad para calcular | `<input type="number" name="plazas" min="1" max="6" step="1">` | `min` y `max` limitan el valor, no el número de caracteres. |
| Un nivel aproximado | `<input type="range" name="nivel" min="0" max="10" value="5">` | Para mostrar el número mientras se arrastra, lee `.value` en el evento `input`. |
| Una fecha o una hora | `<input type="date" name="dia">` o `<input type="time" name="hora">` | Una fecha elegida se lee como `AAAA-MM-DD`, aunque el navegador la muestre en otro formato. `datetime-local` reúne fecha y hora local. |
| Un color | `<input type="color" name="color" value="#336699">` | El valor del ejemplo es una cadena hexadecimal, no el nombre del color. |
| Un archivo | `<input type="file" name="foto" accept="image/*">` | Lee el archivo en `.files[0]`; `accept` orienta el selector. Con `multiple` se puede elegir más de uno. |

[MDN · Tipos de input](https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/input)

### Elegir entre radio, checkbox y select

**Una opción de un grupo pequeño:** usa radios con el mismo `name`, distintos `value` y una etiqueta por opción. `<fieldset>` agrupa los controles y `<legend>` expresa la pregunta común.

```html
<fieldset>
  <legend>¿En qué turno asistirás?</legend>
  <label><input type="radio" name="turno" value="M" required> Mañana</label>
  <label><input type="radio" name="turno" value="T"> Tarde</label>
</fieldset>
```

Al elegir «Tarde» se envía `turno=T`. `required` en un radio exige **una selección en el grupo**. En cambio, `required` en una casilla exige marcar **esa casilla concreta**: sirve para aceptar condiciones, no para expresar «marca al menos uno de estos tres días».

**Varias respuestas independientes:** usa casillas. Si se recogerán como lista, repite `name` y distingue los `value`. `checked` fija la selección inicial.

```html
<fieldset>
  <legend>¿Qué días puedes asistir?</legend>
  <label><input type="checkbox" name="dia" value="L" checked> Lunes</label>
  <label><input type="checkbox" name="dia" value="J"> Jueves</label>
</fieldset>
```

**Una opción de una lista cerrada:** usa `select`. En un desplegable obligatorio, una primera opción con `value=""` permite detectar que todavía no se ha elegido nada.

```html
<label for="grupo">Grupo</label>
<select id="grupo" name="grupo" required>
  <option value="">Elige un grupo</option>
  <option value="A">Grupo de mañana</option>
  <option value="B">Grupo de tarde</option>
</select>
```

Al escoger «Grupo de tarde», `select.value` vale `"B"`. Si añades `multiple`, puede haber varias opciones elegidas: en ese caso lee `new FormData(form).getAll("grupo")`.

**Texto libre con sugerencias:** `datalist` sugiere opciones, pero **no obliga** a escoger una de ellas. En este fragmento también se puede escribir «C3».

```html
<label for="aula">Aula</label>
<input id="aula" name="aula" list="aulas">
<datalist id="aulas"><option value="A1"></option><option value="B2"></option></datalist>
```

**Texto de varias líneas:** usa `<textarea>`. `rows` cambia la altura visible; `maxlength`, cuánto se puede escribir. Para dar un valor inicial, escríbelo entre las etiquetas. El contenido actual se lee con `.value`.

```html
<label for="notas">Observaciones (máximo 200 caracteres)</label>
<textarea id="notas" name="notas" rows="3" maxlength="200"></textarea>
```

[MDN · Elemento form](https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/form) · [MDN · Elemento label](https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/label)

## Tipos de botón

Dentro de un formulario, el atributo `type` dice al navegador qué hacer al activar el botón. `submit` intenta enviar, `reset` restablece los controles y `button` deja la acción en manos de tu código. El texto «Ayuda» o «Enviar» orienta al usuario, pero no decide ese comportamiento.

```html
<form>
  <input name="alias" value="Ana" aria-label="Alias">
  <button type="button">Mostrar ayuda</button>
  <button type="reset">Restablecer</button>
  <button type="submit">Enviar</button>
</form>
```

El primer botón no envía ni borra nada: se le puede asociar un manejador de ayuda. El segundo repone «Ana». El tercero intenta enviar el formulario; omitir `type` aquí suele producir ese mismo envío.

[MDN · Elemento button](https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/button)

## Lectura de campos

Leer un campo es consultar **su estado actual**, que no tiene por qué coincidir con el valor inicial del HTML. En los campos de texto y números ese estado se lee con `.value`; en una casilla, lo que cambia al pulsar es `.checked`. `form.elements` da acceso a los controles del formulario antes de decidir cómo interpretar sus valores.

```html
<form id="pedido">
  <input type="number" name="cantidad" value="0" aria-label="Cantidad">
  <label><input type="checkbox" name="urgente" value="si"> Urgente</label>
</form>
```

```js
const { cantidad, urgente } = document.querySelector("#pedido").elements;
console.log(cantidad.value, typeof cantidad.value); // "0", "string"
console.log(urgente.value, urgente.checked);        // "si", false
const unidades = cantidad.value === "" ? null : Number(cantidad.value);
console.log(unidades); // 0: no se confunde con campo vacío
```

La casilla conserva su `value` aunque no esté marcada. Para saber si el usuario la ha marcado, lee `checked`.

### Qué leer según el control

En estas expresiones, `form` es el formulario y los nombres son los de los fragmentos anteriores. Lee los valores **cuando ocurra el evento**, no solo al cargar la página.

| Dato | Expresión | Resultado esperado |
| --- | --- | --- |
| Texto, correo o área de texto | `form.elements.email.value.trim()` | Cadena sin espacios exteriores. |
| Cantidad | `form.elements.plazas.valueAsNumber` | Un número; `NaN` si está vacío. Compruébalo con `Number.isNaN()` antes de calcular. |
| Casilla individual | `form.elements.urgente.checked` | `true` o `false`, independientemente del atributo `value`. |
| Radio seleccionado | `form.querySelector('input[name="turno"]:checked')?.value` | `"M"`, `"T"` o `undefined` si no hay selección. |
| Desplegable sencillo | `form.elements.grupo.value` | El `value` de la opción, no su etiqueta visible. |
| Archivo opcional | `form.elements.foto.files[0]?.name` | Nombre del primer archivo o `undefined`. |

[MDN · HTMLFormElement.elements (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/elements) · [MDN · checked (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/checked)

## Datos recogidos por `FormData`

`FormData` recoge una **instantánea de pares nombre–valor** preparados para el envío. No es un inventario de todos los controles visibles: los campos sin `name`, los deshabilitados y las casillas sin marcar no aportan una entrada. Una misma clave puede aparecer varias veces. En la lámina hay dos casillas en pantalla, pero solo una entrada en los datos.

```html
<form id="taller">
  <input id="aula" value="B1" aria-label="Aula">
  <label><input type="checkbox" name="dia" value="lunes" checked> Lunes</label>
  <label><input type="checkbox" name="dia" value="martes" checked> Martes</label>
  <label><input type="checkbox" name="dia" value="jueves"> Jueves</label>
</form>
```

```js
const datos = new FormData(document.querySelector("#taller"));
console.log(datos.get("dia"));    // "lunes": solo el primero
console.log(datos.getAll("dia")); // ["lunes", "martes"]
console.log(datos.get("aula"));   // null: el campo tiene id, pero no name
```

`FormData` recoge los valores en el momento de su creación. Si el usuario cambia la selección, crea otro `FormData` para leer los valores actuales.

**Cómo averiguar qué se va a enviar.** Con el formulario `#taller` de arriba, recorre los pares en vez de imprimir solo el objeto:

```js
for (const [nombre, valor] of new FormData(document.querySelector("#taller"))) {
  console.log(nombre, valor);
}
// dia lunes
// dia martes
```

`Object.fromEntries(datos)` es cómodo cuando las claves son únicas, pero aquí dejaría solo `{ dia: "martes" }`. Para guardar los dos días en un objeto usa `{ dias: datos.getAll("dia") }`. Un `get()` sin coincidencias devuelve `null`; `getAll()` devuelve `[]`.

[MDN · FormData](https://developer.mozilla.org/es/docs/Web/API/FormData) · [MDN · getAll() (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/FormData/getAll)

## Campos deshabilitados y de solo lectura

Los dos estados impiden editar el valor, pero resuelven necesidades distintas. `disabled` deja el control fuera de los datos del formulario. `readonly`, en controles que lo admiten como los de texto, permite mostrar un dato que el usuario no puede cambiar y que sí se recoge si tiene `name`.

```html
<form id="registro">
  <input name="curso" value="DAW" readonly aria-label="Curso">
  <input name="grupo" value="B" disabled aria-label="Grupo">
</form>
```

```js
const datos = new FormData(document.querySelector("#registro"));
console.log(datos.get("curso"), datos.get("grupo")); // "DAW", null
```

El usuario no puede editar ninguno de los dos. La diferencia para el envío es que `readonly` conserva el campo y `disabled` lo excluye.

[MDN · disabled (inglés)](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled) · [MDN · readonly (inglés)](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/readonly)

## Envío

El **envío** es el momento en que se confirma el conjunto de los datos, no necesariamente el momento de hacer clic. Si el formulario supera la validación nativa, se dispara `submit`. Puedes dejar que el navegador envíe los datos a un destino o cancelar esa acción para tratarlos con JavaScript en la propia página.

### ¿Enviar a una dirección o resolver el ejercicio en la página?

- **Envío HTML:** `action` indica la URL de destino; `method="get"` añade los datos a la URL (`?texto=DOM`) y es el valor por defecto. `method="post"` los envía en el cuerpo de la petición. Para subir archivos con un envío HTML se usa `method="post" enctype="multipart/form-data"`. Hace falta un servidor que reciba ese envío.
- **Ejercicio local:** no hace falta inventar un `action`. Escucha `submit`, llama a `preventDefault()` y usa los datos para actualizar la página. Así puedes probar el resultado en el examen sin un servidor.

```html
<form id="buscar">
  <label>Buscar <input name="texto" required></label>
  <button type="submit">Buscar</button>
</form>
<p id="resultado" aria-live="polite"></p>
```

```js
document.querySelector("#buscar").addEventListener("submit", e => {
  e.preventDefault();
  const termino = e.currentTarget.elements.texto.value.trim();
  document.querySelector("#resultado").textContent =
    termino ? `Has buscado: ${termino}` : "Escribe un término de búsqueda.";
});
```

Escribe «DOM» y pulsa Intro: se ve **Has buscado: DOM** sin recargar. Prueba después con espacios: `required` comprueba que hay caracteres, pero no elimina espacios; de ahí el `trim()`. Usa `textContent` para mostrar el dato como texto.

[MDN · Evento submit](https://developer.mozilla.org/es/docs/Web/API/HTMLFormElement/submit_event)

## Validación nativa

**Validar** es comprobar si el dato cumple las reglas de entrada antes de aceptarlo. Con la validación nativa declaras esas reglas en el HTML: presencia, formato, longitud o rango. El navegador las comprueba al intentar enviar. Un campo opcional puede estar vacío aunque tenga una restricción de formato; añade `required` cuando el dato deba existir.

### Traducir las reglas del enunciado a HTML

| Regla | Cómo escribirla | Prueba en el navegador |
| --- | --- | --- |
| «No puede quedar vacío» | `required` | Intenta enviar sin rellenarlo. En una casilla exige que esté marcada. |
| «Entre 3 y 8 caracteres» | `minlength="3" maxlength="8"` | Escribe solo dos caracteres. Si también es obligatorio, añade `required`. |
| «Correo con formato válido» | `type="email"` | Escribe `ana` y luego `ana@ejemplo.es`. |
| «Entre 0 y 10, en medios puntos» | `type="number" min="0" max="10" step="0.5"` | `0` y `7.5` son válidos; `11` y `7.2`, no. |
| «Dos letras mayúsculas y tres dígitos» | `pattern="[A-Z]{2}[0-9]{3}"` en un campo de texto | `AB123` cumple; `XAB123` no. El patrón debe coincidir con **todo** el valor; no se escribe entre `/`. |

```html
<form>
  <label>Alias <input name="alias" required minlength="3" maxlength="8"
                      pattern="[A-Za-z]+"></label>
  <label>Nota <input type="number" name="nota" required min="0" max="10" step="0.5"></label>
  <button>Guardar</button>
</form>
```

«Ana» y `7.5` son válidos. «Ana2» incumple el patrón y `7.2` incumple el paso. Si el navegador bloquea el envío, el manejador de `submit` no llega a ejecutarse. `novalidate` en `<form>` omite esta comprobación automática al enviar.

Para localizar la causa, inspecciona `campo.validity`: `valueMissing` indica que falta un valor obligatorio; `typeMismatch`, que no tiene el formato del tipo; `patternMismatch`, que no coincide con el patrón; `rangeUnderflow` y `rangeOverflow`, que está fuera de los límites; `stepMismatch`, que no respeta el paso. Las pseudoclases CSS `:valid` y `:invalid` permiten cambiar el aspecto, pero acompaña el color con una indicación escrita.

[MDN · Validación de restricciones (inglés)](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation)

## Validación con JavaScript

Las reglas que dependen de otros campos o de la aplicación no siempre caben en un atributo HTML. `setCustomValidity()` permite añadir una de esas reglas al sistema de validación del navegador: un mensaje no vacío indica error y la cadena vacía retira ese error propio. Recalcula la regla mientras cambia el dato, para que el usuario pueda corregirlo.

```html
<label>Usuario <input id="usuario" required aria-describedby="error"></label>
<small id="error" aria-live="polite"></small>
```

```js
const campo = document.querySelector("#usuario");
const error = document.querySelector("#error");
campo.addEventListener("input", () => {
  campo.setCustomValidity(campo.value.trim() === "admin" ? "Ese nombre está reservado" : "");
  error.textContent = campo.validity.valid ? "" : campo.validationMessage;
});
campo.addEventListener("blur", () => {
  if (!campo.checkValidity()) campo.reportValidity();
});
```

!!! tip "Comprueba el camino de vuelta al estado válido"

    Escribe `admin`: junto al campo aparece «Ese nombre está reservado» y en la consola `campo.validity.valid` devuelve `false`. Cambia el texto a `ana`: el aviso desaparece y la misma consulta devuelve `true`. Vacía luego el campo: `campo.validity.valueMissing` devuelve `true` porque `required` sigue aplicándose aunque hayas borrado el error personalizado.

### Una regla que depende de dos campos

HTML puede exigir que dos contraseñas estén presentes, pero no que sean iguales. En este fragmento la regla se asocia al campo de confirmación. Recalcula si cambia **cualquiera** de los dos: el usuario también puede corregir la primera contraseña.

```html
<label>Clave <input id="clave" type="password" required></label>
<label>Repite la clave <input id="repetida" type="password" required></label>
```

```js
const clave = document.querySelector("#clave");
const repetida = document.querySelector("#repetida");
function compararClaves() {
  const distintas = repetida.value !== "" && clave.value !== repetida.value;
  repetida.setCustomValidity(distintas ? "Las claves no coinciden." : "");
}
clave.addEventListener("input", compararClaves);
repetida.addEventListener("input", compararClaves);
```

Si están dentro de un formulario, un intento de envío con claves distintas muestra el aviso nativo antes de `submit`. Para comprobar una regla sin mostrar el aviso, usa `checkValidity()`; para comprobarla **y** pedir al navegador que la muestre, `reportValidity()`. No dejes la limpieza del error para `submit`: un error pendiente puede impedir que ese evento se dispare.

[MDN · setCustomValidity() (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/setCustomValidity) · [MDN · ValidityState (inglés)](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState)

## Restablecimiento

**Restablecer** significa recuperar los valores y selecciones iniciales del formulario. **Vaciar** significa asignar valores vacíos de forma explícita. Coinciden solo si el estado inicial ya estaba vacío. El contenido que tu código haya escrito fuera de los controles, como un aviso o un resumen, tiene su propio estado.

```html
<form id="perfil"><label>Alias <input name="alias" value="Ana"></label></form>
```

```js
const perfil = document.querySelector("#perfil");
perfil.elements.alias.value = "Sol";
perfil.reset();
console.log(perfil.elements.alias.value); // "Ana": vuelve al valor inicial
perfil.elements.alias.value = "";
console.log(perfil.elements.alias.value); // "": vaciado explícito
```

Si la página muestra errores en otros nodos del DOM, gestiona también esos mensajes: `reset()` restablece los controles, no el contenido de un `<small>`.

### Si el formulario no funciona, ¿por dónde empiezo?

| Síntoma | Primera comprobación |
| --- | --- |
| No se ejecuta el manejador y la consola dice que no puede leer `addEventListener` de `null`. | Comprueba el `id` en el HTML, el selector en JS y que el script se cargue después de crear el formulario (`defer`). |
| Al pulsar «Mostrar», se envía o se recarga la página. | Si es una acción auxiliar, usa `type="button"`. Si es el envío local, comprueba que `preventDefault()` esté en el manejador de `submit` **del formulario**. |
| Al pulsar «Enviar», el formulario permanece en pantalla y no se ejecuta `submit`. | Comprueba `form.reportValidity()`: puede haber un campo inválido o un mensaje de `setCustomValidity()` que no se ha borrado. |
| Un valor se ve en pantalla pero no aparece en `FormData`. | Revisa `name`, si está `disabled`, si la casilla está marcada y si el control pertenece al formulario que has leído. |
| Al reiniciar queda un aviso antiguo. | En el evento `reset`, vacía el mensaje visible y llama a `setCustomValidity("")` en los controles con reglas propias. |

[MDN · HTMLFormElement.reset()](https://developer.mozilla.org/es/docs/Web/API/HTMLFormElement/reset)
