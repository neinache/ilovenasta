// === ПРЕМИУМ-КУРСОР: НЕОНОВЫЙ УКАЗАТЕЛЬ + ПЛАВНАЯ СВЕТОВАЯ ЛЕНТА ===
document.addEventListener("DOMContentLoaded", () => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const style = document.createElement("style");
    style.textContent = `
        * { cursor: none !important; }

        #cursor-canvas {
            position: fixed;
            inset: 0;
            z-index: 99998;
            pointer-events: none;
        }

        .neo-pointer {
            position: fixed;
            top: 0;
            left: 0;
            width: 22px;
            height: 22px;
            pointer-events: none;
            z-index: 99999;
            transform: translate(-3px, -3px);
            filter: drop-shadow(0 0 8px rgba(255, 46, 116, 0.9));
            transition: transform 0.12s ease;
        }

        .neo-pointer.active {
            transform: translate(-3px, -3px) scale(1.22);
            filter: drop-shadow(0 0 14px rgba(255, 133, 171, 1));
        }
    `;
    document.head.appendChild(style);

    // Холст для плавной световой ленты и искр
    const canvas = document.createElement("canvas");
    canvas.id = "cursor-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    window.addEventListener("resize", () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    });

    // Векторный неоновый указатель (SVG)
    const pointer = document.createElement("div");
    pointer.className = "neo-pointer";
    pointer.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 3L20 11.5L12.5 14L9.5 21L4 3Z" fill="#ffffff" stroke="#ff2e74" stroke-width="2" stroke-linejoin="round"/>
        </svg>
    `;
    document.body.appendChild(pointer);

    let mouseX = -100;
    let mouseY = -100;
    const trail = [];
    const sparks = [];

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        pointer.style.left = `${mouseX}px`;
        pointer.style.top = `${mouseY}px`;

        trail.push({ x: mouseX, y: mouseY, life: 1 });

        if (Math.random() < 0.45) {
            sparks.push({
                x: mouseX,
                y: mouseY,
                vx: (Math.random() - 0.5) * 2.2,
                vy: (Math.random() - 0.5) * 2.2,
                r: Math.random() * 2 + 0.8,
                life: 1
            });
        }

        const isHover = e.target.closest("button, a, .voice-card, .modal-close");
        pointer.classList.toggle("active", Boolean(isHover));
    });

    document.addEventListener("mousedown", (e) => {
        for (let i = 0; i < 16; i++) {
            const angle = (Math.PI * 2 * i) / 16;
            const speed = Math.random() * 3.5 + 1.5;
            sparks.push({
                x: e.clientX,
                y: e.clientY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                r: Math.random() * 2.5 + 1,
                life: 1
            });
        }
    });

    function drawCursorEffects() {
        ctx.clearRect(0, 0, w, h);

        // 1. Рисуем плавную неоновую ленту за курсором
        if (trail.length > 1) {
            for (let i = 1; i < trail.length; i++) {
                const p1 = trail[i - 1];
                const p2 = trail[i];

                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(255, 65, 130, ${p2.life * 0.65})`;
                ctx.lineWidth = p2.life * 5;
                ctx.lineCap = "round";
                ctx.shadowColor = "#ff2e74";
                ctx.shadowBlur = 12;
                ctx.stroke();
            }
        }

        for (let i = trail.length - 1; i >= 0; i--) {
            trail[i].life -= 0.045;
            if (trail[i].life <= 0) trail.splice(i, 1);
        }

        // 2. Рисуем мелкие световые частицы
        ctx.shadowBlur = 8;
        for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.x += s.vx;
            s.y += s.vy;
            s.life -= 0.03;

            ctx.fillStyle = `rgba(255, 180, 205, ${Math.max(s.life, 0)})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();

            if (s.life <= 0) sparks.splice(i, 1);
        }

        requestAnimationFrame(drawCursorEffects);
    }
    drawCursorEffects();
});
