const display = document.querySelector(".display");
const glitterContainer = document.getElementById("glitter-container");
const sound = new Audio("https://cdn.pixabay.com/download/audio/2021/08/04/audio_6b31e4f35e.mp3?filename=button-press-38129.mp3");

function playSound() {
  sound.currentTime = 0;
  sound.play();
}

// Função para soltar corações ❤️
function spawnHeart(x, y) {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = x + "px";
  heart.style.top = y + "px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1500);
}

// Função para soltar glitter ✨
function spawnGlitter(x, y) {
  for (let i = 0; i < 6; i++) {
    const spark = document.createElement("div");
    spark.classList.add("spark");
    spark.style.left = x + "px";
    spark.style.top = y + "px";
    glitterContainer.appendChild(spark);

    setTimeout(() => spark.remove(), 1000);
  }
}

function addOperator(op, event) {
  playSound();
  display.value += op;

  if (event) {
    const rect = event.target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;
    spawnHeart(x, y);
    spawnGlitter(x, y);
  }
}

function clearDisplay(event) {
  playSound();
  display.value = "";

  if (event) {
    const rect = event.target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;
    spawnHeart(x, y);
    spawnGlitter(x, y);
  }
}

function calculateResult(event) {
  playSound();
  try {
    if (display.value === "") {
      display.value = "0";
      return;
    }
    let resultado = eval(display.value);
    if (resultado === Infinity || resultado === -Infinity) {
      display.value = "Erro!";
    } else {
      display.value = resultado;
    }
  } catch {
    display.value = "Erro!";
  }

  if (event) {
    const rect = event.target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;
    spawnHeart(x, y);
    spawnGlitter(x, y);
  }
}
