let lives = 10;
let answer = "";
let displayWord = [];

// Fetch questions from API
async function loadQuestion() {
  try {
    const res = await fetch("http://codeapi.net.cws18.my-hosting-panel.com/hangman.php");
    const data = await res.json();

    // Pick random question
    const random = data[Math.floor(Math.random() * data.length)];

    // ✅ Show the question (clue)
    document.getElementById("question").innerText = random.Question;

    // Store the answer
    answer = random.Answer.toLowerCase();

    // Create underscores for the answer
    displayWord = Array(answer.length).fill("_");
    document.getElementById("word").innerText = displayWord.join(" ");

    // Reset lives
    lives = 10;
    document.getElementById("status").innerText = "Lives left: " + lives;

  } catch (error) {
    document.getElementById("question").innerText = "⚠️ Failed to load question from API.";
    console.error("API error:", error);
  }
}

// Create alphabet buttons
function createLetters() {
  const lettersDiv = document.getElementById("letters");
  lettersDiv.innerHTML = ""; // clear in case of restart
  for (let i = 97; i <= 122; i++) {
    let char = String.fromCharCode(i);
    let btn = document.createElement("button");
    btn.innerText = char;
    btn.onclick = () => guessLetter(char, btn);
    lettersDiv.appendChild(btn);
  }
}

// Guessing logic
function guessLetter(char, btn) {
  btn.disabled = true;
  if (answer.includes(char)) {
    // reveal all positions
    for (let i = 0; i < answer.length; i++) {
      if (answer[i] === char) {
        displayWord[i] = char;
      }
    }
    document.getElementById("word").innerText = displayWord.join(" ");
  } else {
    lives--;
  }

  // Update status
  if (displayWord.join("") === answer) {
    document.getElementById("status").innerText = "🎉 You Won!";
    disableAll();
  } else if (lives <= 0) {
    document.getElementById("status").innerText = "💀 Game Over! The word was: " + answer;
    disableAll();
  } else {
    document.getElementById("status").innerText = "Lives left: " + lives;
  }
}

// Disable all buttons
function disableAll() {
  document.querySelectorAll(".letters button").forEach(btn => btn.disabled = true);
}

// Init game
createLetters();
loadQuestion();
