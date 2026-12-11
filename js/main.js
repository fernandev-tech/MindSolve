const questionNumber = document.querySelector("#question-number")
const questionText = document.querySelector("#question-text")
const answerOptions = document.querySelector("#answer-options")
const confirmBtn = document.querySelector("#confirm-btn")
const feedbackBtn = document.querySelector("#feedback")
const nextBtn = document.querySelector("#next-btn")


/* Apresentar o ídice de perguntas e o texto da pergunta atual*/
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

const optionButtons = answerOptions.querySelectorAll("button")


/* Pegar o botão da opção selecionada*/
let selectedOption = null; // Variável de inicialização

answerOptions.addEventListener("click", (event) => {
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
        confirmBtn.textContent = "Resposta certa"


    } else {
        selectedOption.classList.add("incorrect-answer")
        confirmBtn.textContent = "Resposta errada"
        optionButtons.forEach(button => {
            if (button.textContent === currentQuestion.correctAnswer) {
                button.classList.add("correct-answer")
                button.classList.add("selected")

            }
        })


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