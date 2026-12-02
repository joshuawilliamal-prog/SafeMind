(() => {
    const navItemSelector = '.bottom-nav-container .nav-tab-btn, .bottom-nav .nav-item';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;

        const navItem = event.target.closest(navItemSelector);
        if (!navItem) return;

        const href = navItem instanceof HTMLAnchorElement
            ? navItem.getAttribute('href')
            : navItem.dataset.navHref;

        navItem.classList.remove('is-activating');
        void navItem.offsetWidth;
        navItem.classList.add('is-activating');
        window.setTimeout(() => navItem.classList.remove('is-activating'), 360);

        if (!href || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (navItem instanceof HTMLAnchorElement && navItem.target && navItem.target !== '_self') return;

        const destination = new URL(href, window.location.href);
        if (destination.origin !== window.location.origin) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        if (destination.pathname === window.location.pathname
            && destination.search === window.location.search) {
            return;
        }

        if (prefersReducedMotion.matches) {
            window.location.assign(destination.href);
            return;
        }

        window.setTimeout(() => window.location.assign(destination.href), 320);
    }, true);
})();
