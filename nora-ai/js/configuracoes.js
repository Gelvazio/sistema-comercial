// =====================================
// CONFIGURAÇÕES DA NORA
// =====================================

// Código da caixa
const codigo = localStorage.getItem("caixaNora");
const codigoCaixa = document.getElementById("codigoCaixa");

if (codigo && codigoCaixa) {
    codigoCaixa.textContent = codigo;
}

// ---------------------------
// Carregar configurações
// ---------------------------
const config = JSON.parse(localStorage.getItem("configNora")) || {};

document.getElementById("nomeCuidador").value = config.nome || "";
document.getElementById("telefoneCuidador").value = config.telefone || "";
document.getElementById("notifMedicamentos").checked = config.notifMedicamentos ?? true;
document.getElementById("notifCompartimentos").checked = config.notifCompartimentos ?? true;
document.getElementById("volumeCaixa").value = config.volume || "medio";
document.getElementById("modoNoturno").checked = config.modoNoturno ?? false;

// ---------------------------
// Salvar configurações
// ---------------------------
document.getElementById("salvarConfig").addEventListener("click", () => {

    const novasConfig = {
        nome: document.getElementById("nomeCuidador").value,
        telefone: document.getElementById("telefoneCuidador").value,
        notifMedicamentos: document.getElementById("notifMedicamentos").checked,
        notifCompartimentos: document.getElementById("notifCompartimentos").checked,
        volume: document.getElementById("volumeCaixa").value,
        modoNoturno: document.getElementById("modoNoturno").checked,
        pin: document.getElementById("pinCaixa").value
    };

    localStorage.setItem("configNora", JSON.stringify(novasConfig));

// Toast bonito
mostrarToast();
});

// =====================================
// MODAL DESCONECTAR CAIXA NORA
// =====================================

const btnDesconectar = document.getElementById("desconectarCaixa");
const modal = document.getElementById("modalDesconectar");
const btnCancelar = document.getElementById("cancelarDesconectar");
const btnConfirmar = document.getElementById("confirmarDesconectar");

// Abrir modal
btnDesconectar.addEventListener("click", () => {
    modal.classList.add("ativo");
});

// Cancelar
btnCancelar.addEventListener("click", () => {
    modal.classList.remove("ativo");
});

// Clicar fora fecha o modal
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("ativo");
    }
});

// Confirmar desconexão
btnConfirmar.addEventListener("click", () => {

    // Remove a conexão da caixa
    localStorage.removeItem("caixaNora");

    // Fecha o modal
    modal.classList.remove("ativo");

    // Vai para a tela de conexão
    window.location.href = "conectar.html";
});
// =====================================
// TOAST CONFIGURAÇÕES SALVAS
// =====================================

function mostrarToast(){

    const toast = document.getElementById("toastNora");

    toast.classList.add("ativo");

    setTimeout(() => {
        toast.classList.remove("ativo");
    }, 3000);

}