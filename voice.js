// === ОТДЕЛЬНЫЙ СКРИПТ ГОЛОСОВОЙ КАРТОЧКИ (golos.mp3) ===
document.addEventListener("DOMContentLoaded", () => {
    const voiceCard = document.getElementById("voice-btn");
    const voiceText = document.getElementById("voice-text");
    const voiceIcon = document.getElementById("voice-icon");

    if (!voiceCard) return;

    const audio = new Audio("golos.mp3");
    audio.preload = "auto";

    function resetPlayer() {
        voiceCard.classList.remove("playing");
        voiceText.textContent = "Голосовое для тебя";
        voiceIcon.textContent = "▶";
    }

    voiceCard.addEventListener("click", (e) => {
        e.stopPropagation();

        if (!audio.paused) {
            audio.pause();
            audio.currentTime = 0;
            resetPlayer();
            return;
        }

        audio.play().then(() => {
            voiceCard.classList.add("playing");
            voiceText.textContent = "Слушай... ❤️";
            voiceIcon.textContent = "❚❚";

            if (typeof createHeart === "function") {
                const rect = voiceCard.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                for (let i = 0; i < 24; i++) {
                    createHeart(cx, cy, true);
                }
            }
        }).catch(() => {
            voiceText.textContent = "Положи golos.mp3 в папку";
            setTimeout(resetPlayer, 2500);
        });
    });

    audio.addEventListener("ended", () => {
        resetPlayer();
    });
});
