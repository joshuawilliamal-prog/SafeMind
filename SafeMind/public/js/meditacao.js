import { requireAuth } from "./auth-firebase.js";

requireAuth();

const audio = document.getElementById("meditation-audio");
const playButton = document.getElementById("meditation-play");
const playLabel = document.getElementById("play-label");
const seek = document.getElementById("meditation-seek");
const elapsed = document.getElementById("elapsed-time");
const duration = document.getElementById("duration-time");
const status = document.getElementById("player-status");
const art = document.getElementById("meditation-art");

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
}

function updateSeekText() {
    seek.setAttribute("aria-valuetext", `${formatTime(Number(seek.value))} de ${formatTime(audio.duration)}`);
}

playButton.addEventListener("click", async () => {
    if (audio.paused) {
        try {
            await audio.play();
        } catch (error) {
            console.error("Não foi possível iniciar a meditação:", error);
            status.textContent = "Não foi possível reproduzir o áudio. Verifique sua conexão ou tente recarregar a página.";
        }
    } else {
        audio.pause();
    }
});

audio.addEventListener("loadedmetadata", () => {
    seek.max = String(audio.duration);
    seek.disabled = false;
    duration.textContent = formatTime(audio.duration);
    updateSeekText();
});

audio.addEventListener("timeupdate", () => {
    if (!seek.matches(":active")) seek.value = String(audio.currentTime);
    elapsed.textContent = formatTime(audio.currentTime);
    updateSeekText();
});

seek.addEventListener("input", () => {
    audio.currentTime = Number(seek.value);
    elapsed.textContent = formatTime(audio.currentTime);
    updateSeekText();
});

audio.addEventListener("play", () => {
    playButton.classList.add("is-playing");
    playButton.setAttribute("aria-label", "Pausar meditação");
    playLabel.textContent = "Pausar meditação";
    status.textContent = "Meditação em andamento. Você pode pausar ou parar quando quiser.";
    art.classList.add("is-playing");
});

audio.addEventListener("pause", () => {
    playButton.classList.remove("is-playing");
    playButton.setAttribute("aria-label", "Continuar meditação");
    playLabel.textContent = audio.currentTime > 0 && !audio.ended ? "Continuar meditação" : "Começar meditação";
    if (!audio.ended) status.textContent = audio.currentTime > 0 ? "Áudio pausado. Continue quando se sentir pronto." : "O áudio começa quando você tocar em iniciar.";
    art.classList.remove("is-playing");
});

audio.addEventListener("ended", () => {
    playLabel.textContent = "Ouvir novamente";
    playButton.setAttribute("aria-label", "Ouvir meditação novamente");
    status.textContent = "A prática terminou. Fique mais um instante se quiser, ou volte ao seu dia no seu tempo.";
    art.classList.remove("is-playing");
});

audio.addEventListener("error", () => {
    playButton.disabled = true;
    playLabel.textContent = "Áudio indisponível";
    status.textContent = "Não foi possível carregar o áudio. Recarregue a página e tente novamente.";
});
