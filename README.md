# 📝 S'cat Notes

Bloco de notas no estilo **post-it**, feito com HTML, CSS e JavaScript puros. O usuário preenche um formulário com título, conteúdo, data, cor e fonte, e a anotação vira um post-it na tela. As notas ficam salvas no navegador com `localStorage`.

---

## 🎯 Objetivo

Criar uma aplicação de bloco de notas em **JavaScript** que permita **cadastrar, listar, editar e excluir** notas de texto. Os dados são guardados no **`localStorage`** em formato **JSON**, como uma lista de objetos do tipo `Nota`.

### Requisitos funcionais

| # | Requisito | Status |
|---|---|---|
| RF01 | Ao abrir a aplicação, listar as notas do usuário | ✅ Feito |
| RF02 | Ao clicar numa nota, abrir a nota clicada | ⏳ Pendente |
| RF03 | Criar notas | ✅ Feito |
| RF04 | Editar notas | 🔨 Em andamento (botão criado) |
| RF05 | Excluir notas, **pedindo confirmação** antes | 🔨 Em andamento (botão criado) |

### Requisitos técnicos

- Desenvolvida em **JavaScript**. ✅
- Persistência com **`localStorage`**. ✅
- Notas salvas em formato **JSON**. ✅
- Notas mantidas numa **lista de objetos do tipo `Nota`**. 🔨 *(hoje são objetos simples; falta criar a classe `Nota`)*

### Funcionalidades extras

- 🎨 Escolha da **cor** do post-it.
- 🔤 Escolha da **fonte** do texto, entre 11 fontes manuscritas.
- 📤 **Exportar** as notas para um arquivo `.json`. *(em andamento)*
- 📥 **Importar** notas de um arquivo `.json`. *(em andamento)*

---

## 📂 Estrutura do projeto

```
Projeto Bloco de Notas/
├── index.html   # Estrutura da página (formulário + lista de notas)
├── styles.css   # Estilos da página, dos post-its e das fontes
├── script.js    # Lógica: criar, listar e salvar as notas
└── README.md    # Documentação do projeto
```

---

## 🚀 Como executar

Não precisa instalar nada. Escolha uma das opções:

- Abra o `index.html` direto no navegador; **ou**
- No VS Code, use a extensão **Live Server** (botão *Go Live*) — a página abre em `http://127.0.0.1:5500/index.html` e recarrega sozinha a cada alteração salva.

> ⚠️ É preciso estar conectado à internet para carregar as fontes (Google Fonts) e os ícones (Font Awesome).

---

## 🧱 Estrutura do HTML (`index.html`)

A página é dividida em dois cards lado a lado.

### 1. `div.adicionar` — formulário (20% da largura)

| Elemento | `id` | Tipo | Função |
|---|---|---|---|
| `<input>` | `titulo` | `text` | Título da nota |
| `<textarea>` | `conteudo` | — | Texto da nota (5 linhas) |
| `<input>` | `data` | `date` | Data da nota |
| `<input>` | `cor` | `color` | Cor do post-it (padrão `#fff59d`, amarelo clássico) |
| `<select>` | `fonte` | — | Fonte do texto do post-it |
| `<button>` | — | — | **Salvar** → chama `adicionarNota()` |
| `<input>` | `importarArquivo` | `file` (`.json`) | Escondido; aberto pelo label **Importar** → chama `importarNotas(event)` |
| `<button>` | — | — | **Exportar** → chama `exportarNota()` |

Cada `<label>` usa o atributo `for` apontando para o `id` do campo. Assim, clicar no rótulo seleciona o campo.

> 💡 O botão **Importar** é um `<label>` ligado ao `<input type="file">` escondido (`display: none`). Clicar no label abre a janela de escolher arquivo, sem mostrar o input padrão do navegador, que é feio e difícil de estilizar.

### 2. `div.notas` — lista de notas (80% da largura)

- `<h2>` "Minhas Anotações"
- `div#listaNotas` (classe `.card-notas`): container vazio que o JavaScript preenche com os post-its.

O `script.js` é carregado no final do `<body>`, então quando ele roda todos os elementos da página já existem.

---

## ⚙️ Lógica (`script.js`)

### Modelo da nota

Cada nota é um objeto com este formato:

```js
{
    titulo:   "Comprar pão",
    conteudo: "Passar na padaria às 18h",
    data:     "2026-11-25",      // formato do <input type="date">
    cor:      "#fff59d",         // cor de fundo do post-it
    fonte:    "font-caveat"      // classe CSS da fonte
}
```

Todas as notas ficam num array salvo no `localStorage` com a chave **`"notas"`**, convertido para texto com `JSON.stringify`.

### Funções

