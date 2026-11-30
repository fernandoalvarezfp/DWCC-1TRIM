# Repaso de JavaScript: Directorio de empleados

El HTML y el CSS están preparados; la lógica queda para ti en **10 TODOs numerados de `app.js`**. Puedes trabajar sin conexión. Si tienes instalado el corrector del laboratorio, ejecuta `npm test -- 11-directorio-empleados` desde la raíz del repositorio. Abre `solucion/index.html` cuando quieras comparar el resultado.

## Cómo empezar

1. Abre `index.html` en el navegador.
2. Abre la consola de las herramientas de desarrollo.
3. Edita `app.js`, guarda y recarga la página.
4. Resuelve los TODOs en orden. Cada uno incluye teoría, objetivo, pista y comprobación esperada.

**Al principio no habrá tarjetas y el mensaje de lista vacía se mantendrá visible: es intencionado.** Los valores provisionales permiten cargar la plantilla sin errores, pero no resuelven el ejercicio. No hace falta tocar el HTML ni el CSS.

Puedes probar la creación de nodos desde la consola antes de conectar el formulario completo. Por ejemplo, ejecuta `crearTarjeta()` tras resolver el Bloque 1 para inspeccionar la estructura generada.

## Ruta de trabajo

| Bloque | TODOs | Qué practicas |
| --- | --- | --- |
| Creación de nodos y componentes | 01–04 | `createElement`, `textContent`, atributos seguros, `prepend`, `append`, callbacks y closures |
| Estado de la interfaz y utilidades | 05–07 | Propiedad `hidden`, `formulario.reset()`, paso de datos entre nodos e inputs y accesibilidad (`focus`) |
| Eliminación y sincronización | 08 | `nodo.remove()`, comprobación de referencias con igualdad estricta (`===`) y sincronización reactiva |
| Validación y flujo de envío | 09–10 | `preventDefault()`, limpieza de cadenas con `trim()`, operador nullish coalescing (`??`) y gestión de altas/ediciones |

## Qué debe hacer la aplicación terminada

- **Añadir:** Permite dar de alta empleados con nombre y puesto, asignando a todos el avatar local común (`recursos/avatar.svg`).
- **Validar:** Rechaza envíos vacíos o formados únicamente por espacios en blanco, mostrando un mensaje de aviso en `#estado`.
- **Editar:** Al pulsar «Editar», carga los datos de la tarjeta en el formulario, cambia el título a «Editar empleado» y el botón a «Guardar cambios». Al guardar, actualiza únicamente esa tarjeta sin duplicarla ni crear nuevos nodos.
- **Eliminar:** Quita la tarjeta elegida del DOM con `remove()`. Si se elimina la tarjeta que se estaba editando, cancela la edición y restaura el formulario al modo «Añadir».
- **Estado de lista vacía:** Oculta el mensaje «Todavía no hay empleados» en cuanto existe al menos una tarjeta y lo vuelve a mostrar únicamente cuando la lista queda vacía.

## Comprobaciones de datos y consola

Después de completar los TODOs 01–04, ejecuta en la consola de tu navegador:

```javascript
comprobarEjercicio()
```

Si algún nodo o botón no cumple con la estructura esperada, verás un mensaje `Assertion failed` con el número del TODO correspondiente.

Además, puedes realizar pruebas manuales en consola:

| Expresión o situación | Resultado esperado |
| --- | --- |
| `crearBoton("Probar", () => {}).type` | `"button"` |
| `crearTarjeta().nodo.className` | `"tarjeta"` |
| `crearTarjeta().nodo.querySelector("img").src` | Contiene `"recursos/avatar.svg"` |
| `crearTarjeta().nodo.querySelectorAll("button").length` | `2` (botones Editar y Eliminar) |
| `actualizarListaVacia()` con lista vacía | `listaVacia.hidden === false` |

## Comprobaciones visuales

Recarga la página para volver al estado inicial antes de cada caso de prueba:

| Acción | Resultado esperado |
| --- | --- |
| Abrir inicialmente | Se muestra el mensaje «Todavía no hay empleados». |
| Enviar nombre o puesto con solo espacios (`"   "`) | Mensaje de error «Introduce un nombre y un puesto.»; no se añade nada. |
| Añadir a «Ana López» y «Leo Gil» | Dos tarjetas en pantalla con el mismo avatar local; desaparece el mensaje de lista vacía. |
| Pulsar «Editar» en la primera tarjeta | Los datos de Ana aparecen en los inputs, el título cambia a «Editar empleado» y el botón a «Guardar cambios». |
| Guardar cambios tras modificar el puesto | Se actualiza únicamente el puesto de Ana; no se duplica la tarjeta ni cambia la de Leo. |
| Eliminar una tarjeta cualquiera | La tarjeta desaparece inmediatamente de la lista. |
| Eliminar la tarjeta mientras se está editando | Se elimina la tarjeta y el formulario vuelve automáticamente a «Añadir empleado». |
| Eliminar todas las tarjetas | Reaparece el mensaje «Todavía no hay empleados». |
| Navegación por teclado | Se puede rellenar y enviar con Tab y Enter sin perder el foco. |

## Ideas que debes poder explicar al terminar

- ¿Por qué usamos `textContent` en lugar de `innerHTML` al renderizar los datos del empleado?
- ¿Por qué es fundamental que los botones tengan `type="button"` dentro de un formulario?
- ¿Cómo permite un *closure* que `() => empezarEdicion(tarjeta)` recuerde cuál tarjeta debe editar al hacer click?
- ¿Qué ventaja aporta el operador `??` (`tarjetaEnEdicion ?? crearTarjeta()`) frente a un bloque `if/else` tradicional?
- ¿Por qué comprobamos `tarjetaEnEdicion === tarjeta` antes de cancelar la edición al borrar?
