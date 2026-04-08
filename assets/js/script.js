/* ============================================
   МИНИСТЕРСТВО ИИ - INTERACTIVE SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // MOBILE MENU
    // ============================================
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = mobileMenu?.querySelectorAll('a');

    if (burger && mobileMenu) {
        burger.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileLinks?.forEach(link => {
            link.addEventListener('click', function() {
                burger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = document.querySelector('.nav')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const nav = document.querySelector('.nav');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            nav?.classList.add('scrolled');
        } else {
            nav?.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll
        if (currentScroll > lastScroll && currentScroll > 300) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // ============================================
    // ANIMATE ELEMENTS ON SCROLL
    // ============================================
    const animateElements = document.querySelectorAll('.problem-card, .root-card, .benefit-card, .team-card, .whom-card, .result-card, .case-card, .process-step');

    const animateObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        animateObserver.observe(el);
    });

    // ============================================
    // COUNTER ANIMATION
    // ============================================
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString('ru-RU');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString('ru-RU');
            }
        }, 16);
    }

    // Animate counters when they come into view (только для денежных сумм)
    const counters = document.querySelectorAll('.result-amount');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const text = entry.target.textContent.trim();

                // Пропускаем проценты, ROI и множители - НЕ трогаем их вообще
                if (text.includes('%') || text.includes('ROI') || text.includes('×') || text.startsWith('+')) {
                    // Просто оставляем как есть, ничего не меняем
                    return;
                }

                // Только для денежных сумм (содержат числа и $ или ₽)
                const number = parseInt(text.replace(/\D/g, ''));
                if (number && (text.includes('$') || text.includes('₽') || /^\d/.test(text))) {
                    const suffix = text.includes('$') ? '' : ' ₽';
                    const prefix = text.includes('$') ? '$' : '';
                    animateCounter(entry.target, number, 1500);
                    setTimeout(() => {
                        entry.target.textContent = prefix + number.toLocaleString('ru-RU') + suffix;
                    }, 1600);
                }
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ============================================
    // PARTICLE EFFECT - НА ВЕСЬ САЙТ С АДАПТИВНЫМ ЦВЕТОМ
    // ============================================

    // Создаём контейнер для частиц если его нет
    let particlesContainer = document.getElementById('particles');
    if (!particlesContainer) {
        particlesContainer = document.createElement('div');
        particlesContainer.id = 'particles';
        document.body.appendChild(particlesContainer);
    }

    // Убедимся что контейнер имеет правильные стили
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9998;
        overflow: visible;
    `;

    // Функция определения цвета частицы в зависимости от позиции на экране
    function getParticleColor(y) {
        const scrollTop = window.pageYOffset;
        const absoluteY = scrollTop + y;

        // Находим секцию на этой позиции
        const sections = document.querySelectorAll('section');
        let isLightSection = false;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const sectionTop = scrollTop + rect.top;
            const sectionBottom = sectionTop + rect.height;

            if (absoluteY >= sectionTop && absoluteY <= sectionBottom) {
                isLightSection = section.classList.contains('section-light') ||
                                 section.classList.contains('section-gradient');
            }
        });

        // Цвета для тёмных и светлых секций
        if (isLightSection) {
            // На светлом фоне - тёмно-оранжевые частицы (менее заметные - уменьшено на 30%)
            const opacity = Math.random() * 0.35 + 0.2;
            return {
                bg: `rgba(180, 60, 20, ${opacity})`,
                glow: `rgba(180, 60, 20, ${opacity * 0.5})`
            };
        } else {
            // На тёмном фоне - светло-оранжевые/золотые частицы (менее заметные - уменьшено на 30%)
            const opacity = Math.random() * 0.4 + 0.25;
            return {
                bg: `rgba(255, 180, 100, ${opacity})`,
                glow: `rgba(255, 160, 60, ${opacity * 0.6})`
            };
        }
    }

    function createParticle() {
        if (!particlesContainer) return;

        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 6 + 3; // Частицы чуть крупнее
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 50;
        const duration = Math.random() * 5000 + 6000;

        // Получаем цвет для начальной позиции
        const colors = getParticleColor(startY);

        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${colors.bg};
            border-radius: 50%;
            left: ${startX}px;
            top: ${startY}px;
            pointer-events: none;
            box-shadow: 0 0 ${size * 4}px ${colors.glow}, 0 0 ${size * 2}px ${colors.bg};
            z-index: 9998;
        `;

        particlesContainer.appendChild(particle);

        // Animate
        const animation = particle.animate([
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: `translateY(-${window.innerHeight + 200}px) scale(0.5)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'ease-out'
        });

        animation.onfinish = () => particle.remove();
    }

    // Create particles periodically - каждые 400ms (уменьшено в 2 раза для оптимизации)
    setInterval(createParticle, 400);

    // Создадим несколько начальных частиц (уменьшено для оптимизации)
    for (let i = 0; i < 8; i++) {
        setTimeout(createParticle, i * 150);
    }

    // ============================================
    // TYPING EFFECT FOR HERO
    // ============================================
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.animation = 'fadeInUp 1s ease-out';
        }, 300);
    }

    // ============================================
    // HOVER EFFECTS FOR CARDS
    // ============================================
    const cards = document.querySelectorAll('.problem-card, .benefit-card, .team-card, .case-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.style.setProperty('--mouse-x', `${x}px`);
            this.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ============================================
    // BUTTON RIPPLE EFFECT
    // ============================================
    const buttons = document.querySelectorAll('.cta-button');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.cssText = `
                position: absolute;
                width: 0;
                height: 0;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            ripple.animate([
                { width: '0', height: '0', opacity: 1 },
                { width: '300px', height: '300px', opacity: 0 }
            ], {
                duration: 600,
                easing: 'ease-out'
            }).onfinish = () => ripple.remove();
        });
    });

    // ============================================
    // STICKY STATS DASHBOARD IN HERO - ОТКЛЮЧЕНО
    // ============================================
    // Плашка статистики теперь статичная, не двигается при скролле

    // ============================================
    // PARALLAX EFFECT FOR HERO
    // ============================================
    const floatCards = document.querySelectorAll('.float-card');

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;

        if (scrolled < window.innerHeight) {
            floatCards.forEach((card, index) => {
                const speed = 0.1 + (index * 0.05);
                card.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }
    });

    // ============================================
    // LAZY LOAD IMAGES
    // ============================================
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // ============================================
    // FORM VALIDATION (if forms are added)
    // ============================================
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const inputs = this.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });

            if (isValid) {
                // Submit form
                console.log('Form submitted');
            }
        });
    });

    // ============================================
    // YANDEX METRIKA GOALS (placeholder)
    // ============================================
    const ctaButtons = document.querySelectorAll('.cta-button, .nav-cta');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Yandex Metrika goal
            if (typeof ym !== 'undefined') {
                ym(YOUR_COUNTER_ID, 'reachGoal', 'CTA_CLICK');
            }

            // Google Analytics event
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    'event_category': 'CTA',
                    'event_label': this.textContent.trim()
                });
            }
        });
    });

    // ============================================
    // SCROLL PROGRESS INDICATOR
    // ============================================
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #ff2d55, #ff6b35);
        z-index: 9999;
        transition: width 0.1s linear;
        box-shadow: 0 0 10px rgba(255, 45, 85, 0.5);
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // ============================================
    // CONSOLE MESSAGE
    // ============================================
    console.log('%c Министерство ИИ ', 'background: linear-gradient(90deg, #ff2d55, #ff6b35); color: white; font-size: 20px; padding: 10px 20px; border-radius: 5px;');
    console.log('%c Нейро-офис для экспертов ', 'color: #ff2d55; font-size: 14px;');

});

// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});
