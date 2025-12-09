const readline = require("./readline");
const { registrarOperacao } = require("./historico");
let menu;

module.exports = function emprestimo(conta) {

    // Função interna — NÃO EXPORTA ELA!
    function calcularLimite(saldo) {
        if (saldo < 500) return 300;
        if (saldo < 1000) return saldo * 3;
        if (saldo < 2000) return saldo * 5;
        return 20000;
    }

    console.log("=== EMPRÉSTIMO ===");

    const limite = calcularLimite(conta.valorEmConta);
    console.log(`Seu limite de empréstimo é: R$ ${limite.toFixed(2)}\n`);

    readline.question("Digite o valor que deseja pegar emprestado: ", (valorDigitado) => {
        valorDigitado = Number(valorDigitado);

        if (valorDigitado > limite) {
            console.log("Acima do limite!");
            return menu(conta);
        }

        readline.question("Em quantas parcelas deseja pagar? ", (parcelas) => {
            parcelas = Number(parcelas);
            const taxa = 0.05;

            const totalComJuros = valorDigitado * Math.pow(1 + taxa, parcelas);
            const valorParcela = totalComJuros / parcelas;

            conta.valorEmConta += valorDigitado;

            console.log(`\nEmpréstimo aprovado!`);
            console.log(`Valor: R$ ${valorDigitado.toFixed(2)}`);
            console.log(`Parcelas: ${parcelas}`);
            console.log(`Parcela: R$ ${valorParcela.toFixed(2)}\n`);

            registrarOperacao("Empréstimo", valorDigitado, conta);

            menu = require("./menu");
            menu(conta);

        });
    });
};
