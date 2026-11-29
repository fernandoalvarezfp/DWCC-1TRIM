const pistas = document.querySelector("#pistas");
const estado = document.querySelector("#estado");

// Herramienta de prueba: añade elementos después de registrar tus manejadores.
let siguiente = 1;
document.querySelector("#nueva").addEventListener("click", () => {
  const boton = pistas.querySelector("button").cloneNode(true);
  boton.dataset.pista = `Directo ${siguiente++}`;
  boton.querySelector("span").textContent = `▶ ${boton.dataset.pista}`;
  pistas.appendChild(boton);
});

// TODO: selecciona mediante delegación, observa la captura y responde a Escape.
