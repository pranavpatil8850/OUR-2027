// ALL WEBSITE PAGES
const pages = [
  "welcome",
  "surprise",
  "celebration",
  "memories",
  "letter",
  "promises",
];

// BACKGROUND MUSIC
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

function updateMusicButton() {
  if (backgroundMusic.paused) {
    musicToggle.textContent = "🔇 Music Off";
    musicToggle.setAttribute("aria-label", "Turn music on");
  } else {
    musicToggle.textContent = "🔊 Music On";
    musicToggle.setAttribute("aria-label", "Turn music off");
  }
}

async function playMusic() {
  try {
    await backgroundMusic.play();
    updateMusicButton();
  } catch (error) {
    updateMusicButton();
    console.log("Music could not start. Please check music.mp3.");
  }
}

musicToggle.addEventListener("click", () => {
  if (backgroundMusic.paused) {
    playMusic();
  } else {
    backgroundMusic.pause();
    updateMusicButton();
  }
});

backgroundMusic.addEventListener("play", updateMusicButton);
backgroundMusic.addEventListener("pause", updateMusicButton);
backgroundMusic.addEventListener("ended", updateMusicButton);

// CHANGE PAGE
function showPage(pageId) {
  pages.forEach((id) => {
    document.getElementById(id).classList.add("hidden");
  });

  document.getElementById(pageId).classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// SCREEN 1: YES BUTTON
document.getElementById("yesBtn").addEventListener("click", () => {
  showPage("surprise");

  // Start music after the user's first interaction
  playMusic();
});

// SCREEN 1: NO BUTTON
document.getElementById("noBtn").addEventListener("click", () => {
  document.getElementById("message").textContent =
    "Hehehe! 😂 You have no other option, Tanu Darling! ❤️";

  document.getElementById("noBtn").style.display = "none";
});

// SCREEN 3: CELEBRATE BUTTON
document.getElementById("fireworksBtn").addEventListener("click", () => {
  showPage("celebration");
  startFireworks();
});

// SCREEN 4: MEMORIES BUTTON
document.getElementById("exploreBtn").addEventListener("click", () => {
  showPage("memories");
});

// SCREEN 5: LETTER BUTTON
document.getElementById("letterBtn").addEventListener("click", () => {
  showPage("letter");
});

// SCREEN 6: PROMISES BUTTON
document.getElementById("promisesBtn").addEventListener("click", () => {
  showPage("promises");
});

// REAL FIREWORKS ANIMATION

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let fireworksStarted = false;
let particles = [];
let rockets = [];
let animationFrame = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createRocket() {
  rockets.push({
    x: Math.random() * window.innerWidth,
    y: window.innerHeight,
    targetY: 80 + Math.random() * window.innerHeight * 0.45,
    speed: 5 + Math.random() * 3,
    color: `hsl(${Math.random() * 360}, 100%, 65%)`,
  });
}

function explode(x, y, color) {
  const count = 65 + Math.floor(Math.random() * 35);

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      radius: Math.random() * 3 + 1,
      color: color,
      gravity: 0.045,
    });
  }
}

function animateFireworks() {
  if (!fireworksStarted) return;

  ctx.fillStyle = "rgba(16, 5, 21, 0.18)";
  ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

  // Launch rockets
  if (Math.random() < 0.055) {
    createRocket();
  }

  // Update rockets
  for (let i = rockets.length - 1; i >= 0; i--) {
    const rocket = rockets[i];

    rocket.y -= rocket.speed;

    ctx.beginPath();
    ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = rocket.color;
    ctx.fill();

    if (rocket.y <= rocket.targetY) {
      explode(rocket.x, rocket.y, rocket.color);
      rockets.splice(i, 1);
    }
  }

  // Update explosion particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const particle = particles[i];

    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += particle.gravity;
    particle.alpha -= 0.012;

    ctx.globalAlpha = Math.max(0, particle.alpha);

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);

    ctx.fillStyle = particle.color;
    ctx.fill();

    if (particle.alpha <= 0) {
      particles.splice(i, 1);
    }
  }

  ctx.globalAlpha = 1;

  animationFrame = requestAnimationFrame(animateFireworks);
}

function startFireworks() {
  if (fireworksStarted) return;

  fireworksStarted = true;

  resizeCanvas();

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  // Initial fireworks burst
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      if (!fireworksStarted) return;

      explode(
        Math.random() * window.innerWidth,
        100 + Math.random() * window.innerHeight * 0.4,
        `hsl(${Math.random() * 360}, 100%, 65%)`,
      );
    }, i * 350);
  }

  animateFireworks();
}
