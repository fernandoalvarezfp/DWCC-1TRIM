# Guía de autoría · Apuntes y prácticas de DWCC

Escribe para alumnado de Ciclo Superior que está aprendiendo JavaScript y que consultará estos apuntes **sin conexión durante el examen**. La pregunta que debe resolver una ficha es: «¿Cuándo usaría esto y cómo sé que me ha funcionado?».

## Estructura de un tema

1. **Índice evaluable.** `INDICE.md` define el alcance y el orden. El generador lo muestra como desplegable al principio de cada tema. No conviertas una ampliación de las explicaciones en una ampliación del temario.
2. **Una ficha por concepto.** En `fichas/<tema>.md`, cada `##` coincide **literalmente** con el nombre de un punto del índice, en el mismo orden. Usa `###` para decisiones prácticas, comparaciones o diagnóstico dentro de la ficha.
3. **Cierre: «Comprueba el resultado».** En la sección `## <tema>` de `ejemplos.md`, plantea una predicción o un cambio pequeño que combine conceptos del tema. Explica cómo comprobar la respuesta. No hace falta resolver una aplicación completa. El generador añade el título de cierre.

## Cómo escribir una ficha

- **Explica antes de ilustrar.** Justo después del `##`, escribe un párrafo breve en lenguaje llano: qué es el concepto, qué problema resuelve y, si se suele confundir, en qué se distingue de la alternativa. No empieces con código, una tabla, una imagen ni un aviso.
- **Parte de una decisión real.** «Quiero saber si queda alguna plaza» orienta mejor que «Ejemplo de `some()`». Si hay varias opciones razonables, compáralas por lo que devuelven o por su efecto. Usa tablas cuando ayuden a elegir, no por rutina.
- **Da el ejemplo mínimo reproducible.** Declara los datos de entrada y acompaña el fragmento de su salida esperada o de un efecto visible. Para DOM, eventos y formularios, incluye el HTML mínimo, indica dónde va el JS y qué debe pulsar o escribir el alumno. Usa nombres en castellano y fragmentos que funcionen por separado, sin paquetes ni servicios externos.
- **Interpreta el resultado.** No repitas el código en prosa. Explica por qué se obtiene ese resultado y propone, si aclara el concepto, un caso que diferencie dos soluciones: índice cero frente a `-1`, valor vacío frente a cero, modificar datos frente a modificar solo el DOM.
- **Termina con MDN.** Enlaza la página concreta de la API, método o concepto, preferentemente en castellano. Si hace falta enlazar la versión inglesa, indícalo. El enlace es una ampliación **en línea**: la explicación y el ejemplo deben bastar durante el examen.

### Modelo de ficha: «Buscar por condición»

Este ejemplo muestra la escala y la secuencia deseadas; no es texto fijo para repetir en todos los temas:

````markdown
## Buscar por condición

Cuando solo conoces una propiedad del elemento, puedes buscar mediante una
pregunta que JavaScript hará a cada elemento. `find()` devuelve el primero
que responda «sí»; `filter()` devuelve todos los que la cumplan en un array.

¿Qué nota consultarías si te piden **el primer aprobado**?

```js
const notas = [4, 7, 8];
console.log(notas.find(n => n >= 5));   // 7
console.log(notas.filter(n => n >= 5)); // [7, 8]
```

Con `[4, 3]` la diferencia sigue importando: `find()` devuelve `undefined`,
mientras que `filter()` devuelve `[]`. Elige según el tipo de resultado
que necesites después.

[MDN · find()](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/find)
````

## Avisos e ilustraciones

Usa los *admonitions* de Zensical con moderación. Un `!!! warning` sirve para un fallo plausible con consecuencias concretas; un `!!! tip`, para una prueba útil; un `!!! note`, para una distinción que cambie la decisión. Usa `??? question` si interesa que el alumno piense antes de desplegar la respuesta. Pon títulos descriptivos en castellano e indenta el contenido con cuatro espacios. **La definición principal debe quedar visible** en el cuerpo de la ficha.

