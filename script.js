const screens = {
  loader: document.getElementById("loader"),
  start: document.getElementById("start"),
  game: document.getElementById("game"),
  result: document.getElementById("result")
};

const gameArea = document.getElementById("game-area");
const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const resultTitle = document.getElementById("result-title");
const resultMsg = document.getElementById("result-msg");

let time = 15;
let score = 0;
let timer;
let roseIndex;

setTimeout(() => {
  screens.loader.classList.remove("active");
  screens.start.classList.add("active");
}, 2000);

function startGame() {
  switchScreen("game");
  time = 15;
  score = 0;
  timeEl.textContent = time;
  scoreEl.textContent = score;
  startTimer();
  spawnBoxes();
}

function startTimer() {
  timer = setInterval(() => {
    time--;
    timeEl.textContent = time;
    if (time <= 0) endGame(false);
  }, 1000);
}

function spawnBoxes() {
  gameArea.innerHTML = "";
  const total = 10;
  roseIndex = Math.floor(Math.random() * total);

  for (let i = 0; i < total; i++) {
    const box = document.createElement("div");
    box.className = "box";
    box.style.left = Math.random() * 90 + "%";
    box.style.top = Math.random() * 80 + "%";

    box.innerHTML = i === roseIndex ? "🌹" : "🌸";

    box.onclick = () => {
      if (i === roseIndex) {
        score++;
        scoreEl.textContent = score;
        spawnBoxes();
      } else {
        box.classList.add("wrong");
      }
    };

    gameArea.appendChild(box);
  }
}

function endGame() {
  clearInterval(timer);
  switchScreen("result");

  const rose = document.getElementById("rose-animation");
  rose.style.opacity = "0";

  setTimeout(() => {
    rose.style.opacity = "1";
  }, 300);

  if (score > 0) {
    resultTitle.textContent = "You found the rose 🌹💖";
    resultMsg.textContent = "Happy Rose Day! This rose is just for you.";
  } else {
    resultTitle.textContent = "Time's up 🌸";
    resultMsg.textContent = "Try again, the rose is waiting.";
  }
}


function restart() {
  switchScreen("start");
}

function switchScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}
