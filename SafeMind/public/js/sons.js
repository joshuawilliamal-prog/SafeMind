document.addEventListener("DOMContentLoaded", () => {
    const scenes = {
        rain: { label: "Chuva suave", filter: "lowpass", frequency: 1050, q: 0.45 },
        ocean: { label: "Mar calmo", filter: "lowpass", frequency: 430, q: 0.7, wave: true },
        forest: { label: "Brisa na natureza", filter: "bandpass", frequency: 920, q: 0.38 }
    };
    const sceneButtons = [...document.querySelectorAll(".sound-scene")];
    const toggle = document.getElementById("sound-toggle");
    const volume = document.getElementById("sound-volume");
    const volumeValue = document.getElementById("volume-value");
    const status = document.getElementById("sound-status");
    const art = document.getElementById("sound-art");
    const artCaption = document.getElementById("sound-art-caption");
    let selectedScene = "rain";
    let audioContext = null;
    let source = null;
    let filter = null;
    let master = null;
    let waveOscillator = null;
    let waveDepth = null;
    let isPlaying = false;

    function updateVolumeText() {
        volumeValue.textContent = `${volume.value}%`;
        volume.setAttribute("aria-valuetext", `${volume.value} por cento`);
        if (master && audioContext) {
            const gain = (Number(volume.value) / 100) * 0.055;
            master.gain.setTargetAtTime(gain, audioContext.currentTime, 0.08);
        }
    }

    function stopGraph() {
        if (source) {
            try { source.stop(); } catch (_) {}
            source.disconnect();
            source = null;
        }
        if (waveOscillator) {
            try { waveOscillator.stop(); } catch (_) {}
            waveOscillator.disconnect();
            waveOscillator = null;
        }
        waveDepth?.disconnect();
        filter?.disconnect();
        master?.disconnect();
        waveDepth = null;
        filter = null;
        master = null;
    }

    function buildGraph() {
        const scene = scenes[selectedScene];
        const sampleRate = audioContext.sampleRate;
        const noise = audioContext.createBuffer(1, sampleRate * 3, sampleRate);
        const channel = noise.getChannelData(0);
        for (let i = 0; i < channel.length; i += 1) channel[i] = (Math.random() * 2 - 1) * 0.55;

        source = audioContext.createBufferSource();
        source.buffer = noise;
        source.loop = true;
        filter = audioContext.createBiquadFilter();
        filter.type = scene.filter;
        filter.frequency.value = scene.frequency;
        filter.Q.value = scene.q;
        master = audioContext.createGain();
        master.gain.value = (Number(volume.value) / 100) * 0.055;
        source.connect(filter);
        filter.connect(master);
        master.connect(audioContext.destination);

        if (scene.wave) {
            waveOscillator = audioContext.createOscillator();
            waveDepth = audioContext.createGain();
            waveOscillator.frequency.value = 0.075;
            waveDepth.gain.value = 135;
            waveOscillator.connect(waveDepth);
            waveDepth.connect(filter.frequency);
            waveOscillator.start();
        }
        source.start();
    }

    async function startSound() {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
            status.textContent = "Seu navegador não oferece suporte a estes sons. Tente usar outro navegador.";
            return;
        }

        try {
            audioContext ||= new AudioContextClass();
            await audioContext.resume();
            buildGraph();
            isPlaying = true;
            toggle.textContent = "Pausar som";
            toggle.setAttribute("aria-pressed", "true");
            status.textContent = `${scenes[selectedScene].label} em reprodução. Ajuste o volume ou pare quando quiser.`;
            art.classList.add("is-playing");
        } catch (error) {
            console.error("Não foi possível iniciar o som ambiente:", error);
            stopGraph();
            status.textContent = "Não foi possível iniciar o som. Tente novamente ou recarregue a página.";
        }
    }

    async function stopSound() {
        stopGraph();
        isPlaying = false;
        if (audioContext?.state === "running") await audioContext.suspend();
        toggle.textContent = "Começar som";
        toggle.setAttribute("aria-pressed", "false");
        status.textContent = "Som pausado. Retome quando quiser.";
        art.classList.remove("is-playing");
    }

    sceneButtons.forEach(button => {
        button.addEventListener("click", async () => {
            selectedScene = button.dataset.scene;
            sceneButtons.forEach(item => {
                const selected = item === button;
                item.classList.toggle("is-selected", selected);
                item.setAttribute("aria-pressed", String(selected));
            });
            artCaption.textContent = scenes[selectedScene].label;
            if (isPlaying) {
                stopGraph();
                try {
                    await audioContext.resume();
                    buildGraph();
                    status.textContent = `${scenes[selectedScene].label} em reprodução.`;
                } catch (error) {
                    console.error("Não foi possível trocar o som:", error);
                    status.textContent = "Não foi possível trocar o som. Tente pausar e iniciar novamente.";
                }
            } else {
                status.textContent = `${scenes[selectedScene].label} selecionado. Inicie quando quiser.`;
            }
        });
    });

    toggle.addEventListener("click", () => {
        if (isPlaying) stopSound();
        else startSound();
    });
    volume.addEventListener("input", updateVolumeText);
    updateVolumeText();
});
