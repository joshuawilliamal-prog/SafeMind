/*
  Salve como js/agendar-modal.js.
  No agendar.html, mantenha os scripts atuais e acrescente, antes de </body>:
  <script src="js/agendar-modal.js" defer></script>
*/

(() => {
    "use strict";
  
    const list = document.querySelector("#professional-list");
    const cards = [...(list?.querySelectorAll("button.professional-card[data-psychologist]") ?? [])];
    if (!cards.length || document.getElementById("sm-booking")) return;
  
    const style = document.createElement("style");
    style.textContent = `
      .sm-book-row { position:relative; min-width:0; }
      .sm-book-row > .professional-card {
        width:100%; box-sizing:border-box; padding-inline-end:63px;
      }
      .sm-book-row .selected-mark { inset-inline-end:60px; }
      .sm-book-row .professional-meta { flex-wrap:wrap; gap:4px 10px; }
      .sm-book-open, .sm-book-close {
        display:grid; place-items:center; width:44px; height:44px;
        padding:0; border:1px solid #dfceea; border-radius:13px;
        color:#632c8a; background:#f2e7fa; cursor:pointer;
      }
      .sm-book-open {
        position:absolute; z-index:1; inset-inline-end:10px; top:50%;
        transform:translateY(-50%);
      }
      .sm-book-open:hover, .sm-book-close:hover { background:#e9d6f5; }
      .sm-book-open svg, .sm-book-close svg {
        width:21px; height:21px; fill:none; stroke:currentColor;
        stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round;
      }
      #sm-booking {
        box-sizing:border-box; position:fixed; inset:0; margin:auto;
        width:min(450px, calc(100% - 24px)); max-width:none;
        max-height:calc(100vh - 24px); max-height:calc(100dvh - 24px);
        overflow:auto; overscroll-behavior:contain;
        padding:clamp(13px, 4vw, 22px); border:1px solid #dfcce9;
        border-radius:23px; background:#fbf8fd; color:#2d2036;
        box-shadow:0 20px 60px #25143250;
      }
      #sm-booking::backdrop { background:#26183182; }
      #sm-booking [hidden] { display:none !important; }
      #sm-booking button { font:inherit; }
      #sm-booking button:focus-visible, .sm-book-open:focus-visible {
        outline:3px solid #7945a0; outline-offset:2px;
      }
      .sm-book-head { display:flex; align-items:center; justify-content:space-between; gap:8px; }
      .sm-book-head h2 { margin:0; font-size:clamp(1.12rem, 5vw, 1.45rem); }
      .sm-book-close { flex:none; }
      .sm-book-profile {
        display:grid; grid-template-columns:52px minmax(0,1fr); align-items:center;
        gap:12px; margin:15px 0; padding:12px; border:1px solid #e8daef;
        border-radius:15px; background:#fff;
      }
      .sm-book-profile .avatar {
        display:grid; place-items:center; width:52px; height:52px;
        overflow:hidden; border-radius:13px;
      }
      .sm-book-profile .avatar img { width:100%; height:100%; object-fit:cover; }
      .sm-book-profile .professional-info { min-width:0; overflow-wrap:anywhere; }
      .sm-book-profile .professional-meta { flex-wrap:wrap; gap:4px 10px; }
      .sm-book-month {
        margin:12px 0 8px; text-align:center; font-weight:750; color:#643587;
        font-size:.85rem;
      }
      .sm-book-days, .sm-book-times { display:grid; gap:4px; }
      .sm-book-days { grid-template-columns:repeat(7,minmax(0,1fr)); }
      .sm-book-times { grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
      .sm-book-option {
        display:grid; justify-items:center; align-content:center; gap:2px;
        min-width:0; min-height:46px; padding:4px 0; border:1px solid #e6dcec;
        border-radius:10px; background:#fff; color:#342641; cursor:pointer;
      }
      .sm-book-option small { font-size:.65rem; color:#665971; }
      .sm-book-option[aria-pressed="true"] {
        border-color:#783ba3; background:#eee1f8; color:#54247a;
        box-shadow:inset 0 0 0 1px #783ba3;
      }
      .sm-book-hours { margin-top:15px; padding-top:13px; border-top:1px solid #e6dcec; }
      .sm-book-hours h3 { margin:0 0 9px; font-size:.95rem; }
      .sm-book-note { margin:10px 0; color:#63566d; font-size:.82rem; }
      .sm-book-primary {
        width:100%; min-height:46px; padding:8px 12px; border:0;
        border-radius:12px; background:#71379f; color:#fff; cursor:pointer;
      }
      .sm-book-primary:disabled { background:#e8dfed; color:#64586d; cursor:not-allowed; }
      .sm-book-success { text-align:center; padding-top:16px; }
      .sm-book-check {
        display:grid; place-items:center; width:72px; height:72px;
        margin:0 auto 14px; border:1px solid #a8d7bb; border-radius:50%;
        background:#e4f6eb; animation:sm-book-pop .4s ease-out both;
      }
      .sm-book-check svg { width:39px; height:39px; }
      .sm-book-check path {
        fill:none; stroke:#32875a; stroke-width:2.4; stroke-linecap:round;
        stroke-linejoin:round; stroke-dasharray:1;
        animation:sm-book-draw .48s .12s ease-out both;
      }
      @keyframes sm-book-pop { from { opacity:0; transform:scale(.75); } }
      @keyframes sm-book-draw { from { stroke-dashoffset:1; } to { stroke-dashoffset:0; } }
      @media (prefers-reduced-motion:reduce) {
        .sm-book-check, .sm-book-check path { animation:none; }
      }
    `;
    document.head.append(style);
  
    const dialog = document.createElement("dialog");
    dialog.id = "sm-booking";
    dialog.setAttribute("aria-labelledby", "sm-book-title");
    dialog.innerHTML = `
      <header class="sm-book-head">
        <h2 id="sm-book-title" tabindex="-1">Selecione data e hora</h2>
        <button type="button" class="sm-book-close" aria-label="Fechar agendamento">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </header>
      <div id="sm-book-profile" class="sm-book-profile"></div>
      <div id="sm-book-picker">
        <p id="sm-book-month" class="sm-book-month"></p>
        <div id="sm-book-days" class="sm-book-days" role="group" aria-label="Escolha a data"></div>
        <section class="sm-book-hours" aria-labelledby="sm-book-hours-title">
          <h3 id="sm-book-hours-title">Horários disponíveis</h3>
          <p id="sm-book-empty" class="sm-book-note"></p>
          <div id="sm-book-times" class="sm-book-times" role="group" aria-label="Escolha o horário"></div>
        </section>
        <p id="sm-book-selection" class="sm-book-note" role="status"></p>
        <button type="button" id="sm-book-confirm" class="sm-book-primary" disabled><strong>Agendar</strong></button>
      </div>
      <div id="sm-book-success" class="sm-book-success" hidden>
        <div class="sm-book-check" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m4 12 5 5L20 6" pathLength="1"/></svg>
        </div>
        <p id="sm-book-result"></p>
        <p class="sm-book-note">Nenhuma consulta real foi reservada.</p>
        <button type="button" id="sm-book-done" class="sm-book-primary"><strong>Voltar aos profissionais</strong></button>
      </div>
    `;
    document.body.append(dialog);
  
    const $ = id => document.getElementById(`sm-book-${id}`);
    const title = $("title"), days = $("days"), times = $("times"), confirm = $("confirm");
    const zone = "America/Sao_Paulo";
    const local = new Intl.DateTimeFormat("en-GB", {
      timeZone:zone, year:"numeric", month:"2-digit", day:"2-digit",
      hour:"2-digit", minute:"2-digit", hourCycle:"h23"
    });
    const format = options => new Intl.DateTimeFormat("pt-BR", { timeZone:"UTC", ...options });
    const fullDate = format({ weekday:"long", day:"numeric", month:"long", year:"numeric" });
    const shortDate = format({ day:"numeric", month:"short" });
    const weekdays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    const slots = Array.from({ length:10 }, (_, i) => 9 * 60 + i * 30);
    const reserved = new Set();
    const pad = value => String(value).padStart(2, "0");
    const clock = minutes => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
    let professional, opener, date = null, time = null;
  
    function nowInBrasilia() {
      const p = Object.fromEntries(local.formatToParts().map(({ type, value }) => [type, value]));
      return { day:Date.UTC(+p.year, +p.month - 1, +p.day), minute:+p.hour * 60 + +p.minute };
    }
  
    function bookingKey(day, minute) {
      return `${professional.id}:${day.getTime()}:${minute}`;
    }
  
    function isAvailable(day, minute, now) {
      const stamp = day.getTime();
      return slots.includes(minute) &&
        (stamp > now.day || (stamp === now.day && minute > now.minute)) &&
        !reserved.has(bookingKey(day, minute));
    }
  
    function option(label, handler) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sm-book-option";
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", label);
      button.addEventListener("click", () => {
        for (const sibling of button.parentElement.children) {
          sibling.setAttribute("aria-pressed", String(sibling === button));
        }
        handler();
      });
      return button;
    }
  
    function updateSelection() {
      confirm.disabled = date === null || time === null;
      $("selection").textContent = confirm.disabled
        ? "Horário de Brasília · agenda demonstrativa"
        : `Selecionado: ${fullDate.format(date)} às ${clock(time)} (Brasília).`;
    }
  
    function showTimes() {
      times.replaceChildren();
      $("hours-title").textContent = date
        ? `Horários disponíveis · ${shortDate.format(date)}`
        : "Horários disponíveis";
      const now = nowInBrasilia();
      const options = date ? slots.filter(minute => isAvailable(date, minute, now)) : [];
      $("empty").hidden = options.length > 0;
      $("empty").textContent = date
        ? "Não há horários disponíveis neste dia. Escolha outra data."
        : "Escolha uma data para ver os horários.";
      for (const minute of options) {
        const button = option(clock(minute), () => { time = minute; updateSelection(); });
        button.textContent = clock(minute);
        times.append(button);
      }
      updateSelection();
    }
  
    function openBooking(card, button) {
      professional = {
        id:card.dataset.psychologist,
        name:card.querySelector(".professional-name")?.textContent.trim() || "Profissional"
      };
      opener = button;
      date = time = null;
      const profile = $("profile");
      profile.replaceChildren();
      for (const selector of [".avatar", ".professional-info"]) {
        const source = card.querySelector(selector);
        if (source) profile.append(source.cloneNode(true));
      }
      title.textContent = "Selecione data e hora";
      dialog.removeAttribute("aria-describedby");
      profile.hidden = false;
      $("picker").hidden = false;
      $("success").hidden = true;
      const start = nowInBrasilia().day;
      const week = Array.from({ length:7 }, (_, i) => {
        const day = new Date(start);
        day.setUTCDate(day.getUTCDate() + i);
        return day;
      });
      $("month").textContent = `${shortDate.format(week[0])} – ${shortDate.format(week[6])}`;
      days.replaceChildren();
      for (const day of week) {
        const button = option(fullDate.format(day), () => {
          date = day;
          time = null;
          showTimes();
        });
        const weekday = document.createElement("small");
        weekday.textContent = weekdays[day.getUTCDay()];
        const number = document.createElement("strong");
        number.textContent = pad(day.getUTCDate());
        button.append(weekday, number);
        days.append(button);
      }
      showTimes();
      dialog.showModal();
      dialog.scrollTop = 0;
      title.focus({ preventScroll:true });
    }
  
    for (const card of cards) {
      const row = document.createElement("div");
      row.className = "sm-book-row";
      card.before(row);
      row.append(card);
  
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sm-book-open";
      const name = card.querySelector(".professional-name")?.textContent.trim() || "profissional";
      button.setAttribute("aria-label", `Abrir agenda de ${name}`);
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", dialog.id);
      button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
      button.addEventListener("click", () => openBooking(card, button));
      row.append(button);
    }
  
    confirm.addEventListener("click", () => {
      if (!date || time === null) return;
      if (!isAvailable(date, time, nowInBrasilia())) {
        time = null;
        showTimes();
        $("selection").textContent = "Esse horário não está mais disponível. Escolha outro.";
        (times.firstElementChild || days.querySelector('[aria-pressed="true"]'))?.focus();
        return;
      }
      reserved.add(bookingKey(date, time));
      title.textContent = "Agendamento concluído!";
      $("result").textContent = `Seu horário com ${professional.name}: ${fullDate.format(date)}, às ${clock(time)} (Brasília).`;
      dialog.setAttribute("aria-describedby", "sm-book-result");
      $("profile").hidden = true;
      $("picker").hidden = true;
      $("success").hidden = false;
      dialog.scrollTop = 0;
      title.focus({ preventScroll:true });
    });
  
    dialog.querySelector(".sm-book-close").addEventListener("click", () => dialog.close());
    $("done").addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => opener?.focus({ preventScroll:true }));
  })();
  // 4. Insira este bloco DENTRO do trecho que confirma o agendamento,
// depois da validação e antes de fechar o modal ou mudar de página.
// Não coloque no clique que apenas escolhe o profissional ou abre o modal.

// Este exemplo usa os cards do agendar.html do canvas. Se o modal já guarda
// o nome do profissional confirmado, use essa variável no lugar desta busca.
const nomeConfirmado = document
.querySelector(".professional-card.is-selected .professional-name")
?.textContent.trim();

if (nomeConfirmado) {
window.SafeMindNotificacoes.registrarAgendamento({
    profissional: nomeConfirmado
    // Se o seu fluxo já tem um ID de reserva, passe-o aqui:
    // , id: idDaReserva
    // O mesmo ID não cria outro aviso. Não use o ID do psicólogo:
    // agendamentos diferentes com a mesma pessoa devem gerar avisos separados.
});
}

// TESTE: na mesma aba, abra o dashboard (2 avisos de exemplo na primeira
// visita), confirme um agendamento, volte ao dashboard e abra o sininho.
// Deve aparecer o nome do profissional e o contador deve subir para 3.
// Depois, marque todos como lidos e entre em Perfil > Notificações:
// os avisos devem continuar na lista, mas sem contador de não lidas.
