const questions = [
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HotMail", "How To Make Lasagna"],
    answer: "HyperText Markup Language"
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "22"],
    answer: "4"
  },
  {
    question: "What language runs in a web browser?",
    options: ["Java", "C", "JavaScript"],
    answer: "JavaScript"
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const current = questions[currentIndex];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";

  current.options.forEach(option => {
    const li = document.createElement("li");
    li.textContent = option;
    li.addEventListener("click", () => selectAnswer(option));
    optionsEl.appendChild(li);
  });

  feedbackEl.textContent = "";
  nextBtn.style.display = "none";
}

function selectAnswer(selected) {
  const correct = questions[currentIndex].answer;
  if (selected === correct) {
    feedbackEl.textContent = "✅ Correct!";
    score++;
  } else {
    feedbackEl.textContent = `❌ Wrong! Correct answer: ${correct}`;
  }
  nextBtn.style.display = "inline";
  updateScore();
}

function updateScore() {
  scoreEl.textContent = `Score: ${score} / ${questions.length}`;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    questionEl.textContent = "🎉 Quiz Completed!";
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "";
    nextBtn.style.display = "none";
  }
});

loadQuestion();