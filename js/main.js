const startBtn = document.querySelector("#start-btn");

const welcomeScreen = document.querySelector("#welcome-screen");
const quizScreen = document.querySelector("#quiz-screen");

const questionNumber = document.querySelector("#question-number");
const questionText = document.querySelector("#question-text");
const answerOptions = document.querySelector(".answer-options")


const currentQuestion = questions[0];

questionText.textContent = currentQuestion.question;// Start quiz


currentQuestion.options.map(item => {
    const optionBtn = document.createElement("button")
    optionBtn.textContent = item
    answerOptions.appendChild(optionBtn)
})

// Configurações da página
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