const talleres = [
  { id: "foto", nombre: "Fotografía", aforo: 2 },
  { id: "radio", nombre: "Radio", aforo: 1 }
];
let reservas = [];
let siguienteId = 1;
const formulario = document.querySelector("#formulario");
const mensaje = document.querySelector("#mensaje");
const plazas = document.querySelector("#plazas");
const lista = document.querySelector("#reservas");
const modeloPlaza = document.querySelector("#fila-plaza");
const modeloReserva = document.querySelector("#fila-reserva");

function plazasLibres(taller) {
  const ocupadas = reservas.filter(reserva => reserva.tallerId === taller.id);
  return taller.aforo - ocupadas.length;
}

function mostrarEstado() {
  plazas.replaceChildren();
  for (const taller of talleres) {
    const fila = modeloPlaza.cloneNode(true);
    fila.removeAttribute("id");
    fila.querySelector("span").textContent = `${taller.nombre}: ${plazasLibres(taller)} plazas libres`;
    plazas.append(fila);
  }
  lista.replaceChildren();
  for (const reserva of reservas) {
    const taller = talleres.find(taller => taller.id === reserva.tallerId);
    const materiales = reserva.materiales.join(", ") || "Sin material";
    const fila = modeloReserva.cloneNode(true);
    fila.removeAttribute("id");
    fila.dataset.id = reserva.id;
    fila.querySelector("span").textContent = `${reserva.nombre} · ${taller.nombre} · ${materiales}`;
    lista.append(fila);
  }
}

formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  const datos = new FormData(formulario);
  const nombre = datos.get("nombre").trim();
  const correo = datos.get("correo").trim().toLowerCase();
  const taller = talleres.find(taller => taller.id === datos.get("taller"));
  if (!nombre) {
    mensaje.textContent = "Escribe el nombre de la persona.";
    return;
  }
  if (reservas.some(reserva => reserva.correo === correo && reserva.tallerId === taller.id)) {
    mensaje.textContent = "Este correo ya tiene una reserva en ese taller.";
    return;
  }
  if (plazasLibres(taller) === 0) {
    mensaje.textContent = `No quedan plazas en ${taller.nombre}.`;
    return;
  }
  reservas.push({ id: siguienteId++, tallerId: taller.id, nombre, correo, materiales: datos.getAll("material") });
  mensaje.textContent = `Reserva confirmada para ${nombre}.`;
  formulario.reset();
  mostrarEstado();
});

lista.addEventListener("click", evento => {
  const boton = evento.target.closest('[data-accion="cancelar"]');
  if (!boton) return;
  const id = Number(boton.closest("li").dataset.id);
  reservas = reservas.filter(reserva => reserva.id !== id);
  mensaje.textContent = "Reserva cancelada. La plaza vuelve a estar disponible.";
  mostrarEstado();
});
mostrarEstado();
