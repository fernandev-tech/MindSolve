const questionNumber = document.querySelector("#question-number")
const questionText = document.querySelector("#question-text")
const answerOptions = document.querySelector("#answer-options")
const confirmBtn = document.querySelector("#confirm-btn")
const feedbackMessage = document.querySelector("#feedback")
const feedbackTitle = document.querySelector("#feedback-title")
const feedbackText = document.querySelector("#feedback-message")
const nextBtn = document.querySelector("#next-btn")

/* Apresentar o índice de perguntas e o texto da pergunta atual*/
let currentQuestionIndex = 0
let currentQuestion = questions[0]

questionNumber.textContent = `Pergunta ${currentQuestionIndex + 1}`
questionText.textContent = currentQuestion.question

/* Percorrer e apresentar as opções de pergunta */
currentQuestion.options.forEach((option, index) => {
    const optionBtn = document.createElement("button")
    optionBtn.textContent = option
    optionBtn.id = `option-${index}`
    answerOptions.appendChild(optionBtn)
})

/*Selecionar todos os botões de opção em simultâneo*/
const optionButtons = answerOptions.querySelectorAll("button")

/* Pegar o botão da opção selecionada*/
let selectedOption = null; // Variável de inicialização

answerOptions.addEventListener("click", (event) => {

    //Se o elemnto clicado não for um botão, para a execução. Evida que o usuário clique em um espaço do conainer e submeter
    if (!event.target.matches("button")) {
        return
    }

    // Se já existe um botão selecionado
    if (selectedOption) {
        //remova a class selected
        selectedOption.classList.remove("selected")
    }

    // agora selected passa a ser o novo botão que está selecionado
    selectedOption = event.target

    // Nesse novo botão adiciona a classe selected
    selectedOption.classList.add("selected");

    confirmBtn.disabled = false
})

// Função para confirmar a opção selecionada
confirmBtn.addEventListener("click", () => {

    if (selectedOption.textContent === currentQuestion.correctAnswer) {
        selectedOption.classList.add("correct-answer")
        confirmBtn.textContent = "Resposta confirmada"

        // Feedback
        feedbackMessage.hidden = false
        feedbackMessage.classList.add("correct-answer")
        feedbackTitle.textContent = "Resposta correta"
        feedbackText.textContent = "Excelente! Continua assim. Estás no caminho certo!"
    } else {
        selectedOption.classList.add("incorrect-answer")
        confirmBtn.textContent = "Resposta confirmada"

        optionButtons.forEach(button => {
            if (button.textContent === currentQuestion.correctAnswer) {
                button.classList.add("correct-answer")
            }
        })
        //--------Feedback---------------------------------------
        feedbackMessage.hidden = false
        feedbackMessage.classList.add("incorrect-answer")
        feedbackTitle.textContent = "Resposta incorreta"
        feedbackText.textContent = `A resposta correta era ${currentQuestion.correctAnswer}. Não desistas, continua a aprender!`
    }

    optionButtons.forEach(button => {
        button.disabled = true
    })

    confirmBtn.disabled = true
})

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++
    currentQuestion = questions[currentQuestionIndex]
})
