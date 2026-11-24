const geographyCard = document.querySelector(".option1");
const startButton = geographyCard.querySelector("button");
const quiz = document.createElement("div");

geographyCard.append(quiz);

startButton.onclick = function () {
    startButton.hidden = true;

    quiz.innerHTML = `
        <p>What is the capital of Finland?</p>
        <button id="helsinki">Helsinki</button>
        <button id="tampere">Tampere</button>
        <button id="turku">Turku</button>
        <button id="lappi">Lappi</button>
    `;

    quiz.querySelector("#helsinki").onclick = function () {
        showResult("Correct! You scored 1 out of 1.");
    };

    quiz.querySelector("#tampere").onclick = wrongAnswer;
    quiz.querySelector("#turku").onclick = wrongAnswer;
    quiz.querySelector("#lappi").onclick = wrongAnswer;
};

function wrongAnswer() {
    showResult("The correct answer is Helsinki. You scored 0 out of 1.");
}

function showResult(message) {
    quiz.textContent = message;
    startButton.textContent = "Play again";
    startButton.hidden = false;
}