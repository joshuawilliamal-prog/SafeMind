/*
  O QUE MUDAR NO HTML

  1. Aplique os passos abaixo em public/dashboard.html, public/agendar.html,
     public/perfil.html e nas demais páginas internas que devem mostrar a barra.
     O script remove automaticamente a barra antiga com a classe bottom-nav.
     Se uma página usar outra classe na barra antiga, remova esse bloco no HTML.

  2. No <head>, confirme que a página já carrega este CSS.
     Se a linha existir, não duplique:
     <link rel="stylesheet" href="css/mobile-shell.css">

  3. Antes de </body>, adicione:
     <script src="js/bottom-nav.js"></script>

  Mantenha os outros scripts da página, inclusive os do minimapa e do modal.
  Não adicione a barra ao login ou ao cadastro se quiser mantê-los sem navegação.
*/

(() => {
    "use strict";

    const script = document.currentScript;
    if (!script || document.querySelector(".sm-bottom-nav")) return;

    const base = new URL("../", script.src);
    const currentPath = window.location.pathname;

    const items = [
        {
            file: "dashboard.html",
            label: "Início",
            icon: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>'
        },
        {
            file: "agendar.html",
            label: "Terapia",
            center: true,
            icon: '<path d="M12 4.5a3 3 0 0 0-5.8 1.1 3.2 3.2 0 0 0-1.6 5.8 3.1 3.1 0 0 0 .7 5.9A3 3 0 0 0 12 19.5Zm0 0a3 3 0 0 1 5.8 1.1 3.2 3.2 0 0 1 1.6 5.8 3.1 3.1 0 0 1-.7 5.9A3 3 0 0 1 12 19.5ZM12 4v16M7.5 8.5a2.5 2.5 0 0 0 2.5 2.5m6.5-2.5A2.5 2.5 0 0 1 14 11m-7 3a2.5 2.5 0 0 1 3 2m7-2a2.5 2.5 0 0 0-3 2"/>'
        },
        {
            file: "perfil.html",
            label: "Perfil",
            icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0Z"/>'
        }
    ];

    const spacer = document.createElement("div");
    spacer.className = "sm-bottom-nav-space";
    spacer.setAttribute("aria-hidden", "true");

    const nav = document.createElement("nav");
    nav.className = "sm-bottom-nav";
    nav.setAttribute("aria-label", "Navegação principal");

    for (const item of items) {
        const url = new URL(item.file, base);
        const link = document.createElement("a");
        link.className = "sm-bottom-nav__link";
        link.href = url.href;

        if (item.center) link.classList.add("sm-bottom-nav__link--center");
        if (url.pathname === currentPath) link.setAttribute("aria-current", "page");

        const icon = document.createElement("span");
        icon.className = "sm-bottom-nav__icon";
        icon.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${item.icon}</svg>`;

        const text = document.createElement("span");
        text.textContent = item.label;

        link.append(icon, text);
        nav.append(link);
    }

    // Só aposenta a barra antiga depois de montar a substituta.
    const legacyBars = document.querySelectorAll(".bottom-nav");
    document.body.append(spacer, nav);

    for (const legacyBar of legacyBars) {
        legacyBar.remove();
    }
})();
