// For each question, put the correct answer first.
// i made so that the quiz shuffles the four choices before showing them.
const geographyQuestions = [
    ["What is the capital of Finland?", "Helsinki", "Stockholm", "Oslo", "Tallinn"],
    ["What is the largest ocean?", "Pacific", "Atlantic", "Indian", "Arctic"],
    ["Which country is in South America?", "Brazil", "Mexico", "Kenya", "Portugal"],
    ["What is the capital of Italy?", "Rome", "Madrid", "Paris", "Lisbon"],
    ["Which country has the city Tokyo?", "Japan", "China", "South Korea", "India"],
    ["What is the capital of Norway?", "Oslo", "Helsinki", "Copenhagen", "Stockholm"],
    ["Which continent is most of Egypt in?", "Africa", "Europe", "Asia", "Australia"],
    ["What is the capital of France?", "Paris", "London", "Berlin", "Rome"],
    ["Which of these countries has the largest population?", "India", "USA", "Japan", "Germany"],
    ["What is the capital of Spain?", "Madrid", "Lisbon", "Rome", "Athens"],
    ["What is the capital of Sweden?", "Stockholm", "Gothenburg", "Malmö", "Uppsala"],
    ["Which country is directly south of the USA?", "Mexico", "Canada", "Brazil", "Chile"],
    ["Which continent is the Sahara Desert in?", "Africa", "Asia", "Europe", "South America"],
    ["Which country is home to the city of Sydney?", "Australia", "New Zealand", "Ireland", "Canada"],
    ["What is the capital of Iceland?", "Reykjavík", "Oslo", "Helsinki", "Copenhagen"],
    ["Which river flows through London?", "Thames", "Seine", "Danube", "Rhine"],
    ["Which country is home to Mount Fuji?", "Japan", "China", "Nepal", "Thailand"],
    ["What is the capital of Canada?", "Ottawa", "Toronto", "Vancouver", "Montréal"],
    ["Which continent is Argentina in?", "South America", "North America", "Africa", "Europe"],
    ["Which sea is between Finland and Sweden?", "Baltic Sea", "Black Sea", "North Sea", "Mediterranean Sea"]
];

const historyQuestions = [
    ["When did World War II end?", "1945", "1940", "1950", "1939"],
    ["Who was the first president of the USA?", "George Washington", "Abraham Lincoln", "John Adams", "Thomas Jefferson"],
    ["When did Finland become independent?", "1917", "1920", "1939", "1905"],
    ["Who built the pyramids of Giza?", "Ancient Egyptians", "Romans", "Greeks", "Vikings"],
    ["When did the Titanic sink?", "1912", "1905", "1920", "1898"],
    ["In which year did the Berlin Wall fall?", "1989", "1979", "1995", "2001"],
    ["Who was the first person to walk on the Moon?", "Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Michael Collins"],
    ["In which year did World War I begin?", "1914", "1904", "1918", "1939"],
    ["Who was the first emperor of Rome?", "Augustus", "Nero", "Constantine", "Marcus Aurelius"],
    ["Which city hosted the first modern Olympic Games in 1896?", "Athens", "Paris", "London", "Rome"],
    ["In which year did the French Revolution begin?", "1789", "1689", "1815", "1848"],
    ["Which country gave the Statue of Liberty to the United States?", "France", "Spain", "Italy", "Germany"],
    ["In which ancient country did the Olympic Games originate?", "Greece", "Egypt", "Persia", "China"],
    ["In which year did Apollo 11 land on the Moon?", "1969", "1959", "1972", "1981"],
    ["What was the capital of the Aztec Empire?", "Tenochtitlan", "Cusco", "Rome", "Athens"],
    ["In which year did the Great Fire of London happen?", "1666", "1566", "1766", "1866"],
    ["Who was the first woman to win a Nobel Prize?", "Marie Curie", "Ada Lovelace", "Amelia Earhart", "Florence Nightingale"],
    ["Which city was buried when Mount Vesuvius erupted in 79 CE?", "Pompeii", "Venice", "Florence", "Milan"],
    ["Which empire built Machu Picchu?", "Inca Empire", "Aztec Empire", "Roman Empire", "Ottoman Empire"],
    ["In which year was Finland's Winter War with the Soviet Union over?", "1940", "1918", "1944", "1945"]
];

const questionsPerRound = 10;
const secondsPerQuestion = 20;
const secondsToReadAnswer = 4;

const isHistory = document.body.classList.contains("history");
const questionBank = isHistory ? historyQuestions : geographyQuestions;

const category = document.getElementById("category");
const questionText = document.getElementById("question");
const answers = document.getElementById("answers");
const result = document.getElementById("result");
const nextButton = document.getElementById("nextButton");
const progress = document.getElementById("score");
const menu = document.querySelector(".menu");

