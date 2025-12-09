const readline = require("./readline");
const { listarHistorico } = require("./historico"); // importa histórico
let menu;

module.exports = function extrato(conta) {

    //Aqui nesse readline foi criado senhaDigitada como parametro e ele compara
    //  se senhaDigitada é igual conta.Senha que é pego la do nosso banco Brudesco. 
    readline.question("Digite sua senha: ", (senhaDigitada) => {

        if (conta.Senha.toString().trim() === senhaDigitada.trim()) { // Corrigido com trim

            console.log(`\n💰 Seu saldo é: R$ ${conta.valorEmConta.toFixed(2)}\n`);

            //Lista o histórico de operações feitas
            const historico = listarHistorico();
            if (historico.length === 0) {
                console.log("Nenhuma operação registrada ainda.\n");
            } else {
                console.log("📜 Histórico de operações:\n");
                historico.forEach((op, index) => {
                    console.log(
                        `${index + 1}. ${op.tipo} | Valor: R$ ${op.valor} | Data: ${op.data} | Hora: ${op.hora}`
                    );
                    if (op.contaDestino) {
                        console.log(`   → Enviado para: ${op.contaDestino.nome}\n`);
                    }
                });
            }

        } else {
            console.log("Senha incorreta!");
        }
       
        //Para voltar ao menu, basta chamar ele.
        menu = require("./menu");
        menu(conta);
    });
};
