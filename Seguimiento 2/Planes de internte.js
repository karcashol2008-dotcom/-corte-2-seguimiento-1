function obtenerPlan(opcion) {
  let detalles = ""
  let precio = 0

  switch (opcion) {
    case 1:
      detalles = "Plan: Básico\nVelocidad: 10MB\nPrecio por mes: $15"
      precio = 15
      break
    case 2:
      detalles = "Plan: Intermedio\nVelocidad: 50MB\nPrecio por mes: $30"
      precio = 30
      break
    case 3:
      detalles = "Plan: Premium\nVelocidad: 100MB\nPrecio por mes: $50"
      precio = 50
      break
    default:
      detalles = "Opción inválida. Por favor selecciona un número entre 1 y 3."
      precio = 0
      break
  }

  return { detalles, precio }
}

let plan = parseInt(prompt(
  "Selecciona tu plan de internet:\n" +
  "1. Básico (10MB - $15)\n" +
  "2. Intermedio (50MB - $30)\n" +
  "3. Premium (100MB - $50)"
))

let planElegido = obtenerPlan(plan)

if (planElegido.precio > 0) {
  let meses = parseInt(prompt("Ingresa el número de meses del contrato:"))
  let total = planElegido.precio * meses
  alert(
    planElegido.detalles +
    "\nMeses de contrato: " + meses +
    "\nCosto total: $" + total
  )
} else {
  alert(planElegido.detalles)
}
