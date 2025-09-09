let ahorrototal = 0
let semana = 1

while (semana <= 4) {
  let cantidad = parseFloat(prompt(" Ingrese el ahorro de la semana " + semana + ":"))
  ahorrototal += cantidad
  semana++
}

alert("Ahorro total despues de 4 semanas : $" + ahorrototal)