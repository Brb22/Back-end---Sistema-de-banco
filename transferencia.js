const readline = require("./readline");
let menu; // IMPORTA O MENU

module.exports = function transferencia(conta) {

    readline.question("Digite sua senha: ", (senhaDigitada) => {
        if (Number(senhaDigitada) === conta.Senha) {

            readline.question("Qual valor deseja transferir? ", (valorDigitado) => {
                valorDigitado = Number(valorDigitado);

                console.log("Transferência no valor de:", valorDigitado);

                if (valorDigitado <= conta.valorEmConta) {
                    console.log("Saldo OK, pode continuar a transferência...");
                    conta.valorEmConta -= valorDigitado; // opcional: subtrair o valor
                    console.log("Transferência realizada com sucesso!");
                } else {
                    console.log("Saldo insuficiente!");
                }

                // 👉 VOLTA PARA O MENU
                menu(conta);
            });

        } else {
            console.log("Senha incorreta!");

         menu = require("./menu"); // <-- aqui resolve o ciclo
        menu(conta); // também volta pro menu se senha estiver errada
        }
    });

};
