# `querySelectorAll()` e NodeList — Selecionar elementos do DOM

## 1. O que é `querySelectorAll()`?

`querySelectorAll()` é um método do JavaScript que permite selecionar todos os elementos HTML que correspondem a um seletor CSS.

Exemplo:

```js
const buttons = document.querySelectorAll("button")
```

Neste caso, o JavaScript procura todos os elementos `<button>` existentes no documento.

Também podemos limitar a pesquisa a um elemento específico:

```js
const answerOptions = document.querySelector("#answer-options")

const optionButtons = answerOptions.querySelectorAll("button")
```

Aqui, procuramos apenas os botões que estão dentro do elemento `answerOptions`.

### Diferença entre `querySelector()` e `querySelectorAll()`

- `querySelector()`: devolve o primeiro elemento que corresponde ao seletor.
- `querySelectorAll()`: devolve todos os elementos que correspondem ao seletor, numa coleção chamada NodeList.

## 2. O que é uma NodeList?

Uma NodeList é uma coleção de nós (elementos e outros tipos de nós do DOM) devolvida por determinados métodos do DOM.

Por exemplo:

```js
const optionButtons = answerOptions.querySelectorAll("button")
```

A variável `optionButtons` recebe uma NodeList com os botões encontrados.

Podemos percorrer essa coleção utilizando `forEach()`:

```js
optionButtons.forEach(button => {
    button.disabled = true
})
```

Neste exemplo, todos os botões encontrados ficam desativados.

## 3. O que significa NodeList estática?

A NodeList devolvida por `querySelectorAll()` é estática (*static*).

Isso significa que a coleção representa os elementos encontrados no momento em que a pesquisa foi realizada.

Se posteriormente adicionarmos ou removermos elementos do HTML, a NodeList não se atualiza automaticamente.

### Exemplo prático

Imaginemos que temos:

```html
<div id="answer-options">
    <button>Luanda</button>
    <button>Benguela</button>
</div>
```

Executamos:

```js
const answerOptions = document.querySelector("#answer-options")

const optionButtons = answerOptions.querySelectorAll("button")
```

Neste momento, `optionButtons` contém dois botões.

Agora alteramos o conteúdo:

```js
answerOptions.innerHTML = ""

answerOptions.innerHTML = `
    <button>Marte</button>
    <button>Vénus</button>
    <button>Júpiter</button>
`
```

O HTML agora apresenta três botões novos.

No entanto, `optionButtons` continua a representar os dois botões encontrados na primeira pesquisa. Não passa automaticamente a representar os três novos botões.

## 4. Como resolver esse problema?

Precisamos de executar novamente `querySelectorAll()` depois de criar os novos elementos.

```js
const optionButtons = answerOptions.querySelectorAll("button")
```

Desta forma, obtemos uma nova NodeList que representa os botões atuais.

## 5. Aplicação no projeto MindSolve

No MindSolve, temos uma função responsável por apresentar a pergunta atual:

```js
function renderCurrentQuestion() {

    questionNumber.textContent = `Pergunta ${currentQuestionIndex + 1}`

    questionText.textContent = currentQuestion.question

    // Limpar opções anteriores
    answerOptions.innerHTML = ""

    // Criar novas opções
    currentQuestion.options.forEach((option, index) => {
        const optionBtn = document.createElement("button")

        optionBtn.textContent = option
        optionBtn.id = `option-${index}`

        answerOptions.appendChild(optionBtn)
    })

    // Selecionar os botões atuais
    const optionButtons = answerOptions.querySelectorAll("button")
}
```

A pesquisa dos botões é feita dentro da função porque cada execução apresenta uma nova pergunta e cria novos elementos.

Assim, temos sempre uma coleção correspondente aos botões da pergunta atual.

## 6. O que aprendi?

- `querySelectorAll()` seleciona todos os elementos que correspondem a um seletor CSS.
- O resultado é uma NodeList.
- A NodeList devolvida por `querySelectorAll()` é estática.
- Uma NodeList estática não acompanha automaticamente as alterações posteriores do DOM.
- Podemos executar novamente `querySelectorAll()` para obter uma coleção atualizada.

---

**Referência:** [MDN — Document.querySelectorAll()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll)

**Conceito-chave:** sempre que criamos novos elementos dinamicamente e precisamos de selecioná-los, devemos considerar quando a pesquisa dos elementos é executada.