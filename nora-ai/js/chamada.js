// Nome do idoso
const nome = localStorage.getItem("nomeIdoso") || "Dona Maria Silva";
document.getElementById("nomeLigacao").textContent = nome;

// Texto da ligação
const status = document.querySelector("p");
status.textContent = "Conectando...";

// Cronômetro
let segundos = 0;
let chamadaIniciou = false;

function iniciarChamada() {
    chamadaIniciou = true;
    status.textContent = "Chamada em andamento...";

    setInterval(() => {
        segundos++;

        const min = String(Math.floor(segundos / 60)).padStart(2, "0");
        const seg = String(segundos % 60).padStart(2, "0");

        document.getElementById("tempo").textContent = `${min}:${seg}`;
    }, 1000);
}

// Simula conectar em 2 segundos
setTimeout(iniciarChamada, 2000);

// Encerrar ligação
document.getElementById("encerrar").onclick = () => {
    window.location.href = "monitoramento.html";
};