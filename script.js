const questions = [
  {
    question: "Which language structures a webpage?",
    options: ["CSS", "HTML", "JavaScript"],
    answer: "HTML",
  },
  {
    question: "Which language is mainly used to style a webpage?",
    options: ["CSS", "SQL", "Python"],
    answer: "CSS",
  },
  {
    question: "Which method selects the first matching CSS selector?",
    options: ["getAll()", "querySelector()", "pickElement()"],
    answer: "querySelector()",
  },
  {
    question: "Which keyword declares a variable that can be reassigned?",
    options: ["const", "let", "fixed"],
    answer: "let",
  },
  {
    question: "Which event commonly runs when a button is activated?",
    options: ["click", "paint", "style"],
    answer: "click",
  },
];

const progress = document.querySelector("#progress");
const questionText = document.querySelector("#question");
const answersBox = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next");
const restartButton = document.querySelector("#restart");

let questionIndex = 0;
let score = 0;
let answered = false;

function showQuestion() {
  answered = false;
  feedback.textContent = "";
  nextButton.disabled = true;
  const current = questions[questionIndex];
  progress.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  questionText.textContent = current.question;
  answersBox.textContent = "";

  current.options.forEach(function (option) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", function () {
      chooseAnswer(button, option);
    });
    answersBox.append(button);
  });
}

function chooseAnswer(selectedButton, selectedOption) {
  if (answered) return;
  answered = true;

  const correctAnswer = questions[questionIndex].answer;
  if (selectedOption === correctAnswer) {
    score += 1;
    feedback.textContent = "Correct answer!";
  } else {
    feedback.textContent = `Not quite. The correct answer is ${correctAnswer}.`;
  }

  answersBox.querySelectorAll("button").forEach(function (button) {
    button.disabled = true;
    if (button === selectedButton) button.classList.add("selected");
  });
  nextButton.disabled = false;
}

nextButton.addEventListener("click", function () {
  questionIndex += 1;
  if (questionIndex < questions.length) {
    showQuestion();
  } else {
    progress.textContent = "Quiz complete";
    questionText.textContent = `Your score: ${score} out of ${questions.length}`;
    answersBox.textContent = "";
    feedback.textContent = "Well done for completing the quiz.";
    nextButton.hidden = true;
    restartButton.hidden = false;
  }
});

restartButton.addEventListener("click", function () {
  questionIndex = 0;
  score = 0;
  nextButton.hidden = false;
  restartButton.hidden = true;
  showQuestion();
});

showQuestion();
