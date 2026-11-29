"""Prepara las páginas de Zensical a partir del índice, los ejemplos y las láminas."""
from pathlib import Path
import re
from shutil import copy2, copytree


ROOT = Path(__file__).resolve().parent
OUT = ROOT / "fuentes-web"
SLUGS = ("fundamentos", "cadenas", "arrays", "objetos", "dom", "eventos", "formularios")
FIGURES = {
    "arrays": ("arrays.svg", "Sobre [2, 3, 2], duplicar produce [4, 6, 4], filtrar los pares produce [2, 2] y sumar da 7."),
    "eventos": ("dom-eventos.svg", "El clic nace en el botón y burbujea hasta la tarjeta: en su manejador, target es el botón y currentTarget es la tarjeta."),
    "formularios": ("formularios.svg", "De las casillas mañana y tarde, solo mañana está marcada; FormData contiene una única entrada turno=mañana."),
}


def main():
    (OUT / "img").mkdir(parents=True, exist_ok=True)
    copytree(ROOT / "vendor", OUT / "vendor", dirs_exist_ok=True)
    index = (ROOT / "INDICE.md").read_text(encoding="utf-8")
    sections = re.split(r"^## \d+\. (.+)\n", index, flags=re.M)
    chapters = list(zip(sections[1::2], sections[2::2]))
    examples = (ROOT / "ejemplos.md").read_text(encoding="utf-8")
    parts = re.split(r"^## ([a-z]+)\n", examples, flags=re.M)
    samples = dict(zip(parts[1::2], parts[2::2]))
    if len(chapters) != len(SLUGS) or set(samples) != set(SLUGS):
        raise ValueError("Deben coincidir los siete bloques del índice y sus ejemplos.")

    home = ["# Desarrollo web en entorno cliente", "**Cuaderno de repaso · Primer trimestre · Ciclo Superior**"]
    for name in ("portada.png", "portada.webp"):
        if (ROOT / "img" / name).is_file():
            copy2(ROOT / "img" / name, OUT / "img" / name)
            home.append(f"![Un formulario con una esquina levantada revela el árbol DOM; una flecha conecta un campo con su nodo.](img/{name})")
            break
    home.extend(["Todos los contenidos de estos siete bloques son evaluables. Busca un método por su nombre o elige un tema. Cada ficha incluye una explicación y un ejemplo con el resultado esperado.",
                 "## Consulta durante el examen",
                 "Descomprime el ZIP completo y abre **index.html**. Los temas, las ilustraciones y el buscador funcionan desde la carpeta, sin conexión. Usa el buscador para localizar un método en todo el manual o `Ctrl+F` para buscar en la página abierta.",
                 "Los enlaces **MDN** son lecturas externas para cuando tengas conexión. No necesitas abrirlos para consultar los ejemplos. Puedes probar los de JavaScript en la consola del navegador. Cuando una ficha incluye HTML y JavaScript, coloca el HTML en un archivo local y el JavaScript en un `<script>` debajo. Prueba cada ficha por separado.",
                 "## Temario"])
    links = []
    for n, (slug, (title, body)) in enumerate(zip(SLUGS, chapters), 1):
        links.append(f"{n}. [{title}]({slug}.md)")
        page = [f"# {n}. {title}"]
        topics = re.findall(r"^- \*\*(.+?):\*\* (.+)$", body, re.M)
        detail = (ROOT / "fichas" / f"{slug}.md").read_text(encoding="utf-8")
        parts = re.split(r"^## (.+)\n", detail, flags=re.M)
        entries = list(zip(parts[1::2], parts[2::2]))
        if not topics or [t for t, _ in topics] != [t for t, _ in entries]:
            raise ValueError(f"Las fichas de {slug} no coinciden con INDICE.md.")
        page.append('??? abstract "Consultar el índice evaluable de este tema"\n\n'
                    + "\n".join("    " + line for line in body.strip().splitlines()))
        for label, example in entries:
            lesson = example.strip()
            if slug in FIGURES and label in ("Transformar y filtrar", "Fases", "Datos recogidos por `FormData`"):
                image, alt = FIGURES[slug]
                copy2(ROOT / "img" / image, OUT / "img" / image)
                concept, practice = lesson.split("\n\n", 1)
                lesson = f"{concept}\n\n![{alt}](img/{image})\n\n{practice}"
            page.extend([f"## {label}", lesson])
        page.extend(["## Comprueba el resultado", samples[slug].strip()])
        (OUT / f"{slug}.md").write_text("\n\n".join(page) + "\n", encoding="utf-8")
    home.append("\n".join(links))
    (OUT / "index.md").write_text("\n\n".join(home) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
