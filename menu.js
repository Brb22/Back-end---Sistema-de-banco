const readline = require("./readline");

function menu(conta) {
    console.log("==== MENU ====");
    console.log("1 - TRANSFERÊNCIA");
    console.log("2 - SAQUE");
    console.log("3 - SALDO");
    console.log("4 - EMPRÉSTIMO");
    console.log("5 - SAIR");

    readline.question("Digite sua opção: ", (opcao) => {
        switch (opcao) {
            case "1": {
                const transferencia = require("./transferencia");
                transferencia(conta);
                break;
            }
            case "2": {
                const saque = require("./saque");
                saque(conta);
                break;
            }
            case "3": {
                const extrato = require("./extrato");
                extrato(conta);
                break;
            }
            case "4": {
                const emprestimo = require("./emprestimo");
                emprestimo(conta);
                break;
            }
            case "5":
                console.log("Saindo do Brudesco... 👋");
                readline.close();       // fecha a interface
                process.exit(0);        // força o Node a encerrar totalmente
                break;
            default:
                console.log("Opção inválida!");
                menu(conta);
        }
    });
}

module.exports = menu;
