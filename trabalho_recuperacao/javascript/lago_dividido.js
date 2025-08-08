// lago_dividido.js

// Função para calcular a área de um círculo
function areaCirculo(raio) {
    return Math.PI * Math.pow(raio, 2);
}

let raioLago = 50;
let larguraCaminho = 5;
let raioRestante = raioLago - larguraCaminho;

let areaLagoOriginal = areaCirculo(raioLago);
let areaLagoRestante = areaCirculo(raioRestante);

document.write(`A área do lago original é: ${areaLagoOriginal.toFixed(2)} m²<br>`);
document.write(`A área restante do lago é: ${areaLagoRestante.toFixed(2)} m²<br>`);

// Canvas para desenhar o lago dividido
let canvas = document.getElementById('meuCanvas');
let ctx = canvas.getContext('2d');

// Verifica se o canvas foi encontrado
if (canvas) {
    // Desenha o lago original
    ctx.beginPath();
    ctx.arc(150, 150, raioLago, 0, 2 * Math.PI);
    ctx.fillStyle = '#00BFFF';
    ctx.fill();

    // Desenha o caminho (corte)
    ctx.beginPath();
    ctx.arc(150, 150, raioRestante, 0, 2 * Math.PI);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
} else {
    document.write("Canvas não encontrado.");
}
