const aviso = document.querySelector("#aviso");
const formulario = document.querySelector("#formulario");
const objeto = formulario.elements.objeto;
const errorObjeto = document.querySelector("#error-objeto");

function validarDescripcion() {
  const mensaje = objeto.value.trim().length < 3 ? "Escribe al menos tres caracteres." : "";
  objeto.setCustomValidity(mensaje);
  errorObjeto.textContent = mensaje;
}

objeto.addEventListener("input", validarDescripcion);
objeto.addEventListener("invalid", validarDescripcion);
formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  validarDescripcion();
  if (!formulario.reportValidity()) return;
  const datos = new FormData(formulario);
  const dias = datos.getAll("dia").join(", ") || "Sin preferencia";
  aviso.textContent = `${datos.get("objeto").trim()} · ${datos.get("email")} · ${dias}`;
});

formulario.addEventListener("reset", () => {
  objeto.setCustomValidity("");
  errorObjeto.textContent = "";
  aviso.textContent = "";
});
