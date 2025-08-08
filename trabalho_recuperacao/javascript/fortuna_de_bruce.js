// fortuna_de_bruce.js

function calcularFortuna() {
    let bruceDinheiro = 1000000; // R$ 1 milhão
    let gastoPorMes = 0.10; // 10% ao mês
    let meses = 0;

    // Se houver um resultado anterior, limpa o conteúdo
    document.getElementById("resultado").innerHTML = "";

    while (bruceDinheiro > 0) {
        bruceDinheiro -= bruceDinheiro * gastoPorMes;
        meses++;
    }

    // Exibe o resultado no elemento com id "resultado"
    document.getElementById("resultado").innerHTML = "Bruce ficará sem dinheiro após " + meses + " meses.";
}
