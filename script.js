/* =========================
   ELEMENTS
========================= */
const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const taunt = document.getElementById("taunt");
const music = document.getElementById("bg-music");

const modal = document.getElementById("modal");
const modalClose = document.getElementById("modal-close");

const loveBg = document.getElementById("love-bg");

/* =========================
   STATE
========================= */
let hoverCount = 0;
const isMobile = window.innerWidth < 600;

/* =========================
   FLOATING LOVE BACKGROUND
========================= */
const loveEmojis = ["❤️", "💖", "💕", "💘", "💞"];

function createLove() {
  const love = document.createElement("div");
  love.className = "love";
  love.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];

  love.style.left = Math.random() * 100 + "vw";
  love.style.fontSize = Math.random() * 16 + 16 + "px";
  love.style.animationDuration = Math.random() * 6 + 6 + "s";

  loveBg.appendChild(love);

  setTimeout(() => {
    love.remove();
  }, 12000);
}

// Gentle background love
setInterval(createLove, isMobile ? 1400 : 800);

/* =========================
   NO BUTTON ESCAPE LOGIC
========================= */
function handleNoEscape() {
  hoverCount++;

  const x = Math.random() * 800 - 400;
  const y = Math.random() * 600 - 300;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  taunt.textContent = "WHY ARE YOU LIKE THIS 😭";

  // 📱 Mobile vibration
  if (navigator.vibrate) {
    navigator.vibrate(60);
  }

  // Show modal after 10 attempts
  if (hoverCount === 5) {
    modal.classList.remove("hidden");
  }
}

noBtn.addEventListener("mouseover", handleNoEscape);
noBtn.addEventListener("touchstart", handleNoEscape);

/* =========================
   MODAL CLOSE
========================= */
modalClose.addEventListener("click", () => {
  modal.classList.add("hidden");
});

/* =========================
   YES CLICK → LOVE EXPLOSION
========================= */
yesBtn.addEventListener("click", () => {
  if (music && music.paused) {
    music.play();
  }

  // Darken background
  document.body.classList.add("fade");

  // Increase love density
  setInterval(createLove, 300);

  // Replace content
  document.querySelector(".container").innerHTML = `
    <h1 style="font-family: Playfair Display; font-size: 2.4rem;">
      She said YES 💖
    </h1>
    <p style="margin-top: 1rem;">
      Okay wow… I’m the luckiest 😌
    </p>
  `;

  launchEffects();
});

/* =========================
   CONFETTI + HEARTS
========================= */
function launchEffects() {
  const effects = document.createElement("div");
  effects.className = "effects";
  document.body.appendChild(effects);

  const confettiCount = isMobile ? 70 : 120;
  const heartCount = isMobile ? 20 : 30;

  // Confetti
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
    confetti.style.setProperty("--hue", Math.random() * 360);
    effects.appendChild(confetti);
  }

  // Hearts
  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    effects.appendChild(heart);
  }
}
