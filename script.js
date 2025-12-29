const quizQuestions = [
  {
    id: 1,
    question: "What is the capital of India?",
    options: [
      { text: "Mumbai", isCorrect: false },
      { text: "Delhi", isCorrect: true },
      { text: "Kolkata", isCorrect: false },
      { text: "Chennai", isCorrect: false }
    ]
  },
  {
    id: 2,
    question: "Which language is used for web development?",
    options: [
      { text: "Python", isCorrect: false },
      { text: "HTML", isCorrect: true },
      { text: "C++", isCorrect: false },
      { text: "Java", isCorrect: false }
    ]
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      { text: "Computer Style Sheet", isCorrect: false },
      { text: "Creative Style System", isCorrect: false },
      { text: "Cascading Style Sheets", isCorrect: true },
      { text: "Colorful Style Sheets", isCorrect: false }
    ]
  },
  {
    id: 4,
    question: "Which company developed JavaScript?",
    options: [
      { text: "Google", isCorrect: false },
      { text: "Microsoft", isCorrect: false },
      { text: "Netscape", isCorrect: true },
      { text: "Apple", isCorrect: false }
    ]
  },
  {
    id: 5,
    question: "Which symbol is used for comments in JavaScript?",
    options: [
      { text: "//", isCorrect: true },
      { text: "##", isCorrect: false },
      { text: "<!-- -->", isCorrect: false },
      { text: "**", isCorrect: false }
    ]
  },
  {
    id: 6,
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: [
      { text: "int", isCorrect: false },
      { text: "var", isCorrect: true },
      { text: "string", isCorrect: false },
      { text: "float", isCorrect: false }
    ]
  },
  {
    id: 7,
    question: "Which method is used to print output in console?",
    options: [
      { text: "console.print()", isCorrect: false },
      { text: "print()", isCorrect: false },
      { text: "console.log()", isCorrect: true },
      { text: "log.console()", isCorrect: false }
    ]
  },
  {
    id: 8,
    question: "Which HTML tag is used to create a hyperlink?",
    options: [
      { text: "<link>", isCorrect: false },
      { text: "<a>", isCorrect: true },
      { text: "<href>", isCorrect: false },
      { text: "<url>", isCorrect: false }
    ]
  },
  {
    id: 9,
    question: "Which operator is used for strict equality in JavaScript?",
    options: [
      { text: "==", isCorrect: false },
      { text: "=", isCorrect: false },
      { text: "===", isCorrect: true },
      { text: "!=", isCorrect: false }
    ]
  },
  {
    id: 10,
    question: "React is mainly used for?",
    options: [
      { text: "Database", isCorrect: false },
      { text: "Styling", isCorrect: false },
      { text: "Building UI", isCorrect: true },
      { text: "Server Management", isCorrect: false }
    ]
  }
];
const questionElement = document.getElementById("question");
const answerBtn = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = quizQuestions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;

  currentQuestion.options.forEach(option => {
    const button = document.createElement("button");
    button.innerHTML = option.text;
    button.classList.add("btn");
    answerBtn.appendChild(button);

    if (option.isCorrect) {
      button.dataset.correct = "true";
    }

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  while (answerBtn.firstChild) {
    answerBtn.removeChild(answerBtn.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerBtn.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextBtn.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${quizQuestions.length}`;
  nextBtn.innerHTML = "Play Again";
  nextBtn.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizQuestions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex < quizQuestions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
