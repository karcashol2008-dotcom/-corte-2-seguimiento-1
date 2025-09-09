let dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
let sumaTemp = 0

let primeraTemp = parseFloat(prompt("Ingresa la temperatura máxima para " + dias[0] + ":"))
sumaTemp += primeraTemp
let tempMaxima = primeraTemp
let tempMinima = primeraTemp
let diaMasCaliente = dias[0]
let diaMasFrio = dias[0]

for (let i = 1; i < dias.length; i++) {
  let temp = parseFloat(prompt("Ingresa la temperatura máxima para " + dias[i] + ":"))
  sumaTemp += temp

  if (temp > tempMaxima) {
    tempMaxima = temp
    diaMasCaliente = dias[i]
  }

  if (temp < tempMinima) {
    tempMinima = temp
    diaMasFrio = dias[i]
  }
}

let promedio = sumaTemp / dias.length

alert(
  "Reporte semanal:\n" +
  "Día más caliente: " + diaMasCaliente + " (" + tempMaxima + "°)\n" +
  "Día más frío: " + diaMasFrio + " (" + tempMinima + "°)\n" +
  "Temperatura promedio: " + promedio.toFixed(2) + "°"
)
