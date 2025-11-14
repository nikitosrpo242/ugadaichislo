let secretNumber;
let firstGame = true; 

const message = document.getElementById("message");
const guessInput = document.getElementById("guess");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const progress = document.getElementById("progress");

function nextMagicNumber(prev) {
  return ((prev * 3 + 7) % 100) + 1;
}

function showMessage(text) {
  message.classList.remove("show");
  message.classList.add("hide");
  setTimeout(() => {
    message.textContent = text;
    message.classList.remove("hide");
    message.classList.add("show");
  }, 200);
}

function newGame() {
  if (firstGame) {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    firstGame = false;
  }

  progress.value = 0;
  guessInput.value = "";
  showMessage("Новая игра! Введите число.");
}

document.getElementById("checkBtn").addEventListener("click", function () {
  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 100) {
    showMessage("Введите число от 1 до 100!");
    return;
  }

  const diff = Math.abs(secretNumber - guess);
  progress.value = 100 - diff;

  if (guess < secretNumber) {
    showMessage("Загаданное число БОЛЬШЕ!");
  } else if (guess > secretNumber) {
    showMessage("Загаданное число МЕНЬШЕ!");
  } else {
    showMessage("🔥 Правильно! Ты угадал!");
    secretNumber = nextMagicNumber(secretNumber);
    progress.value = 0;
    return;
  }
});

document.getElementById("newGameBtn").addEventListener("click", newGame);

themeToggle.addEventListener("click", () => {
  if (body.classList.contains("dark")) {
    body.classList.replace("dark", "light");
    themeToggle.textContent = " Тёмная тема";
  } else {
    body.classList.replace("light", "dark");
    themeToggle.textContent = " Светлая тема";
  }
});

newGame();
