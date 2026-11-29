const catalogo = [
  { id: "C", nombre: "Café", centimos: 120 },
  { id: "T", nombre: "Tostada", centimos: 250 },
  { id: "Z", nombre: "Zumo", centimos: 180 }
];
let pedido = []; // Formato sugerido para cada línea: { id, cantidad }.
const euros = centimos => (centimos / 100).toFixed(2).replace(".", ",") + " €";

function mostrarTicket() {
  // TODO: calcular subtotales y total. El li #modelo está dentro de un ul oculto;
  // clona solo el li, quítale el id y añade la copia a #lineas.
}

// TODO: asociar las acciones de la carta, del ticket y del botón de cobro.
mostrarTicket();
