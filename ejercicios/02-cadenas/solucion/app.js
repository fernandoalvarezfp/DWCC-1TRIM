function resolver({ archivo }) {
  const nombre = archivo.trim().toLowerCase();
  if (!nombre.endsWith(".mp3") && !nombre.endsWith(".wav")) return "Formato no admitido";
  const punto = nombre.lastIndexOf(".");
  const titulo = nombre.slice(0, punto).replaceAll("_", " ").trim();
  if (titulo === "") return "Falta el título";
  const extension = nombre.slice(punto + 1).toUpperCase();
  return `${titulo} · ${extension}`;
}
