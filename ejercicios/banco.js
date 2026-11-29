// Interfaz ya resuelta de las prácticas 01–04. El alumnado implementa resolver() en su app.js.
document.querySelector("#probar").addEventListener("click", () => {
  const salida = document.querySelector("#salida");
  const datos = {};
  document.querySelectorAll("[data-dato]").forEach(campo => {
    datos[campo.dataset.dato] = campo.value;
  });
  try {
    const resultado = resolver(datos);
    salida.textContent = resultado === undefined ? "Pendiente: devuelve un resultado con return."
      : typeof resultado === "string" ? resultado : JSON.stringify(resultado, null, 2);
  } catch (error) {
    salida.textContent = `${error.name}: ${error.message}. Abre la consola para localizar la línea.`;
    console.error(error);
  }
});
