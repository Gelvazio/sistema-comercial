// ======================================
// NORA - CENTRAL DE NOTIFICAÇÕES
// ======================================

const lista = document.getElementById("listaNotificacoes");
const total = document.getElementById("totalNotificacoes");

// Busca notificações salvas
let notificacoes = JSON.parse(localStorage.getItem("notificacoesNora")) || [];

// Mostrar notificações
function carregarNotificacoes(){

    lista.innerHTML = "";

    if(notificacoes.length === 0){

        lista.innerHTML = `
            <div class="notificacao">

                <div class="icone azul">🔕</div>

                <div class="info-notificacao">
                    <h3>Nenhuma notificação</h3>
                    <p>A Nora não possui alertas no momento.</p>
                </div>

            </div>
        `;

        total.textContent = "0";
        return;

    }

    total.textContent = notificacoes.length;

    notificacoes.forEach((n)=>{

        lista.innerHTML += `
            <div class="notificacao">

                <div class="icone ${n.classe}">
                    ${n.icone}
                </div>

                <div class="info-notificacao">

                    <h3>${n.titulo}</h3>

                    <p>${n.mensagem}</p>

                    <small>🕒 ${n.hora}</small>

                </div>

            </div>
        `;

    });

}

carregarNotificacoes();

// Limpar tudo
document.getElementById("limpar").onclick = ()=>{

    if(confirm("Deseja apagar todas as notificações?")){

        notificacoes = [];

        localStorage.removeItem("notificacoesNora");

        carregarNotificacoes();

    }

};