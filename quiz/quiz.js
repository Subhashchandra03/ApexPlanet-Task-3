const quizData = [
  { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style System", "Creative Style Syntax"], correct: 0 },
  { question: "Which keyword declares a variable in JavaScript?", options: ["var", "let", "All of these"], correct: 2 },
  { question: "Which tag is used to include JavaScript?", options: ["<link>", "<script>", "<js>"], correct: 1 }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const q = quizData[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => selectOption(i);
    optionsEl.appendChild(btn);
  });
}

function selectOption(i) {
  if (i === quizData[current].correct) score++;
  current++;
  if (current < quizData.length) loadQuestion();
  else showScore();
}

function showScore() {
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
}

loadQuestion();
