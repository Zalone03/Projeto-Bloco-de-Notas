# S'cat Notes

Meu [Projeto Bloco de Notas](https://zalone03.github.io/Projeto-Bloco-de-Notas/) em formato de post-it, feito com HTML, CSS e JavaScript puro. As notas ficam guardadas no navegador (localStorage), então dá pra fechar a página e voltar que elas continuam lá.

## O que o exercício pedia

> Crie uma aplicação de bloco de notas que possibilite ao usuário cadastrar, listar, editar e excluir notas textuais. Sua aplicação deve ser desenvolvida em JavaScript e utilizar o local Storage para armazenamento (persistência) dos dados. As notas devem ser salvas em formato Json e mantidas em uma lista de objetos do tipo Nota.
>
> - Ao abrir a aplicação deve listar as notas do usuário, quando o usuário clicar sobre uma nota deve abrir a nota referente ao click.
> - Deve haver possibilidade de criação, edição ou exclusão de notas.
> - Para excluir uma nota deve-se solicitar confirmação antes da exclusão.

## Como rodar

Não tem nada pra instalar. É só abrir o `index.html` no navegador. Eu usei a extensão Live Server do VS Code, que recarrega a página sozinha toda vez que salvo um arquivo.

Precisa de internet por causa das fontes (Google Fonts) e dos ícones (Font Awesome).

---

## Diário do projeto

### 25/11 — a base

Comecei seguindo um tutorial no YouTube de bloco de notas estilo post-it, pra ter uma base. Montei um card com o formulário: título, texto da anotação, data e uma cor pro post-it. A cor padrão ficou um amarelo clarinho (`#fff59d`), que é a cara de post-it.

No CSS fiz o card branco com borda escura arredondada e uma sombra grande embaixo, pra parecer que está flutuando. Nos campos tirei o contorno azul padrão do navegador e coloquei um anel escuro no foco, combinando com a borda do card.

### 25/11 — fontes

Queria que a nota parecesse escrita à mão, então fui no Google Fonts e escolhi 11 fontes manuscritas (Caveat, Indie Flower, Kalam, Pacifico...). Coloquei um `<select>` no formulário pra pessoa escolher a fonte da nota.

A ideia que usei: cada fonte virou uma classe no CSS (`.font-caveat`, `.font-kalam`...), e o `value` de cada opção do select é o nome dessa classe. Aí quando a nota é desenhada é só colocar a classe nela.

### 25/11 — começando o JavaScript

Fiz a parte de salvar e listar:

- `lerNotas()` pega o que está no localStorage e transforma de JSON pra lista
- `adicionarNota()` pegava os campos, colocava na lista e salvava de volta com `JSON.stringify`
- `carregarNotas()` limpava a área e criava um post-it pra cada nota

Pra colocar os botões de editar e excluir em cada post-it pedi pro Gemini me indicar uns ícones, e ele sugeriu o Font Awesome (`fa-edit` e `fa-trash`).

Também coloquei um botão de **Exportar** (baixa um `notas.json` com todas as notas) e um de **Importar** (lê esse arquivo de volta). Não era pedido, mas achei útil pra não perder as notas. O botão de importar na verdade é um `<label>` ligado a um `<input type="file">` escondido, porque o input de arquivo padrão é muito feio.

Pra dar um charme, cada post-it ganha uma rotação aleatória entre -3° e 3°, como se tivesse sido colado na mão. Quando passa o mouse ele endireita e cresce um pouquinho.

### 26/11 — mudando o layout

Até aqui a tela era dividida: o formulário ocupando 20% na esquerda e as notas 80% na direita. Não estava gostando, o formulário ficava ocupando espaço o tempo todo.

Mudei pra deixar só o painel com as notas na tela e o formulário aparecer num card por cima quando precisa. Usei o `<dialog>` do HTML, que já vem com tudo: `showModal()` abre e escurece o fundo, `close()` fecha e o Esc fecha sozinho.

Aproveitei e usei o **mesmo** card pra adicionar e editar. Criei uma variável `notaEditando`:

- se é `null`, estou criando uma nota nova → `push` na lista
- se é um número, estou editando a nota daquela posição → substituo ela na lista

Isso também resolveu um problema que eu tinha: antes, o botão de editar jogava a nota no formulário e já **apagava** ela. Se eu desistisse de editar, a nota sumia. Agora ela só muda quando clico em Salvar.

### 26/11 — organizando o código

O código estava ficando bagunçado, então parei pra organizar. Usei IA pra me ajudar a revisar e reorganizar essa parte.

- Separei o CSS em dois arquivos: `styles.css` (página, botões, painel e card) e `notas.css` (post-its e fontes).
- Padronizei os nomes das classes pelo pedaço da tela: tudo que é do painel começa com `painel-`, do card com `modal-`, do post-it com `nota-` e dos botões com `botao-`. Assim fica fácil achar as coisas.
- As fontes continuaram `font-...` porque esse nome fica salvo dentro de cada nota. Se eu mudasse, as notas antigas perderiam a fonte.
- Criei a `class Nota`, porque o exercício pede "lista de objetos do tipo Nota". Toda nota salva agora é um `new Nota(...)`.
- Coloquei a confirmação antes de excluir com `confirm()`, que abre aquele alerta do navegador com OK e Cancelar.

### 26/11 — tamanho dos post-its

Os post-its estavam todos esticando até a altura do maior da linha, e eu queria que cada um tivesse o seu tamanho, tipo Pinterest.

Primeiro tentei com colunas no CSS (`columns`). O encaixe ficou perfeito, sem buraco nenhum, mas as colunas têm largura fixa. Uma palavra muito comprida tinha que ser quebrada no meio, cortada ou ficar com reticências, e eu não queria nenhuma dessas opções. Testei as três e desisti.

Voltei pro flex com `flex-wrap`, mas com `align-items: flex-start`. É essa linha que faz cada post-it ficar com a altura dele em vez de esticar. Agora a nota cresce na largura e na altura até caber tudo. Fica um espacinho embaixo das notas menores, mas prefiro isso do que cortar o texto.

### 26/11 — abrir a nota

O exercício pede que, ao clicar numa nota, ela abra. No começo clicar abria direto a edição, mas achei melhor separar ver de editar.

Agora clicar no texto da nota abre ela **grande no meio da tela**, com a mesma cor e fonte, e o fundo escurecido. É outro `<dialog>`, que eu preencho pelo JavaScript na hora. Clicar em qualquer lugar ou apertar Esc fecha.

Depois coloquei o editar e o excluir também do lado da nota ampliada, pra não ter que fechar pra fazer alguma coisa. Pra não repetir o HTML separei em duas funções, `textoNota()` e `botoesNota()`, que servem tanto pro post-it pequeno quanto pro grande.

Cheguei a colocar uma animação de "pipocar" quando os cards abriam, mas tirei.

---

## Como ficou cada requisito

- **Listar ao abrir:** a última linha do `script.js` chama `mostrarNotas()`, que lê o localStorage e desenha os post-its.
- **Clicar e abrir a nota:** clique no texto → `ampliarNota(index)`.
- **Criar:** botão **+ Nova** → `abrirModal()` → **Salvar** → `salvarNota()`.
- **Editar:** ✏️ → `abrirModal(index)` → **Salvar** → `salvarNota()`.
- **Excluir com confirmação:** 🗑️ → `excluirNota(index)`, que pergunta "Deseja excluir esta nota?" antes de apagar.
- **localStorage em JSON:** tudo fica na chave `notas`, salvo com `JSON.stringify` e lido com `JSON.parse`.
- **Lista de objetos Nota:** `class Nota` com título, conteúdo, data, cor e fonte.

Uma nota salva fica assim:

```json
{
    "titulo": "Comprar pão",
    "conteudo": "Passar na padaria às 18h",
    "data": "2026-11-26",
    "cor": "#fff59d",
    "fonte": "font-caveat"
}
```

## Arquivos

```
index.html   painel de notas, card de adicionar/editar e nota ampliada
styles.css   base da página, botões, painel e card
notas.css    post-its, nota ampliada e as fontes
script.js    toda a lógica
```

O `script.js` está nesta ordem: constantes → `class Nota` → ler/salvar no localStorage → desenhar as notas → nota ampliada → card de adicionar/editar → salvar/excluir → importar/exportar.

## O que ainda quero melhorar

- Mostrar a data no formato brasileiro (hoje aparece `2026-11-26`).
- Se alguém digitar uma tag HTML na nota, tipo `<b>oi</b>`, ela é interpretada em vez de aparecer como texto, porque uso `innerHTML`.
- Testar direito no celular.

## Usei

- HTML, CSS e JavaScript
- localStorage
- [Google Fonts](https://fonts.google.com/)
- [Font Awesome 6.5.1](https://fontawesome.com/)
