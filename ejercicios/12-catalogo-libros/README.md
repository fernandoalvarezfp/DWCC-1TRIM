# Repaso de JavaScript: catálogo de libros

El HTML y el CSS están preparados; la lógica queda para ti en **32 TODOs numerados de `app.js`**. Puedes trabajar sin conexión. Si tienes instalado el corrector del laboratorio, ejecuta `npm test -- 12-catalogo-libros` desde la raíz del repositorio. Abre `solucion/index.html` cuando quieras comparar el resultado.

## Cómo empezar

1. Abre `index.html` en el navegador.
2. Abre la consola de las herramientas de desarrollo.
3. Edita `app.js`, guarda y recarga la página.
4. Resuelve los TODOs en orden. Cada uno incluye una mini explicación y una pista o un resultado esperado.

**Al principio no habrá tarjetas y los filtros no funcionarán: es intencionado.** Los valores provisionales permiten cargar la plantilla, pero no resuelven el ejercicio. No hace falta tocar el HTML ni el CSS.

Puedes trabajar las funciones de datos desde la consola antes de conectar la interfaz. Por ejemplo, ejecuta `leerCampo(librosIniciales[0], "precio")` después del TODO 02: debe devolver `20`.

Para añadir libros sin servidor, la plantilla proporciona `crearIdLibro()`. Devuelve un identificador único durante la sesión, incluso si el navegador no ofrece `crypto.randomUUID()` en archivos locales.

## Ruta de trabajo

| Bloque | TODOs | Qué practicas |
| --- | --- | --- |
| Datos y strings | 01–10 | Spread de array, propiedades dinámicas, desestructuración con alias y valores por defecto, normalización y métodos de strings |
| Objetos | 11–15 | Rest, keys/values/entries, hasOwn, acceso opcional, nullish, referencias y actualización inmutable |
| Arrays | 16–20 | find, some, every, ordenación, filter y reduce |
| DOM | 21–26 | Selección, creación de nodos, propiedades, clases, dataset, renderizado y resumen |
| Formularios y eventos | 27–32 | Validación, eventos, altas, delegación, eliminación e inicialización |

Los TODOs 02 y 10–18 también son pequeños experimentos de consola: no todos necesitan un botón propio. `ordenarLibros` sí se conecta al selector de orden. `cambiarPrecio`, por ejemplo, se practica sin crear una interfaz extra.

**Dos pasadas recomendadas:** primero datos y consola; después DOM y eventos. No conectes funciones vacías esperando que ya produzcan los resultados finales.

## Qué debe hacer la aplicación terminada

- Mostrar los cuatro libros normalizados sin modificar `librosIniciales`.
- En cada tarjeta: título abreviado, autor e iniciales, precio, editorial, idioma, disponibilidad, etiquetas, slug y longitud del título completo.
- Buscar por título o autor, ignorando mayúsculas y espacios exteriores. No hace falta ignorar tildes.
- Combinar búsqueda, disponibilidad y precio máximo; vacío significa sin límite.
- Ordenar por precio o título sin cambiar el orden del array de trabajo.
- Mostrar cantidad, total y media de los resultados visibles.
- Añadir libros válidos y eliminar cualquiera de ellos, manteniendo los filtros activos.
- Mostrar mensajes claros cuando no hay resultados o el formulario contiene errores.

## Comprobaciones de datos

Después de completar los TODOs 01–20, ejecuta `comprobarEjercicio()` en consola. Si algo falla, verás un mensaje `Assertion failed` con el número del TODO. No son pruebas exhaustivas ni verifican el DOM. Si una función devuelve un tipo incorrecto, también puede aparecer un error de JavaScript: revisa el contrato de esa función.

Además, prueba manualmente:

