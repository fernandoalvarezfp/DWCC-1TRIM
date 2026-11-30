function resolver({ copias }) {
  if (copias.trim() === "") return "Falta la cantidad";
  const cantidad = Number(copias);
  if (!Number.isInteger(cantidad) || cantidad < 0) return "Cantidad no válida";
  if (cantidad <= 10) return cantidad * 10;
  return 100 + (cantidad - 10) * 6;
}
