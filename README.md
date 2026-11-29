# Cuaderno DWCC · Primer trimestre

## Empieza aquí

```sh
git clone https://github.com/fernandoalvarezfp/DWCC-1TRIM.git
cd DWCC-1TRIM
```

**Para practicar:** abre `ejercicios/index.html`, elige una actividad y edita su `app.js`. En 07 y 10 también construirás el formulario en `index.html`. Guarda y recarga para probar. **Para consultar el manual:** extrae `DWCC-1TRIM-examen.zip` y abre el `index.html` de la carpeta extraída. Ninguna de estas dos tareas requiere instalar dependencias.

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

Sustituye el nombre por el de tu carpeta de actividad. Las pruebas **01–04** llaman a `resolver()` con entradas normales y casos límite; para ellas basta con `npm ci`. Las **05–10** prueban la interfaz en Chromium. Lee el título del caso y compara `Expected` (esperado) con `Received` (recibido). Por ejemplo, si once copias cuestan 66 en vez de 106, revisa a cuántas copias has aplicado el descuento.

**Es normal que las prácticas fallen al clonar:** las plantillas están sin resolver. Edita tus archivos en `ejercicios/`, no los del corrector en `tests/`, y repite la prueba del tema. Las pruebas comprueban los casos indicados; revisa también los requisitos del enunciado sobre accesibilidad, estructura y elección de métodos. Si quieres subir tus propias soluciones, crea un *fork* en tu cuenta y clona tu copia.

## Mantener los apuntes

Para redactar o ampliar un tema, consulta la [guía de autoría](AGENTS.md): recoge la estructura acordada y una ficha modelo.

## Laboratorio de prácticas

Abre [ejercicios/index.html](ejercicios/index.html) para acceder a siete prácticas y tres proyectos con plantillas y pruebas de aceptación. El alumnado edita `app.js` en cada actividad y escribe además el formulario en las actividades 07 y 10. El CSS está resuelto. Las cuatro primeras comparten `ejercicios/banco.js`, que conecta la pantalla con la función que se debe implementar.

Para repartir o regenerar el paquete de prácticas, ejecuta desde esta carpeta:

```sh
python3 -m zipfile -c DWCC-1TRIM-practicas.zip ejercicios/
```

Extrae el ZIP entero y abre `ejercicios/index.html`. No se necesita instalar nada ni ejecutar el generador de apuntes para trabajar con las prácticas.

`INDICE.md` es la fuente del temario. Cada bloque tiene un archivo en `fichas/` con una sección por punto del índice, un ejemplo y referencias MDN. `ejemplos.md` contiene los ejemplos de cierre. Los SVG editables están en `img/`. Para cambiar la portada, guarda `img/portada.png` o `img/portada.webp` (se prefiere el PNG si existen ambos).

## Ver la web en local

Desde esta carpeta, con Python 3.12:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
python3 preparar.py
.venv/bin/zensical serve
```

Abre la dirección local que indica Zensical. Tras cambiar el índice, los ejemplos o las imágenes, ejecuta `python3 preparar.py` otra vez. No edites `fuentes-web/`: se genera a partir de los originales.

## Generar la edición estática

```sh
python3 preparar.py
.venv/bin/zensical build --clean --strict
```

La web lista para servir queda en `site/`. La compilación no publica nada en GitHub.

## Entregar al alumnado para el examen

```sh
.venv/bin/python empaquetar.py
```

Distribuye **DWCC-1TRIM-examen.zip**. Hay que extraer el ZIP entero y abrir `index.html` desde la carpeta extraída; no hace falta instalar Python, un servidor ni Zensical. Las fichas y el buscador son locales. Solo los enlaces externos de ampliación (MDN) requieren red. No se incluye una copia de MDN.

La búsqueda utiliza el modo `offline` de Zensical y una copia local de `iframe-worker` 1.0.4 (shim y licencia MIT en `vendor/`). Para comprobar el paquete, abre la página desde `file://` con la red desconectada, busca `splice` y sigue uno de los resultados.
