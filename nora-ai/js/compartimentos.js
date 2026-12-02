let compartimentos = {
    manha: Number(localStorage.getItem("manha")) || 32,
    meio: Number(localStorage.getItem("meio")) || 28,
    noite: Number(localStorage.getItem("noite")) || 30,
    extra: Number(localStorage.getItem("extra")) || 5
};

function salvar(){
    localStorage.setItem("manha",compartimentos.manha);
    localStorage.setItem("meio",compartimentos.meio);
    localStorage.setItem("noite",compartimentos.noite);
    localStorage.setItem("extra",compartimentos.extra);
}

function atualizar(){

    document.getElementById("manhaQtd").textContent=compartimentos.manha;
    document.getElementById("meioQtd").textContent=compartimentos.meio;
    document.getElementById("noiteQtd").textContent=compartimentos.noite;
    document.getElementById("extraQtd").textContent=compartimentos.extra;

    const total =
        compartimentos.manha+
        compartimentos.meio+
        compartimentos.noite+
        compartimentos.extra;

    const porcentagem=(total/120)*100;

    document.getElementById("barraCapacidade").style.width=porcentagem+"%";

    document.getElementById("textoCapacidade").textContent=
    `${total} de 120 comprimidos`;

    salvar();
}

function alterar(tipo,valor){

    compartimentos[tipo]+=valor;

    if(compartimentos[tipo]<0){
        compartimentos[tipo]=0;
    }

    atualizar();

}

atualizar();