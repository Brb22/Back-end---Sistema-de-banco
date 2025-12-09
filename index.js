const readline = require("./readline");
const menu = require("./menu");
const brudesco = require("./banco");

readline.question("Digite o número do cartão: ", (numeroDoCartao) => {
    readline.question("Digite a senha do cartão: ", (senhaDigitada) => {

        const conta = brudesco.find(c =>
            c.numeroCartao === Number(numeroDoCartao) &&
            c.Senha.toString().trim() === senhaDigitada.trim() // Corrigido com trim
        );

        if (conta) {
            console.log(`Seja Bem-Vindo, ${conta.nome}!`);
            menu(conta); // chama o menu com a conta do cliente
        } else {
            console.log("Cartão ou senha incorretos!");
        }
    });
});
