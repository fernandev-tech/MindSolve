# MindSolve --- Navegação entre ecrãs e atualização da página

## O problema

No MindSolve temos dois ecrãs dentro do mesmo HTML:

-   **Welcome screen** --- ecrã inicial
-   **Quiz screen** --- ecrã das perguntas

Antes, o botão «Começar quiz» escondia o Welcome e mostrava o Quiz
diretamente pelo JavaScript. Porém, ao atualizar a página, o navegador
voltava a carregar o HTML desde o início e o Welcome reaparecia.

A solução que explorámos foi usar o **hash da URL** para indicar qual
ecrã deve estar visível.

------------------------------------------------------------------------

## 1. O código completo

``` js
const startBtn = document.querySelector("#start-btn");

const welcomeScreen = document.querySelector("#welcome-screen");
const quizScreen = document.querySelector("#quiz-screen");

// Start quiz
startBtn.addEventListener("click", () => {
    window.location.hash = "quiz";
});

// Control screen visibility
function showScreen() {
    const isQuiz = window.location.hash === "#quiz";

    welcomeScreen.hidden = isQuiz;
    quizScreen.hidden = !isQuiz;
}

// Detect URL changes
window.addEventListener("hashchange", showScreen);

// Check screen when page loads
showScreen();
```

Não precisas memorizar este código agora. O objetivo é entender a ideia
e poder consultar esta nota mais tarde.

------------------------------------------------------------------------

## 2. Relembrando os elementos HTML

Estas linhas procuram elementos HTML e guardam referências a eles em
variáveis:

``` js
const startBtn = document.querySelector("#start-btn");

const welcomeScreen = document.querySelector("#welcome-screen");
const quizScreen = document.querySelector("#quiz-screen");
```

-   `document.querySelector()` procura um elemento usando um seletor
    CSS.
-   `#start-btn` procura o elemento que tem `id="start-btn"`.
-   `welcomeScreen` e `quizScreen` são referências aos elementos das
    duas secções.

Guardar estas referências permite-nos manipulá-las depois com
JavaScript, por exemplo, alterando a propriedade `hidden`.

------------------------------------------------------------------------

## 3. O que é `window.location.hash`?

O `hash` é a parte da URL que vem depois do símbolo `#`.

Exemplo:

``` text
index.html#quiz
```

Neste endereço, o hash é:

``` text
#quiz
```

Podemos consultar esse valor no JavaScript:

``` js
window.location.hash
```

### Alterar o hash

No evento do botão, temos:

``` js
startBtn.addEventListener("click", () => {
    window.location.hash = "quiz";
});
```

-   `addEventListener("click", ...)` espera que o botão seja clicado.
-   A arrow function é executada quando o clique acontece.
-   `window.location.hash = "quiz"` altera o hash da URL para `#quiz`.

A página continua a ser o mesmo HTML. O hash é usado como uma indicação
do ecrã que queremos mostrar.

------------------------------------------------------------------------

## 4. A função `showScreen()`

``` js
function showScreen() {
    const isQuiz = window.location.hash === "#quiz";

    welcomeScreen.hidden = isQuiz;
    quizScreen.hidden = !isQuiz;
}
```

Esta função decide qual ecrã fica visível, consultando o hash atual.

### A comparação

``` js
const isQuiz = window.location.hash === "#quiz";
```

O operador `===` compara os valores. O resultado é um booleano: `true`
ou `false`.

  URL                 `isQuiz`
  ------------------- ----------
  `index.html`        `false`
  `index.html#quiz`   `true`

### A propriedade `hidden`

O atributo/propriedade `hidden` controla se o elemento está escondido.

``` js
welcomeScreen.hidden = isQuiz;
quizScreen.hidden = !isQuiz;
```

Quando `isQuiz` é `true`:

``` js
welcomeScreen.hidden = true;
quizScreen.hidden = false;
```

O Welcome fica escondido e o Quiz fica visível.

Quando `isQuiz` é `false`:

``` js
welcomeScreen.hidden = false;
quizScreen.hidden = true;
```

