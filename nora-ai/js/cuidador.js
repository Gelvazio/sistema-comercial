// =======================================
// CENTRAL DO CUIDADOR - NORA
// =======================================

// Dados salvos
const agenda = JSON.parse(localStorage.getItem("agendaNora")) || [];
const historico = JSON.parse(localStorage.getItem("historicoCaixa")) || [];

// Compartimentos
const manha = Number(localStorage.getItem("manha")) || 30;
const meio = Number(localStorage.getItem("meio")) || 30;
const noite = Number(localStorage.getItem("noite")) || 30;
const extra = Number(localStorage.getItem("extra")) || 10;

// Código da caixa
const codigo = localStorage.getItem("caixaNora");
if(codigo){
    document.getElementById("codigoCaixa").textContent = codigo;
}

// Medicamentos cadastrados
document.getElementById("totalMedicamentos").textContent = agenda.length;

// Próximo horário
let horarios = [];

agenda.forEach((med)=>{
    (med.horarios || [med.hora]).forEach(h=>{
        horarios.push(h);
    });
});

horarios.sort();

const agora = new Date();

const horaAtual =
    agora.getHours().toString().padStart(2,"0")+":"+
    agora.getMinutes().toString().padStart(2,"0");

const proximo =
    horarios.find(h=>h>=horaAtual) || horarios[0] || "--:--";

document.getElementById("proximoHorario").textContent = proximo;

// Compartimentos
document.getElementById("manhaQtd").textContent = `${manha} comprimidos`;
document.getElementById("meioQtd").textContent = `${meio} comprimidos`;
document.getElementById("noiteQtd").textContent = `${noite} comprimidos`;
document.getElementById("extraQtd").textContent = `${extra} comprimidos`;

// Total restante
const total = manha + meio + noite + extra;

document.getElementById("comprimidosRestantes").textContent = total;

document.getElementById("diasRestantes").textContent =
    Math.floor(total/8);

// Últimas atividades
const lista = document.getElementById("ultimasAtividades");

if(historico.length===0){

    lista.innerHTML = `
        <p style="color:#777">
            Nenhuma atividade registrada ainda.
        </p>
    `;

}else{

    historico.slice(0,5).forEach((item)=>{

        lista.innerHTML += `
            <div class="itemAtividade">
                <div class="icone">${item.emoji}</div>
                <div>
                    <strong>${item.mensagem}</strong>
                    <p>${item.hora}</p>
                </div>
            </div>
        `;

    });

}

// Botões
document.getElementById("ligarIdoso").onclick = () => {
    window.location.href = "chamada.html";
};

document.getElementById("enviarAlerta").onclick = () => {

    const agora = new Date();

    const hora =
        agora.getHours().toString().padStart(2,"0") + ":" +
        agora.getMinutes().toString().padStart(2,"0");

    // Notificação
    const notificacoes =
        JSON.parse(localStorage.getItem("notificacoesNora")) || [];

    notificacoes.unshift({
        icone: "🔔",
        titulo: "Lembrete enviado",
        mensagem: "O cuidador enviou um lembrete para a Dona Maria tomar o medicamento.",
        hora
    });

    localStorage.setItem(
        "notificacoesNora",
        JSON.stringify(notificacoes)
    );

    // Histórico
    const historico =
        JSON.parse(localStorage.getItem("historicoCaixa")) || [];

    historico.unshift({
        emoji: "🔔",
        mensagem: "Lembrete enviado pelo cuidador.",
        hora
    });

    localStorage.setItem(
        "historicoCaixa",
        JSON.stringify(historico)
    );

    mostrarAlertaNora();
};

document.getElementById("abrirAgenda").onclick = () => {
    window.location.href = "agenda.html";
};

document.getElementById("abrirCaixa").onclick = () => {
    window.location.href = "caixa.html";
};
function mostrarAlertaNora(){

    const popup = document.getElementById("popupNora");

    popup.classList.add("ativo");

    // Som da notificação
    const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/notification_alert.ogg"
    );

    audio.play().catch(() => {});

}

function fecharPopup(){
    document.getElementById("popupNora")
        .classList.remove("ativo");
}