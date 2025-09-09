function obtenerPrograma(opcion) {
  let detalles = ""
  switch (opcion) {
    case 1:
      detalles = "Programa: Rápido\nDuración: 30 minutos\nPrecio: $5"
      break
    case 2:
      detalles = "Programa: Normal\nDuración: 45 minutos\nPrecio: $7"
      break
    case 3:
      detalles = "Programa: Pesado\nDuración: 60 minutos\nPrecio: $10"
      break
    case 4:
      detalles = "Programa: Delicado\nDuración: 40 minutos\nPrecio: $8"
      break
    default:
      detalles = "Opción inválida. Por favor elige un número del 1 al 4."
      break
  }
  return detalles
}

let programa = parseInt(prompt(
  "Selecciona un programa de lavado:\n" +
  "1. Rápido (30min - $5)\n" +
  "2. Normal (45min - $7)\n" +
  "3. Pesado (60min - $10)\n" +
  "4. Delicado (40min - $8)"
))

alert(obtenerPrograma(programa))