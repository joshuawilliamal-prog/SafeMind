document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('professional-list');
    const status = document.getElementById('selection-status');
    const cards = Array.from(list.querySelectorAll('.professional-card'));
    const pins = Array.from(document.querySelectorAll('.psychologist-pin'));

    function selectPsychologist(id) {
        const selectedCard = cards.find((card) => card.dataset.psychologist === id);
        if (!selectedCard) return;

        list.classList.add('has-selection');

        cards.forEach((card) => {
            const isSelected = card === selectedCard;
            card.classList.toggle('is-selected', isSelected);
            card.setAttribute('aria-pressed', String(isSelected));
        });

        pins.forEach((pin) => {
            const isSelected = pin.dataset.psychologist === id;
            pin.classList.toggle('is-selected', isSelected);
            pin.setAttribute('aria-pressed', String(isSelected));
        });

        const name = selectedCard.querySelector('.professional-name').textContent.replace(/^Psicólog[oa]\s+/, '');
        status.textContent = `${name} selecionado. Distância, avaliação e valor estão no perfil.`;
    }

    cards.forEach((card) => {
        card.addEventListener('click', () => selectPsychologist(card.dataset.psychologist));
    });

    pins.forEach((pin) => {
        pin.addEventListener('click', () => selectPsychologist(pin.dataset.psychologist));
    });

    selectPsychologist(cards[0].dataset.psychologist);
});