| Função | O que faz |
|---|---|
| `$(id)` | Atalho para `document.getElementById(id)`. |
| `lerNotas()` | Lê a chave `"notas"` do `localStorage` e converte de JSON para array. Se ainda não houver nada salvo, devolve `[]`. |
| `carregarNotas()` | Limpa a `#listaNotas` e cria um post-it (`div.postit`) para cada nota, com a cor, a fonte, uma rotação aleatória e os botões de editar e excluir. Roda assim que a página abre **(RF01)**. |
| `adicionarNota()` | Pega os valores do formulário, exige título, conteúdo e data (senão mostra um `alert`), adiciona a nota ao array, salva no `localStorage`, limpa o formulário e redesenha a lista **(RF03)**. |
| `editarNota(index)` | *A implementar* — chamada pelo botão ✏️ **(RF04)**. |
| `excluirNota(index)` | *A implementar* — chamada pelo botão 🗑️, deve pedir confirmação **(RF05)**. |
| `importarNotas(event)` | *A implementar* — lê o `.json` escolhido e carrega as notas. |
| `exportarNota()` | *A implementar* — baixa as notas como arquivo `.json`. |

### Fluxo de salvar uma nota

```
[Salvar] → adicionarNota()
              ├─ valida os campos
              ├─ lerNotas()            ← localStorage → array
              ├─ notas.push(novaNota)
              ├─ localStorage.setItem  ← array → JSON
              ├─ limpa o formulário
              └─ carregarNotas()       ← redesenha os post-its
```

### Detalhes

- **Desestruturação + `map`:** `adicionarNota()` lê os 5 campos numa linha só, passando a lista de ids por `.map((id) => $(id).value)`.
- **Rotação aleatória:** cada post-it recebe a variável CSS `--rotacao` com um ângulo entre `-3deg` e `3deg`, para parecerem colados à mão. *(Falta usar essa variável no CSS, por exemplo `transform: rotate(var(--rotacao))`.)*
- **Valores padrão:** notas sem cor ou fonte salvas usam `#fff59d` e `font-caveat`.
- **Índice da nota:** os botões de editar e excluir recebem a posição da nota no array (`index`) para saber qual nota alterar.

---

## 🎨 Estilos (`styles.css`)

### Base
- **Reset global** (`*`): zera margens e paddings e usa `box-sizing: border-box`.
- **`body`**: flexbox com os dois cards lado a lado (`gap: 20px`), fundo `#f0f8ff` (*AliceBlue*).
- **`h2`**: `20px`, negrito, cinza-chumbo.
- **`button`**: largura total, sem borda, cantos de `8px`, texto branco e cursor de mãozinha.

### Cards — `.adicionar` e `.notas`
- Fundo branco, `24px` de padding, borda de `2px` com cantos de `25px` e sombra grande e suave.
- `.adicionar` ocupa **20%** da largura e `.notas` ocupa **80%**.

### Formulário
| Classe | Uso |
|---|---|
| `.campo` | Inputs e textarea. Borda cinza-clara, `resize: none`, anel escuro no foco. |
| `.padrao` | Labels em bloco, seminegrito. |
| `.color` | Seletor de cor com `40px` de altura e cursor de mãozinha. |
| `.fonte` | `<select>` de fontes, com anel azul no foco. |
| `.azul` | Botões azuis (Salvar, Exportar), mais escuros no hover. |
| `.importar` | Label laranja que funciona como botão de Importar. |
| `.botoes` | Linha com Importar e Exportar lado a lado. |

### Post-its
| Classe | Uso |
|---|---|
| `.card-notas` | Container flex com `flex-wrap`: os post-its quebram linha sozinhos. |
| `.postit` | Cada nota: `240px` de largura, cantos de `8px`. A cor de fundo vem do JS. |
| `.nota-topo` | Texto à esquerda e botões à direita. |
| `.nota-titulo` / `.nota-conteudo` / `.nota-data` | Título (`18px`, negrito), conteúdo (`pre-wrap` mantém as quebras de linha) e data. |
| `.nota-acoes` | Agrupa os botões de ícone. |
| `.btn-editar` | Ícone azul, sem fundo. |
| `.btn-excluir` | Ícone vermelho, sem fundo. |

### 🎨 Paleta de cores

