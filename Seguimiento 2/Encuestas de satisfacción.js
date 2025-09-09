let puntosTotales = 0
let i = 1

while (i <= 10) {
  let satisfaccion = parseInt(prompt("Cliente " + i + ": Califica nuestro servicio (1 a 5):"))
  
  if (satisfaccion >= 1 && satisfaccion <= 5) {
    puntosTotales += satisfaccion
    i++
  } else {
    alert("Calificación inválida. Por favor ingresa un número entre 1 y 5.")
  }
}

let promedio = puntosTotales / 10
alert("Encuesta finalizada.\nSatisfacción promedio: " + promedio.toFixed(2))
