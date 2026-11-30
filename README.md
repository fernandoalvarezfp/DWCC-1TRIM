# Cuaderno DWCC · Primer trimestre

Material de **Desarrollo web en entorno cliente** para Ciclo Superior: un [temario evaluable de siete bloques](INDICE.md), un manual con buscador sin conexión y un laboratorio de JavaScript con autocorrección.

**[Abrir el manual en línea](https://fernandoalvarezfp.github.io/DWCC-1TRIM/)**.

## Empieza aquí

| Si quieres… | Por dónde empezar |
| --- | --- |
| Consultar el manual para el examen | Abre `index.html` en la carpeta del manual que te entregue el docente. Para generarla desde el repositorio, consulta [Generar la edición estática](#generar-la-edición-estática). Las explicaciones, los ejemplos y el buscador funcionan sin internet; MDN es ampliación externa. |
| Practicar sin instalar herramientas | Copia la carpeta `ejercicios/` completa y abre `ejercicios/index.html`. Incluye las plantillas, los casos para comprobar a mano y las soluciones. |
| Resolver ejercicios y pasar sus pruebas automáticas | Clona el repositorio con los comandos siguientes y sigue las instrucciones de [autocorrección](#autocorrección). |

```sh
git clone https://github.com/fernandoalvarezfp/DWCC-1TRIM.git
cd DWCC-1TRIM
```

## Laboratorio de prácticas

Abre `ejercicios/index.html` **desde la carpeta local**. Elige una actividad, lee el encargo y edita su `app.js`. Guarda, recarga el navegador y prueba los casos del enunciado. En **07, 10, 13 y 14** escribirás también el HTML del formulario. En **01–04**, los controles ya están conectados: puedes centrarte en JavaScript antes de estudiar el DOM.

| Práctica o proyecto | Carpeta dentro de `ejercicios/` |
| --- | --- |
| Tarifa de reprografía | `01-fundamentos` |
| Archivo de la emisora | `02-cadenas` |
| Ruta de reparto | `03-arrays` |
| Ficha de catálogo | `04-objetos` |
| Cartelera de aula | `05-dom` |
| Mesa de sonido | `06-eventos` |
| Objetos perdidos | `07-formularios` |
| Proyecto: Préstamo de equipos | `08-prestamos` |
| Proyecto: La comanda de la cafetería | `09-cafeteria` |
| Proyecto: Inscripciones a talleres | `10-reservas` |
| Proyecto: Directorio de empleados | `11-directorio-empleados` |
| Proyecto: Catálogo de libros | `12-catalogo-libros` |
| Formulario tipo: Solicitud de adopción · Refugio Patitas | `13-adopcion-mascotas` |
| Formulario tipo: Inscripción al torneo PixelCup | `14-torneo-esports` |

Cada actividad enlaza al final con su `solucion/index.html`. Puedes probar la versión resuelta sin conexión y consultar su `solucion/app.js`; en 07, 10, 13 y 14, compara también el HTML de los formularios. El corrector evalúa la plantilla en la carpeta de la actividad.

### Autocorrección

Desde la raíz del repositorio, con **Node.js 20 o posterior** y npm, prepara las herramientas una vez con conexión:

```sh
npm ci
npx playwright install chromium
npm test -- 00-instalacion
```

La prueba **00 debe pasar** antes de tocar los ejercicios. Si en Linux faltan librerías del sistema, Playwright indica cuáles; puedes prepararlas con `npx playwright install --with-deps chromium`. Después de la instalación, las pruebas leen tus archivos locales y funcionan sin internet. No hace falta levantar un servidor ni compilar el manual.

| Quiero… | Comando |
| --- | --- |
| Corregir solo la práctica de arrays | `npm test -- 03-arrays` |
| Corregir un proyecto | `npm test -- 08-prestamos` |
| Ver todos los casos disponibles | `npm run test:lista` |
| Ver las acciones del navegador paso a paso | `npm run test:ui -- 07-formularios` |
| Corregir el laboratorio entero | `npm test` |

Sustituye el nombre por el de tu carpeta de actividad. Las pruebas **01–04** llaman a `resolver()` con entradas normales y casos límite; para ellas basta con `npm ci`. Las **05–14** prueban la interfaz en Chromium. Lee el título del caso y compara `Expected` (esperado) con `Received` (recibido). Por ejemplo, si once copias cuestan 66 en vez de 106, revisa a cuántas copias has aplicado el descuento.

**Es normal que las prácticas fallen al clonar:** las plantillas están sin resolver. Edita tus archivos en `ejercicios/`, no los del corrector en `tests/`, y repite la prueba del tema. Las pruebas comprueban los casos indicados; revisa también los requisitos del enunciado sobre accesibilidad, estructura y elección de métodos. Si quieres subir tus propias soluciones, crea un *fork* en tu cuenta y clona tu copia.

## Mantenimiento docente

Consulta [AGENTS.md](AGENTS.md) antes de cambiar el material: contiene la ficha modelo, los criterios de diseño de las prácticas y cómo mantener alineados el enunciado, la plantilla y las pruebas.

### Actualizar el laboratorio

Edita la actividad en `ejercicios/` y su prueba en `tests/`. Las cuatro primeras comparten `ejercicios/banco.js`; todas usan `ejercicios/base.css`. Al modificar una plantilla, comprueba que su prueba distingue la plantilla sin resolver de una implementación válida.

Para repartir el laboratorio, copia `ejercicios/` completa. No hace falta instalar nada ni ejecutar el generador de apuntes para trabajar con las prácticas.

### Actualizar el manual

`INDICE.md` es la fuente del temario. Cada bloque tiene un archivo en `fichas/` con una sección por punto del índice, un ejemplo y referencias MDN. `ejemplos.md` contiene los ejemplos de cierre. Los SVG editables están en `img/`. Para cambiar la portada, guarda `img/portada.png` o `img/portada.webp` (se prefiere el PNG si existen ambos).

#### Ver la web en local

Desde esta carpeta, con Python 3.12:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
python3 preparar.py
.venv/bin/zensical serve
```

Abre la dirección local que indica Zensical. Tras cambiar el índice, las fichas, los ejemplos o las imágenes, ejecuta `python3 preparar.py` otra vez. No edites `fuentes-web/`: se genera a partir de los originales.

#### Generar la edición estática

```sh
python3 preparar.py
.venv/bin/zensical build --clean --strict
```

La web lista para servir queda en `site/`. La compilación local no publica nada en GitHub.

#### Publicación en GitHub Pages

El [flujo de Pages](.github/workflows/pages.yml) valida el manual en cada *pull request* a `main`. Al actualizar `main`, vuelve a generarlo y publica `site/` si la compilación pasa. Puedes consultar el resultado o repetir el despliegue desde [Actions → Publicar el manual en Pages](https://github.com/fernandoalvarezfp/DWCC-1TRIM/actions/workflows/pages.yml).

#### Entregar al alumnado para el examen

```sh
.venv/bin/python empaquetar.py
```

Distribuye la carpeta **`site/` completa**. El alumnado abre `index.html` desde esa carpeta; no hace falta instalar Python, un servidor ni Zensical. Las fichas y el buscador son locales. Solo los enlaces externos de ampliación (MDN) requieren red.

La búsqueda utiliza el modo `offline` de Zensical y una copia local de `iframe-worker` 1.0.4 (shim y licencia MIT en `vendor/`). Para comprobar el paquete, abre la página desde `file://` con la red desconectada, busca `splice` y sigue uno de los resultados.
