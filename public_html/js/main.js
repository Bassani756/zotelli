// Removendo Service Worker para evitar problemas de cache agressivo
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(registrations => {
        for (let registration of registrations) {
            registration.unregister();
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // ─── Active Nav Link ───────────────────────────────────────
    const currentPage = window.location.pathname.split('/').pop() || 'onepage.html';
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop().split('#')[0] || 'onepage.html';
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // ─── Mobile Menu Logic ─────────────────────────────────────
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const menuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (menuToggle && menuOverlay) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            menuOverlay.classList.toggle('active');
            const isOpen = menuOverlay.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                menuOverlay.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
                document.body.style.overflow = '';
            });
        });
    }

    // ─── Scroll Reveal Animations ──────────────────────────────
    const revealElements = document.querySelectorAll(
        '.service-main, .indicated-box, .process-step, ' +
        '.about-text, .approach-card, .box, .contact-card, .get-card, ' +
        '.faq-item, .about-hero h1, .about-hero p, .benefits-card, ' +
        '.approach-item, .section-title'
    );

    // Sem IntersectionObserver ou com movimento reduzido, o conteúdo fica sempre visível.
    const canAnimate = 'IntersectionObserver' in window &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (canAnimate) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target); // Stop watching once revealed
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(el => {
            el.classList.add('reveal-init');
            revealObserver.observe(el);
        });

    }
    // ─── FAQ Accordion Logic ───────────────────────────────────
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(other => {
                    other.classList.remove('active');
                    const otherQuestion = other.querySelector('.faq-question');
                    if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
                });
                if (!isActive) {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });

    // ─── WhatsApp Click Fallback ───────────────────────────────
    const whatsappUrl = 'https://api.whatsapp.com/send?phone=554195819668';
    document.addEventListener('click', (e) => {
        const target = e.target.closest('a, button');
        if (!target) return;
        const text = target.innerText.toLowerCase();
        
        // Se for um botão de especialista, análise técnica ou fale conosco
        if (text.includes('especialista') || text.includes('análise técnica') || text.includes('fale conosco')) {
            // Previne a ação padrão para termos certeza que nosso script vai rodar
            if (target.tagName === 'BUTTON' || target.tagName === 'A') {
                e.preventDefault();
                window.open(whatsappUrl, '_blank');
            }
        }
    });
});
