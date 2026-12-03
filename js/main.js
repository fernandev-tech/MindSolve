const questionNumber = document.querySelector("#question-number")
const questionText = document.querySelector("#question-text")
const answerOptions = document.querySelector("#answer-options")

/* Apresentar o ídice de perguntas e o texto da pergunta atual*/
let currentQuestionIndex = 0
let currentQuestion = questions[0]

questionNumber.textContent = `Pergunta ${currentQuestionIndex + 1}`
questionText.textContent = currentQuestion.question

/* Percorrer e apresentar as opções de pergunta */
currentQuestion.options.forEach(option => {
    const optionBtn = document.createElement("button")
    optionBtn.textContent = option
    answerOptions.appendChild(optionBtn)
})