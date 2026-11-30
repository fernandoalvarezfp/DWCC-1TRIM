# Solución para el docente

Versión resuelta e independiente del catálogo. La plantilla para el alumnado está en la carpeta superior. Esta carpeta contiene su propio HTML, CSS y JavaScript; puedes copiarla por separado.

## Abrir la solución

Abre `index.html` dentro de esta carpeta en un navegador moderno. Aparecen cuatro libros con total **90.00 €** y media **22.50 €**.

Si el navegador no ofrece `crypto.randomUUID()` al abrir un archivo local, `crearIdLibro()` usa un contador con el prefijo `local-`. No hace falta servidor. Se necesita soporte para `toSorted`, `Object.hasOwn` y `at`.

## Correspondencia con los 32 TODOs

Los comentarios numerados de `app.js` señalan la solución de cada paso.

| Pasos | Funciones o zona | Criterio de corrección |
| --- | --- | --- |
| 01–02 | Estado inicial, `leerCampo` | Copia de array y acceso con clave dinámica |
| 03–06 | `normalizarLibro` | Desestructuración con alias/default, strings limpios, slug, etiquetas y objeto nuevo |
| 07 | `prepararLibros` | `map` crea un array de objetos normalizados |
| 08–10 | `resumirTitulo`, `obtenerIniciales`, `analizarTexto` | Strings vacíos/cortos, prefijos, sufijos y posición ausente |
| 11–14 | `quitarId`, `inspeccionarObjeto`, `obtenerIdioma`, `explorarCopia` | Rest, introspección, opcionalidad y referencias superficiales |
| 15–17 | `cambiarPrecio`, `buscarPorId`, `comprobarDisponibilidad` | Actualización inmutable, búsqueda y predicados |
| 18–20 | `ordenarLibros`, `filtrarLibros`, `calcularResumen` | Comparadores, filtros combinados y acumulación con caso vacío |
| 21 | `conectarDOM` | Seleccionar una vez y guardar referencias |
| 22–25 | Tarjetas, listado y resumen | Nodos seguros, clases, dataset, reemplazo y presentación |
| 26 | `actualizarVista` | Estado completo → filtros → orden → render |
| 27–28 | Lectura y validación | Distinguir strings, números y booleanos; aceptar cero |
| 29–32 | Eventos, alta, eliminación e inicio | Registro único, validación previa, delegación y actualización |

Los experimentos de consola no necesitan una interfaz adicional. Por ejemplo, `cambiarPrecio` devuelve otro array; no cambia el catálogo por sí sola. La versión del alumno usa un listener de submit al final del archivo; aquí está agrupado en `registrarEventos`. Ambas opciones son válidas si se registra una sola vez.

## Preguntas útiles para corregir

- **`map` vs. `filter`:** transformar todos los elementos no es seleccionar algunos.
- **`find` vs. `filter`:** un elemento o `undefined`, frente a un array.
- **Copia superficial:** después del spread, `detalles` sigue compartido. No se modifica en esta solución.
- **Alias y defaults:** `editorial = "Desconocida"` sustituye `undefined`, no `null`.
- **`??` vs. `||`:** el primero conserva `""`, `0` y `false`.
- **`Object.hasOwn`:** una propiedad con valor `undefined` también puede existir.
- **Ordenación:** `sort` muta y sin comparador ordena números como texto; `toSorted` evita mutar.
- **Array vacío:** `every` devuelve `true`, `some` devuelve `false`; `reduce` necesita el acumulador inicial.
- **Precio vacío:** `Number("")` es `0`; comprobar el vacío debe preceder a la conversión.
- **DOM seguro:** `textContent` muestra texto literal; nunca interpreta títulos como HTML.
- **Eventos:** `preventDefault` cancela la acción del navegador; no equivale a detener la propagación.
- **Normalización:** recibe etiquetas como string una sola vez, al cargar o dar de alta; el render recibe arrays.

No hay una única solución válida. Acepta variaciones que respeten el contrato y practiquen el método del paso. Por ejemplo, `[...datos].sort(comparador)` también ordena sin mutar el array original.

## Pruebas automatizadas

Desde la carpeta del proyecto:

```bash
node --test solucion/app.test.cjs
```

O, desde esta carpeta: `node --test app.test.cjs`. Usa Node moderno con soporte para `toSorted`; se verificó con Node 26. No se instala ninguna librería.

Las 12 pruebas cubren las funciones de datos y los flujos de filtros, alta, validación y eliminación usando un **DOM mínimo simulado**. No prueban un motor real de navegador, estilos, foco, teclado ni la validación nativa de los inputs.

## Comprobación manual en navegador

Recarga antes de cada caso independiente:

1. Sin filtros: 4 libros, total 90.00, media 22.50.
2. Solo disponibles: 3 libros, total 65.00.
3. Buscar ` JAVASCRIPT `: 2 libros, total 50.00.
4. Buscar `ana` con máximo 25: solo el libro 1, total 20.00.
5. Precio máximo 0: sin resultados; borrar el límite recupera los libros.
6. Ordenar por precio: 15, 20, 25, 30; volver al orden original: ids 1, 2, 3, 4.
7. Buscar algo inexistente: mensaje de estado vacío y resumen a cero.
8. Enviar título/autor en blanco o precio vacío/negativo: error, sin borrar campos ni guardar.
9. Añadir un libro a precio 0: se acepta, se limpia el formulario y aparece el mensaje de éxito.
10. Usar un título `<img src=x>`: aparece como texto, no como imagen.
11. Añadir con filtros activos: se mantienen, aunque oculten el nuevo libro.
12. Eliminar un libro recién creado: funciona sin registrar nuevos listeners.
13. Recorrer con Tab y enviar con Enter; comprobar estilos, anuncios de estado y comportamiento del foco.

## Límites deliberados

- No se guardan datos: recargar restaura el catálogo. No hay servidor de aplicación ni peticiones externas.
- Los precios usan números de JavaScript para practicar; no es contabilidad de producción.
- La abreviación usa `length`/`slice`, no segmentación de emojis; el slug solo cambia espacios por guiones.
- `normalizarLibro` presupone los tipos del contrato del ejercicio; el formulario valida antes de llamarla.
- La solución está en una carpeta separada para no revelar respuestas en el código del alumno; exclúyela si distribuyes el ejercicio sin solucionario.
