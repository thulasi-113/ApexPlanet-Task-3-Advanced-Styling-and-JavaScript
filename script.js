const questions = [
  {
    question: "Which HTML tag is used to include JavaScript in a page?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    answer: "<script>"
  },
  {
    question: "Which CSS property controls the text size?",
    options: ["font-size", "text-style", "text-size", "font-style"],
    answer: "font-size"
  },
  {
    question: "What does React primarily use to build UI?",
    options: ["Templates", "Components", "Classes", "Functions only"],
    answer: "Components"
  },
  {
    question: "Which HTTP method is typically used to create data?",
    options: ["GET", "POST", "DELETE", "PUT"],
    answer: "POST"
  },
  {
    question: "Which tool is used for version control?",
    options: ["Git", "Docker", "Node.js", "React"],
    answer: "Git"
  }
];

let currentQuestion = 0;

function loadQuestion() {
  const questionElement = document.getElementById("question");
  const optionsElement = document.getElementById("options");
  const q = questions[currentQuestion];

  questionElement.textContent = q.question;
  optionsElement.innerHTML = "";

  q.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.onclick = () => {
      if (option === q.answer) {
        button.style.backgroundColor = "#66bb6a";
      } else {
        button.style.backgroundColor = "#ef5350";
      }
    };
    optionsElement.appendChild(button);
  });
}

function nextQuestion() {
  currentQuestion = (currentQuestion + 1) % questions.length;
  loadQuestion();
}

async function getJoke() {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  const joke = `${data.setup} 🤔 ${data.punchline}`;
  document.getElementById("joke").textContent = joke;
}

window.onload = loadQuestion;
