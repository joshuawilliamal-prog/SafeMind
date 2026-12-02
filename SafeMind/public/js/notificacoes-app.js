(() => {
    "use strict";

    if (window.SafeMindNotificacoes) return;

    const CHAVE = "safemind.notificacoes.demo.v1";
    const LIMITE = 50;
    const boasVindas = [
        {
            id: "demo:boas-vindas",
            titulo: "Boas-vindas ao SafeMind",
            mensagem: "Aqui aparecem os avisos da demonstração.",
            criadaEm: null,
            lida: false
        },
        {
            id: "demo:exemplo",
            titulo: "Exemplo de notificação",
            mensagem: "Ao confirmar um agendamento de teste, o aviso com o nome do profissional aparecerá aqui.",
            criadaEm: null,
            lida: false
        }
    ];

    function carregar() {
        try {
            const salvo = window.sessionStorage.getItem(CHAVE);
            if (salvo !== null) {
                const dados = JSON.parse(salvo);
                if (Array.isArray(dados)) {
                    return dados.filter(item =>
                        item && typeof item.id === "string" &&
                        typeof item.titulo === "string" &&
                        typeof item.mensagem === "string" &&
                        typeof item.lida === "boolean" &&
                        (item.criadaEm === null || Number.isFinite(item.criadaEm))
                    ).slice(0, LIMITE);
                }
            }
        } catch {
            // Sem acesso ao armazenamento, o painel funciona só nesta página.
        }
        return boasVindas.map(item => ({ ...item }));
    }

    let avisos = carregar();
    let painel;
    let botaoOrigem;

    function salvar() {
        try {
            window.sessionStorage.setItem(CHAVE, JSON.stringify(avisos));
        } catch {
            // Mantém os avisos em memória enquanto esta página estiver aberta.
        }
    }

    function atualizarContadores() {
        const total = avisos.filter(item => !item.lida).length;
        document.querySelectorAll("[data-sm-notifications]").forEach(botao => {
            const badge = botao.querySelector("[data-sm-notify-count]");
            if (badge) {
                badge.hidden = total === 0;
                badge.textContent = total > 99 ? "99+" : String(total);
            }
            botao.hidden = false;
            botao.setAttribute("aria-label", total
                ? `Notificações: ${total} ${total === 1 ? "não lida" : "não lidas"}`
                : "Notificações: nenhuma não lida");
        });
    }

    const formatarData = new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "short",
        timeStyle: "short"
    });

    function renderizarPainel() {
        if (!painel) return;

        const lista = painel.querySelector(".sm-notify-list");
        const vazio = painel.querySelector(".sm-notify-empty");
        const marcar = painel.querySelector("[data-sm-notify-mark]");
        lista.replaceChildren();
        vazio.hidden = avisos.length > 0;

        for (const aviso of avisos) {
            const item = document.createElement("li");
            item.className = "sm-notify-item";
            item.dataset.unread = String(!aviso.lida);

            const titulo = document.createElement("strong");
            titulo.textContent = aviso.titulo;

            const mensagem = document.createElement("p");
            mensagem.textContent = aviso.mensagem;

            const meta = document.createElement("p");
            meta.className = "sm-notify-meta";
            const data = aviso.criadaEm === null ? "Exemplo" : formatarData.format(aviso.criadaEm);
            meta.textContent = `${data} · ${aviso.lida ? "Lida" : "Não lida"}`;

            item.append(titulo, mensagem, meta);
            lista.append(item);
        }

        marcar.disabled = !avisos.some(item => !item.lida);
    }

    function abrirPainel(botao) {
        if (!painel) {
            painel = document.createElement("dialog");
            painel.className = "sm-notify-dialog";
            painel.setAttribute("aria-labelledby", "sm-notify-title");
            painel.innerHTML = `
                <header class="sm-notify-header">
                    <h2 id="sm-notify-title">Notificações</h2>
                    <form method="dialog"><button type="submit" autofocus>Fechar</button></form>
                </header>
                <p class="sm-notify-intro">Modo demonstração. Nenhuma consulta real é reservada.</p>
                <button type="button" data-sm-notify-mark>Marcar todas como lidas</button>
                <p class="sm-notify-empty" hidden>Nenhuma notificação por enquanto.</p>
                <ul class="sm-notify-list" role="list"></ul>
            `;
            painel.querySelector("[data-sm-notify-mark]").addEventListener("click", () => {
                avisos = avisos.map(item => ({ ...item, lida: true }));
                salvar();
                atualizarContadores();
                painel.querySelector('button[type="submit"]').focus();
                renderizarPainel();
            });
            painel.addEventListener("close", () => botaoOrigem?.focus());
            document.body.append(painel);
        }
        if (painel.open) return;
        botaoOrigem = botao;
        renderizarPainel();
        painel.showModal();
    }

    function registrarAgendamento({ profissional, id } = {}) {
        if (typeof profissional !== "string" || !profissional.trim()) return false;

        const nome = profissional.trim().slice(0, 100);
        const identificador = id == null
            ? (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`)
            : String(id);
        const chaveAviso = `agendamento:${identificador}`;

        if (avisos.some(item => item.id === chaveAviso)) return false;

        avisos = [{
            id: chaveAviso,
            titulo: "Agendamento demonstrativo confirmado",
            mensagem: `Você simulou um agendamento com ${nome}.`,
            criadaEm: Date.now(),
            lida: false
        }, ...avisos].slice(0, LIMITE);
        salvar();
        atualizarContadores();
        renderizarPainel();
        return true;
    }

    window.SafeMindNotificacoes = Object.freeze({ registrarAgendamento });

    document.addEventListener("click", event => {
        const botao = event.target.closest?.("[data-sm-notifications]");
        if (!botao) return;
        event.preventDefault();
        avisos = carregar();
        abrirPainel(botao);
        atualizarContadores();
    });

    // Atualiza os avisos também ao voltar usando a seta do navegador.
    window.addEventListener("pageshow", event => {
        if (event.persisted) avisos = carregar();
        atualizarContadores();
        renderizarPainel();
    });

    atualizarContadores();
})();
