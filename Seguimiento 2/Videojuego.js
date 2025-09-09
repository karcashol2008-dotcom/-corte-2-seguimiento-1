let nivel = parseInt(prompt("Ingresa tu nivel actual (1-5):"));

let recompensa;
switch (nivel) {
    case 1:
        recompensa = "Una poción de salud y 50 monedas de oro.";
        break;
    case 2:
        recompensa = "Una espada básica y 100 monedas de oro.";
        break;
    case 3:
        recompensa = "Armadura de cuero y 200 monedas de oro.";
        break;
    case 4:
        recompensa = "Un arco mágico y 300 monedas de oro.";
        break;
    case 5:
        recompensa = "Un artefacto legendario y 500 monedas de oro.";
        break;
    default:
        recompensa = "Nivel no válido. Por favor, ingresa un número entre 1 y 5.";
}

alert("¡Felicidades! Has obtenido: " + recompensa);