function obtenerDescuento(dia) {
  let descuento = ""
  switch (dia) {
    case 1:
      descuento = "Lunes: 10% de descuento"
      break
    case 3:
      descuento = "Miércoles: 15% de descuento"
      break
    case 5:
      descuento = "Viernes: 20% de descuento"
      break
    case 2:
    case 4:
    case 6:
    case 7:
      descuento = "Hoy no hay descuento"
      break
    default:
      descuento = "Día inválido. Por favor, ingresa un número entre 1 y 7."
      break
  }
  return descuento
}

let dia = parseInt(prompt(
  "Ingresa el día de la semana:\n" +
  "1: Lunes\n" +
  "2: Martes\n" +
  "3: Miércoles\n" +
  "4: Jueves\n" +
  "5: Viernes\n" +
  "6: Sábado\n" +
  "7: Domingo"
))

let resultado = obtenerDescuento(dia)
alert(resultado)
