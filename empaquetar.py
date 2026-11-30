"""Genera la edición de examen sin conexión en la carpeta site/."""
import subprocess
import sys

from preparar import ROOT, main as preparar


def main():
    preparar()
    subprocess.run([sys.executable, "-m", "zensical", "build", "--clean", "--strict"],
                   cwd=ROOT, check=True)
    print("Edición de examen lista. Copia la carpeta site/ completa y abre index.html.")


if __name__ == "__main__":
    main()
