// =======================================
// NORA - AGENDA INTELIGENTE (VERSÃO CORRIGIDA)
// =======================================

// Lista de medicamentos
let agenda = JSON.parse(localStorage.getItem("agendaNora")) || [];

const lista = document.getElementById("listaMedicamentos");
const frequencia = document.getElementById("frequencia");
const personalizados = document.getElementById("horariosPersonalizados");

// Mostrar ou esconder horários personalizados
frequencia.addEventListener("change", () => {
    personalizados.style.display =
        frequencia.value === "manual" ? "block" : "none";
});

// Adicionar mais um horário personalizado
document.getElementById("adicionarHorario").addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "time";
    input.className = "horarioExtra";
    document.getElementById("listaHorarios").appendChild(input);
});

// Gerar horários automáticos
function gerarHorarios(inicio, vezesPorDia) {

    const horarios = [];

    let [hora, minuto] = inicio.split(":").map(Number);
    let totalMinutos = hora * 60 + minuto;

    const intervalo = (24 / vezesPorDia) * 60;

    for (let i = 0; i < vezesPorDia; i++) {

        let minutos = (totalMinutos + intervalo * i) % (24 * 60);

        let h = Math.floor(minutos / 60).toString().padStart(2, "0");
        let m = (minutos % 60).toString().padStart(2, "0");

        horarios.push(`${h}:${m}`);
    }

    return horarios;
}

// ===============================
// ADICIONAR MEDICAMENTO
// ===============================

document.getElementById("salvarMedicamento").addEventListener("click", () => {

    const nome = document.getElementById("nome").value.trim();
    const dose = document.getElementById("dose").value.trim();
    const compartimento = document.getElementById("compartimento").value;
    const duracao = document.getElementById("duracao").value;
    const horaInicial = document.getElementById("horaInicial").value;

    const dias = [...document.querySelectorAll(".dias input:checked")]
        .map(c => c.value);

    let horarios = [];

    if (frequencia.value === "manual") {

        document.querySelectorAll(".horarioExtra").forEach(h => {
            if (h.value) horarios.push(h.value);
        });

    } else {

        if (!horaInicial) {
            alert("Escolha o primeiro horário.");
            return;
        }

        horarios = gerarHorarios(horaInicial, Number(frequencia.value));
    }

    if (!nome || !dose || dias.length === 0 || horarios.length === 0) {
        alert("Preencha todos os campos.");
        return;
    }

    // Salva medicamento
    agenda.push({
        nome,
        dose,
        compartimento,
        horarios,
        dias,
        duracao
    });

    localStorage.setItem("agendaNora", JSON.stringify(agenda));

    carregarAgenda();

    // Limpa formulário
    document.getElementById("nome").value = "";
    document.getElementById("dose").value = "";
    document.getElementById("horaInicial").value = "";
    document.getElementById("duracao").value = "15";
    document.querySelectorAll(".dias input").forEach(c => c.checked = false);

    document.getElementById("listaHorarios").innerHTML =
        '<input type="time" class="horarioExtra">';

    personalizados.style.display = "none";
    frequencia.value = "1";

    alert("💜 Medicamento adicionado com sucesso!");

});

// ===============================
// MOSTRAR MEDICAMENTOS
// ===============================

function carregarAgenda() {

    lista.innerHTML = "";

    if (agenda.length === 0) {
        lista.innerHTML =
            "<p style='color:#777'>Nenhum medicamento cadastrado.</p>";
        return;
    }

    agenda.forEach((med, index) => {

        lista.innerHTML += `
            <div class="cardMedicamento">

                <div class="info">
                    <h4>💊 ${med.nome}</h4>

                    <p><strong>Dose:</strong> ${med.dose}</p>

                    <p><strong>Horários:</strong> ${med.horarios.join(" • ")}</p>

                    <p><strong>Dias:</strong> ${med.dias.join(", ")}</p>

                    <p><strong>Duração:</strong> ${med.duracao} dias</p>

                    <span class="tag">${med.compartimento}</span>

                </div>

                <button class="excluir" onclick="removerMedicamento(${index})">
                    🗑 Excluir
                </button>

            </div>
        `;
    });
}

// ===============================
// EXCLUIR MEDICAMENTO
// ===============================

function removerMedicamento(index) {

    agenda.splice(index, 1);

    localStorage.setItem("agendaNora", JSON.stringify(agenda));

    carregarAgenda();
}

// ===============================
// LIMPAR AGENDA
// ===============================

document.getElementById("apagarAgenda").addEventListener("click", () => {

    if (confirm("Deseja apagar todos os medicamentos?")) {

        agenda = [];

        localStorage.removeItem("agendaNora");

        carregarAgenda();
    }

});

// Carrega quando abrir a página
carregarAgenda();