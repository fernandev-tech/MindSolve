// Configurações da página
const startBtn = document.querySelector("#start-btn");

const welcomeScreen = document.querySelector("#welcome-screen");
const quizScreen = document.querySelector("#quiz-screen");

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