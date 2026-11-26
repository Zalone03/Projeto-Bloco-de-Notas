const $ = (id) => document.getElementById(id);

const COR_PADRAO = "#fff59d";
const FONTE_PADRAO = "font-caveat";

let notaEditando = null;



class Nota {
    constructor(titulo, conteudo, data, cor, fonte) {
        this.titulo = titulo;
        this.conteudo = conteudo;
        this.data = data;
        this.cor = cor;
        this.fonte = fonte;
    }
}



function lerNotas() {
    return JSON.parse(localStorage.getItem("notas")) || [];
}

function salvarNotas(notas) {
    localStorage.setItem("notas", JSON.stringify(notas));
}



function textoNota(nota) {
    return `
        <h3 class="nota-titulo">${nota.titulo}</h3>
        <p class="nota-conteudo">${nota.conteudo}</p>
        <small class="nota-data">📅 ${nota.data}</small>
    `;
}

function botoesNota(index) {
    return `
        <div class="nota-botoes">
            <button class="nota-editar" onclick="abrirModal(${index})">
                <i class="fas fa-edit"></i>
            </button>

            <button class="nota-excluir" onclick="excluirNota(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
}

function mostrarNotas() {
    const lista = $("listaNotas");
    lista.innerHTML = "";

    lerNotas().forEach((nota, index) => {
        const div = document.createElement("div");

        div.className = `nota ${nota.fonte || FONTE_PADRAO}`;
        div.style.backgroundColor = nota.cor || COR_PADRAO;
        div.style.setProperty("--rotacao", `${(Math.random() * 6 - 3).toFixed(2)}deg`);

        div.innerHTML = `
            <div class="nota-texto" onclick="ampliarNota(${index})">
                ${textoNota(nota)}
            </div>

            ${botoesNota(index)}
        `;

        lista.appendChild(div);
    });
}



function ampliarNota(index) {
    const nota = lerNotas()[index];
    const ampliada = $("notaAmpliada");

    ampliada.className = `nota-ampliada ${nota.fonte || FONTE_PADRAO}`;
    ampliada.style.backgroundColor = nota.cor || COR_PADRAO;
    ampliada.innerHTML = `
        <div class="nota-texto">
            ${textoNota(nota)}
        </div>

        ${botoesNota(index)}
    `;

    ampliada.showModal();
}

function fecharNota() {
    $("notaAmpliada").close();
}



function abrirModal(index = null) {
    notaEditando = index;

    const nota = index === null ? {} : lerNotas()[index];

    $("modalTitulo").textContent = index === null ? "Adicionar Anotação" : "Editar Anotação";
    $("titulo").value = nota.titulo || "";
    $("conteudo").value = nota.conteudo || "";
    $("data").value = nota.data || "";
    $("cor").value = nota.cor || COR_PADRAO;
    $("fonte").value = nota.fonte || FONTE_PADRAO;

    $("modal").showModal();
}

function fecharModal() {
    $("modal").close();
}



function salvarNota() {
    const titulo = $("titulo").value;
    const conteudo = $("conteudo").value;
    const data = $("data").value;

    if (!titulo || !conteudo || !data) {
        alert("Preencha todos os campos!");
        return;
    }

    const nota = new Nota(titulo, conteudo, data, $("cor").value, $("fonte").value);
    const notas = lerNotas();

    if (notaEditando === null) {
        notas.push(nota);
    } else {
        notas[notaEditando] = nota;
    }

    salvarNotas(notas);
    fecharModal();
    mostrarNotas();
}

function excluirNota(index) {
    if (!confirm("Deseja excluir esta nota?")) {
        return;
    }

    const notas = lerNotas();
    notas.splice(index, 1);

    salvarNotas(notas);
    mostrarNotas();
}



function exportarNotas() {
    const arquivo = new Blob([JSON.stringify(lerNotas(), null, 2)], { type: "application/json" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(arquivo);
    link.download = "notas.json";
    link.click();
}

function importarNotas(event) {
    const arquivo = event.target.files[0];

    if (!arquivo) {
        return;
    }

    const leitor = new FileReader();

    leitor.onload = (e) => {
        try {
            const notas = JSON.parse(e.target.result);

            if (!Array.isArray(notas)) {
                throw new Error();
            }

            salvarNotas(notas);
            mostrarNotas();
        } catch {
            alert("Arquivo inválido ou corrompido!");
        }
    };

    leitor.readAsText(arquivo);
}



mostrarNotas();
