// === 1. СТАРТОВЫЙ ЭКРАН + ПЕРЕХОД В ПОЛНЫЙ ЭКРАН + ЗАПУСК ПЕЧАТИ ===
const titleText = "Малышка, я тебя хочу ьтаволицоп";
const typeEl = document.getElementById("type-text");
let charIdx = 0;

function typeTitle() {
    if (charIdx < titleText.length) {
        const currentChar = titleText.charAt(charIdx);
        typeEl.textContent += currentChar;
        charIdx++;

        let delay = 145 + Math.random() * 55;
        if (currentChar === ",") {
            delay = 650;
        }
        setTimeout(typeTitle, delay);
    }
}

const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const mainStage = document.getElementById("main-stage");

if (startBtn && startScreen) {
    startBtn.addEventListener("click", (e) => {
        e.stopPropagation();

        const elem = document.documentElement;
        if (!document.fullscreenElement) {
            if (elem.requestFullscreen) {
                elem.requestFullscreen().catch(() => {});
            } else if (elem.webkitRequestFullscreen) {
                elem.webkitRequestFullscreen();
            }
        }

        startScreen.classList.add("fade-out");
        setTimeout(() => {
            startScreen.classList.add("hidden");
            if (mainStage) mainStage.classList.remove("hidden");

            for (let i = 0; i < 30; i++) {
                createHeart(window.innerWidth / 2, window.innerHeight / 2, true);
            }
            typeTitle();
        }, 500);
    });
} else {
    if (mainStage) mainStage.classList.remove("hidden");
    setTimeout(typeTitle, 600);
}

// === 2. ТОЧНЫЙ ТАЙМЕР С 1 НОЯБРЯ 2026 ===
const startDate = new Date("2026-11-01T00:00:00");

function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    if (diff < 0) return;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById("d").textContent = String(d).padStart(2, "0");
    document.getElementById("h").textContent = String(h).padStart(2, "0");
    document.getElementById("m").textContent = String(m).padStart(2, "0");
    document.getElementById("s").textContent = String(s).padStart(2, "0");
}
setInterval(updateTimer, 1000);
updateTimer();

// === 3. КОСМИЧЕСКИЙ ФОН: ЗВЁЗДЫ, КОМЕТЫ И СЕРДЕЧКИ ===
const canvas = document.getElementById("space-canvas");
const ctx = canvas.getContext("2d");

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

const stars = Array.from({ length: 110 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.3,
    alpha: Math.random(),
    speed: Math.random() * 0.015 + 0.004
}));

const shootingStars = [];
function spawnShootingStar() {
    shootingStars.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * height * 0.35,
        len: Math.random() * 90 + 60,
        speed: Math.random() * 9 + 7,
        alpha: 1
    });
}
setInterval(() => {
    if (Math.random() < 0.7) spawnShootingStar();
}, 3200);

const hearts = [];
function createHeart(x, y, burst = false) {
    hearts.push({
        x: x ?? Math.random() * width,
        y: y ?? height + 20,
        size: burst ? Math.random() * 14 + 10 : Math.random() * 9 + 6,
        vx: burst ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 0.6,
        vy: burst ? (Math.random() - 0.85) * 9 : -(Math.random() * 1.1 + 0.4),
        alpha: burst ? 1 : 0.65,
        decay: burst ? 0.016 : 0.0018,
        color: Math.random() > 0.5 ? "#ff2e74" : "#ff85ab"
    });
}

for (let i = 0; i < 22; i++) {
    createHeart(Math.random() * width, Math.random() * height, false);
}

function drawHeartShape(x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = Math.max(alpha, 0);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    const top = size * 0.3;
    ctx.moveTo(x, y + top);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + top);
    ctx.bezierCurveTo(x - size / 2, y + (size + top) / 2, x, y + (size + top) / 1.4, x, y + size);
    ctx.bezierCurveTo(x, y + (size + top) / 1.4, x + size / 2, y + (size + top) / 2, x + size / 2, y + top);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + top);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function renderLoop() {
    ctx.clearRect(0, 0, width, height);

    for (let st of stars) {
        st.alpha += st.speed;
        if (st.alpha >= 1 || st.alpha <= 0.15) st.speed = -st.speed;
        ctx.fillStyle = `rgba(255, 255, 255, ${st.alpha})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        const grad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.len, ss.y - ss.len * 0.6);
        grad.addColorStop(0, `rgba(255, 220, 235, ${ss.alpha})`);
        grad.addColorStop(1, "rgba(255, 220, 235, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.len, ss.y - ss.len * 0.6);
        ctx.stroke();

        ss.x += ss.speed;
        ss.y += ss.speed * 0.6;
        ss.alpha -= 0.018;
        if (ss.alpha <= 0) shootingStars.splice(i, 1);
    }

    if (hearts.length < 28 && Math.random() < 0.18) {
        createHeart();
    }

    for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        h.x += h.vx;
        h.y += h.vy;
        h.alpha -= h.decay;
        drawHeartShape(h.x, h.y, h.size, h.color, h.alpha);

        if (h.alpha <= 0 || h.y < -30) {
            hearts.splice(i, 1);
        }
    }

    requestAnimationFrame(renderLoop);
}
renderLoop();

// === 4. САЛЮТ ИЗ СЕРДЕЧЕК ===
const loveBtn = document.getElementById("love-btn");

loveBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const rect = loveBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 34; i++) createHeart(cx, cy, true);
});

document.addEventListener("click", (e) => {
    if (e.target.closest("button") || e.target.closest(".voice-card") || e.target.closest(".letter-modal")) return;
    for (let i = 0; i < 10; i++) createHeart(e.clientX, e.clientY, true);
});

// === 5. МОДАЛЬНОЕ ОКНО ПИСЬМА ===
const modal = document.getElementById("modal");
document.getElementById("letter-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    modal.classList.remove("hidden");
});
document.getElementById("close-modal").addEventListener("click", () => {
    modal.classList.add("hidden");
});
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
});
