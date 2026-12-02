document.addEventListener("DOMContentLoaded", () => {
    const steps = [
        { title: "Chegue ao momento", copy: "Perceba o apoio sob seus pés. Se estiver sentado, note o contato do corpo com a cadeira. Não é preciso mudar sua respiração." },
        { title: "Note o próximo passo", copy: "Se estiver caminhando, perceba o movimento de um passo e depois do outro. Escolha um caminho seguro e mantenha os olhos atentos ao ambiente." },
        { title: "Observe ao redor", copy: "Encontre três coisas que você vê. Depois, perceba um som e uma sensação do ambiente, como o ar na pele ou o apoio do chão." },
        { title: "Encerre sem pressa", copy: "Deixe sua atenção voltar para o lugar onde está. Você pode continuar a caminhada, sentar um pouco ou encerrar por aqui." }
    ];
    const count = document.getElementById("walk-step-count");
    const progressText = document.getElementById("walk-progress-text");
    const progressFill = document.getElementById("walk-progress-fill");
    const title = document.getElementById("walk-step-title");
    const copy = document.getElementById("walk-step-copy");
    const next = document.getElementById("walk-next");
    const back = document.getElementById("walk-back");
    let stepIndex = -1;
    let finished = false;

    function render() {
        const started = stepIndex >= 0;
        const step = steps[Math.max(0, stepIndex)];
        count.textContent = finished ? "Pausa concluída" : started ? `Etapa ${stepIndex + 1} de ${steps.length}` : "Preparação";
        progressText.textContent = finished ? "Obrigado por estar aqui" : started ? "Sem pressa" : "No seu ritmo";
        progressFill.style.width = finished ? "100%" : started ? `${((stepIndex + 1) / steps.length) * 100}%` : "0%";
        title.textContent = finished ? "Você chegou até aqui" : started ? step.title : "Antes de começar";
        copy.textContent = finished
            ? "Não há um jeito certo de terminar. Leve com você o que percebeu, ou simplesmente volte ao seu dia."
            : started ? step.copy : "Escolha um lugar onde você possa caminhar com segurança. Se preferir ficar parado, apoie os pés e imagine uma trilha serena.";
        back.hidden = !started || finished;
        next.hidden = finished;
        next.textContent = finished ? "Concluir" : !started ? "Começar a pausa" : stepIndex === steps.length - 1 ? "Finalizar" : "Continuar";
        next.setAttribute("aria-label", next.textContent);
    }

    next.addEventListener("click", () => {
        if (stepIndex < 0) stepIndex = 0;
        else if (stepIndex < steps.length - 1) stepIndex += 1;
        else finished = true;
        render();
    });

    back.addEventListener("click", () => {
        if (stepIndex > 0) stepIndex -= 1;
        else stepIndex = -1;
        render();
    });

    render();
});
