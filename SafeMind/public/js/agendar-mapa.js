/* No agendar.html, depois de agendar-modal.js e antes de </body>:
   <script src="js/agendar-mapa.js" defer></script>
*/

(() => {
    "use strict";

    const map = document.querySelector(".map-illustration");
    const list = document.querySelector("#professional-list");
    const home = map?.querySelector(".home-pin");
    if (!map || !list || !home || map.classList.contains("sm-map-ready")) return;

    // As coordenadas usam o mesmo espaço do SVG: 600 × 250.
    const points = {
        matheus: [486, 70],
        fabiana: [390, 168],
        silvio: [162, 85],
        marcela: [228, 188]
    };

    const toNorth = "M282 130 C290 107 275 95 282 73";
    const toSouth = "M282 130 C278 144 284 155 282 168";

    const routes = {
        matheus: `${toNorth} C315 88 350 102 382 90 C420 76 449 64 486 70`,
        fabiana: `${toSouth} C320 169 352 165 390 168`,
        silvio: `${toNorth} C249 58 202 76 162 85`,
        marcela: `${toSouth} C260 167 255 178 228 188`
    };

    const pins = new Map(
        [...map.querySelectorAll(".psychologist-pin[data-psychologist]")]
            .filter(pin => Object.hasOwn(routes, pin.dataset.psychologist))
            .map(pin => [pin.dataset.psychologist, pin])
    );
    if (!pins.size) return;

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "sm-map-drawing");
    svg.setAttribute("viewBox", "0 0 600 250");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");

    svg.innerHTML = `
        <rect width="600" height="250" fill="#f1f0eb"/>

        <g fill="#dfe8da">
            <rect x="100" y="14" width="76" height="30" rx="8"/>
            <rect x="316" y="112" width="47" height="31" rx="7"/>
            <rect x="477" y="106" width="56" height="29" rx="7"/>
            <rect x="164" y="213" width="91" height="25" rx="7"/>
            <rect x="421" y="191" width="57" height="29" rx="7"/>
        </g>

        <path d="M-10 119 C70 116 116 146 180 134 S247 119 282 130 368 145 428 128 527 134 610 142"
              fill="none" stroke="#d3e3ca" stroke-width="13"/>

        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M62 -15 C70 58 87 116 80 173 S77 232 88 265
                     M176 -15 C175 24 157 46 162 85 S195 154 192 191 184 229 196 265
                     M391 -15 C380 22 372 49 382 90 S398 142 390 168 399 232 411 265
                     M511 -15 C513 26 504 45 486 70 S453 125 463 163 472 224 467 265"
                  stroke="#fff" stroke-width="13"/>

            <path d="M-20 42 C50 50 100 100 162 85 C202 76 249 58 282 73
                     C315 88 350 102 382 90 C420 76 449 64 486 70 S550 90 620 44
                     M-20 185 C70 156 150 220 228 188 C255 178 260 167 282 168
                     C320 169 352 165 390 168 S490 156 620 203
                     M287 -15 C291 22 276 44 282 73 C275 95 290 107 282 130
                     C278 144 284 155 282 168 S291 228 281 265"
                  stroke="#d8d6d0" stroke-width="18"/>

            <path d="M-20 42 C50 50 100 100 162 85 C202 76 249 58 282 73
                     C315 88 350 102 382 90 C420 76 449 64 486 70 S550 90 620 44
                     M-20 185 C70 156 150 220 228 188 C255 178 260 167 282 168
                     C320 169 352 165 390 168 S490 156 620 203
                     M287 -15 C291 22 276 44 282 73 C275 95 290 107 282 130
                     C278 144 284 155 282 168 S291 228 281 265"
                  stroke="#fff" stroke-width="14"/>
        </g>

        <g fill="#625c61" font-family="system-ui, sans-serif" font-size="12" font-weight="600">
            <text x="207" y="49">Rua das Flores</text>
            <text x="298" y="199">Rua do Parque</text>
            <text x="50" y="157">Praça Verde</text>
        </g>

        <g class="sm-map-route">
            <path class="sm-route-halo" pathLength="1"/>
            <path class="sm-route-line" pathLength="1"/>
        </g>
    `;

    function place(element, [x, y]) {
        element.style.setProperty("--sm-pin-x", `${x / 6}%`);
        element.style.setProperty("--sm-pin-y", `${y / 2.5}%`);
    }

    place(home, [282, 130]);
    for (const [id, pin] of pins) place(pin, points[id]);

    map.prepend(svg);
    map.classList.add("sm-map-ready");

    let route = svg.querySelector(".sm-map-route");

    function showRoute(id, animate = true) {
        if (!pins.has(id)) return;

        for (const [pinId, pin] of pins) {
            const selected = pinId === id;
            pin.classList.toggle("sm-map-active", selected);
            pin.setAttribute("aria-pressed", String(selected));
        }

        const nextRoute = route.cloneNode(true);
        nextRoute.classList.toggle("sm-route-play", animate);
        for (const path of nextRoute.querySelectorAll("path")) {
            path.setAttribute("d", routes[id]);
        }
        route.replaceWith(nextRoute);
        route = nextRoute;
    }

    const selected = list.querySelector(
        ".professional-card[aria-pressed='true'], .professional-card.is-selected"
    );
    const initialId = selected?.dataset.psychologist;
    showRoute(pins.has(initialId) ? initialId : pins.keys().next().value, false);

    // Apenas desenha a rota. Não intercepta o clique nem altera o modal.
    document.addEventListener("click", event => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest(
            "button.professional-card[data-psychologist], button.psychologist-pin[data-psychologist]"
        );
        if (!button || (!list.contains(button) && !map.contains(button))) return;
        showRoute(button.dataset.psychologist);
    }, true);
})();
