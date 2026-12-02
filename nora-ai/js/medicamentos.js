const lista = document.getElementById("listaMedicamentos");

let medicamentos =
JSON.parse(localStorage.getItem("medicamentos")) || [];

function salvarLocal(){
    localStorage.setItem("medicamentos",
    JSON.stringify(medicamentos));
}

function atualizarLista(){

    lista.innerHTML="";

    medicamentos.forEach((med,index)=>{

        lista.innerHTML += `
        <div class="remedio">

            <div class="info">

                <h4>💊 ${med.nome}</h4>

                <p>
                ${med.quantidade} comprimido(s) • ${med.horario}
                </p>

                <p>
                ${med.compartimento} • ${med.dias} dias
                </p>

            </div>

            <button class="excluir"
            onclick="remover(${index})">

            Excluir

            </button>

        </div>`;
    });

}

document.getElementById("salvar")
.addEventListener("click",()=>{

    const nome=document.getElementById("nome").value;

    const quantidade=document.getElementById("quantidade").value;

    const horario=document.getElementById("horario").value;

    const compartimento=document.getElementById("compartimento").value;

    const dias=document.getElementById("dias").value;

    if(nome==="" || quantidade==="" || horario===""){
        alert("Preencha todos os campos.");
        return;
    }

    medicamentos.push({
        nome,
        quantidade,
        horario,
        compartimento,
        dias
    });

    salvarLocal();
    atualizarLista();

    document.getElementById("nome").value="";
    document.getElementById("quantidade").value="";
    document.getElementById("horario").value="";
    document.getElementById("compartimento").selectedIndex=0;
    document.getElementById("dias").value="15";

});

function remover(index){

    medicamentos.splice(index,1);

    salvarLocal();

    atualizarLista();

}

atualizarLista();