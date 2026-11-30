const inventario = [
  { id: 11, nombre: "Portátil 14 pulgadas", disponibles: 2, total: 3 },
  { id: 21, nombre: "Cámara compacta", disponibles: 0, total: 2 },
  { id: 35, nombre: "Proyector LED", disponibles: 1, total: 1 }
];
const lista = document.querySelector("#equipos");
const modelo = document.querySelector("#modelo");
const consulta = document.querySelector("#consulta");
const resumen = document.querySelector("#resumen");

function dibujar() {
  const filtro = consulta.value.trim().toLowerCase();
  const visibles = inventario.filter(equipo => equipo.nombre.toLowerCase().includes(filtro));
  lista.replaceChildren();
  for (const equipo of visibles) {
    const ficha = modelo.cloneNode(true);
    ficha.removeAttribute("id");
    ficha.hidden = false;
    ficha.dataset.id = equipo.id;
    ficha.querySelector(".nombre").textContent = equipo.nombre;
    ficha.querySelector(".stock").textContent = `${equipo.disponibles} disponibles de ${equipo.total}`;
    ficha.querySelector('[data-accion="prestar"]').disabled = equipo.disponibles === 0;
    ficha.querySelector('[data-accion="devolver"]').disabled = equipo.disponibles === equipo.total;
    lista.append(ficha);
  }
  const unidades = visibles.reduce((suma, equipo) => suma + equipo.disponibles, 0);
  resumen.textContent = visibles.length ? `Unidades disponibles: ${unidades}` : "Sin equipos · 0 unidades";
}

consulta.addEventListener("input", dibujar);
lista.addEventListener("click", evento => {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton || boton.disabled) return;
  const id = Number(boton.closest("article").dataset.id);
  const equipo = inventario.find(equipo => equipo.id === id);
  const accion = boton.dataset.accion;
  if (accion === "prestar") equipo.disponibles--;
  else equipo.disponibles++;
  dibujar();

  // El botón anterior ya no está en el DOM. Continúa en la ficha del mismo equipo.
  const ficha = lista.querySelector(`article[data-id="${id}"]`);
  const mismoBoton = ficha.querySelector(`[data-accion="${accion}"]`);
  const siguiente = mismoBoton.disabled ? ficha.querySelector("button:enabled") : mismoBoton;
  siguiente.focus();
});
dibujar();
