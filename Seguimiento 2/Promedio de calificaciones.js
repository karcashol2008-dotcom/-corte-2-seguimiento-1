let materias = parseInt(prompt("¿Cuántas materias tienes?"))
let suma = 0

for (let i = 1; i <= materias; i++) {
  let nota = parseFloat(prompt("Ingresa la nota de la materia " + i + ":"))
  suma += nota
}

let promedio = suma / materias
alert("Tu promedio es: " + promedio.toFixed(2))
