// ========================================================
// SafeMind Dashboard - Interações e Carrossel Stacked 3D
// ========================================================

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. CARREGAMENTO DO NOME DO USUÁRIO
    // ----------------------------------------------------
    const greetingUsername = document.getElementById('welcome-name');
    const storedName = localStorage.getItem('userName');
    if (greetingUsername && storedName) {
        greetingUsername.textContent = storedName;
    }

    // ----------------------------------------------------
    // 2. TRANSIÇÃO DE SELEÇÃO DO HUMOR (COMO VOCÊ ESTÁ HOJE?)
    // ----------------------------------------------------
    const moodOptionsContainer = document.getElementById('mood-options-container');
    const moodSelectedContainer = document.getElementById('mood-selected-container');
    const selectedMoodText = document.getElementById('selected-mood-text');
    const detailsSection = document.getElementById('details-section');
    const btnChangeMood = document.getElementById('btn-change-mood');
    const selectedPillCard = document.getElementById('selected-pill-card');
    const moodButtons = document.querySelectorAll('.mood-option-card');

    function applyMoodSelection(mood) {
        selectedMoodText.textContent = mood;

        // Oculta a lista de opções e foca no card selecionado
        moodOptionsContainer.style.display = 'none';
        moodSelectedContainer.style.display = 'block';

        // Revela a seção com o carrossel e relatório semanal
        detailsSection.style.display = 'block';

        // Atualiza a marcação no relatório semanal para hoje
        markTodayMood(mood);

        // Salva a escolha do dia
        localStorage.setItem('safemind_today_mood', mood);
    }

    function resetMoodSelection() {
        // Oculta os detalhes e o card selecionado
        detailsSection.style.display = 'none';
        moodSelectedContainer.style.display = 'none';

        // Reexibe a lista das 4 opções
        moodOptionsContainer.style.display = 'flex';
        localStorage.removeItem('safemind_today_mood');
    }

    moodButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const mood = btn.getAttribute('data-mood');
            applyMoodSelection(mood);
        });
    });

    if (btnChangeMood) {
        btnChangeMood.addEventListener('click', (e) => {
            e.stopPropagation();
            resetMoodSelection();
        });
    }

    if (selectedPillCard) {
        selectedPillCard.addEventListener('click', (e) => {
            if (e.target !== btnChangeMood && !btnChangeMood.contains(e.target)) {
                resetMoodSelection();
            }
        });
    }

    // ----------------------------------------------------
    // 3. CARROSSEL 3D STACKED (carousel-07.tsx em Vanilla JS)
    // ----------------------------------------------------
    const slidesData = [
        {
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
            title: "Meditação Guiada",
            description: "Respire fundo e encontre a serenidade para acalmar a mente.",
            badge: "Mindfulness",
            href: "meditacao.html"
        },
        {
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
            title: "Caminhada ao Ar Livre",
            description: "Perceba o caminho com atenção e sem pressa.",
            badge: "Natureza",
            href: "caminhada.html"
        },
        {
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
            title: "Músicas Relaxantes",
            description: "Escolha sons ambientes suaves para sua pausa.",
            badge: "Sons da Alma",
            href: "sons.html"
        },
        {
            image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
            title: "Diário de Gratidão",
            description: "Guarde um detalhe do dia que queira lembrar.",
            badge: "Reflexão",
            href: "gratidao.html"
        },
        {
            image: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=800&q=80",
            title: "Respiração Profunda",
            description: "Siga o círculo e encontre seu ritmo com calma.",
            badge: "Serenidade",
            href: "respiracao.html"
        }
    ];

    const cardsWrapper = document.getElementById('carousel-cards-wrapper');
    const dragSurface = document.getElementById('carousel-drag-surface');
    const dotsContainer = document.getElementById('carousel-dots');

    const totalSlides = slidesData.length;
    let currentProgress = 0;
    let targetProgress = 0;
    let isDragging = false;
    let startX = 0;
    let lastX = 0;
    let dragVelocity = 0;
    let hasDragged = false;
    let animFrame = null;
    const openableSlideIndexes = slidesData
        .map((slide, index) => slide.href ? index : -1)
        .filter(index => index >= 0);

    // Configuração de responsividade idêntica ao carousel-07.tsx
    function getCarouselConfig() {
        const width = window.innerWidth;
        if (width < 640) {
            return {
                distanceDivisor: 130,
                velocityDivisor: 500,
                sensitivity: 180,
                xMultiplier: 95,
                yMultiplier: 16,
                rotationMultiplier: 7,
                scaleReduction: 0.08
            };
        }
        return {
            distanceDivisor: 160,
            velocityDivisor: 650,
            sensitivity: 220,
            xMultiplier: 120,
            yMultiplier: 22,
            rotationMultiplier: 9,
            scaleReduction: 0.1
        };
    }

    // Renderização inicial dos cards HTML
    cardsWrapper.innerHTML = '';
    dotsContainer.innerHTML = '';

    slidesData.forEach((slide, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'carousel-stack-card';
        cardEl.dataset.index = index;

        cardEl.innerHTML = `
            <img src="${slide.image}" alt="${slide.title}" class="carousel-card-img" loading="lazy">
            <div class="carousel-card-overlay"></div>
            <div class="carousel-badge">${slide.badge}</div>
            <div class="carousel-card-info">
                <p class="carousel-card-title">${slide.title}</p>
                <p class="carousel-card-desc">${slide.description}</p>
                ${slide.href ? '<span class="carousel-card-action">Toque para iniciar</span>' : ''}
            </div>
        `;
        cardsWrapper.appendChild(cardEl);

        // Bolinha indicadora
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Mostrar atividade: ${slide.title}`);
        dot.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
            animateToProgress(index);
        });
        dotsContainer.appendChild(dot);
    });

    const cardElements = cardsWrapper.querySelectorAll('.carousel-stack-card');
    const dotElements = dotsContainer.querySelectorAll('.carousel-dot');

    // Atualiza a posição 3D de cada card conforme o progresso
    function updateCarouselPositions() {
        const config = getCarouselConfig();

        cardElements.forEach((card, index) => {
            let diff = (index - currentProgress) % totalSlides;
            if (diff > totalSlides / 2) diff -= totalSlides;
            if (diff < -totalSlides / 2) diff += totalSlides;

            const x = diff * config.xMultiplier;
            const absDiff = Math.abs(diff);
            const rotate = absDiff < 0.05 ? 0 : diff * config.rotationMultiplier;
            const y = absDiff < 0.05 ? 0 : absDiff * config.yMultiplier;
            const scale = Math.max(0.65, 1 - absDiff * config.scaleReduction);
            const opacity = Math.max(0, 1 - absDiff * 0.45);
            const zIndex = Math.round(100 - absDiff * 10);

            card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${scale})`;
            card.style.opacity = opacity.toFixed(2);
            card.style.zIndex = zIndex;
        });

        // Atualiza a bolinha ativa
        const activeIdx = ((Math.round(currentProgress) % totalSlides) + totalSlides) % totalSlides;
        dotElements.forEach((dot, i) => {
            dot.classList.toggle('active', i === activeIdx);
            dot.setAttribute('aria-pressed', i === activeIdx ? 'true' : 'false');
        });

        const selectedSlide = slidesData[activeIdx];
        dragSurface.setAttribute(
            'aria-label',
            selectedSlide.href
                ? `Abrir ${selectedSlide.title}. Use Enter ou Espaço para começar.`
                : `Carrossel de atividades. Atividade selecionada: ${selectedSlide.title}. Use os indicadores para escolher.`
        );
        dragSurface.classList.toggle('can-open', Boolean(selectedSlide.href));
    }

    // Animação com física suave (Spring-like)
    function animateToProgress(target) {
        targetProgress = target;
        cancelAnimationFrame(animFrame);

        function step() {
            const diff = targetProgress - currentProgress;
            if (Math.abs(diff) < 0.001) {
                currentProgress = targetProgress;
                updateCarouselPositions();
                return;
            }
            currentProgress += diff * 0.18;
            updateCarouselPositions();
            animFrame = requestAnimationFrame(step);
        }
        step();
    }

    // Eventos de Toque e Mouse (Drag / Swipe)
    function onDragStart(clientX) {
        isDragging = true;
        startX = clientX;
        lastX = clientX;
        dragVelocity = 0;
        hasDragged = false;
        cancelAnimationFrame(animFrame);
    }

    function onDragMove(clientX) {
        if (!isDragging) return;
        const deltaX = clientX - lastX;
        if (Math.abs(clientX - startX) > 8) hasDragged = true;
        dragVelocity = deltaX;
        lastX = clientX;

        const config = getCarouselConfig();
        currentProgress -= deltaX / config.sensitivity;
        updateCarouselPositions();
    }

    function onDragEnd() {
        if (!isDragging) return;
        isDragging = false;

        const config = getCarouselConfig();
        const velocityShift = -dragVelocity / 15;
        let finalTarget = Math.round(currentProgress + velocityShift);

        animateToProgress(finalTarget);
    }

    dragSurface.addEventListener('click', (event) => {
        if (hasDragged) {
            hasDragged = false;
            return;
        }

        const activeIdx = ((Math.round(currentProgress) % totalSlides) + totalSlides) % totalSlides;
        if (!openableSlideIndexes.includes(activeIdx)) return;

        if (event.detail !== 0) {
            const cardBounds = cardElements[activeIdx].getBoundingClientRect();
            const isInsideSelectedCard = event.clientX >= cardBounds.left
                && event.clientX <= cardBounds.right
                && event.clientY >= cardBounds.top
                && event.clientY <= cardBounds.bottom;
            if (!isInsideSelectedCard) return;
        }

        window.location.assign(slidesData[activeIdx].href);
    });

    dragSurface.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            hasDragged = false;
            return;
        }

        const currentIndex = Math.round(currentProgress);
        let nextIndex;

        if (event.key === 'ArrowRight') nextIndex = currentIndex + 1;
        else if (event.key === 'ArrowLeft') nextIndex = currentIndex - 1;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = totalSlides - 1;
        else return;

        hasDragged = false;
        event.preventDefault();
        animateToProgress(nextIndex);
    });

    // Ouvintes Touch no drag surface
    dragSurface.addEventListener('touchstart', (e) => {
        onDragStart(e.touches[0].clientX);
    }, { passive: true });

    dragSurface.addEventListener('touchmove', (e) => {
        onDragMove(e.touches[0].clientX);
    }, { passive: true });

    dragSurface.addEventListener('touchend', onDragEnd);

    // Ouvintes Mouse no drag surface
    dragSurface.addEventListener('mousedown', (e) => {
        onDragStart(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
        onDragMove(e.clientX);
    });

    window.addEventListener('mouseup', () => {
        if (isDragging) onDragEnd();
    });

    // Inicialização da posição do carrossel na montagem
    window.addEventListener('resize', updateCarouselPositions);
    updateCarouselPositions();

    // Re-calcula e centraliza perfeitamente quando a seção se tornar visível
    const observer = new MutationObserver(() => {
        if (detailsSection.style.display !== 'none') {
            updateCarouselPositions();
        }
    });
    observer.observe(detailsSection, { attributes: true, attributeFilter: ['style'] });

    // ----------------------------------------------------
    // 4. RELATÓRIO SEMANAL (CALENDÁRIO DOODLE & INFOGRÁFICO)
    // ----------------------------------------------------
    const todayIndex = new Date().getDay(); // 0 a 6 (Domingo a Sábado)

    // Destaca o dia de hoje no cabeçalho
    const dayHeaders = document.querySelectorAll('.day-header-cell');
    if (dayHeaders[todayIndex]) {
        dayHeaders[todayIndex].classList.add('is-today');
    }

    const daySlots = document.querySelectorAll('.day-slot-cell');
    if (daySlots[todayIndex]) {
        daySlots[todayIndex].classList.add('is-today');
    }

    // Histórico semanal de humor simulado/persistido
    const defaultWeeklyHistory = {
        0: "Estou bem",
        1: "Estou muito bem",
        2: "Estou mal",
        3: "Estou bem",
        4: "Estou muito bem",
        5: "Estou bem",
        6: "Estou bem"
    };

    function getWeeklyHistory() {
        try {
            const raw = localStorage.getItem('safemind_weekly_history');
            return raw ? JSON.parse(raw) : { ...defaultWeeklyHistory };
        } catch (e) {
            return { ...defaultWeeklyHistory };
        }
    }

    function saveWeeklyHistory(history) {
        localStorage.setItem('safemind_weekly_history', JSON.stringify(history));
    }

    // Mapeamento de valor numérico para cada humor (para a curva do gráfico)
    const moodScoreMap = {
        "Estou muito bem": 90,
        "Estou bem": 70,
        "Estou mal": 40,
        "Estou muito mal": 20
    };

    const moodColorMap = {
        "Estou muito bem": "#8ed081",
        "Estou bem": "#95b8f6",
        "Estou mal": "#f3ba77",
        "Estou muito mal": "#e59393"
    };

    function renderWeeklyCalendarSlots() {
        const history = getWeeklyHistory();
        daySlots.forEach(slot => {
            const dayNum = parseInt(slot.getAttribute('data-day'), 10);
            const mood = history[dayNum];
            if (mood) {
                const color = moodColorMap[mood] || "#bd99b9";
                slot.innerHTML = `
                    <div class="mood-badge-dot" style="background: ${color};" title="${mood}">
                        ✓
                    </div>
                `;
            } else {
                slot.innerHTML = '';
            }
        });
    }

    function markTodayMood(mood) {
        const history = getWeeklyHistory();
        history[todayIndex] = mood;
        saveWeeklyHistory(history);
        renderWeeklyCalendarSlots();
        updateInfographicData();
    }

    // Clique em qualquer slot da semana para alternar/ver
    daySlots.forEach(slot => {
        slot.addEventListener('click', () => {
            const dayNum = parseInt(slot.getAttribute('data-day'), 10);
            const history = getWeeklyHistory();
            if (history[dayNum]) {
                delete history[dayNum];
            } else {
                history[dayNum] = "Estou bem";
            }
            saveWeeklyHistory(history);
            renderWeeklyCalendarSlots();
            updateInfographicData();
        });
    });

    // Atualização e animação do Infográfico
    function updateInfographicData() {
        const history = getWeeklyHistory();
        const days = [0, 1, 2, 3, 4, 5, 6];

        let totalScore = 0;
        let count = 0;
        let greatCount = 0;
        let goodCount = 0;
        let badCount = 0;

        const points = [];
        const svgWidth = 320;
        const svgHeight = 70;
        const paddingX = 20;
        const stepX = (svgWidth - paddingX * 2) / 6;

        days.forEach((day, idx) => {
            const mood = history[day] || "Estou bem";
            const score = moodScoreMap[mood] || 60;
            totalScore += score;
            count++;

            if (mood === "Estou muito bem") greatCount++;
            else if (mood === "Estou bem") goodCount++;
            else badCount++;

            // Y invertido no SVG: score 100 fica no topo (y=10), score 0 na base (y=65)
            const x = paddingX + idx * stepX;
            const y = svgHeight - (score / 100) * (svgHeight - 16) + 5;
            points.push({ x, y, score, mood, day });
        });

        // Atualiza nota média de equilíbrio
        const avgScore = Math.round(totalScore / count);
        const infoScoreNum = document.getElementById('info-score-num');
        if (infoScoreNum) {
            infoScoreNum.textContent = `${avgScore}%`;
        }

        // Atualiza texto resumo
        const summaryText = document.getElementById('info-summary-text');
        if (summaryText) {
            if (avgScore >= 75) {
                summaryText.textContent = "Sua semana foi predominantemente positiva e com alta energia!";
            } else if (avgScore >= 50) {
                summaryText.textContent = "Sua semana manteve um equilíbrio constante com momentos de resiliência.";
            } else {
                summaryText.textContent = "Semana mais delicada. Lembre-se de respirar fundo e praticar o autocuidado.";
            }
        }

        // Desenha a linha suave em SVG usando Bezier Catmull-Rom
        let lineD = `M ${points[0].x} ${points[0].y}`;
        for (let i = 0; i < points.length - 1; i++) {
            const p0 = points[i];
            const p1 = points[i + 1];
            const cx = (p0.x + p1.x) / 2;
            lineD += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
        }

        const linePath = document.getElementById('chart-line-path');
        const areaPath = document.getElementById('chart-area-path');
        if (linePath && areaPath) {
            linePath.setAttribute('d', lineD);
            // Área fecha no rodapé do SVG
            const areaD = `${lineD} L ${points[points.length - 1].x} ${svgHeight + 15} L ${points[0].x} ${svgHeight + 15} Z`;
            areaPath.setAttribute('d', areaD);
        }

        // Desenha os pontos clicáveis no gráfico
        const pointsGroup = document.getElementById('chart-points-group');
        if (pointsGroup) {
            pointsGroup.innerHTML = '';
            points.forEach((pt, i) => {
                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('cx', pt.x);
                circle.setAttribute('cy', pt.y);
                circle.setAttribute('r', i === todayIndex ? '5.5' : '4');
                circle.setAttribute('fill', i === todayIndex ? '#674d8c' : '#ffffff');
                circle.setAttribute('stroke', '#8d7cb5');
                circle.setAttribute('stroke-width', '2.5');
                circle.setAttribute('class', 'chart-point');
                circle.setAttribute('data-day', pt.day);

                const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
                title.textContent = `Dia: ${pt.mood}`;
                circle.appendChild(title);

                pointsGroup.appendChild(circle);
            });
        }

        // Atualiza barras de distribuição
        const barGreat = document.getElementById('bar-great');
        const barGood = document.getElementById('bar-good');
        const barBad = document.getElementById('bar-bad');

        if (barGreat) {
            barGreat.style.width = `${(greatCount / 7) * 100}%`;
            document.getElementById('metric-great-val').textContent = `${greatCount} dia${greatCount !== 1 ? 's' : ''}`;
        }
        if (barGood) {
            barGood.style.width = `${(goodCount / 7) * 100}%`;
            document.getElementById('metric-good-val').textContent = `${goodCount} dia${goodCount !== 1 ? 's' : ''}`;
        }
        if (barBad) {
            barBad.style.width = `${(badCount / 7) * 100}%`;
            document.getElementById('metric-bad-val').textContent = `${badCount} dia${badCount !== 1 ? 's' : ''}`;
        }
    }

    // Botão de alternar exibição do infográfico
    const btnToggleInfographic = document.getElementById('btn-toggle-infographic');
    const infographicContainer = document.getElementById('infographic-container');
    if (btnToggleInfographic && infographicContainer) {
        btnToggleInfographic.addEventListener('click', () => {
            const isHidden = infographicContainer.style.display === 'none';
            infographicContainer.style.display = isHidden ? 'block' : 'none';
            if (isHidden) {
                updateInfographicData();
            }
        });
    }

    // Inicialização do calendário e infográfico
    renderWeeklyCalendarSlots();
    updateInfographicData();

    // Se já havia um humor registrado hoje, restaura automaticamente
    const savedMood = localStorage.getItem('safemind_today_mood');
    if (savedMood) {
        applyMoodSelection(savedMood);
    }

    // ----------------------------------------------------
    // 5. NAVEGAÇÃO INFERIOR FLUTUANTE (HOME vs PERFIL)
    // ----------------------------------------------------
    const tabHome = document.getElementById('tab-home');
    const tabProfile = document.getElementById('tab-profile');
    const tabSafemind = document.getElementById('tab-safemind');
    const dashboardView = document.getElementById('dashboard-view');
    const profileView = document.getElementById('profile-view');
    const navTabs = document.querySelectorAll('.nav-tab-btn');

    function switchToTab(tabName) {
        navTabs.forEach(t => t.classList.remove('active'));

        if (tabName === 'profile') {
            if (tabProfile) tabProfile.classList.add('active');
            if (dashboardView) dashboardView.style.display = 'none';
            if (profileView) {
                profileView.style.display = 'block';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        } else {
            // Default: Home / Dashboard
            if (tabHome) tabHome.classList.add('active');
            if (profileView) profileView.style.display = 'none';
            if (dashboardView) {
                dashboardView.style.display = 'block';
                if (detailsSection && detailsSection.style.display !== 'none') {
                    updateCarouselPositions();
                }
            }
        }
    }

    if (tabHome) {
        tabHome.addEventListener('click', () => switchToTab('home'));
    }

    if (tabProfile) {
        tabProfile.addEventListener('click', () => {
            window.location.href = 'perfil.html';
        });
    }

    if (tabSafemind) {
        tabSafemind.addEventListener('click', () => {
            window.location.href = 'agendar.html';
        });
    }

    // Atualiza nome no perfil caso esteja logado
    const profileDisplayName = document.getElementById('profile-display-name');
    const profileName = localStorage.getItem('userName');
    if (profileDisplayName && profileName) {
        profileDisplayName.textContent = profileName;
    }

    // Menu Hamburguer
    const menuToggle = document.getElementById('menu-toggle');
    const profileMenuToggle = document.getElementById('profile-menu-toggle');
    [menuToggle, profileMenuToggle].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                btn.style.transform = 'scale(0.88)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 150);
            });
        }
    });
});