O Welcome fica visível e o Quiz fica escondido.

### O operador `!`

O `!` é o operador lógico NOT, que inverte um valor booleano:

  Valor     `!valor`
  --------- ----------
  `true`    `false`
  `false`   `true`

Por isso usamos `!isQuiz` no Quiz: queremos que os dois ecrãs tenham
estados opostos.

------------------------------------------------------------------------

## 5. O evento `hashchange`

``` js
window.addEventListener("hashchange", showScreen);
```

`hashchange` é um evento do navegador que ocorre quando o hash da URL
muda.

Ao registar este evento, estamos a dizer:

> Quando o hash mudar, executa a função `showScreen`.

Passamos `showScreen` sem parênteses porque estamos a fornecer a
referência da função para ser executada quando o evento acontecer. Se
escrevêssemos `showScreen()`, estaríamos a executá-la imediatamente
naquele ponto.

------------------------------------------------------------------------

## 6. Por que executamos `showScreen()` no final?

``` js
showScreen();
```

O evento `hashchange` reage a mudanças no hash. Mas, quando a página é
carregada ou atualizada, a URL pode já conter `#quiz`.

Exemplo: o utilizador está no quiz e atualiza a página:

``` text
index.html#quiz
```

O hash já está presente quando o JavaScript começa a executar. Não
devemos depender de uma nova alteração do hash para mostrar o quiz.

Por isso, chamamos `showScreen()` no final. Ela verifica o estado atual
da URL e apresenta o ecrã correto logo no carregamento.

------------------------------------------------------------------------

## 7. Como o fluxo funciona

### Quando abrimos a página sem hash

1.  A URL não contém `#quiz`.
2.  `showScreen()` verifica a URL.
3.  `isQuiz` é `false`.
4.  Welcome aparece; Quiz fica escondido.

### Quando clicamos em «Começar quiz»

1.  O evento de clique altera a URL para `#quiz`.
2.  O navegador dispara `hashchange`.
3.  `showScreen()` é executada.
4.  Welcome é escondido e Quiz aparece.

### Quando atualizamos estando no Quiz

1.  A URL continua a conter `#quiz`.
2.  O HTML é carregado novamente.
3.  `showScreen()` é executada no final do JS.
4.  A função encontra `#quiz` e mostra o Quiz novamente.

### Quando usamos a seta de voltar

O navegador pode voltar ao estado anterior da URL (sem `#quiz`). A
mudança do hash dispara `hashchange`, e `showScreen()` volta a mostrar o
Welcome.

------------------------------------------------------------------------

## 8. Resumo dos conceitos novos

  -----------------------------------------------------------------------
  Conceito                            Para que serve
  ----------------------------------- -----------------------------------
  `window.location.hash`              Consultar ou alterar o hash da URL

  `===`                               Comparar dois valores

  Boolean (`true` / `false`)          Representar uma condição verdadeira
                                      ou falsa

  `!`                                 Inverter um booleano

  `function showScreen()`             Criar uma função que decide qual
                                      ecrã mostrar

  `hashchange`                        Evento disparado quando o hash muda

  `showScreen()`                      Executar a função imediatamente
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 9. Exercício para rever mais tarde

Sem consultar imediatamente a solução, tenta explicar:

1.  O que é o hash de uma URL?
2.  O que significa `window.location.hash = "quiz"`?
3.  Quando `isQuiz` é `true`, qual ecrã fica escondido?
4.  O que o operador `!` faz?
5.  Por que usamos `hashchange`?
6.  Por que chamamos `showScreen()` também no final do código?

Não é necessário saber responder perfeitamente. Se conseguires explicar
a ideia geral, já estás a avançar.

------------------------------------------------------------------------

## Nota final

Esta solução foi introduzida para manter o MindSolve num único HTML e
permitir que a atualização da página preserve o ecrã do quiz.

O objetivo, neste momento, é compreender a ideia geral. Podemos
revisitar cada conceito à medida que ele se tornar mais familiar durante
o desenvolvimento do projeto.
