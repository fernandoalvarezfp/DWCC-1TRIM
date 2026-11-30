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

pistas.addEventListener("click", () => console.log("captura"), { capture: true });
pistas.addEventListener("click", evento => {
  const boton = evento.target.closest("button[data-pista]");
  if (!boton) return;
  estado.textContent = `Preparada: ${boton.dataset.pista}`;
  console.log("selección");
});

document.addEventListener("keydown", evento => {
  if (evento.key === "Escape") estado.textContent = "Ninguna pista";
});
