document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.site-nav');
    const toggle = document.querySelector('[data-nav-toggle]');
    const menu = document.querySelector('[data-nav-menu]');
    const revealNodes = document.querySelectorAll('[data-reveal]');
    const yearNode = document.querySelector('[data-year]');

    if (yearNode) {
        yearNode.textContent = new Date().getFullYear();
    }

    if (nav) {
        const updateNavState = () => {
            nav.classList.toggle('is-scrolled', window.scrollY > 8);
        };

        updateNavState();
        window.addEventListener('scroll', updateNavState, { passive: true });
    }

    if (toggle && menu) {
        const setExpanded = (expanded) => {
            toggle.setAttribute('aria-expanded', String(expanded));
            toggle.setAttribute('aria-label', expanded ? 'Fechar menu' : 'Abrir menu');
            menu.classList.toggle('is-open', expanded);
        };

        toggle.addEventListener('click', () => {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            setExpanded(!isExpanded);
        });

        menu.addEventListener('click', (event) => {
            if (event.target.closest('a')) {
                setExpanded(false);
            }
        });

        document.addEventListener('click', (event) => {
            if (!menu.classList.contains('is-open')) {
                return;
            }

            if (menu.contains(event.target) || toggle.contains(event.target)) {
                return;
            }

            setExpanded(false);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                setExpanded(false);
            }
        });
    }

    if ('IntersectionObserver' in window && revealNodes.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const observer = new IntersectionObserver((entries, io) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.16,
            rootMargin: '0px 0px -80px 0px'
        });

        revealNodes.forEach((node) => observer.observe(node));
    } else {
        revealNodes.forEach((node) => node.classList.add('is-visible'));
    }
});
