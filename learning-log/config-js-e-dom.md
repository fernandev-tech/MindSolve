# MindSolve — Compreender o config.js e a manipulação do DOM

## 1. Objetivo da aula

Nesta aula, estudámos o ficheiro `config.js` do MindSolve.

O objetivo foi compreender como o JavaScript interage com o HTML para controlar a navegação entre os ecrãs da aplicação.

Também aprendemos alguns conceitos importantes:

- Seleção de elementos HTML.
- Manipulação do DOM.
- Eventos JavaScript.
- Funções callback.
- Propriedades do objeto `window`.
- Valores booleanos.
- Operadores lógicos.
- Controlo da visibilidade dos elementos.

---

## 2. Separação de responsabilidades

O MindSolve está organizado da seguinte forma:

```text
MindSolve/
├── css/
│   └── style.css
├── js/
│   ├── config.js
│   ├── main.js
│   └── questions.js
├── learning-log/
├── index.html
└── README.md
```

Cada ficheiro possui uma responsabilidade:

| Ficheiro | Responsabilidade |
|---|---|
| `config.js` | Configurações e comportamento inicial da página. |
| `main.js` | Lógica principal do quiz. |
| `questions.js` | Dados das perguntas e respetivas opções. |

Esta organização está relacionada com um princípio conhecido como **Separation of Concerns (Separação de Responsabilidades)**.

A ideia é organizar o código de forma que cada parte tenha uma responsabilidade bem definida.

Isso facilita a leitura, manutenção, compreensão e evolução do projeto.

---

## 3. Selecionar elementos HTML com querySelector()

Código:

```js
const startBtn = document.querySelector("#start-btn");

const welcomeScreen = document.querySelector("#welcome-screen");
const quizScreen = document.querySelector("#quiz-screen");
```

### O que estamos a fazer?

Estamos a selecionar elementos HTML através do JavaScript.

O `document` representa o documento HTML carregado no navegador.

O método `querySelector()` procura um elemento utilizando um seletor CSS.

Exemplo de HTML:

```html
<button id="start-btn">Start Quiz</button>
```

Para selecionar este botão:

```js
const startBtn = document.querySelector("#start-btn");
```

O símbolo `#` representa um seletor de ID em CSS.

O resultado é guardado na variável `startBtn`.

**Importante:** Não estamos a guardar o texto do botão, mas sim uma referência ao próprio elemento HTML.

### Vocabulário

| Inglês | Português |
|---|---|
| `document` | Documento |
| `query` | Consulta / pesquisa |
| `selector` | Seletor |
| `querySelector` | Selecionar através de um seletor |
| `element` | Elemento |
| `reference` | Referência |

---

## 4. Eventos com addEventListener()

Código:

```js
startBtn.addEventListener("click", () => {
    window.location.hash = "quiz";
});
```

### O que é addEventListener()?

É um método que permite registar um evento num elemento.

Neste caso, estamos a dizer:

> Quando o utilizador clicar no botão Start Quiz, executa esta função.

O método recebe dois argumentos:

```js
element.addEventListener("event", callback);
```

| Elemento | Significado |
|---|---|
| `startBtn` | Elemento que vai observar o evento. |
| `"click"` | Evento que queremos observar. |
| `() => {}` | Função que será executada quando o evento acontecer. |

### O que é um evento?

Um evento é uma ocorrência que pode ser detetada pelo navegador ou por um elemento HTML.

Exemplos:

- `click` — quando ocorre um clique.
- `input` — quando o valor de um campo é alterado.
- `change` — quando ocorre uma alteração confirmada.
- `submit` — quando um formulário é submetido.
- `keydown` — quando uma tecla é pressionada.

### O que é uma callback?

Uma callback é uma função passada a outro código para ser executada posteriormente, quando determinada condição ou evento acontecer.

No nosso exemplo:

```js
() => {
    window.location.hash = "quiz";
}
```

É a função callback que será executada depois do clique.

---

## 5. Compreender window.location.hash

Dentro da callback temos:

```js
window.location.hash = "quiz";
```

Vamos dividir esta expressão:

