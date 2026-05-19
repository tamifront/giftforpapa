const targetText = "С ДНЕМ РОЖДЕНИЯ ПАПА!";
let index = 0;
let collected = "";

/* =======================
   ЭЛЕМЕНТЫ
======================= */
const player = document.getElementById("player");
const message = document.getElementById("message");
const finalScreen = document.getElementById("final");

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

/* =======================
   УПРАВЛЕНИЕ
======================= */
let mouseX = window.innerWidth / 2;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
});

function animatePlayer() {
  let current = player.offsetLeft;
  current += (mouseX - current) * 0.15;
  player.style.left = current + "px";
  requestAnimationFrame(animatePlayer);
}
animatePlayer();

/* =======================
   ИГРА
======================= */
spawnLetter();

function spawnLetter() {
  if (index >= targetText.length) {
    winGame();
    return;
  }

  const char = targetText[index];

  if (char === " ") {
    collected += " ";
    message.innerText = collected;
    index++;
    spawnLetter();
    return;
  }

  createLetter(char);
}

function createLetter(char) {
  const letter = document.createElement("div");
  letter.className = "letter";
  letter.innerText = char;

  let x = Math.random() * (window.innerWidth - 50);
  let y = -50;
  let speed = 3;

  letter.style.left = x + "px";
  letter.style.top = y + "px";

  document.getElementById("game").appendChild(letter);

  const fall = setInterval(() => {
    y += speed;
    letter.style.top = y + "px";

    const p = player.getBoundingClientRect();
    const l = letter.getBoundingClientRect();

    if (
      l.bottom > p.top &&
      l.left < p.right &&
      l.right > p.left
    ) {
      collected += char;
      message.innerText = collected;

      letter.remove();
      clearInterval(fall);

      index++;
      setTimeout(spawnLetter, 150);
    }

    if (y > window.innerHeight) {
      letter.remove();
      clearInterval(fall);
      setTimeout(() => createLetter(char), 200);
    }
  }, 16);
}

/* =======================
   ЯРКИЙ САЛЮТ (ОПТИМАЛЬНЫЙ)
======================= */
const colors = [
  "#ff0033",
  "#00eaff",
  "#00ff9d",
  "#ffe600",
  "#c300ff",
  "#ff6a00",
  "#ffffff"
];

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height / 2;

  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 60; i++) {
    particles.push({
      x,
      y,
      dx: (Math.random() - 0.5) * 6,
      dy: (Math.random() - 0.5) * 6,
      life: 80,
      color
    });
  }
}

function updateFireworks() {
  // ✨ эффект шлейфа (делает ярче)
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += p.dx;
    p.y += p.dy;
    p.life--;

    // 🌈 glow
    ctx.shadowBlur = 20;
    ctx.shadowColor = p.color;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 3.5, 3.5);

    // ⚡ белое ядро
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(p.x + 1, p.y + 1, 1.5, 1.5);

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  });

  // ограничение (чтобы не лагало)
  if (particles.length > 500) {
    particles.splice(0, particles.length - 500);
  }

  requestAnimationFrame(updateFireworks);
}

/* =======================
   ПОБЕДА
======================= */
function winGame() {
  finalScreen.style.display = "flex";
  document.body.classList.add("dark");

  setInterval(createFirework, 600);
  updateFireworks();
}