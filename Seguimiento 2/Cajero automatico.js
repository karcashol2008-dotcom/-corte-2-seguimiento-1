let saldo = 1000
let opcion

do {
  opcion = parseInt(prompt(
    "Selecciona una operación:\n" +
    "1. Consultar saldo\n" +
    "2. Retirar dinero\n" +
    "3. Depositar dinero\n" +
    "4. Salir"
  ))

  switch (opcion) {
    case 1:
      alert("Tu saldo actual es: $" + saldo)
      break
    case 2:
      let retiro = parseFloat(prompt("Ingresa la cantidad a retirar:"))
      if (retiro > 0 && retiro <= saldo) {
        saldo -= retiro
        alert("Retiro exitoso. Nuevo saldo: $" + saldo)
      } else {
        alert("Cantidad inválida o fondos insuficientes.")
      }
      break
    case 3:
      let deposito = parseFloat(prompt("Ingresa la cantidad a depositar:"))
      if (deposito > 0) {
        saldo += deposito
        alert("Depósito exitoso. Nuevo saldo: $" + saldo)
      } else {
        alert("Cantidad inválida.")
      }
      break
    case 4:
      alert("Gracias por usar nuestro cajero automático. ¡Hasta luego!")
      break
    default:
      alert("Opción inválida. Por favor selecciona un número del 1 al 4.")
      break
  }
} while (opcion !== 4)
