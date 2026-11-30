# Pregunta tipo 2: Inscripción a torneo — PixelCup (Vanilla JS)

## Contexto

La organización del torneo escolar **PixelCup** necesita un formulario web de inscripción para participantes. Debes construir el formulario en **HTML5**, validar sus campos en el cliente y capturar el envío con **JavaScript puro (Vanilla JS)** para imprimir los datos recogidos en `console.log` sin recargar la página.

---

## 1. Campos del formulario

Elige las etiquetas y atributos HTML5 que mejor se adapten a cada dato:

1. **Nombre completo**: obligatorio, entre **5 y 50 caracteres**.
2. **Alias (Nick)**: obligatorio, entre **3 y 15 caracteres**; solo se permiten letras sin tildes, números y guion bajo (`_`) mediante expresión regular.
3. **Edad**: obligatoria, número entero entre **14 y 30 años**.
4. **Modalidad** *(selección única obligatoria mediante botones `radio`)*:
   - `Individual`
   - `Parejas`
   - `Equipos (5v5)`
5. **Material necesario** *(selección múltiple opcional mediante checkboxes)*:
   - *Traigo portátil propio*
   - *Necesito ratón*
   - *Necesito auriculares*
   - *Juego con mando*
6. **Observaciones**: campo de texto largo (`<textarea>`), opcional, máximo **120 caracteres**.

### Botones y accesibilidad
- Incluye un botón de envío (`submit`) y un botón de limpieza (`reset`).
- Asocia cada campo con su `<label>` correspondiente (`for` / `id`) y añade `placeholder` claros.

---

## 2. Validación nativa HTML5 y envío con JavaScript

1. **Validación en cliente:**
   - Usa los tipos y atributos HTML5 (`required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern`). El navegador debe rechazar los campos inválidos incluso con JavaScript desactivado.
   - En **Nombre completo**, el patrón debe exigir al menos 5 caracteres sin contar los espacios exteriores. Los espacios interiores sí cuentan.
2. **Captura del evento `submit`:**
   - Intercepta el envío y evita la recarga de la página con `event.preventDefault()`.
   - Si el formulario es válido, recoge todos los campos (incluyendo **Material necesario** en un array) y muéstralos por consola con `console.log(...)`.
3. **Botón de limpieza (`reset`):**
   - Al pulsar limpiar, se deben vaciar los campos y restaurar el estado inicial sin mensajes residuales.

---

## 3. Rúbrica de evaluación (10 puntos)

| Criterio | Puntos | Qué se evalúa |
| --- | :---: | --- |
| **Estructura HTML5 y accesibilidad** | **3.0** | Uso adecuado de `input`, `radio`, `checkbox`, `textarea`, `fieldset`/`legend`, `label` y botones `submit`/`reset`. |
| **Validación de campos** | **3.0** | Longitud de nombre, regex del alias (`[a-zA-Z0-9_]{3,15}`), rango de edad (14–30), modalidad obligatoria, límite de observaciones y control de espacios. |
| **Lógica JS (`submit` y `console.log`)** | **3.0** | `addEventListener("submit", ...)`, `preventDefault()`, lectura completa con `FormData` (usando `getAll` para los checkboxes) y salida clara por consola. |
| **Presentación y UX** | **1.0** | Maquetación ordenada, feedback visual claro y funcionamiento correcto del `reset`. |

---

## 4. Pistas útiles

- Puedes recoger los datos fácilmente con `new FormData(formulario)`.
- Recuerda usar `formData.getAll("material")` para obtener todas las casillas marcadas en un array.
