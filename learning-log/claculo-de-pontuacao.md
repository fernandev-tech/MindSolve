# Learning Log — Cálculo da Pontuação

## 1. Objetivo

Calcular o desempenho do utilizador no final do quiz, identificando quantas respostas foram corretas, quantas foram incorretas e qual foi a percentagem de aproveitamento.

## 2. Contagem das respostas

Utilizamos dois contadores:

- `correctAnswers`: quantidade de respostas corretas.
- `incorrectAnswers`: quantidade de respostas incorretas.

Percorremos o array `questions` e comparamos cada resposta guardada em `userAnswers` com a resposta correta da respetiva pergunta.

```js
if (userAnswers[i] === questions[i].correctAnswer) {
    correctAnswers++
} else {
    incorrectAnswers++
}
```

O operador `===` verifica se os dois valores são iguais.

O operador `++` incrementa o contador em uma unidade.

## 3. Fórmula da percentagem

A percentagem de aproveitamento é calculada através da seguinte fórmula:

\[
\text{Percentagem} =
\frac{\text{Respostas corretas}}{\text{Total de perguntas}}
\times 100
\]

Em JavaScript:

```js
const percentage = Math.round(
    (correctAnswers / questions.length) * 100
)
```

### 4. Para que serve `Math.round()`?

`Math.round()` arredonda um número para o número inteiro mais próximo.

Exemplos:

| Valor original | Resultado |
|---:|---:|
| 83.33 | 83 |
| 66.67 | 67 |
| 74.5 | 75 |
| 90.2 | 90 |

Neste caso, utilizamos `Math.round()` para apresentar a percentagem sem casas decimais.

## 5. Apresentação dos resultados

Depois de calcular os valores, atualizamos os elementos HTML:

```js
scorePercentage.textContent = percentage + "%"
correctCount.textContent = correctAnswers
incorrectCount.textContent = incorrectAnswers
```

Assim, a interface apresenta a percentagem final e o número de respostas corretas e incorretas.

---

**Conceitos consolidados:**
- Arrays e acesso aos elementos por índice.
- Comparação com `===`.
- Estruturas condicionais (`if/else`).
- Ciclo `for`.
- Contadores com `++`.
- Operações aritméticas.
- `Math.round()` para arredondamento.
- Atualização do DOM com `textContent`.