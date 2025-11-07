let currentUser = {};
let selectedQuestions = [];

const questionsBank = [
  { q: "What is 2 + 2?", options: ["3", "4", "5"], answer: "4" },
  { q: "What is 10 - 3?", options: ["7", "6", "8"], answer: "7" },
  { q: "What is 5 × 3?", options: ["15", "10", "20"], answer: "15" },
  { q: "What is 12 ÷ 4?", options: ["2", "3", "4"], answer: "3" },
  { q: "Which number is even?", options: ["9", "14", "21"], answer: "14" },
];

function register() {
  try {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = parseInt(document.getElementById("age").value);

    if (!name || !email || !age) throw "All fields are required!";
    if (age < 12) throw "⚠ You must be at least 12 years old to register.";

    currentUser = { name, email, age };

    document.getElementById("registration").style.display = "none";
    document.getElementById("quizSection").style.display = "block";

    selectedQuestions = questionsBank.sort(() => 0.5 - Math.random()).slice(0, 5);
    const quizForm = document.getElementById("quizForm");
    quizForm.innerHTML = "";

    selectedQuestions.forEach((q, idx) => {
      let div = document.createElement("div");
      div.className = "question";
      div.style.animationDelay = `${idx * 0.2}s`;
      div.innerHTML = `<p>${idx + 1}. ${q.q}</p>`;

      q.options.forEach(opt => {
        div.innerHTML += `
          <label>
            <input type="radio" name="q${idx}" value="${opt}"> ${opt}
          </label><br>
        `;
      });

      quizForm.appendChild(div);
    });

  } catch (err) {
    document.getElementById("regError").innerText = err;
  }
}

function submitQuiz() {
  let answers = [];
  for (let i = 0; i < selectedQuestions.length; i++) {
    let chosen = document.querySelector(`input[name="q${i}"]:checked`);
    answers.push(chosen ? chosen.value : null);
  }

  document.getElementById("loading").style.display = "block";

  new Promise((resolve) => {
    setTimeout(() => {
      let score = 0;
      for (let i = 0; i < selectedQuestions.length; i++) {
        if (answers[i] === selectedQuestions[i].answer) score++;
      }

      let percentage = (score / selectedQuestions.length) * 100;
      let grade = "D";
      if (percentage >= 80) grade = "A";
      else if (percentage >= 60) grade = "B";
      else if (percentage >= 40) grade = "C";

      let resultData = {
        ...currentUser,
        score,
        percentage: percentage.toFixed(2) + "%",
        grade,
        timestamp: new Date().toLocaleString()
      };

      resolve(resultData);
    }, 2500);
  }).then(resultData => {
    document.getElementById("quizSection").style.display = "none";
    document.getElementById("loading").style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("summary").innerText = `
 Score: ${resultData.score}/${selectedQuestions.length}
 Percentage: ${resultData.percentage}
 Grade: ${resultData.grade}
 Time: ${resultData.timestamp}
`;

    document.getElementById("jsonOutput").textContent = JSON.stringify(resultData, null, 2);
  }).catch(err => {
    alert("Something went wrong: " + err);
  });
}
