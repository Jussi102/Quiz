const questions = [
    ["What does CPU stand for?", "Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Power User"],
    ["Which company created the Windows operating system?", "Microsoft", "Apple", "Google", "IBM"],
    ["What does WWW stand for?", "World Wide Web", "Wide World Window", "Web World Work", "World Web Wire"],
    ["Which device is used to move a pointer on a computer screen?", "Mouse", "Printer", "Speaker", "Scanner"],
    ["What does Wi-Fi let devices do?", "Connect to a wireless network", "Print without ink", "Store files on a keyboard", "Charge without electricity"],
    ["Which one is a web browser?", "Firefox", "Excel", "Photoshop", "PowerPoint"],
    ["What is the main job of a computer keyboard?", "Entering text and commands", "Showing pictures", "Playing sound", "Connecting to Wi-Fi"],
    ["Which part of a computer displays images and text?", "Monitor", "Microphone", "Router", "Keyboard"],
    ["What does USB commonly help you do?", "Connect devices and transfer data", "Browse websites", "Edit photos", "Make phone calls"],
    ["Which of these is an example of a strong password?", "A long mix of words and characters", "password123", "12345678", "your first name"],
    ["What is an app?", "A program made to perform tasks", "A computer cable", "A type of battery", "A website address"],
    ["Which company makes the iPhone?", "Apple", "Samsung", "Microsoft", "Nintendo"],
    ["What does AI stand for?", "Artificial Intelligence", "Automatic Internet", "Applied Information", "Advanced Input"],
    ["Which device is designed to share internet with nearby devices?", "Router", "Monitor", "Keyboard", "Webcam"],
    ["What is cloud storage used for?", "Saving files on internet-connected servers", "Cooling a computer", "Making a screen brighter", "Cleaning a keyboard"],
    ["Which of these is an operating system?", "Linux", "YouTube", "Bluetooth", "USB"],
    ["What does a printer do?", "Produces a paper copy of digital content", "Records sound", "Stores websites", "Connects to Wi-Fi"],
    ["What is a pixel?", "A tiny part of a digital image or screen", "A computer virus", "A kind of keyboard", "A web browser"],
    ["Which one is used for video calls?", "Webcam", "Flash drive", "Printer", "Game controller"],
    ["What should you do with a suspicious link in a message?", "Avoid clicking it", "Send it to everyone", "Enter your password", "Download everything it offers"]
];

const questionsPerRound = 10;
const secondsPerQuestion = 20;
const secondsToReadAnswer = 4;

const category = document.getElementById("category");
const questionText = document.getElementById("question");
const answers = document.getElementById("answers");
const result = document.getElementById("result");
const nextButton = document.getElementById("nextButton");
const progress = document.getElementById("score");
const menu = document.querySelector(".menu");

category.textContent = "Computers and Technology Quiz";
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
    roundQuestions = shuffle(questions).slice(0, questionsPerRound);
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

    shuffle(question.slice(1)).forEach(function (choice) {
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