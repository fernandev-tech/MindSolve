export function renderCurrentQuestion() {
    //Atualizar número
    questionNumber.textContent = `Pergunta ${currentQuestionIndex + 1}`
    //Atualizar enunciado
    questionText.textContent = currentQuestion.question
    //Limpar opções anteriores
    answerOptions.innerHTML = ""
    /* Percorrer e apresentar as opções de pergunta */
    currentQuestion.options.forEach((option, index) => {
        const optionBtn = document.createElement("button")
        optionBtn.textContent = option
        optionBtn.id = `option-${index}`
        answerOptions.appendChild(optionBtn)
    })
    /*Selecionar todos os botões de opção em simultâneo*/
    optionButtons = answerOptions.querySelectorAll("button")
}









/*
3. Antes de passarmos ao JavaScript
Quero que faças esta primeira parte:
1. Adiciona a secção results-screen ao HTML.
2. Confirma que ela começa com hidden.
3. Mantém as tuas duas secções anteriores intactas.
Depois vamos criar a lógica que identifica quando o utilizador respondeu à última pergunta e apresenta a tela de resultados.

Ainda não vamos calcular a pontuação. Primeiro vamos garantir que o fluxo de navegação consegue chegar à tela final.

Assim conseguimos desenvolver e testar cada responsabilidade separadamente. Vamos nessa! 🚀*/