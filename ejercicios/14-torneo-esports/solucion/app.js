const formulario = document.getElementById("formulario-torneo");
const estado = document.getElementById("estado");

formulario.addEventListener("input", () => { estado.textContent = ""; });

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(formulario);

  const inscripcion = {
    nombre: formData.get("nombre").trim(),
    alias: formData.get("alias").trim(),
    edad: Number(formData.get("edad")),
    modalidad: formData.get("modalidad"),
    material: formData.getAll("material"),
    observaciones: formData.get("observaciones").trim(),
  };

  console.log("Inscripción Torneo PixelCup:", inscripcion);
  estado.textContent = "Inscripción válida. Revisa la consola para ver los datos.";
});

formulario.addEventListener("reset", () => {
  estado.textContent = "";
});