- `window`: representa a janela do navegador.
- `location`: representa a localização atual da página.
- `hash`: representa o fragmento da URL que começa com `#`.

Exemplo:

```text
http://localhost:5500/#quiz
```

Quando fazemos:

```js
window.location.hash = "quiz";
```

O navegador atualiza o endereço para incluir `#quiz`.

### Por que utilizamos isso no MindSolve?

Decidimos utilizar o fragmento da URL para representar o ecrã que deve estar visível.

Assim, quando o utilizador inicia o quiz, a URL muda e conseguimos identificar que estamos no ecrã do questionário.

---

## 6. Compreender a função showScreen()

Código:

```js
function showScreen() {
    const isQuiz = window.location.hash === "#quiz";

    welcomeScreen.hidden = isQuiz;
    quizScreen.hidden = !isQuiz;
}
```

Esta função é responsável por controlar a visibilidade dos ecrãs.

### 6.1. Comparação e valores booleanos

```js
const isQuiz = window.location.hash === "#quiz";
```

O operador `===` compara dois valores, verificando se são iguais em valor e tipo.

Estamos a perguntar:

> O hash atual da URL é exatamente igual a "#quiz"?

O resultado será um valor booleano:

- `true`: a condição é verdadeira.
- `false`: a condição é falsa.

A variável `isQuiz` guarda esse resultado.

### 6.2. A propriedade hidden

O atributo/propriedade `hidden` controla se um elemento deve estar oculto.

```js
element.hidden = true;
```

Oculta o elemento.

```js
element.hidden = false;
```

Torna o elemento visível, desde que não existam outras regras de CSS que impeçam a sua apresentação.

### 6.3. O operador lógico NOT (!)

No nosso código:

```js
quizScreen.hidden = !isQuiz;
```

O símbolo `!` representa o operador lógico NOT, que inverte um valor booleano.

Exemplos:

```js
!true  // false
!false // true
```

### 6.4. Simulação dos dois cenários

**Cenário A — Página inicial**

URL:

```text
http://localhost:5500/
```

Resultado:

```js
isQuiz = false;
```

Consequentemente:

```js
welcomeScreen.hidden = false;
quizScreen.hidden = true;
```

A Welcome Screen fica visível e o Quiz Screen fica oculto.

**Cenário B — Durante o quiz**

URL:

```text
http://localhost:5500/#quiz
```

Resultado:

```js
isQuiz = true;
```

Consequentemente:

```js
welcomeScreen.hidden = true;
quizScreen.hidden = false;
```

A Welcome Screen fica oculta e o Quiz Screen fica visível.

### Tabela de referência

| isQuiz | welcomeScreen.hidden | quizScreen.hidden |
|---|---|---|
| `false` | `false` | `true` |
| `true` | `true` | `false` |

Uma única variável booleana permite controlar os dois ecrãs.

---

## 7. Detetar alterações na URL com hashchange

Código:

```js
window.addEventListener("hashchange", showScreen);
```

O evento `hashchange` é disparado quando o fragmento da URL é alterado.

Exemplo do funcionamento:

1. O utilizador clica em Start Quiz.
2. O hash muda para `#quiz`.
3. O navegador dispara o evento `hashchange`.
4. A função `showScreen()` é executada.
5. Os elementos HTML são atualizados.

### Uma diferença importante: passar uma função ou executá-la?

Compara:

```js
window.addEventListener("hashchange", showScreen);
```

E:

```js
window.addEventListener("hashchange", showScreen());
```

A primeira forma passa uma referência à função.

A segunda executa a função imediatamente e passa o resultado da execução ao `addEventListener()`.

Neste caso, queremos a primeira forma, porque pretendemos que o navegador execute a função quando o evento acontecer.

---

## 8. Verificar o estado inicial da página

Última linha do ficheiro:

```js
showScreen();
```

Por que precisamos dela?

Imagina que o utilizador abre diretamente:

```text
http://localhost:5500/#quiz
```

Ele não clicou no botão Start Quiz.

Portanto, não podemos depender apenas do evento `hashchange`.

Precisamos de verificar o estado atual da URL assim que o código é executado.

