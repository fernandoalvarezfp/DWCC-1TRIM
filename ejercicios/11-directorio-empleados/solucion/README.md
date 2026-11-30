# Directorio de empleados — Solución

Abre [`index.html`](index.html) en el navegador. La solución carga `../estilos.css` y la imagen local de `../recursos/`. Funciona sin servidor ni dependencias externas.

## Cómo leer la solución

Léela por bloques y compara cada sección con los TODOs de la plantilla:

| TODOs | Funciones | Qué observar |
| --- | --- | --- |
| **01–04** | `crearBoton()` y `crearTarjeta()` | Construcción segura de nodos con `createElement`, asignación de `type="button"` y closures en callbacks para recordar la tarjeta asociada a cada acción. |
| **05–07** | `actualizarListaVacia()`, `volverAAlta()` y `empezarEdicion()` | Sincronización del estado de la interfaz: propiedad `hidden`, vaciado del formulario y cambio de textos según el modo activo. |
| **08** | `eliminarTarjeta()` | Extracción del nodo con `.remove()`, actualización del estado de lista vacía y cancelación de la edición si la tarjeta borrada es la activa (`===`). |
| **09–10** | `formulario.addEventListener("submit")` | Validación con `trim()`, resolución de alta o edición mediante el operador nullish (`tarjetaEnEdicion ?? crearTarjeta()`) y reubicación del foco. |

## Comprobación rápida

1. Añade dos empleados («Ana López» y «Leo Gil»): ambos muestran la misma imagen local y el aviso de lista vacía se oculta.
2. Pulsa «Editar» en Ana: los campos se rellenan y el botón cambia a «Guardar cambios». Modifica el puesto y guarda; solo esa tarjeta se actualiza.
3. Borra una tarjeta mientras la estás editando: la tarjeta desaparece y el formulario regresa automáticamente a «Añadir empleado».
4. Borra todas las tarjetas: el aviso «Todavía no hay empleados» vuelve a verse.
