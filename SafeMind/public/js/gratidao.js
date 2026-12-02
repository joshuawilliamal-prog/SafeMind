document.addEventListener("DOMContentLoaded", () => {
    const storageKey = "safemind_gratitude_entries_v1";
    const form = document.getElementById("gratitude-form");
    const field = document.getElementById("gratitude-entry");
    const count = document.getElementById("character-count");
    const feedback = document.getElementById("journal-feedback");
    const list = document.getElementById("entry-list");
    const empty = document.getElementById("empty-history");
    const entryCount = document.getElementById("entry-count");
    let entries = [];

    try {
        const storedEntries = JSON.parse(localStorage.getItem(storageKey) || "[]");
        if (Array.isArray(storedEntries)) {
            entries = storedEntries.filter(item => item
                && typeof item.id === "string"
                && typeof item.text === "string"
                && typeof item.createdAt === "string");
        }
    } catch (error) {
        console.warn("Não foi possível ler os registros guardados neste navegador:", error);
        feedback.textContent = "Não foi possível abrir os registros salvos neste navegador.";
    }

    function updateCharacterCount() {
        count.textContent = `${field.value.length} / 500`;
    }

    function saveEntries() {
        try {
            localStorage.setItem(storageKey, JSON.stringify(entries));
            return true;
        } catch (error) {
            console.error("Não foi possível guardar o registro neste navegador:", error);
            feedback.textContent = "Não foi possível guardar. Verifique o espaço disponível no navegador e tente de novo.";
            return false;
        }
    }

    function renderEntries() {
        list.replaceChildren();
        empty.hidden = entries.length > 0;
        entryCount.textContent = entries.length === 0
            ? "Nenhum registro"
            : `${entries.length} ${entries.length === 1 ? "registro" : "registros"}`;

        entries.forEach(entry => {
            const article = document.createElement("article");
            article.className = "journal-entry";
            const content = document.createElement("div");
            const text = document.createElement("p");
            text.textContent = entry.text;
            const time = document.createElement("time");
            const date = new Date(entry.createdAt);
            time.dateTime = date.toISOString();
            time.textContent = new Intl.DateTimeFormat("pt-BR", {
                dateStyle: "medium",
                timeStyle: "short"
            }).format(date);
            const remove = document.createElement("button");
            remove.className = "entry-delete";
            remove.type = "button";
            remove.textContent = "×";
            remove.setAttribute("aria-label", `Apagar registro de ${time.textContent}`);
            remove.addEventListener("click", () => {
                entries = entries.filter(item => item.id !== entry.id);
                if (saveEntries()) {
                    feedback.textContent = "Registro apagado deste navegador.";
                    renderEntries();
                }
            });
            content.append(text, time);
            article.append(content, remove);
            list.append(article);
        });
    }

    field.addEventListener("input", updateCharacterCount);
    form.addEventListener("submit", event => {
        event.preventDefault();
        const text = field.value.trim();
        if (!text) {
            feedback.textContent = "Escreva algo antes de guardar, se quiser continuar.";
            field.focus();
            return;
        }

        const previousEntries = entries;
        entries = [{ id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`, text, createdAt: new Date().toISOString() }, ...entries].slice(0, 20);
        if (!saveEntries()) {
            entries = previousEntries;
            return;
        }
        field.value = "";
        updateCharacterCount();
        feedback.textContent = "Registro guardado neste navegador.";
        renderEntries();
    });

    updateCharacterCount();
    renderEntries();
});
