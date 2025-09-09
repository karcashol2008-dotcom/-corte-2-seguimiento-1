const CONTRASENA_CORRECTA = "seguro123"
let intentos = 0
let accesoConcedido = false

do {
  let entrada = prompt("Ingresa tu contraseña:")
  intentos++

  if (entrada === CONTRASENA_CORRECTA) {
    accesoConcedido = true
    alert("Acceso concedido. ¡Bienvenido!")
  } else {
    alert("Contraseña incorrecta. Intentos usados: " + intentos)
  }
} while (!accesoConcedido && intentos < 3)

if (!accesoConcedido) {
  alert("Acceso bloqueado. Has usado los 3 intentos.")
}
