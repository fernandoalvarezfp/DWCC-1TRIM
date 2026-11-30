const envios = [
  { destino: "Mercado", zona: "Norte", orden: 10, paquetes: 3, entregado: false },
  { destino: "Estación", zona: "Sur", orden: 1, paquetes: 4, entregado: false },
  { destino: "Museo", zona: "Norte", orden: 1, paquetes: 9, entregado: true },
  { destino: "Colegio", zona: "Norte", orden: 2, paquetes: 2, entregado: false }
];

function resolver({ zona }) {
  const pendientes = envios.filter(envio => envio.zona === zona && !envio.entregado);
  // filter ha creado otro array: ordenar las paradas no reordena envios.
  pendientes.sort((a, b) => a.orden - b.orden);
  return {
    paradas: pendientes.map(envio => envio.destino),
    paquetes: pendientes.reduce((suma, envio) => suma + envio.paquetes, 0)
  };
}
