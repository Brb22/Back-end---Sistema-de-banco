const readline = require("./readline");
const { registrarOperacao } = require("./historico");

module.exports = function saque(conta) {
    readline.question("Digite sua senha: ", (senhaDigitada) => {
        if (conta.Senha.toString().trim() === senhaDigitada.trim()) {
            readline.question("Quanto deseja sacar? ", (valorSacado) => {
                valorSacado = Number(valorSacado);

                if (valorSacado <= conta.valorEmConta) {
                    conta.valorEmConta -= valorSacado;
                    console.log(`Você sacou R$ ${valorSacado.toFixed(2)}`, "em", new Date().toLocaleString());
                    registrarOperacao("Saque", valorSacado, conta);
                } else {
                    console.log("Saldo insuficiente!");
                }

                // <<< Lazy require dentro do callback
                const menu = require("./menu");
                menu(conta);
            });
        } else {
            console.log("Senha incorreta!");
            const menu = require("./menu");
            menu(conta);
        }
    });
};
