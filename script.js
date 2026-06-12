const output = document.getElementById("output");

const terminal = document.getElementById("terminal");

const continueButton = document.getElementById("continueButton");

const finalScreen = document.getElementById("finalScreen");

const loveButton = document.getElementById("loveButton");

const loveMessage = document.getElementById("loveMessage");

const starsCanvas = document.getElementById("stars");

/* =========================
   CONTADOR
========================= */

const startDate = new Date("2022-06-08T00:00:00");

const now = new Date();

const diff = now - startDate;

const days = Math.floor(diff / (1000 * 60 * 60 * 24));

const hours = Math.floor(diff / (1000 * 60 * 60));

const minutes = Math.floor(diff / (1000 * 60));

const seconds = Math.floor(diff / 1000);

document.getElementById("relationshipTime").innerHTML = `
    ${days.toLocaleString()} dias 💙
    <br>
    ${hours.toLocaleString()} horas
    <br>
    ${minutes.toLocaleString()} minutos
    <br>
    ${seconds.toLocaleString()} segundos
    <br><br>
    E eu escolheria você novamente
    em cada um deles 💙
  `;

/* =========================
   TERMINAL
========================= */

const lines = [
  "> iniciar_namorada.exe",

  "",

  "Inicializando sistema...",

  "",

  "Carregando memórias...",

  "",

  "Buscando pessoa perfeita...",

  "",

  "Pessoa encontrada.",

  "",

  "Nome: Caroline Rogeri da Silva",

  "",

  "Compatibilidade: [████████████████████] 100%",

  "",

  `Tempo juntos: ${days} dias`,

  "",

  "Resultado da análise:",

  "",

  "Você continua sendo minha pessoa favorita 💙",

  "",

  "Deseja continuar este projeto?",
];

function createLine() {
  const div = document.createElement("div");
  div.className = "line";
  output.appendChild(div);

  return div;
}

function typeLine(element, text) {
  return new Promise((resolve) => {
    let i = 0;

    const interval = setInterval(() => {
      element.textContent += text[i] || "";

      i++;

      if (i > text.length) {
        clearInterval(interval);

        resolve();
      }
    }, 35);
  });
}

async function startTerminal() {
  for (const line of lines) {
    const div = createLine();

    await typeLine(div, line);

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  continueButton.style.display = "block";
}

startTerminal();

/* =========================
   TRANSIÇÃO
========================= */

continueButton.addEventListener("click", () => {
  continueButton.disabled = true;

  const line1 = createLine();
  line1.textContent = "> Projeto iniciado 💙";

  setTimeout(() => {
    const line2 = createLine();
    line2.textContent = "> Carregando futuro...";
  }, 700);

  setTimeout(() => {
    const line3 = createLine();
    line3.textContent = "> Abrindo amor_infinito.exe";
  }, 1400);

  setTimeout(() => {
    terminal.classList.add("power-off");

    const fade = setInterval(() => {
      clearInterval(fade);
    }, 100);
  }, 2500);

  setTimeout(() => {
    terminal.remove();

    finalScreen.style.display = "flex";

    starsCanvas.classList.add("show");
  }, 3500);
});

/* =========================
   CÉU ESTRELADO
========================= */

const ctx = starsCanvas.getContext("2d");

function resizeCanvas() {
  starsCanvas.width = window.innerWidth;

  starsCanvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const starCount = Math.min(days, 1500);

const stars = [];

for (let i = 0; i < starCount; i++) {
  stars.push({
    x: Math.random() * window.innerWidth,

    y: Math.random() * window.innerHeight,

    size: Math.random() * 2,

    alpha: Math.random(),
  });
}

function animateStars() {
  ctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);

  stars.forEach((star) => {
    star.alpha += (Math.random() - 0.5) * 0.03;

    if (star.alpha < 0.2) star.alpha = 0.2;

    if (star.alpha > 1) star.alpha = 1;

    ctx.beginPath();

    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;

    ctx.fill();
  });

  requestAnimationFrame(animateStars);
}

animateStars();

/* =========================
   TELA FINAL
========================= */

loveButton.addEventListener("click", () => {
  loveMessage.classList.remove("hidden");

  explodeHearts();
});

/* =========================
   CORAÇÕES
========================= */

function explodeHearts() {
  for (let i = 0; i < 50; i++) {
    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💙";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration = 3 + Math.random() * 3 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }
}
