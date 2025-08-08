// multiplicacao_de_peixes.js

// Pergunta ao usuário quantos peixes Bruce vai multiplicar
let numeroDePeixes = parseInt(prompt("Quantos peixes Bruce deve multiplicar?"));

// Loop para multiplicar os peixes por 5
for (let i = 0; i < numeroDePeixes; i++) {
    numeroDePeixes *= 5;
}

// Exibe o resultado na tela
document.write("O total de peixes após a multiplicação é: " + numeroDePeixes);
