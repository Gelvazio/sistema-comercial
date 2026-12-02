// ===============================
// NORA - CAIXA INTELIGENTE
// ===============================

// Quantidade inicial dos compartimentos
let compartimentos = {
    manha: Number(localStorage.getItem("manha")) || 30,
    meio: Number(localStorage.getItem("meio")) || 30,
    noite: Number(localStorage.getItem("noite")) || 30,
    extra: Number(localStorage.getItem("extra")) || 10
};

// Histórico da caixa
let historico = JSON.parse(localStorage.getItem("historicoCaixa")) || [];

// Atualiza toda a tela
function atualizarTela(){

    // Quantidades
    document.getElementById("manhaQtd").textContent = compartimentos.manha;
    document.getElementById("meioQtd").textContent = compartimentos.meio;
    document.getElementById("noiteQtd").textContent = compartimentos.noite;
    document.getElementById("extraQtd").textContent = compartimentos.extra;

    // Total de comprimidos
    const total =
        compartimentos.manha +
        compartimentos.meio +
        compartimentos.noite +
        compartimentos.extra;

    document.getElementById("totalCaixa").textContent = total;

    // Dias restantes (8 comprimidos por dia)
    document.getElementById("diasRestantes").textContent =
        Math.max(1, Math.floor(total / 8)) + " Dias";

    // Salvar localStorage
    Object.keys(compartimentos).forEach((item)=>{
        localStorage.setItem(item, compartimentos[item]);
    });

    carregarHistorico();

}

// Adiciona registro no histórico
// Adiciona registro no histórico + Notificações
function registrar(emoji, mensagem){

    const agora = new Date();

    const registro = {
        emoji,
        mensagem,
        hora: agora.toLocaleTimeString("pt-BR",{
            hour:"2-digit",
            minute:"2-digit"
        })
    };

    // Histórico da caixa
    historico.unshift(registro);
    historico = historico.slice(0,20);

    localStorage.setItem(
        "historicoCaixa",
        JSON.stringify(historico)
    );

    // ===============================
    // CENTRAL DE NOTIFICAÇÕES
    // ===============================

    let notificacoes =
        JSON.parse(localStorage.getItem("notificacoesNora")) || [];

    notificacoes.unshift({
        icone: emoji,
        titulo: "Caixa Inteligente",
        mensagem,
        hora: registro.hora,
        classe: "roxo"
    });

    notificacoes = notificacoes.slice(0,30);

    localStorage.setItem(
        "notificacoesNora",
        JSON.stringify(notificacoes)
    );

}

// Mostra histórico na tela
function carregarHistorico(){

    const lista = document.getElementById("historicoCaixa");

    lista.innerHTML = "";

    if(historico.length===0){

        lista.innerHTML = `
            <p style="color:#777;">Nenhuma ação registrada.</p>
        `;
        return;

    }

    historico.forEach(item=>{

        lista.innerHTML += `
            <div class="acao">

                <div class="icone">
                    ${item.emoji}
                </div>

                <div>
                    <strong>${item.mensagem}</strong><br>
                    <small>${item.hora}</small>
                </div>

            </div>
        `;

    });

}

// Acender LED
function ativarLED(comp){

    // Apaga todos
    ["manha","meio","noite","extra"].forEach(item=>{

        document.getElementById("led"+capitalize(item)).classList.remove("aceso");
        document.getElementById(item+"Card").classList.remove("ativo");

    });

    // Acende o selecionado
    document.getElementById("led"+capitalize(comp)).classList.add("aceso");
    document.getElementById(comp+"Card").classList.add("ativo");

    // Atualiza texto
    const nomes = {
        manha:"🌞 Manhã",
        meio:"☀️ Meio-dia",
        noite:"🌙 Noite",
        extra:"💜 Extra"
    };

    document.getElementById("compartimentoAtivo").textContent = nomes[comp];

}

