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
const userAnswers = []

let optionButtons
function renderCurrentQuestion() {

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

renderCurrentQuestion()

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

    userAnswers[currentQuestionIndex] = selectedOption.textContent
    console.log(userAnswers)

    optionButtons.forEach(button => {
        button.disabled = true
    })

    confirmBtn.disabled = true
    nextBtn.disabled = false

})

//Função para reinicializar o estado da interface para a próxima pergunta.
function resetQuestionState() {
    feedbackMessage.hidden = true
    feedbackMessage.classList.remove("correct-answer")
    feedbackMessage.classList.remove("incorrect-answer")
    selectedOption = null
    confirmBtn.textContent = "Confirmar Resposta"
    confirmBtn.disabled = true
    nextBtn.disabled = true

}

//---------------Calcular a poontuação do usuário-----------------
function calculateScore() {
    const scorePercentage = document.querySelector("#score-percentage")
    const correctCount = document.querySelector("#correct-count")
    const incorrectCount = document.querySelector("#incorrect-count")
    const resultMessage = document.querySelector("#results-message")

    //Contadores de resposta correta e incorretas
    let correctAnswers = 0
    let incorrectAnswers = 0

    //Enquanto existirem perguntas, compara se as resppostas do usuário são iguais as do array de perguntas
    for (let i = 0; i < questions.length; i++) {

        if (userAnswers[i] === questions[i].correctAnswer) {
            correctAnswers++
        } else {
            incorrectAnswers++
        }

    }

    //Math.round() arredonda o resultado para o número inteiro mais próximo.
    const percentage = Math.round(
        (correctAnswers / questions.length) * 100
    )

    scorePercentage.textContent = percentage + "%"
    correctCount.textContent = correctAnswers
    incorrectCount.textContent = incorrectAnswers

    if (percentage >= 90 && percentage <= 100) {
        resultMessage.textContent = "Excelente! Dominas muito bem o assunto!"
        console.log("Excelente dominas muito bem o assunto")
    } else if (percentage >= 70 && percentage <= 89) {
        resultMessage.textContent = "Muito bom! Estás no caminho certo!"
    } else if (percentage >= 50 && percentage <= 69) {
        resultMessage.textContent = "Bom esforço! Continua a praticar!"
    } else {
        resultMessage.textContent = "Não desistas! Cada tentativa é uma aprendizagem!"
    }
}

//-------Botão próximo---------------------------
nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++
        currentQuestion = questions[currentQuestionIndex]
        resetQuestionState()
        renderCurrentQuestion()

    }

    //Aqui agora quando não tiver mais questões vem a tela de pontuação não é?
    else {

        const quizScreen = document.querySelector("#quiz-screen")
        const resultsScreen = document.querySelector("#results-screen")
        quizScreen.hidden = true
        resultsScreen.hidden = false
        calculateScore()
    }
})