| Cor | Hex | Uso |
|---|---|---|
| ![#374151](https://placehold.co/15x15/374151/374151.png) Cinza-chumbo | `#374151` | Textos, bordas dos cards, anel de foco |
| ![#d1d5db](https://placehold.co/15x15/d1d5db/d1d5db.png) Cinza-claro | `#d1d5db` | Bordas dos campos |
| ![#f0f8ff](https://placehold.co/15x15/f0f8ff/f0f8ff.png) AliceBlue | `#f0f8ff` | Fundo da página |
| ![#fff59d](https://placehold.co/15x15/fff59d/fff59d.png) Amarelo post-it | `#fff59d` | Cor padrão do post-it |
| ![#3b82f6](https://placehold.co/15x15/3b82f6/3b82f6.png) Azul | `#3b82f6` | Botões Salvar e Exportar |
| ![#e29416](https://placehold.co/15x15/e29416/e29416.png) Laranja | `#e29416` | Botão Importar |
| ![#2563eb](https://placehold.co/15x15/2563eb/2563eb.png) Azul-escuro | `#2563eb` | Ícone de editar, hover dos botões azuis |
| ![#dc2626](https://placehold.co/15x15/dc2626/dc2626.png) Vermelho | `#dc2626` | Ícone de excluir |

---

## 🔤 Fontes

Todas as fontes vêm do **[Google Fonts](https://fonts.google.com/)**. São fontes manuscritas, para o post-it parecer escrito à mão. O usuário escolhe uma no seletor **"Fonte do Texto"**.

| Fonte | Classe CSS |
|---|---|
| [Caveat](https://fonts.google.com/specimen/Caveat) *(padrão)* | `.font-caveat` |
| [Indie Flower](https://fonts.google.com/specimen/Indie+Flower) | `.font-indie` |
| [Shadows Into Light](https://fonts.google.com/specimen/Shadows+Into+Light) | `.font-shadows` |
| [Patrick Hand](https://fonts.google.com/specimen/Patrick+Hand) | `.font-patrick` |
| [Gloria Hallelujah](https://fonts.google.com/specimen/Gloria+Hallelujah) | `.font-gloria` |
| [Kalam](https://fonts.google.com/specimen/Kalam) | `.font-kalam` |
| [Architects Daughter](https://fonts.google.com/specimen/Architects+Daughter) | `.font-architects` |
| [Dancing Script](https://fonts.google.com/specimen/Dancing+Script) | `.font-dancing` |
| [Pacifico](https://fonts.google.com/specimen/Pacifico) | `.font-pacifico` |
| [Permanent Marker](https://fonts.google.com/specimen/Permanent+Marker) | `.font-marker` |
| [Covered By Your Grace](https://fonts.google.com/specimen/Covered+By+Your+Grace) | `.font-covered` |

### Como funciona

1. **Carregamento:** um único `<link>` no `<head>` traz as 11 fontes juntas, repetindo `family=` na URL para cada uma. O `display=swap` mostra o texto com uma fonte do sistema enquanto a fonte do Google ainda carrega.
2. **Uma classe por fonte:** cada fonte tem uma classe no CSS, por exemplo `.font-caveat { font-family: "Caveat", cursive; }`. O `cursive` é a fonte reserva caso a do Google não carregue.
3. **Ligação com o `<select>`:** o `value` de cada `<option>` é o nome da classe (`font-caveat`, `font-indie`…). Ao salvar, esse valor vai para `nota.fonte`, e o `carregarNotas()` aplica essa classe no post-it.

---

## 🖼️ Ícones

Os ícones vêm do **[Font Awesome 6.5.1](https://fontawesome.com/)** (versão gratuita), carregado pelo CDN do cdnjs no `<head>`:

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
```

São usados nos botões de cada post-it:

| Ícone | Código | Uso |
|---|---|---|
| ✏️ Editar | `<i class="fas fa-edit"></i>` | Botão `.btn-editar` → `editarNota(index)` |
| 🗑️ Lixeira | `<i class="fas fa-trash"></i>` | Botão `.btn-excluir` → `excluirNota(index)` |

O prefixo `fas` indica o estilo *solid* (preenchido) do Font Awesome, e a segunda classe escolhe qual ícone desenhar. A cor do ícone vem do `color` do botão (azul ou vermelho).

---

## ✅ Progresso

**Interface (HTML/CSS)**
- [x] Formulário com título, conteúdo e data
- [x] Seletor de cor do post-it
- [x] Fontes importadas do Google Fonts
- [x] Seletor de fonte do texto
- [x] Botão Salvar
- [x] Área "Minhas Anotações" com os post-its
- [x] Ícones de editar e excluir (Font Awesome)
- [x] Botões Importar e Exportar
- [ ] Aplicar a rotação (`--rotacao`) no `.postit`
- [ ] Visualização de uma nota aberta (RF02)

**Lógica (JavaScript)**
- [x] Ler as notas do `localStorage` ao abrir (RF01)
- [x] Criar nota (RF03)
- [x] Salvar a lista em JSON no `localStorage`
- [ ] Classe `Nota`
- [ ] Abrir nota ao clicar (RF02)
- [ ] Editar nota (RF04)
- [ ] Excluir nota com confirmação (RF05)
- [ ] Exportar notas (`.json`)
- [ ] Importar notas (`.json`)

---

## 🛠️ Tecnologias

- HTML5
- CSS3 (Flexbox, variáveis CSS)
- JavaScript (ES6+)
- Web Storage API (`localStorage`)
- [Google Fonts](https://fonts.google.com/)
- [Font Awesome 6.5.1](https://fontawesome.com/)
