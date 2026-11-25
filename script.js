const $ = (id) => document.getElementById(id);
const lerNotas = () => JSON.parse(localStorage.getItem("notas")) || [];

function carregarNotas() {
    const lista = $("listaNotas");
    lista.innerHTML = "";

    lerNotas().forEach((nota, index) => {
        const div = document.createElement("div");
        div.className = `postit ${nota.fonte || "font-caveat"}`;
        div.style.backgroundColor = nota.cor || "#fff59d";
        div.style.setProperty("--rotacao", `${(Math.random() * 6 - 3).toFixed(2)}deg`);
        div.innerHTML = `
            <div class="nota-topo">
                <div>
                    <h3 class="nota-titulo">${nota.titulo}</h3>
                    <p class="nota-conteudo">${nota.conteudo}</p>
                    <small class="nota-data">📅 ${nota.data}</small>
                </div>
                <div class="nota-acoes">
                    <button class="btn-editar" onclick="editarNota(${index})"><i class="fas fa-edit"></i></button>
                    <button class="btn-excluir" onclick="excluirNota(${index})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        lista.appendChild(div);
    });
}

function adicionarNota() {
    const [titulo, conteudo, data, cor, fonte] = ["titulo", "conteudo", "data", "cor", "fonte"].map((id) => $(id).value);

    if (!titulo || !conteudo || !data) return alert("Preencha todos os campos!");

    const notas = lerNotas();
    notas.push({ titulo, conteudo, data, cor, fonte });
    localStorage.setItem("notas", JSON.stringify(notas));

    $("titulo").value = $("conteudo").value = $("data").value = "";
    $("cor").value = "#fff59d";
    $("fonte").value = "font-caveat";
    carregarNotas();
}

carregarNotas();