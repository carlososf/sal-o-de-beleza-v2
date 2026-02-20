/* ════════════════════════════════════════════════
   MAISON ÉLYSIAN — JavaScript de Interações
   ════════════════════════════════════════════════ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ──────── NAVIGATION: SCROLL + TOGGLE ──────── */
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    // Scroll behavior
    const handleNavScroll = () => {
        if (window.scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // Mobile toggle
    navToggle?.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        navToggle.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle?.classList.remove('open');
            navToggle?.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    /* ──────── REVEAL ON SCROLL ──────── */
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Don't unobserve so animation only triggers once
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    /* ──────── COUNTER ANIMATION ──────── */
    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.target, 10);
                    if (isNaN(target)) return;
                    animateCounter(el, target);
                    counterObserver.unobserve(el);
                }
            });
        },
        { threshold: 0.5 }
    );

    document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

    function animateCounter(el, target) {
        const duration = 2000;
        const start = performance.now();
        const isLarge = target >= 100;

        const step = (timestamp) => {
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            if (target === 8000) {
                el.textContent = '+' + current.toLocaleString('pt-BR');
            } else if (target === 500) {
                el.textContent = '+' + current;
            } else if (target === 100) {
                el.textContent = current + '%';
            } else {
                el.textContent = '+' + current;
            }

            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }

    /* ──────── TESTIMONIALS CAROUSEL ──────── */
    const track = document.getElementById('testimonials-track');
    const dots = document.querySelectorAll('.testimonials__dot');
    const prevBtn = document.getElementById('test-prev');
    const nextBtn = document.getElementById('test-next');
    let currentIndex = 0;
    let autoPlayInterval;

    const testimonials = track ? track.querySelectorAll('.testimonial') : [];
    const total = testimonials.length;

    function goToSlide(index) {
        currentIndex = ((index % total) + total) % total;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
    }

    prevBtn?.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        resetAutoPlay();
    });

    nextBtn?.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        resetAutoPlay();
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.dataset.index, 10));
            resetAutoPlay();
        });
    });

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => goToSlide(currentIndex + 1), 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    if (total > 0) startAutoPlay();

    // Touch / swipe support
    if (track) {
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        track.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
                resetAutoPlay();
            }
        }, { passive: true });
    }

    /* ──────── PARALLAX HERO ──────── */
    const heroImg = document.querySelector('.hero__img');
    if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const speed = 0.3;
            heroImg.style.transform = `scale(1.05) translateY(${scrolled * speed}px)`;
        }, { passive: true });
    }

    /* ──────── GOLD LINE HOVER EFFECT ──────── */
    document.querySelectorAll('.gold-line').forEach(line => {
        line.addEventListener('mouseenter', () => {
            line.style.width = '90px';
            line.style.transition = 'width 0.4s ease';
        });
        line.addEventListener('mouseleave', () => {
            line.style.width = '';
        });
    });

    /* ──────── SMOOTH CURSOR GLOW ON CARDS ──────── */
    document.querySelectorAll('.exp-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--x', x + '%');
            card.style.setProperty('--y', y + '%');
        });
    });

    /* ──────── WHATSAPP FLOAT HIDE ON TOP ──────── */
    const waFloat = document.getElementById('whatsapp-float');
    if (waFloat) {
        window.addEventListener('scroll', () => {
            if (window.scrollY < 300) {
                waFloat.style.opacity = '0';
                waFloat.style.pointerEvents = 'none';
            } else {
                waFloat.style.opacity = '1';
                waFloat.style.pointerEvents = '';
            }
        }, { passive: true });
    }

    /* ──────── ACTIVE NAV LINK HIGHLIGHT ──────── */
    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav__link');

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinkEls.forEach(link => {
                        link.classList.toggle(
                            'active',
                            link.getAttribute('href') === `#${entry.target.id}`
                        );
                    });
                }
            });
        },
        { threshold: 0.5 }
    );
    sections.forEach(s => sectionObserver.observe(s));

    /* ──────── GALLERY LIGHTBOX (simple) ──────── */
    document.querySelectorAll('.gallery__item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (!img) return;
            const overlay = document.createElement('div');
            overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 9999;
        background: rgba(12,12,12,0.97);
        display: flex; align-items: center; justify-content: center;
        cursor: zoom-out; animation: fadeIn 0.3s ease;
      `;
            const imgEl = document.createElement('img');
            imgEl.src = img.src;
            imgEl.alt = img.alt;
            imgEl.style.cssText = `
        max-width: 90vw; max-height: 90vh;
        object-fit: contain; border: 1px solid rgba(198,167,105,0.2);
      `;
            overlay.appendChild(imgEl);
            overlay.addEventListener('click', () => overlay.remove());
            document.addEventListener('keydown', (e) => { if (e.key === 'Escape') overlay.remove(); }, { once: true });
            document.body.appendChild(overlay);
        });
    });

    // Add keyframe for lightbox
    const styleEl = document.createElement('style');
    styleEl.textContent = `
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .nav__link.active { color: var(--c-gold) !important; }
  `;
    document.head.appendChild(styleEl);

    /* ──────── LOG ──────── */
    console.log('%c MAISON ÉLYSIAN ', 'background: #C6A769; color: #0C0C0C; font-size: 16px; font-weight: bold; padding: 6px 16px;');
    console.log('%c Alta Costura em Beleza ', 'color: #C6A769; font-size: 12px;');

});
