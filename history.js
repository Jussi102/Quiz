
const questions = [
    {
        question: "When did World War II end?",
        answers: ["1940", "1945", "1950", "1939"],
        correct: 1
    },
    {
        question: "Who was the first president of the USA?",
        answers: [
            "Abraham Lincoln",
            "George Washington",
            "John Adams",
            "Thomas Jefferson"
        ],
        correct: 1
    },
    {
        question: "When did Finland become independent?",
        answers: ["1917", "1920", "1939", "1905"],
        correct: 0
    },
    {
        question: "Who built the pyramids of Giza?",
        answers: ["Romans", "Greeks", "Ancient Egyptians", "Vikings"],
        correct: 2
    },
    {
        question: "When did the Titanic sink?",
        answers: ["1905", "1912", "1920", "1898"],
        correct: 1
    }
];

// Shuffle questions
const shuffledQuestions = [...questions].sort(
    () => Math.random() - 0.5
);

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
