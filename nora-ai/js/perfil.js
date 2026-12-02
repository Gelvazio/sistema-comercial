// Carrega nome e idade das configurações
const nome = localStorage.getItem("nomeIdoso") || "Dona Maria Silva";
const idade = localStorage.getItem("idadeIdoso") || "82";

document.getElementById("nomePerfil").textContent = nome;
document.getElementById("idadePerfil").textContent = idade + " anos";

// Carregar dados salvos
window.onload = () => {

    const campos = [
        "sangue","peso","altura","plano",
        "doencas","alergias",
        "contatoNome","contatoTelefone",
        "medicoNome","medicoTelefone"
    ];

    campos.forEach(campo=>{
        const valor = localStorage.getItem(campo);
        if(valor){
            document.getElementById(campo).value = valor;
        }
    });

};

// Salvar Perfil
document.getElementById("salvarPerfil").onclick = () => {

    const campos = [
        "sangue","peso","altura","plano",
        "doencas","alergias",
        "contatoNome","contatoTelefone",
        "medicoNome","medicoTelefone"
    ];

    campos.forEach(campo=>{
        localStorage.setItem(campo,
            document.getElementById(campo).value);
    });

    alert("💜 Perfil da Dona Maria salvo com sucesso!");

};