category.textContent = isHistory ? "History Quiz" : "Geography Quiz";
result.setAttribute("role", "status");

const timer = document.createElement("div");
timer.className = "quiz-timer";
timer.innerHTML = `
    <p class="timer-text"></p>
    <div class="timer-track" aria-hidden="true">
        <div class="timer-fill"></div>
    </div>
`;
questionText.before(timer);

const timerText = timer.querySelector(".timer-text");
const timerFill = timer.querySelector(".timer-fill");

let roundQuestions = [];
let questionIndex = 0;
let score = 0;
let answered = false;
let deadline;
let countdown;
let autoNext;

function shuffle(items) {
    const shuffled = items.slice();

    for (let i = shuffled.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        const savedItem = shuffled[i];
        shuffled[i] = shuffled[randomIndex];
        shuffled[randomIndex] = savedItem;
    }

    return shuffled;
}

function startRound() {
    roundQuestions = shuffle(questionBank).slice(0, questionsPerRound);
    questionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    clearInterval(countdown);
    clearTimeout(autoNext);
    answered = false;

    const question = roundQuestions[questionIndex];
    questionText.textContent = question[0];
    answers.innerHTML = "";
    result.textContent = "";
    result.className = "";
    nextButton.style.display = "none";
    nextButton.textContent =
        questionIndex === roundQuestions.length - 1 ? "See results" : "Next question";
    progress.textContent =
        "Question " + (questionIndex + 1) + " / " + roundQuestions.length;

    const choices = shuffle(question.slice(1));
    choices.forEach(function (choice) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice;
        button.onclick = function () {
            finishQuestion(button);
        };
        answers.appendChild(button);
    });

    timer.hidden = false;
    deadline = Date.now() + secondsPerQuestion * 1000;
    updateTimer();
    countdown = setInterval(updateTimer, 100);
}

function updateTimer() {
    const timeLeft = Math.max(0, deadline - Date.now());
    const secondsLeft = Math.ceil(timeLeft / 1000);

    timerText.textContent = secondsLeft + " seconds left";
    timerFill.style.width = (timeLeft / (secondsPerQuestion * 1000)) * 100 + "%";
    timer.classList.toggle("timer-low", secondsLeft <= 5);

    if (timeLeft === 0) {
        finishQuestion(null);
    }
}

function finishQuestion(selectedButton) {
    if (answered) return;

    answered = true;
    clearInterval(countdown);

    const correctAnswer = roundQuestions[questionIndex][1];
    const timedOut = selectedButton === null || Date.now() >= deadline;
    const correct = !timedOut && selectedButton.textContent === correctAnswer;

    answers.querySelectorAll("button").forEach(function (button) {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        } else if (!timedOut && button === selectedButton) {
            button.classList.add("wrong");
        }
    });

    if (timedOut) {
        timerText.textContent = "Time's up!";
        timerFill.style.width = "0%";
        result.textContent = "Time's up! The correct answer is " + correctAnswer + ".";
        result.className = "feedback-wrong";
        autoNext = setTimeout(nextQuestion, secondsToReadAnswer * 1000);
        return;
    }

    if (correct) {
        score++;
        result.textContent = "Correct!";
        result.className = "feedback-correct";
    } else {
        result.textContent = "Wrong answer. The correct answer is " + correctAnswer + ".";
        result.className = "feedback-wrong";
    }

    nextButton.style.display = "block";
    nextButton.focus();
}

function nextQuestion() {
    if (!answered) return;

    clearTimeout(autoNext);
    questionIndex++;

    if (questionIndex < roundQuestions.length) {
        showQuestion();
        answers.querySelector("button").focus();
    } else {
        showResults();
    }
}

function showResults() {
    answered = false;
    timer.hidden = true;
    questionText.textContent = "Quiz completed!";
    answers.innerHTML = "";
    nextButton.style.display = "none";
    progress.textContent = "";
    result.className = "";
    result.textContent = "Your score: " + score + " / " + roundQuestions.length;

    const playAgain = document.createElement("button");
    playAgain.type = "button";
    playAgain.className = "back-button";
    playAgain.textContent = "Play again";
    playAgain.onclick = function () {
        playAgain.remove();
        backButton.remove();
        startRound();
        answers.querySelector("button").focus();
    };

    const backButton = document.createElement("button");
    backButton.type = "button";
    backButton.className = "back-button";
    backButton.textContent = "Back to menu";
    backButton.onclick = function () {
        window.location.href = "index.html";
    };

    menu.append(playAgain, backButton);
    playAgain.focus();
}

startRound();