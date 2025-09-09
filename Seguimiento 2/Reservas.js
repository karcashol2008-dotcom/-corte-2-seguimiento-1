let mesasReservadas = 0

for (let mesa = 1; mesa <= 5; mesa++) {
  let reservada = prompt("¿Está reservada la mesa " + mesa + "? (sí/no)")

  if (reservada.toLowerCase() === "sí" || reservada.toLowerCase() === "si") {
    mesasReservadas++
  }
}

let disponibles = 5 - mesasReservadas

alert(
  "Resumen de Reservas:\n" +
  "Mesas reservadas: " + mesasReservadas + "\n" +
  "Mesas disponibles: " + disponibles
)
