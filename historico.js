// Aqui vai armazenar todas as operações feitas no sistema
const historico = [];

// Função para registrar qualquer operação (saque, depósito, transferência, etc.)
function registrarOperacao(tipo, valor, contaOrigem, contaDestino = null) {
    const agora = new Date();
    historico.push({
        tipo,                // tipo de operação
        valor,               // valor envolvido
        contaOrigem,         // de qual conta saiu
        contaDestino,        // para qual conta foi (se tiver)
        data: agora.toLocaleDateString(),
        hora: agora.toLocaleTimeString()
    });
}

// Função para listar tudo que tá salvo no histórico
function listarHistorico() {
    return historico;
}

// Exporta as funções pra usar nos outros arquivos
module.exports = { registrarOperacao, listarHistorico };
