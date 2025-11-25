// ===================================
// GOTHIC HORROR MAGAZINE JAVASCRIPT
// The Crimson Quill
// ===================================

(function() {
    'use strict';

    // ===================================
    // SCROLL REVEAL ANIMATIONS
    // ===================================

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements that should animate on scroll
    const observeElements = () => {
        const elements = document.querySelectorAll(`
            .section-header,
            .story-card,
            .author-card,
            .submission-intro,
            .guideline-item,
            .submission-cta,
            .newsletter-container
        `);

        elements.forEach((el, index) => {
            // Add staggered animation delays
            el.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(el);
        });
    };

    // ===================================
    // PARALLAX SCROLLING EFFECTS
    // ===================================

    const parallaxScroll = () => {
        const scrolled = window.pageYOffset;

        // Parallax for ravens
        const ravens = document.querySelectorAll('.raven-silhouette');
        ravens.forEach((raven, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = -(scrolled * speed);
            raven.style.transform = `translateY(${yPos}px)`;
        });

        // Parallax for hero ornaments
        const ornaments = document.querySelectorAll('.hero-ornament');
        ornaments.forEach((ornament, index) => {
            const speed = 0.2;
            const yPos = scrolled * speed;
            ornament.style.transform = `translateX(-50%) translateY(${yPos}px)`;
        });

        // Parallax for candle glows
        const glows = document.querySelectorAll('.candle-glow');
        glows.forEach((glow, index) => {
            const speed = 0.15;
            const yPos = scrolled * speed;
            glow.style.transform = `translateY(${yPos}px)`;
        });
    };

    // ===================================
    // CARD HOVER INTERACTIONS
    // ===================================

    const setupCardHovers = () => {
        const storyCards = document.querySelectorAll('.story-card');

        storyCards.forEach(card => {
            card.addEventListener('mouseenter', function(e) {
                // Intensify candle flame on hover
                const flame = this.querySelector('.flame');
                if (flame) {
                    flame.style.filter = 'blur(3px) brightness(1.3)';
                }

                // Add subtle shadow expansion
                this.style.boxShadow = '0 30px 60px rgba(139, 26, 26, 0.4)';
            });

            card.addEventListener('mouseleave', function(e) {
                const flame = this.querySelector('.flame');
                if (flame) {
                    flame.style.filter = 'blur(2px)';
                }

                this.style.boxShadow = 'none';
            });

            // Mouse move effect for subtle card tilt
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;

                this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            });
        });
    };

    // ===================================
    // AUTHOR CARD ANIMATIONS
    // ===================================

    const setupAuthorCards = () => {
        const authorCards = document.querySelectorAll('.author-card');

        authorCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                const portrait = this.querySelector('.portrait-silhouette');
                if (portrait) {
                    portrait.style.transform = 'scale(1.1) rotate(5deg)';
                    portrait.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                }
            });

            card.addEventListener('mouseleave', function() {
                const portrait = this.querySelector('.portrait-silhouette');
                if (portrait) {
                    portrait.style.transform = 'scale(1) rotate(0)';
                }
            });
        });
    };

    // ===================================
    // NEWSLETTER FORM HANDLING
    // ===================================

    const setupNewsletterForm = () => {
        const form = document.querySelector('.newsletter-form');

        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const nameInput = this.querySelector('#name');
                const emailInput = this.querySelector('#email');
                const submitButton = this.querySelector('.submit-button');

                // Simple validation
                if (!nameInput.value.trim() || !emailInput.value.trim()) {
                    alert('Please fill in all fields to join our dark circle.');
                    return;
                }

                // Validate email format
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailInput.value)) {
                    alert('Please enter a valid email address.');
                    return;
                }

                // Animate button
                submitButton.textContent = 'Joining the Circle...';
                submitButton.style.background = 'linear-gradient(135deg, #5c0f0f 0%, #2a1f1d 100%)';

                // Simulate form submission
                setTimeout(() => {
                    submitButton.textContent = 'Welcome to the Darkness';
                    submitButton.style.background = 'linear-gradient(135deg, #2a1f1d 0%, #0a0a0a 100%)';

                    setTimeout(() => {
                        // Show success message
                        const successMsg = document.createElement('p');
                        successMsg.textContent = 'You have been inscribed in our registry. Expect tales of terror monthly.';
                        successMsg.style.cssText = `
                            font-family: var(--font-accent);
                            font-style: italic;
                            color: var(--color-gold);
                            text-align: center;
                            margin-top: 1.5rem;
                            animation: fadeInUp 0.8s ease-out forwards;
                        `;

                        form.appendChild(successMsg);

                        // Reset form
                        nameInput.value = '';
                        emailInput.value = '';

                        setTimeout(() => {
                            submitButton.textContent = 'Subscribe to The Crimson Quill';
                            submitButton.style.background = 'linear-gradient(135deg, var(--color-crimson) 0%, var(--color-burgundy) 100%)';
                            successMsg.remove();
                        }, 5000);
                    }, 1000);
                }, 2000);
            });

            // Add focus effects
            const inputs = form.querySelectorAll('.form-input');
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.style.transform = 'scale(1.02)';
                });

                input.addEventListener('blur', function() {
                    this.style.transform = 'scale(1)';
                });
            });
        }
    };

    // ===================================
    // SMOOTH SCROLLING FOR NAVIGATION
    // ===================================

    const setupSmoothScrolling = () => {
        const navLinks = document.querySelectorAll('.nav-links a');

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                if (href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetSection = document.getElementById(targetId);

                    if (targetSection) {
                        const offsetTop = targetSection.offsetTop - 100;

                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });

        // Scroll indicator
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', function() {
                const storiesSection = document.getElementById('stories');
                if (storiesSection) {
                    storiesSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    };

    // ===================================
    // BLOOD DRIP ANIMATION ON SCROLL
    // ===================================

    const animateBloodDrip = () => {
        const bloodDrip = document.querySelector('.blood-drip');
        const hero = document.querySelector('.hero');

        if (bloodDrip && hero) {
            const heroHeight = hero.offsetHeight;
            const scrolled = window.pageYOffset;

            if (scrolled < heroHeight) {
                const opacity = 1 - (scrolled / heroHeight);
                bloodDrip.style.opacity = opacity;
            }
        }
    };

    // ===================================
    // CURSOR GLOW EFFECT
    // ===================================

    const setupCursorGlow = () => {
        const cursorGlow = document.createElement('div');
        cursorGlow.className = 'cursor-glow';
        cursorGlow.style.cssText = `
            position: fixed;
            width: 200px;
            height: 200px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(139, 26, 26, 0.15) 0%, transparent 70%);
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s ease;
            opacity: 0;
            filter: blur(40px);
        `;
        document.body.appendChild(cursorGlow);

        let mouseX = 0;
        let mouseY = 0;
        let glowX = 0;
        let glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorGlow.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });

        // Smooth follow animation
        const animateCursor = () => {
            glowX += (mouseX - glowX) * 0.1;
            glowY += (mouseY - glowY) * 0.1;

            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';

            requestAnimationFrame(animateCursor);
        };

        animateCursor();
    };

    // ===================================
    // RANDOM CANDLE FLICKER VARIATIONS
    // ===================================

    const randomizeCandles = () => {
        const flames = document.querySelectorAll('.flame');

        flames.forEach((flame, index) => {
            // Random animation delay
            const delay = Math.random() * 2;
            flame.style.animationDelay = `${delay}s`;

            // Subtle random variations in size
            const scale = 0.9 + Math.random() * 0.2;
            flame.style.transform = `translateX(-50%) scale(${scale})`;
        });
    };

    // ===================================
    // PAGE FADE-IN ON LOAD
    // ===================================

    const pageFadeIn = () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 1s ease-out';

        window.addEventListener('load', () => {
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });
    };

    // ===================================
    // NAVIGATION HIDE/SHOW ON SCROLL
    // ===================================

    let lastScrollTop = 0;
    const nav = document.querySelector('.gothic-nav');

    const handleNavScroll = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            nav.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            nav.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    };

    // ===================================
    // TYPING EFFECT FOR HERO SUBTITLE
    // ===================================

    const typewriterEffect = () => {
        const subtitle = document.querySelector('.hero-subtitle');
        if (!subtitle) return;

        const text = subtitle.textContent;
        subtitle.textContent = '';
        subtitle.style.opacity = '1';

        let index = 0;
        const speed = 80;

        const type = () => {
            if (index < text.length) {
                subtitle.textContent += text.charAt(index);
                index++;
                setTimeout(type, speed);
            }
        };

        // Start typing after hero title animations
        setTimeout(type, 2800);
    };

    // ===================================
    // INTERSECTION OBSERVER FOR STORY CARDS
    // ===================================

    const storyCardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.2 });

    // ===================================
    // PERFORMANCE: THROTTLE SCROLL EVENTS
    // ===================================

    const throttle = (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    // ===================================
    // INITIALIZE ALL FEATURES
    // ===================================

    const init = () => {
        // Setup observers and animations
        observeElements();
        setupCardHovers();
        setupAuthorCards();
        setupNewsletterForm();
        setupSmoothScrolling();
        setupCursorGlow();
        randomizeCandles();
        pageFadeIn();
        // typewriterEffect(); // Optional - can be enabled for additional effect

        // Scroll-based animations (throttled for performance)
        const throttledScroll = throttle(() => {
            parallaxScroll();
            animateBloodDrip();
            handleNavScroll();
        }, 16); // ~60fps

        window.addEventListener('scroll', throttledScroll);

        // Handle window resize
        window.addEventListener('resize', throttle(() => {
            // Recalculate positions if needed
        }, 200));

        // Log initialization
        console.log('%c🕯️ The Crimson Quill Initialized 🕯️', 'color: #8b1a1a; font-size: 16px; font-weight: bold;');
    };

    // ===================================
    // DOM READY
    // ===================================

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
