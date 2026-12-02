const chat = document.getElementById("chat");
const input = document.getElementById("pergunta");

// Enviar pelo botão
document.getElementById("enviar").onclick = () => {
    enviarPergunta(input.value);
};

// Enter também envia
input.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        enviarPergunta(input.value);
    }
});

function adicionarMensagem(texto,tipo){

    chat.innerHTML += `
        <div class="mensagem ${tipo}">
            ${texto}
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;
}

function enviarPergunta(pergunta){

    if(pergunta.trim()==="") return;

    adicionarMensagem(pergunta,"usuario");

    responder(pergunta.toLowerCase());

    input.value="";

}

function responder(texto){

    let resposta = "Ainda estou aprendendo essa informação. 💜";

    // Perfil
    const nome = localStorage.getItem("nomeIdoso") || "Dona Maria";
    const idade = localStorage.getItem("idadeIdoso") || "82";

    // Agenda
    const agenda = JSON.parse(localStorage.getItem("agendaNora")) || [];

    // Compartimentos
    const manha = Number(localStorage.getItem("manha")) || 30;
    const meio = Number(localStorage.getItem("meio")) || 30;
    const noite = Number(localStorage.getItem("noite")) || 30;
    const extra = Number(localStorage.getItem("extra")) || 10;

    // ----------------------

    if(texto.includes("próximo") || texto.includes("remédio")){

        if(agenda.length===0){

            resposta = "Nenhum medicamento foi cadastrado na Agenda Inteligente.";

        }else{

            agenda.sort((a,b)=>a.hora.localeCompare(b.hora));

            resposta =
            `O próximo medicamento é **${agenda[0].nome}**, às **${agenda[0].hora}**, no compartimento **${agenda[0].compartimento}**.`;

        }

    }

    else if(texto.includes("comprimidos")){

        resposta =
        `Na caixa existem:

🌞 Manhã: ${manha}

☀️ Meio-dia: ${meio}

🌙 Noite: ${noite}

💜 Extra: ${extra}

Total: ${manha+meio+noite+extra} comprimidos.`;

    }

    else if(texto.includes("como está")){

        resposta =
        `${nome} (${idade} anos) está com a caixa conectada, bateria em 100% e todos os sistemas funcionando normalmente. 💜`;

    }

    else if(texto.includes("ligar")){

        resposta =
        "Estou iniciando uma chamada para Dona Maria... 📞";

        setTimeout(()=>{
            window.location.href="chamada.html";
        },1500);

    }

    else if(texto.includes("lembrete")){

        resposta =
        "Lembrete enviado para a Caixa Nora com sucesso! 🔔";

        let notificacoes =
            JSON.parse(localStorage.getItem("notificacoesNora")) || [];

        notificacoes.unshift({
            icone:"🔔",
            titulo:"Lembrete enviado",
            mensagem:"A Nora enviou um lembrete para Dona Maria.",
            hora:new Date().toLocaleTimeString("pt-BR",{
                hour:"2-digit",
                minute:"2-digit"
            }),
            classe:"amarelo"
        });

        localStorage.setItem(
            "notificacoesNora",
            JSON.stringify(notificacoes)
        );

    }

    setTimeout(()=>{
        adicionarMensagem(resposta,"nora");
    },700);

}