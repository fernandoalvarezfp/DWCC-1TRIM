const formulario = document.getElementById("formulario-adopcion");
const estado = document.getElementById("estado");

formulario.addEventListener("input", () => { estado.textContent = ""; });

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(formulario);

  const solicitud = {
    nombre: formData.get("nombre").trim(),
    email: formData.get("email").trim(),
    codigoPostal: formData.get("codigoPostal").trim(),
    edad: Number(formData.get("edad")),
    mascota: formData.get("mascota"),
    condiciones: formData.getAll("condiciones"),
  };

  console.log("Solicitud de adopción (Refugio Patitas):", solicitud);
  estado.textContent = "Solicitud válida. Revisa la consola para ver los datos.";
});

formulario.addEventListener("reset", () => {
  estado.textContent = "";
});
