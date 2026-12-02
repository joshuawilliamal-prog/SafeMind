document.addEventListener('DOMContentLoaded', () => {
    const stage = document.getElementById('breathing-stage');
    const phaseLabel = document.getElementById('breathing-phase');
    const countdownLabel = document.getElementById('breathing-countdown');
    const guidanceLabel = document.getElementById('breathing-guidance');
    const cycleLabel = document.getElementById('breathing-cycle');
    const toggleButton = document.getElementById('breathing-toggle');
    const toggleLabel = document.getElementById('breathing-toggle-label');

    const phases = [
        { id: 'inhale', label: 'Inspire pelo nariz', guidance: 'Puxe o ar suavemente pelo nariz.', duration: 4000 },
        { id: 'hold', label: 'Segure o ar', guidance: 'Relaxe os ombros e mantenha o conforto.', duration: 7000 },
        { id: 'exhale', label: 'Solte o ar devagar', guidance: 'Deixe o ar sair lentamente.', duration: 8000 }
    ];
    const cycleDuration = phases.reduce((total, phase) => total + phase.duration, 0);

    let elapsedBeforePause = 0;
    let startedAt = 0;
    let timerId = null;
    let isRunning = false;

    function renderPhase(elapsed) {
        const cyclePosition = elapsed % cycleDuration;
        const cycleNumber = Math.floor(elapsed / cycleDuration) + 1;
        let phaseStart = 0;

        for (const phase of phases) {
            const phaseEnd = phaseStart + phase.duration;
            if (cyclePosition < phaseEnd) {
                stage.dataset.phase = phase.id;
                phaseLabel.textContent = phase.label;
                guidanceLabel.textContent = phase.guidance;
                countdownLabel.textContent = Math.ceil((phaseEnd - cyclePosition) / 1000);
                cycleLabel.textContent = `Ciclo ${cycleNumber} · 4 inspirar · 7 segurar · 8 soltar`;
                return;
            }
            phaseStart = phaseEnd;
        }
    }

    function tick() {
        renderPhase(elapsedBeforePause + performance.now() - startedAt);
    }

    function pause() {
        if (!isRunning) return;

        elapsedBeforePause += performance.now() - startedAt;
        window.clearInterval(timerId);
        timerId = null;
        isRunning = false;
        stage.classList.add('is-paused');
        toggleButton.classList.remove('is-running');
        toggleButton.setAttribute('aria-pressed', 'false');
        toggleButton.setAttribute('aria-label', 'Continuar exercício');
        toggleLabel.textContent = 'Continuar';
        cycleLabel.textContent = 'Pausado · continue quando quiser';
    }

    function start() {
        if (!isRunning) {
            startedAt = performance.now();
            isRunning = true;
            stage.classList.add('is-running');
            stage.classList.remove('is-paused');
            toggleButton.classList.add('is-running');
            toggleButton.setAttribute('aria-pressed', 'true');
            toggleButton.setAttribute('aria-label', 'Pausar exercício');
            toggleLabel.textContent = 'Pausar';
            timerId = window.setInterval(tick, 100);
            tick();
        }
    }

    toggleButton.addEventListener('click', () => {
        if (isRunning) pause();
        else start();
    });
});
