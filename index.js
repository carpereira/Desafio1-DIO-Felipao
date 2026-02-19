// Calculadora de partidas rankeadas

function saldo(vitorias, derrotas){
    return vitorias - derrotas;
}

// Dados do herói
let vitorias = 75;
let derrotas = 20;

// Calculando saldo
let saldoVitorias = saldo(vitorias, derrotas);

let classificacao;

if (saldoVitorias < 10) {
    classificacao = "Ferro";
} else if (saldoVitorias <= 20) {
    classificacao = "Bronze";
} else if (saldoVitorias <= 50) {
    classificacao = "Prata";
} else if (saldoVitorias <= 80) {
    classificacao = "Ouro";
} else if (saldoVitorias <= 90) {
    classificacao = "Diamante";
} else if (saldoVitorias <= 100) {
    classificacao = "Lendário";
} else {
    classificacao = "Imortal";
}

console.log(
    `O Herói tem saldo de ${saldoVitorias} vitórias e está no nível ${classificacao}`
);