É exatamente isso que a chamada `showScreen()` faz.

Dessa forma, o ecrã correto é apresentado mesmo quando o utilizador abre diretamente uma URL com `#quiz`.

---

## 9. Fluxo completo do config.js

O funcionamento geral pode ser representado assim:

```text
Página HTML carregada
        |
        v
Selecionar elementos HTML
        |
        v
Registar evento click
        |
        v
Registar evento hashchange
        |
        v
Executar showScreen()
        |
        v
Verificar o hash atual
        |
        v
Controlar a visibilidade dos ecrãs
```

Quando o utilizador clica no botão:

```text
Clique em Start Quiz
        |
        v
Alterar window.location.hash
        |
        v
Disparar hashchange
        |
        v
Executar showScreen()
        |
        v
Mostrar o ecrã do quiz
```

---

## 10. Vocabulário técnico — English to Portuguese

| Termo | Significado |
|---|---|
| Configuration | Configuração |
| Document | Documento |
| Element | Elemento |
| Selector | Seletor |
| Event | Evento |
| Event listener | Observador/registador de eventos |
| Callback | Função passada para execução posterior |
| Function | Função |
| Reference | Referência |
| Boolean | Booleano |
| True | Verdadeiro |
| False | Falso |
| Hash | Fragmento da URL |
| Location | Localização |
| Hidden | Oculto |
| Visibility | Visibilidade |
| Comparison | Comparação |
| Logical operator | Operador lógico |
| Separation of Concerns | Separação de responsabilidades |

---

## 11. Exercícios de consolidação

O objetivo é praticar os conceitos fora do MindSolve.

Não consultes imediatamente as soluções. Primeiro tenta resolver os exercícios sozinho.

### Exercício 1 — Selecionar elementos

Cria um pequeno HTML com:

- Um título com ID `page-title`.
- Um botão com ID `change-btn`.

No JavaScript:

1. Seleciona os dois elementos com `querySelector()`.
2. Guarda cada referência numa variável.
3. Altera o texto do título utilizando `textContent`.

### Exercício 2 — Eventos

Cria um botão que, quando clicado, apresenta uma mensagem na consola.

Requisitos:

- Utiliza `addEventListener()`.
- Utiliza o evento `click`.
- Utiliza uma função callback.

### Exercício 3 — Valores booleanos

Analisa:

```js
const isLoggedIn = true;

console.log(!isLoggedIn);
```

Perguntas:

1. Qual será o resultado?
2. Por que razão?
3. E se `isLoggedIn` fosse `false`?

### Exercício 4 — Controlar elementos

Cria dois elementos HTML:

- Um com ID `screen-one`.
- Outro com ID `screen-two`.

Inicialmente, o primeiro deve estar visível e o segundo oculto.

Depois, cria uma função que inverta essa situação.

Tenta utilizar a propriedade `hidden` e valores booleanos.

### Exercício 5 — Desafio de raciocínio

Imagina uma aplicação com três ecrãs:

- Welcome.
- Quiz.
- Results.

Queres controlar a visibilidade dos três utilizando uma variável que representa o ecrã atual.

Antes de programar, responde:

1. Que informação precisas de guardar?
2. Como identificarias o ecrã atual?
3. Como garantirias que apenas um ecrã fica visível?
4. Que aconteceria se o valor guardado não correspondesse a nenhum dos três ecrãs?

---

## 12. Reflexão final

Nesta aula aprendemos que JavaScript não serve apenas para criar funcionalidades. Também permite interagir com o documento HTML, observar eventos, consultar informações do navegador e controlar a interface.

O mais importante é compreender o raciocínio por trás de cada instrução.

**Regra de aprendizagem:**

Antes de escrever uma linha de código, procura responder:

1. O que quero alcançar?
2. Que informação tenho disponível?
3. Que elementos ou ferramentas preciso?
4. Qual é a sequência lógica de operações?
5. Como posso verificar se a solução funciona?

O objetivo do MindSolve é consolidar JavaScript e DOM, desenvolvendo a capacidade de analisar problemas, construir soluções e escrever código de forma consciente.

*Learning Log — MindSolve | JavaScript & DOM*