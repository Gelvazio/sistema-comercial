// =====================================
// NORA - MONITORAMENTO (VERSÃO FINAL)
// =====================================

// ---------------------------
// Código da caixa conectada
// ---------------------------
const codigo = localStorage.getItem("caixaNora");
const campo = document.getElementById("codigoCaixa");

if (codigo && campo) {
    campo.textContent = codigo;
}

// ---------------------------
// Bateria fixa
// ---------------------------
const textoBateria = document.getElementById("bateria");

if (textoBateria) {
    textoBateria.textContent = "100%";
}

// ---------------------------
// Botões
// ---------------------------
const btnLigar = document.getElementById("ligar");

if (btnLigar) {
    btnLigar.onclick = () => {
        window.location.href = "chamada.html";
    };
}

const btnAlerta = document.getElementById("alerta");

if (btnAlerta) {
    btnAlerta.onclick = () => {
        alert("🔔 Lembrete enviado para a caixa Nora.");
    };
}

// ---------------------------
// Dados da Nora
// ---------------------------
const agenda = JSON.parse(localStorage.getItem("agendaNora")) || [];
const historico = JSON.parse(localStorage.getItem("historicoCaixa")) || [];

// ---------------------------
// Atualiza os cards do topo
// ---------------------------
function atualizarResumo() {

    // Último medicamento / ação
    const ultimoMedicamento = document.getElementById("ultimoMedicamento");

    if (ultimoMedicamento) {
        if (historico.length > 0) {
            ultimoMedicamento.textContent = historico[0].mensagem;
        } else {
            ultimoMedicamento.textContent = "Nenhum";
        }
    }

    // Próximo horário
    const horarios = [];

    agenda.forEach((med) => {
        (med.horarios || [med.hora]).forEach((hora) => {
            horarios.push(hora);
        });
    });

    horarios.sort();

    const agora = new Date();

    const horaAtual =
        agora.getHours().toString().padStart(2, "0") +
        ":" +
        agora.getMinutes().toString().padStart(2, "0");

    const proximoHorario =
        horarios.find((hora) => hora >= horaAtual) ||
        horarios[0] ||
        "--:--";

    const proximo = document.getElementById("proximoHorario");

    if (proximo) {
        proximo.textContent = proximoHorario;
    }

    // Última atividade
    const ultima = document.getElementById("ultimaAtividade");

    if (ultima) {
        if (historico.length > 0) {
            ultima.textContent =
                "Última atividade às " + historico[0].hora;
        } else {
            ultima.textContent =
                "Nenhuma atividade registrada hoje.";
        }
    }
}

// ---------------------------
// Lista de monitoramento
// ---------------------------
function carregarMonitoramento() {

    const lista = document.getElementById("listaMonitoramento");
    const resumo = document.getElementById("resumoHoje");

    if (!lista || !resumo) return;

    lista.innerHTML = "";

    if (historico.length === 0) {

        resumo.textContent = "Nenhuma atividade registrada hoje.";

        lista.innerHTML = `
            <div class="evento pendente">
                <div>📭</div>

                <div>
                    <strong>Nenhuma movimentação registrada.</strong>
                    <p>A caixa Nora ainda não abriu nenhum compartimento hoje.</p>
                </div>

            </div>
        `;

        return;
    }

    resumo.textContent =
        `${historico.length} atividades registradas hoje`;

    historico.slice(0, 6).forEach((item) => {

        lista.innerHTML += `
            <div class="evento sucesso">

                <div>${item.emoji}</div>

                <div>
                    <strong>${item.mensagem}</strong>
                    <p>Horário: ${item.hora}</p>
                </div>

            </div>
        `;

    });

}

// ---------------------------
// Inicialização
// ---------------------------
atualizarResumo();
carregarMonitoramento();