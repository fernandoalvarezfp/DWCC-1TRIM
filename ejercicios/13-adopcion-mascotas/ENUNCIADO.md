# Pregunta tipo 1: Solicitud de adopción — Refugio Patitas (Vanilla JS)

## Contexto

El refugio de animales **Patitas** quiere habilitar un formulario web para recoger solicitudes de adopción. Debes maquetar el formulario en **HTML5**, validar los datos en el cliente y capturar el envío con **JavaScript puro (Vanilla JS)** para mostrar la solicitud completa en la consola (`console.log`) sin recargar la página.

---

## 1. Campos del formulario

Elige las etiquetas y atributos HTML5 más adecuados para cada dato:

1. **Nombre del solicitante**: obligatorio, entre **4 y 40 caracteres**.
2. **Correo electrónico**: obligatorio, debe ser un email válido.
3. **Código postal**: obligatorio, exactamente **5 dígitos** (validado con expresión regular).
4. **Edad del solicitante**: obligatoria, número entero entre **18 y 99 años**.
5. **Mascota preferida** *(selección única obligatoria mediante lista desplegable `<select>`)*:
   - Opción inicial vacía: `Selecciona una mascota...`
   - `Perro`
   - `Gato`
   - `Conejo`
6. **Condiciones del hogar** *(selección múltiple opcional mediante checkboxes)*:
   - *Vivienda con terraza o jardín*
   - *He tenido mascotas antes*
   - *Convivo con niños pequeños*
   - *Teletrabajo / tiempo en casa*

### Botones y accesibilidad
- Incluye un botón de envío (`submit`) y un botón de limpieza (`reset`).
- Asocia cada campo con su `<label>` correspondiente (`for` / `id`) y añade `placeholder` orientativos.

---

## 2. Validación nativa HTML5 y envío con JavaScript

1. **Validación en cliente:**
   - Usa los tipos y atributos HTML5 (`required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern`). El navegador debe rechazar los campos inválidos incluso con JavaScript desactivado.
   - En **Nombre**, el patrón debe exigir al menos 4 caracteres sin contar los espacios exteriores. Los espacios interiores sí cuentan.
2. **Captura del evento `submit`:**
   - Intercepta el envío y evita la recarga de la página con `event.preventDefault()`.
   - Si el formulario es válido, construye un objeto con todos los campos (incluyendo las **condiciones del hogar** en un array) y muéstralo con `console.log(...)`.
3. **Botón de limpieza (`reset`):**
   - Al pulsar limpiar, se deben vaciar los campos y borrar cualquier estado de validación o mensaje previo.

---

## 3. Rúbrica de evaluación (10 puntos)

| Criterio | Puntos | Qué se evalúa |
| --- | :---: | --- |
| **Estructura HTML5 y accesibilidad** | **3.0** | Uso correcto de `input`, `select`, `fieldset`/`legend`, `label` vinculados, `placeholder` y botones `submit`/`reset`. |
| **Validación de campos** | **3.0** | Longitud del nombre, formato email, regex de 5 dígitos en código postal, rango de edad (18–99), `select` obligatorio y control de espacios. |
| **Lógica JS (`submit` y `console.log`)** | **3.0** | `addEventListener("submit", ...)`, `preventDefault()`, recogida completa con `FormData` (incluyendo `getAll` para checkboxes) y salida clara por consola. |
| **Presentación y UX** | **1.0** | Diseño limpio, feedback visual de campos válidos/inválidos y funcionamiento correcto del `reset`. |

---

## 4. Pistas útiles

- Usa `new FormData(formulario)` dentro del manejador de `submit`.
- Para recoger múltiples checkboxes con el mismo `name`, utiliza `formData.getAll("condiciones")`.
