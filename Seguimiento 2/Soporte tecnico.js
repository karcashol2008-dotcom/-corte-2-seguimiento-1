function obtenerDepartamento(opcion) {
  let info = ""
  switch (opcion) {
    case 1:
      info = "Departamento: Facturación\nContacto: facturacion@empresa.com\nTeléfono: 111-222-333"
      break
    case 2:
      info = "Departamento: Soporte Técnico\nContacto: soporte@empresa.com\nTeléfono: 222-333-444"
      break
    case 3:
      info = "Departamento: Ventas\nContacto: ventas@empresa.com\nTeléfono: 333-444-555"
      break
    case 4:
      info = "Departamento: Quejas y Sugerencias\nContacto: quejas@empresa.com\nTeléfono: 444-555-666"
      break
    default:
      info = "Opción inválida. Por favor selecciona un número entre 1 y 4."
      break
  }
  return info
}

let problema = parseInt(prompt(
  "Selecciona el tipo de problema:\n" +
  "1. Facturación\n" +
  "2. Problemas técnicos\n" +
  "3. Ventas\n" +
  "4. Quejas y sugerencias"
))

let resultado = obtenerDepartamento(problema)
alert(resultado)
