(() => {
    "use strict";

    const get = id => document.getElementById(`sm-sos-${id}`);
    const open = get("open");
    const dialog = get("dialog");
    const close = get("close");
    const contact = get("contact");
    const phoneForm = get("phone-form");
    const phone = get("phone");
    const phoneError = get("phone-error");
    const breathe = get("breathe");
    const phase = get("phase");
    const message = get("message");

    if (![open, dialog, close, contact, phoneForm, phone, phoneError, breathe, phase, message]
        .every(Boolean)) return;

    const messages = [
        "Você não precisa passar por isso sozinho.",
        "Se ajudar, apoie os pés no chão e repare no contato com o piso.",
        "Você pode dizer só: “Não estou bem. Pode ficar comigo um pouco?”",
        "Não é preciso resolver tudo agora. Escolha um próximo passo pequeno.",
        "Se a respiração guiada não ajudar, tudo bem parar e procurar companhia."
    ];

    let messageTimer;
    let breathTimer;
    let breathing = false;

    function stopBreathing(text = "Comece quando quiser.") {
        clearTimeout(breathTimer);
        breathing = false;
        breathe.textContent = "Iniciar respiração";
        phase.textContent = text;
    }

    function clearPhoneError() {
        phoneError.textContent = "";
        phone.removeAttribute("aria-invalid");
        phone.setAttribute("aria-describedby", "sm-sos-phone-help");
    }

    open.addEventListener("click", () => {
        if (dialog.open) return;
        let index = 0;
        message.textContent = messages[index];
        dialog.showModal();
        messageTimer = window.setInterval(() => {
            index = (index + 1) % messages.length;
            message.textContent = messages[index];
        }, 12000);
    });

    close.addEventListener("click", () => dialog.close());

    // Também roda quando a pessoa fecha o painel com Esc.
    dialog.addEventListener("close", () => {
        clearInterval(messageTimer);
        stopBreathing();
        phoneForm.reset();
        phoneForm.hidden = true;
        contact.setAttribute("aria-expanded", "false");
        clearPhoneError();
        open.focus();
    });

    contact.addEventListener("click", () => {
        const show = phoneForm.hidden;
        phoneForm.hidden = !show;
        contact.setAttribute("aria-expanded", String(show));
        if (show) phone.focus();
    });

    phone.addEventListener("input", clearPhoneError);

    phoneForm.addEventListener("submit", event => {
        event.preventDefault();
        const number = phone.value.trim().replace(/[\s().-]/g, "");
        const isLocal = /^[0-9]{10,11}$/.test(number);
        const isInternational = /^\+[1-9][0-9]{7,14}$/.test(number);

        if (!isLocal && !isInternational) {
            phone.setAttribute("aria-invalid", "true");
            phone.setAttribute("aria-describedby", "sm-sos-phone-help sm-sos-phone-error");
            phoneError.textContent = "Digite um número com DDD ou com código internacional.";
            phone.focus();
            return;
        }

        // Não armazena nem envia o número para um servidor.
        window.location.href = `tel:${number}`;
    });

    breathe.addEventListener("click", () => {
        if (breathing) {
            stopBreathing("Pausa encerrada. Respire no seu ritmo.");
            return;
        }

        breathing = true;
        breathe.textContent = "Parar respiração";
        let cycles = 0;

        function inhale() {
            phase.textContent = "Inspire suavemente.";
            breathTimer = window.setTimeout(exhale, 3000);
        }

        function exhale() {
            phase.textContent = "Solte o ar devagar.";
            breathTimer = window.setTimeout(() => {
                cycles += 1;
                if (cycles === 4) {
                    stopBreathing("Guia concluído. Volte ao seu ritmo normal.");
                } else {
                    inhale();
                }
            }, 4000);
        }

        inhale();
    });
})();
