const campoNome = document.getElementById("novoAprovado");
const botaoAdicionar = document.getElementById("btnAdicionar");
const lista = document.getElementById("listaAprovados");

const listaConsulta = document.getElementById("listaConsulta");

let aprovados = JSON.parse(localStorage.getItem("aprovados")) || [
    "Marta",
    "José",
    "Maria"
];

if (botaoAdicionar && campoNome && lista) {

    lista.innerHTML = "";

    aprovados.forEach(function(nome) {
        const item = document.createElement("li");
        item.textContent = nome;
        lista.appendChild(item);
    });

    botaoAdicionar.addEventListener("click", function() {

        const nome = campoNome.value.trim();

        if (nome === "") {
            alert("Digite um nome primeiro!");
            return;
        }

        aprovados.push(nome);

        localStorage.setItem("aprovados", JSON.stringify(aprovados));

        const novoItem = document.createElement("li");
        novoItem.textContent = nome;
        lista.appendChild(novoItem);

        campoNome.value = "";
    });
}

if (listaConsulta) {

    aprovados.forEach(function(nome) {

        const item = document.createElement("li");
        item.textContent = nome;

        listaConsulta.appendChild(item);

    });

}
