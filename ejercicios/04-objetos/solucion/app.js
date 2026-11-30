const original = {
  id: 17, titulo: "El navegador por dentro", notaInterna: "Ejemplar de muestra",
  ubicacion: { aula: "A1", estante: 3 }, etiquetas: ["web"]
};

function resolver({ aula }) {
  const { notaInterna, ...publicables } = original;
  return {
    ...publicables,
    ubicacion: { ...publicables.ubicacion, aula },
    etiquetas: [...publicables.etiquetas, "préstamo"]
  };
}
