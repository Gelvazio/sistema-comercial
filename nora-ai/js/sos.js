// ======================================
// NORA - SOS EMERGÊNCIA
// ======================================

let historicoSOS =
JSON.parse(localStorage.getItem("historicoSOS")) || [];

const listaSOS = document.getElementById("listaSOS");

// Mostrar histórico
function carregarSOS(){

listaSOS.innerHTML="";

if(historicoSOS.length===0){

listaSOS.innerHTML=`
<p>Nenhuma emergência registrada.</p>
`;

return;

}

historicoSOS.forEach(item=>{

listaSOS.innerHTML += `
<div class="registroSOS">

<h3>🚨 Emergência acionada</h3>

<p>${item.data}</p>

</div>
`;

});

}

carregarSOS();

// Botão SOS
document.getElementById("botaoSOS").onclick=()=>{

const data = new Date().toLocaleString("pt-BR");

// Salva histórico
historicoSOS.unshift({data});

localStorage.setItem(
"historicoSOS",
JSON.stringify(historicoSOS)
);

// Cria notificação urgente
let notificacoes =
JSON.parse(localStorage.getItem("notificacoesNora")) || [];

notificacoes.unshift({
icone:"🚨",
titulo:"EMERGÊNCIA",
mensagem:"Dona Maria acionou o botão SOS.",
hora:new Date().toLocaleTimeString("pt-BR",{
hour:"2-digit",
minute:"2-digit"
}),
classe:"vermelho"
});

localStorage.setItem(
"notificacoesNora",
JSON.stringify(notificacoes)
);

// Abre chamada
alert("🚨 SOS enviado ao cuidador!");

window.location.href="chamada.html";

};