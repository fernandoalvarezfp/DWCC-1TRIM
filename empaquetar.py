"""Genera la edición de examen (ZIP con el sitio Zensical completo)."""
import subprocess
import sys
from zipfile import ZIP_DEFLATED, ZipFile

from preparar import ROOT, main as preparar


def main():
    preparar()
    subprocess.run([sys.executable, "-m", "zensical", "build", "--clean", "--strict"],
                   cwd=ROOT, check=True)
    sitio = ROOT / "site"
    destino = ROOT / "DWCC-1TRIM-examen.zip"
    with ZipFile(destino, "w", compression=ZIP_DEFLATED) as archivo:
        for ruta in sorted(sitio.rglob("*")):
            if ruta.is_file():
                archivo.write(ruta, ruta.relative_to(sitio))
    print(f"{destino.name}: {destino.stat().st_size:,} bytes. Descomprime y abre index.html.")


if __name__ == "__main__":
    main()
