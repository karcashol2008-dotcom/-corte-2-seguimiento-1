let producto
let totalVendido = 0

while (producto !== "terminar") {
  producto = prompt("Ingresa el producto vendido (escribe 'terminar' para finalizar):")

  if (producto !== "terminar") {
    totalVendido++
  }
}

alert("Fin del día.\nTotal de productos vendidos: " + totalVendido)