// Abrir compartimento
function abrirCompartimento(comp){

    ativarLED(comp);

    registrar("📦","Compartimento " + comp.toUpperCase() + " foi aberto.");

    atualizarTela();

    alert("🔓 Compartimento " + comp.toUpperCase() + " aberto.");

}

// Retirar comprimido
// Retirar comprimido
function retirarComprimido(comp){

    if(compartimentos[comp] <= 0){

        alert("Não há comprimidos neste compartimento.");
        return;

    }

    // Diminui quantidade
    compartimentos[comp]--;

    // Registra no histórico e notificações
    registrar(
        "💊",
        "1 comprimido retirado do compartimento " + comp.toUpperCase()
    );

    // ===============================
    // HISTÓRICO DE MEDICAMENTOS
    // ===============================

    let historicoRemedios =
        JSON.parse(localStorage.getItem("historicoRemedios")) || [];

    historicoRemedios.unshift({
        compartimento: comp.toUpperCase(),
        horario: new Date().toLocaleString("pt-BR")
    });

    localStorage.setItem(
        "historicoRemedios",
        JSON.stringify(historicoRemedios)
    );

    // Atualiza tela
    atualizarTela();

    // ===============================
    // ALERTA AUTOMÁTICO
    // ===============================

    if(compartimentos[comp] <= 5){

        registrar(
            "⚠️",
            `Compartimento ${comp.toUpperCase()} está com apenas ${compartimentos[comp]} comprimidos.`
        );

        alert(
            `⚠️ Atenção! O compartimento ${comp.toUpperCase()} está quase vazio.`
        );

    }

}// Retirar comprimido
function retirarComprimido(comp){

    if(compartimentos[comp] <= 0){

        alert("Não há comprimidos neste compartimento.");
        return;

    }

    // Diminui quantidade
    compartimentos[comp]--;

    // Registra no histórico e notificações
    registrar(
        "💊",
        "1 comprimido retirado do compartimento " + comp.toUpperCase()
    );

    // ===============================
    // HISTÓRICO DE MEDICAMENTOS
    // ===============================

    let historicoRemedios =
        JSON.parse(localStorage.getItem("historicoRemedios")) || [];

    historicoRemedios.unshift({
        compartimento: comp.toUpperCase(),
        horario: new Date().toLocaleString("pt-BR")
    });

    localStorage.setItem(
        "historicoRemedios",
        JSON.stringify(historicoRemedios)
    );

    // Atualiza tela
    atualizarTela();

    // ===============================
    // ALERTA AUTOMÁTICO
    // ===============================

    if(compartimentos[comp] <= 5){

        registrar(
            "⚠️",
            `Compartimento ${comp.toUpperCase()} está com apenas ${compartimentos[comp]} comprimidos.`
        );

        alert(
            `⚠️ Atenção! O compartimento ${comp.toUpperCase()} está quase vazio.`
        );

    }

}

// Adicionar comprimido
function adicionarComprimido(comp){

    compartimentos[comp]++;

    registrar("➕","1 comprimido adicionado ao compartimento " + comp.toUpperCase());

    atualizarTela();

}

// Detecta horário automaticamente
function verificarHorario(){

    const hora = new Date().toLocaleTimeString("pt-BR",{
        hour:"2-digit",
        minute:"2-digit"
    });

    const agenda = JSON.parse(localStorage.getItem("agendaNora")) || [];

    agenda.forEach((med)=>{

        // Verifica todos os horários do medicamento
if(med.horarios.includes(hora)){

    if(med.compartimento.includes("Manhã")) ativarLED("manha");
    if(med.compartimento.includes("Meio")) ativarLED("meio");
    if(med.compartimento.includes("Noite")) ativarLED("noite");
    if(med.compartimento.includes("Extra")) ativarLED("extra");

    registrar("🔔","Horário do medicamento: " + med.nome);

}

    });

}

// Primeira execução
atualizarTela();
verificarHorario();

// Verifica o horário a cada minuto
setInterval(verificarHorario,60000);

// Função auxiliar
function capitalize(texto){
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}