| Expresión o situación | Resultado esperado |
| --- | --- |
| `resumirTitulo("JavaScript", 4)` | `"Java…"` |
| `obtenerIniciales("  ana   lópez  ")` | `"AL"` |
| `analizarTexto(" JavaScript DOM.pdf ")` | `{ empiezaPorJS: true, terminaEnPDF: true, posicionDOM: 11 }` |
| `quitarId({ id: "1", titulo: "DOM" })` | `{ titulo: "DOM" }`, sin modificar el original |
| `inspeccionarObjeto({ precio: 0 })` | Claves `["precio"]`, valores `[0]`, entradas `[["precio", 0]]`, tienePrecio `true` |
| `obtenerIdioma({})` | `"Sin especificar"` |
| `explorarCopia(librosIniciales[0])` | Otra referencia de objeto, misma referencia de detalles |
| `comprobarDisponibilidad(librosIniciales)` | `{ hayDisponibles: true, todosDisponibles: false }` |
| `comprobarDisponibilidad([])` | `{ hayDisponibles: false, todosDisponibles: true }` |
| `validarLibro({ titulo: "Libro", autor: "Ana", precio: "0" })` | `""`: es válido |
| Precio `""`, `"   "`, `"hola"`, `"Infinity"` o `"-1"` | Mensaje de error, sin guardar |

## Comprobaciones visuales

Vuelve al estado inicial recargando la página antes de cada caso independiente. No se guarda en localStorage: al recargar se pierden las altas y eliminaciones, deliberadamente.

| Acción | Resultado esperado |
| --- | --- |
| Abrir sin filtros | 4 libros; total 90.00; media 22.50 |
| Solo disponibles | 3 libros; total 65.00 |
| Buscar `" JAVASCRIPT "` | 2 libros; total 50.00 |
| Buscar `"ana"` y precio máximo `25` | Solo el libro con id `"1"`; total 20.00 |
| Precio máximo `0` | Ningún libro inicial; vacío NO debe comportarse como 0 |
| Sustituir `0` por `-` y después borrar el signo | Sin tarjetas y con aviso en el resumen mientras el importe está incompleto; al vaciarlo se recuperan los resultados de los demás filtros. |
| Buscar `"no-existe"` | Mensaje «No hay resultados»; total y media 0.00 |
| Orden por precio ascendente, sin filtros | Precios 15, 20, 25, 30 |
| Orden por título ascendente, sin filtros | CSS moderno, DOM en acción, JavaScript avanzado, JavaScript desde cero |
| Cambiar de orden a «Orden original» | Volver al orden de trabajo, no al último orden mostrado |
| Introducir título o autor solo con espacios | Mensaje de error; no se borra el formulario |
| Añadir un libro de precio 0 sin filtros | Aparece; el formulario se limpia y hay mensaje de éxito |
| Introducir un título como `<img src=x>` | Se ve como texto literal, sin crear una imagen |
| Eliminar un libro recién añadido | Desaparece y se recalcula el resumen |
| Hacer click en el título de una tarjeta | No se elimina |
| Cambiar filtros varias veces | No se duplican tarjetas ni listeners |
| Añadir un libro con un filtro que no coincide | Se guarda pero queda oculto hasta retirar ese filtro |
| Usar Tab y Enter | Se pueden recorrer controles y enviar el formulario con teclado |

## Ideas que debes poder explicar al terminar

- ¿Qué diferencia hay entre `map`, `filter`, `find` y `reduce`?
- ¿Por qué `sort` puede cambiar datos que no querías modificar?
- ¿Qué comparten dos objetos después de una copia con spread?
- ¿Cuándo usarías `??` en lugar de `||`?
- ¿Por qué `Number("")` obliga a validar antes de convertir?
- ¿Por qué usamos `textContent` y delegación de eventos?
- ¿Por qué los eventos se registran una vez y la vista se puede pintar muchas veces?

Fuera de alcance: persistencia, peticiones HTTP, expresiones regulares y frameworks. La idea es practicar fundamentos, no construir una aplicación de producción.
