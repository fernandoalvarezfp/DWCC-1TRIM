const catalogo = [
  { id: "C", nombre: "Café", centimos: 120 },
  { id: "T", nombre: "Tostada", centimos: 250 },
  { id: "Z", nombre: "Zumo", centimos: 180 }
];
let pedido = []; // Cada línea conserva el producto del catálogo y su cantidad.
const euros = centimos => (centimos / 100).toFixed(2).replace(".", ",") + " €";
const lineas = document.querySelector("#lineas");
const modelo = document.querySelector("#modelo");
const cobrar = document.querySelector("#cobrar");

function subtotal(linea) {
  return linea.producto.centimos * linea.cantidad;
}

function totalPedido() {
  return pedido.reduce((suma, linea) => suma + subtotal(linea), 0);
}

function mostrarTicket() {
  lineas.replaceChildren();
  for (const linea of pedido) {
    const fila = modelo.cloneNode(true);
    fila.removeAttribute("id");
    fila.dataset.id = linea.producto.id;
    fila.querySelector(".detalle").textContent =
      `${linea.producto.nombre} × ${linea.cantidad}: ${euros(subtotal(linea))}`;
    lineas.append(fila);
  }
  document.querySelector("#total").textContent = `Total: ${euros(totalPedido())}`;
  cobrar.disabled = pedido.length === 0;
}

document.querySelector("#carta").addEventListener("click", evento => {
  const boton = evento.target.closest("button[data-id]");
  if (!boton) return;
  const producto = catalogo.find(producto => producto.id === boton.dataset.id);
  const linea = pedido.find(linea => linea.producto.id === producto.id);
  if (linea) linea.cantidad++;
  else pedido.push({ producto, cantidad: 1 });
  mostrarTicket();
});

lineas.addEventListener("click", evento => {
  const boton = evento.target.closest('[data-accion="restar"]');
  if (!boton) return;
  const id = boton.closest("li").dataset.id;
  const linea = pedido.find(linea => linea.producto.id === id);
  linea.cantidad--;
  if (linea.cantidad === 0) pedido = pedido.filter(otra => otra !== linea);
  mostrarTicket();
});

cobrar.addEventListener("click", () => {
  if (pedido.length === 0) return;
  document.querySelector("#ultimo").textContent = `Último cobro: ${euros(totalPedido())}`;
  pedido = [];
  mostrarTicket();
});
mostrarTicket();