Añade una lámina cuando explique algo mejor que el texto: un recorrido, un cambio de estado o la diferencia entre entrada y salida. Colócala **después de la explicación**. Para diagramas, prefiere SVG local en `img/`, con texto alternativo que exprese la idea didáctica. Como referencias de estilo, consulta `fichas/arrays.md` para transformaciones y `fichas/formularios.md` para explicar cómo implementar algo desde cero mediante fragmentos.

## Cómo preparar una práctica

El laboratorio de `ejercicios/` tiene una práctica por cada uno de los siete temas y tres proyectos que combinan varios: préstamo de equipos, comanda de cafetería y reservas de talleres. El punto de entrada es `ejercicios/index.html`. Desde un clon del repositorio público debe poder abrirse como archivo local, sin instalar nada.

- **Del encargo a la comprobación.** En el `index.html` de la actividad, explica quién necesita el resultado y para qué. Indica qué archivo editar, facilita datos iniciales y cierra con acciones y resultados observables. Por ejemplo: «Presta un portátil, quita el filtro y comprueba que sigue faltando esa unidad».
- **Entrega el punto de partida.** Deja `app.js` sin resolver y proporciona el HTML y los estilos. En 07 y 10, el alumnado escribe también el HTML del formulario; proporciona el resto de la página. Reutiliza `ejercicios/base.css`: CSS vanilla, sencillo, sin fuentes ni dependencias externas.
- **Respeta la progresión.** En 01–04, `banco.js` ya conecta los controles con `resolver(datos)`; no exijas DOM para practicar arrays. En los proyectos, incluye al menos una secuencia que combine decisiones: por ejemplo, rechazar una reserva por falta de plazas, cancelar otra y reintentar la primera.

## Cómo mantener la autocorrección

Cada actividad tiene su prueba en `tests/<número>-<tema>.spec.js`. En 01–04 comprueba lo que devuelve la función y, cuando importe, si conserva los datos originales. En 05–10 usa Playwright para observar lo que pasa en Chromium: pulsa, escribe, envía o cancela como lo haría el alumnado. Si el corrector necesita un `name`, selector o texto concreto, proporciónalo en la plantilla o indícalo en el enunciado.

Al cambiar una actividad, revisa juntos **enunciado, plantilla y prueba**. La prueba `npm test -- 00-instalacion` debe pasar desde un clon limpio; los casos que requieren código del alumno deben fallar en la plantilla y pasar con una implementación válida. Compruébalo en una copia de trabajo, conservando sin resolver la versión que se publica. Puedes ejecutar solo el tema modificado, por ejemplo `npm test -- 03-arrays`. El [README](README.md#autocorrección) recoge la instalación y los comandos para el alumnado.

## Edición y entrega

Edita las fuentes, no `fuentes-web/`, `site/` ni el ZIP. `preparar.py` compone las páginas a partir de `INDICE.md`, `fichas/` y `ejemplos.md`. Si se acuerda añadir un tema, actualiza también `SLUGS` en `preparar.py` y la navegación en `zensical.toml`.

Al cambiar los apuntes, ejecuta `.venv/bin/python empaquetar.py` desde esta carpeta. Para comprobar la entrega real, extrae `DWCC-1TRIM-examen.zip`, abre `index.html` con la red desactivada, busca un término del tema modificado y prueba un ejemplo siguiendo **solo** lo que dice la ficha. Si falta un elemento HTML, un valor inicial o una instrucción para observar la salida, corrige el ejemplo antes de distribuirlo.

Si cambias las plantillas de `ejercicios/`, regenera su entrega con `python3 -m zipfile -c DWCC-1TRIM-practicas.zip ejercicios/`. Este ZIP contiene el laboratorio; el corrector se distribuye con el clon del repositorio.
