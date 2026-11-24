const questions = [
    {
        question: "What is the capital of Finland?",
        answers: ["Stockholm", "Helsinki", "Oslo", "Tallinn"],
        correct: 1
    },
    {
        question: "What is the largest ocean?",
        answers: ["Atlantic", "Pacific", "Indian", "Arctic"],
        correct: 1
    },
    {
        question: "Which country is in South America?",
        answers: ["Mexico", "Brazil", "Kenya", "Portugal"],
        correct: 1
    },
    {
        question: "What is the capital of Italy?",
        answers: ["Madrid", "Paris", "Rome", "Lisbon"],
        correct: 2
    },
    {
        question: "Which country has the city Tokyo?",
        answers: ["China", "Japan", "South Korea", "India"],
        correct: 1
    },
    {
        question: "What is the capital of Norway?",
        answers: ["Oslo", "Helsinki", "Copenhagen", "Stockholm"],
        correct: 0
    },
    {
        question: "Which continent is Egypt in?",
        answers: ["Europe", "Asia", "Africa", "Australia"],
        correct: 2
    },
    {
        question: "What is the capital of France?",
        answers: ["London", "Paris", "Berlin", "Rome"],
        correct: 1
    },
    {
        question: "Which country has the largest population?",
        answers: ["USA", "India", "Japan", "Germany"],
        correct: 1
    },
    {
        question: "What is the capital of Spain?",
        answers: ["Madrid", "Lisbon", "Rome", "Athens"],
        correct: 0
    }
];



// Shuffle questions
const shuffledQuestions = questions.sort(
    () => Math.random() - 0.5
);

// pick the 5 first
const selectedQuestions = shuffledQuestions.slice(0, 5);

let currentQuestion = 0;
let score = 0;
let answered = false;



function showQuestion() {

    answered = false;

    const q = selectedQuestions[currentQuestion];

    document.getElementById("question").textContent = q.question;

    const answersDiv = document.getElementById("answers");

    answersDiv.innerHTML = "";

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.onclick = () => checkAnswer(index);

        answersDiv.appendChild(button);

    });

    document.getElementById("result").textContent = "";

    document.getElementById("nextButton").style.display = "none";

    document.getElementById("score").textContent =
        "Question " + (currentQuestion + 1) + " / 5";
}

function checkAnswer(answer) {

    if (answered) return;

    answered = true;

    const correct = selectedQuestions[currentQuestion].correct;

    if (answer === correct) {

        document.getElementById("result").textContent =
            "Correct answer!";

        score++;

    } else {

        document.getElementById("result").textContent =
            "Wrong answer!";
    }

    document.querySelectorAll("#answers button").forEach(button => {
        button.disabled = true;
    });

    document.getElementById("nextButton").style.display = "block";
}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < 5) {

        showQuestion();

    } else {

    document.getElementById("question").textContent =
        "Quiz completed!";

    document.getElementById("answers").innerHTML = "";

    document.getElementById("result").textContent =
        "Your score: " + score + " / 5";

    document.getElementById("nextButton").style.display = "none";

    document.getElementById("score").textContent = "";

    // Back to menu button
    const backButton = document.createElement("button");

    backButton.textContent = "Back to menu";

    backButton.onclick = function() {
        window.location.href = "index.html";
    };

    backButton.className = "back-button";

    document.querySelector(".menu").appendChild(backButton);
}
}

showQuestion();