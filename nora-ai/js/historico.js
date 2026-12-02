// =====================================
// HISTÓRICO NORA - VERSÃO FINAL
// =====================================

let historico = JSON.parse(localStorage.getItem("historicoCaixa")) || [];

const lista = document.getElementById("listaHistorico");
const filtro = document.getElementById("filtro");

// ---------------------------
// Carregar histórico
// ---------------------------
function carregarHistorico(tipo = "todos") {

    lista.innerHTML = "";

    let dados = [...historico];

    if (tipo === "retirada") {
        dados = dados.filter(item => item.mensagem.includes("retirado"));
    }

    if (tipo === "alerta") {
        dados = dados.filter(item => item.emoji === "⚠️");
    }

    if (tipo === "abertura") {
        dados = dados.filter(item => item.mensagem.includes("aberto"));
    }

    if (tipo === "hoje") {
        // Como a caixa salva só horário, mostramos todas as ações atuais.
        dados = [...historico];
    }

    if (dados.length === 0) {
        lista.innerHTML = `
            <p style="text-align:center;color:#888;padding:30px;">
                Nenhuma atividade encontrada.
            </p>
        `;
        return;
    }

    dados.forEach(item => {

        lista.innerHTML += `
            <div class="itemHistorico">

                <div class="iconeHistorico">
                    ${item.emoji}
                </div>

                <div>

                    <strong>${item.mensagem}</strong>

                    <div class="horaHistorico">
                        🕒 ${item.hora}
                    </div>

                </div>

            </div>
        `;

    });

}

// ---------------------------
// Resumo
// ---------------------------
function atualizarResumo() {

    document.getElementById("totalAcoes").textContent =
        historico.length;

    const retiradas =
        historico.filter(item =>
            item.mensagem.includes("retirado")
        ).length;

    document.getElementById("retiradasHoje").textContent =
        retiradas;

    const alertas =
        historico.filter(item =>
            item.emoji === "⚠️"
        ).length;

    document.getElementById("alertasHoje").textContent =
        alertas;

}

// ---------------------------
// Filtro
// ---------------------------
filtro.addEventListener("change", () => {
    carregarHistorico(filtro.value);
});

// ---------------------------
// Limpar histórico
// ---------------------------
document.getElementById("limparHistorico").addEventListener("click", () => {

    if (confirm("Deseja apagar todo o histórico da Caixa Nora?")) {

        historico = [];

        localStorage.removeItem("historicoCaixa");

        atualizarResumo();
        carregarHistorico();
    }

});

// ---------------------------
// Inicialização
// ---------------------------
atualizarResumo();
carregarHistorico();