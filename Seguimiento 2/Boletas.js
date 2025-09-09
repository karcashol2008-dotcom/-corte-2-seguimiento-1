function obtenerTicket(opcion) {
  let detalles = ""
  switch (opcion) {
    case 1:
      detalles = "Boleto: General\nPrecio: $20\nBeneficios: Entrada estándar"
      break
    case 2:
      detalles = "Boleto: VIP\nPrecio: $50\nBeneficios: Asientos preferenciales + Bebida gratis"
      break
    case 3:
      detalles = "Boleto: Platino\nPrecio: $100\nBeneficios: Primera fila + Acceso al backstage"
      break
    case 4:
      detalles = "Boleto: Infantil\nPrecio: $10\nBeneficios: Entrada para niños menores de 12 años"
      break
    default:
      detalles = "Opción inválida. Por favor elige un número entre 1 y 4."
      break
  }
  return detalles
}

// Obtener entrada del usuario
let tipoTicket = parseInt(prompt(
  "Selecciona el tipo de boleto:\n" +
  "1. General ($20)\n" +
  "2. VIP ($50)\n" +
  "3. Platino ($100)\n" +
  "4. Infantil ($10)"
))

// Mostrar resultado
if (isNaN(tipoTicket)) {
  alert("Por favor ingresa un número válido.")
} else {
  alert(obtenerTicket(tipoTicket))
}
