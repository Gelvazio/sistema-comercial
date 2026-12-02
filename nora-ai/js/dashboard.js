// DATA E HORA
function atualizarHora(){

    const agora = new Date();

    document.getElementById("horaAtual").textContent =
        agora.toLocaleTimeString("pt-BR",{
            hour:"2-digit",
            minute:"2-digit"
        });

    document.getElementById("dataAtual").textContent =
        agora.toLocaleDateString("pt-BR",{
            weekday:"long",
            day:"numeric",
            month:"long",
            year:"numeric"
        });

}

setInterval(atualizarHora,1000);
atualizarHora();

// PERFIL
document.getElementById("nomeDashboard").textContent =
    localStorage.getItem("nomeIdoso") || "Dona Maria Silva";

document.getElementById("idadeDashboard").textContent =
    (localStorage.getItem("idadeIdoso") || "82") + " anos";

document.getElementById("codigoCaixa").textContent =
    "Código: " + (localStorage.getItem("caixaNora") || "NORA-1234-ABCD");

// COMPARTIMENTOS
const manha = Number(localStorage.getItem("manha")) || 30;
const meio = Number(localStorage.getItem("meio")) || 30;
const noite = Number(localStorage.getItem("noite")) || 30;
const extra = Number(localStorage.getItem("extra")) || 10;

document.getElementById("qtdManha").textContent = manha;
document.getElementById("qtdMeio").textContent = meio;
document.getElementById("qtdNoite").textContent = noite;
document.getElementById("qtdExtra").textContent = extra;

// CAPACIDADE
const total = manha + meio + noite + extra;
const porcentagem = Math.round((total/120)*100);

document.getElementById("barraNivel").style.width = porcentagem+"%";
document.getElementById("textoBarra").textContent =
`${total} de 120 comprimidos armazenados.`;

document.getElementById("diasCaixa").textContent =
Math.floor(total/8)+" Dias";

// AGENDA
const agenda = JSON.parse(localStorage.getItem("agendaNora")) || [];

document.getElementById("totalMedicamentos").textContent = agenda.length;

const lista = document.getElementById("listaProximos");

if(agenda.length===0){

lista.innerHTML=`<p>Nenhum medicamento cadastrado.</p>`;

}else{

agenda
.sort((a, b) => {

    const horaA = a.horarios?.[0] || a.hora || "23:59";
    const horaB = b.horarios?.[0] || b.hora || "23:59";

    return horaA.localeCompare(horaB);

})
.slice(0,4)
.forEach((med) => {

    const horariosTexto = (med.horarios || [med.hora]).join(" • ");

lista.innerHTML += `
<div class="medicamento">

    <div>
        <h3>💊 ${med.nome}</h3>
        <p>🕒 ${horariosTexto}</p>
        <p>${med.compartimento}</p>
    </div>

    <span class="tag">${med.dias.join(" • ")}</span>

</div>
`;

});
}

// NOTIFICAÇÕES
const ultimas = document.getElementById("ultimasNotificacoes");

ultimas.innerHTML = `
<div class="notificacao">
<div class="emoji">💊</div>
<div>
<strong>Losartana tomada</strong>
<p>Hoje às 09:00</p>
</div>
</div>

<div class="notificacao">
<div class="emoji">🔔</div>
<div>
<strong>Lembrete enviado</strong>
<p>Hoje às 08:55</p>
</div>
</div>

<div class="notificacao">
<div class="emoji">📦</div>
<div>
<strong>Compartimento Manhã abastecido</strong>
<p>Hoje às 08:30</p>
</div>
</div>
`;

// BOTÕES
document.getElementById("btnMedicamento").onclick=()=>{
window.location.href="agenda.html";
};

document.getElementById("btnHorario").onclick=()=>{
window.location.href="configuracoes.html";
};

document.getElementById("btnLigar").onclick=()=>{
window.location.href="chamada.html";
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
