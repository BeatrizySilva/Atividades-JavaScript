/*
let num1 = Number(prompt("Digite o primeiro numero"));
let num2 = Number(prompt("digite o segundo numero"));
let opr = prompt("Digite a operaçao desejada");
let resultado;

switch (opr){
    case "+":
        resultado = num1 + num2;
        break;
        case "-":
            resultado = num1 - num2;
            break;
            case "*":
                resultado = num1 * num2;
                break;
                case "/":
                    resultado = num1 / num2;
                    break;
}
alert(`Seu resultado foi:${resultado}`);
*/

/*
let num1 = Number(prompt("Digite o primeiro numero:"));
let num2 = Number(prompt("Digite o segundo numero:"));
let num3 = Number(prompt("Digite o terceiro numero:"));

if (num1 > num2 && num1 > num3){
    alert(`${num1}`);
} else if (num2 > num1 && num2 > num3){
    alert(`${num2}`);
} else{
    alert(`${num3}`);
}
*/

let entrada = prompt("Escreva seu peso:");
let peso = entrada.replace(",", ".");
let entradaaltura = prompt("Escreva sua altura:");
let altura = entradaaltura.replace(",", ".");
const soma = peso / (altura * altura);
let resultado;

if (soma < 18.5){
    alert (`Abaixo do peso.`);
} else if (soma >= 18.5 && soma <= 24.9){
    alert (`peso ideal`);
} else if (soma >= 25.0 && soma <= 29.9){
    alert(`sobrepeso.`);
} else{
    alert(`obesidade.`);
}