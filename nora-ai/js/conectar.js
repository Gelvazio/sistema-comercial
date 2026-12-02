const botao = document.getElementById("conectar");
const status = document.getElementById("status");

botao.onclick = () => {

    const codigo = document.getElementById("codigo").value.trim();

    if(codigo === ""){

        status.innerHTML = "❌ Digite o código da caixa.";
        status.style.background = "#F87171";
        return;

    }

    status.innerHTML = "🟣 Conectando à caixa Nora...";
    status.style.background = "#8B5CF6";

    botao.disabled = true;
    botao.innerHTML = "Conectando...";

    setTimeout(()=>{

        status.innerHTML = "🟢 Caixa conectada com sucesso!";
        status.style.background = "#22C55E";

        localStorage.setItem("caixaNora",codigo);

        setTimeout(()=>{
            window.location.href = "index.html";
        },1800);

    },2500);

}