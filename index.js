// Quiz questions (Array of Objects)
const quizData = [
    {
        question: " Who developed the C language?",
        options: [" James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"],
        answer: 1
    },
    { 
        question: "Which of the following is a valid C keyword?",
        options: ["Function", "Define", "int","main"],
        answer: 2
    },
    {
        question: " Which symbol is used to end a statement in C?",
        options: [
            ":",
            " .",
            ";",
            "None"
        ],
        answer: 2
    },
    {
        question: " Which of the following is not a valid C data type?",
        options: [
            "float",
            "int",
            "boolean",
            "char"
        ],
        answer: 2
    
    },
    {
        question: " Which of the following is used to declare a constant in C?",
        options: [
            "#define",
            "const",
            "Both A and B",
            "None of the above"
        ],
        answer: 2
    },
    {
        question: " Which of the following operators is used for logical AND in C?",
        options: [
            "&",
            "&&",
            "|",
            "||"
        ],
        answer: 1
    },

];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timer;

// DOM Elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");

// Load Question
function loadQuestion() {
    clearInterval(timer);
    timeLeft = 15;
    startTimer();

    const q = quizData[currentQuestion];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => checkAnswer(index);
        optionsEl.appendChild(btn);
    });
}

// Check Answer
function checkAnswer(selected) {
    if (selected === quizData[currentQuestion].answer) {
        score++;
        scoreEl.innerText = "Score: " + score;
    }
    nextQuestion();
}

// Timer
function startTimer() {
    timerEl.innerText = "Time: " + timeLeft + "s";
    timer = setInterval(() => {
        timeLeft--;
        timerEl.innerText = "Time: " + timeLeft + "s";

        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

// Next Question
function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// Previous Question
document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

// Result Screen
function showResult() {
    clearInterval(timer);
    questionEl.innerText = "Quiz Finished!";
    optionsEl.innerHTML = `<h3>Your Score: ${score}/${quizData.length}</h3>`;
    document.querySelector(".buttons").style.display = "none";
}

// Next button
document.getElementById("nextBtn").addEventListener("click", nextQuestion);

// Start Quiz
loadQuestion();