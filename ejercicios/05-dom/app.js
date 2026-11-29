const sesiones = [
  { id: 10, titulo: "Laboratorio de <form>", sala: "B2", confirmada: true },
  { id: 20, titulo: "Diseño de iconos", sala: "A1", confirmada: false },
  { id: 30, titulo: "Teclados abiertos", sala: "C3", confirmada: true }
];
const modelo = document.querySelector("#modelo");
const cartelera = document.querySelector("#cartelera");
const resumen = document.querySelector("#resumen");

function pintar(visibles) {
  // TODO: limpiar, clonar, rellenar e insertar. Trabaja con visibles, no siempre con sesiones.
}

// El cableado se facilita para que puedas centrarte en el DOM.
document.querySelector("#todas").addEventListener("click", () => pintar(sesiones));
document.querySelector("#confirmadas").addEventListener("click", () => pintar(sesiones.filter(s => s.confirmada)));
document.querySelector("#vacia").addEventListener("click", () => pintar([]));
pintar(sesiones);
