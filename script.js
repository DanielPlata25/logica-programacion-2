const prompt = require("prompt-sync")();

let celsius;
let flag = true;
if (isNaN((celsius = Number(prompt("Ingrese temperatura en °C: "))))) {
    console.error("Error: Ingrese un número válido");
    flag = false;
}

if (flag) {
    console.log(`\nKelvin: ${celsius + 273}`);
    console.log(`Fahrenheit: ${((celsius * 9) / 5 + 32).toFixed(1)}`);
}
