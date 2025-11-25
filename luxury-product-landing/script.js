/**
 * AURUM Luxury Landing Page
 * Premium interactions and scroll-triggered animations
 */

(function() {
    'use strict';

    // ============================================
    // Configuration
    // ============================================

    const CONFIG = {
        parallaxIntensity: 0.3,
        revealThreshold: 0.15,
        stickyBarThreshold: 600,
        navScrollThreshold: 50,
        smoothScrollOffset: 80
    };

    // ============================================
    // DOM Elements
    // ============================================

    const elements = {
        nav: document.getElementById('nav'),
        stickyBar: document.getElementById('stickyBar'),
        heroImage: document.getElementById('heroImage'),
        parallaxImage: document.getElementById('parallaxImage1'),
        revealElements: document.querySelectorAll('.reveal-element'),
        reserveForm: document.getElementById('reserveForm'),
        navLinks: document.querySelectorAll('.nav-links a, .nav-cta, .hero-btn, .sticky-bar-btn')
    };

    // ============================================
    // Utility Functions
    // ============================================

    /**
     * Throttle function execution
     */
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Debounce function execution
     */
    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    /**
     * Linear interpolation
     */
    function lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    /**
     * Clamp value between min and max
     */
    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    /**
     * Check if element is in viewport
     */
    function isInViewport(element, threshold = 0) {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight * (1 - threshold) && rect.bottom >= 0;
    }

    // ============================================
    // Navigation
    // ============================================

    function handleNavigation() {
        const scrollY = window.scrollY;

        // Add/remove scrolled class for nav background
        if (scrollY > CONFIG.navScrollThreshold) {
            elements.nav.classList.add('scrolled');
        } else {
            elements.nav.classList.remove('scrolled');
        }

        // Show/hide sticky bar
        if (scrollY > CONFIG.stickyBarThreshold) {
            elements.stickyBar.classList.add('visible');
        } else {
            elements.stickyBar.classList.remove('visible');
        }
    }

    /**
     * Smooth scroll to anchor links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY;
                    const offsetPosition = targetPosition - CONFIG.smoothScrollOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ============================================
    // Parallax Effects
    // ============================================

    let currentParallax = { hero: 0, section: 0 };
    let targetParallax = { hero: 0, section: 0 };

    function calculateParallax() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        // Hero image parallax
        if (elements.heroImage) {
            const heroSection = elements.heroImage.closest('.hero');
            if (heroSection) {
                const heroRect = heroSection.getBoundingClientRect();
                const progress = -heroRect.top / windowHeight;
                targetParallax.hero = progress * 100 * CONFIG.parallaxIntensity;
            }
        }

        // Section parallax image
        if (elements.parallaxImage) {
            const container = elements.parallaxImage.closest('.parallax-image-container');
            if (container) {
                const rect = container.getBoundingClientRect();
                const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
                targetParallax.section = (progress - 0.5) * 100 * CONFIG.parallaxIntensity;
            }
        }
    }

    function updateParallax() {
        // Smooth interpolation for parallax
        currentParallax.hero = lerp(currentParallax.hero, targetParallax.hero, 0.1);
        currentParallax.section = lerp(currentParallax.section, targetParallax.section, 0.1);

        // Apply transforms
        if (elements.heroImage) {
            elements.heroImage.style.transform = `translateY(${currentParallax.hero}px)`;
        }

        if (elements.parallaxImage) {
            elements.parallaxImage.style.transform = `translateY(${currentParallax.section}px)`;
        }

        requestAnimationFrame(updateParallax);
    }

    // ============================================
    // Scroll Reveal Animations
    // ============================================

    function handleRevealElements() {
        elements.revealElements.forEach(element => {
            if (isInViewport(element, CONFIG.revealThreshold)) {
                element.classList.add('revealed');
            }
        });
    }

    // Intersection Observer for more efficient reveal
    function initIntersectionObserver() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: CONFIG.revealThreshold,
                rootMargin: '0px 0px -50px 0px'
            });

            elements.revealElements.forEach(element => {
                observer.observe(element);
            });
        } else {
            // Fallback for older browsers
            window.addEventListener('scroll', throttle(handleRevealElements, 100));
            handleRevealElements();
        }
    }

    // ============================================
    // Form Handling
    // ============================================

    function initFormHandling() {
        if (elements.reserveForm) {
            elements.reserveForm.addEventListener('submit', function(e) {
                e.preventDefault();

                const emailInput = this.querySelector('.reserve-input');
                const submitBtn = this.querySelector('.reserve-btn');
                const email = emailInput.value;

                // Simulate form submission
                submitBtn.textContent = 'Submitting...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.textContent = 'Thank You';
                    emailInput.value = '';
                    emailInput.placeholder = 'We will be in touch shortly';

                    setTimeout(() => {
                        submitBtn.textContent = 'Request Private Viewing';
                        submitBtn.disabled = false;
                        emailInput.placeholder = 'Your email address';
                    }, 3000);
                }, 1500);
            });
        }
    }

    // ============================================
    // Hover Effects
    // ============================================

    function initHoverEffects() {
        // Feature cards magnetic effect
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const deltaX = (x - centerX) / centerX;
                const deltaY = (y - centerY) / centerY;

                this.style.transform = `translateY(-4px) rotateX(${-deltaY * 2}deg) rotateY(${deltaX * 2}deg)`;
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
            });
        });
    }

    // ============================================
    // Loading Animation
    // ============================================

    function initLoadingSequence() {
        document.body.classList.add('loaded');

        // Trigger initial reveal check after page load
        setTimeout(() => {
            handleRevealElements();
        }, 100);
    }

    // ============================================
    // Scroll Progress Indicator (Optional Enhancement)
    // ============================================

    function createScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 2px;
            background: linear-gradient(to right, #c9a962, #e3d4a8);
            z-index: 10000;
            transform-origin: left;
            transform: scaleX(0);
            transition: transform 0.1s ease-out;
        `;
        document.body.appendChild(progressBar);

        function updateProgress() {
            const scrollY = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollY / docHeight;
            progressBar.style.transform = `scaleX(${progress})`;
        }

        window.addEventListener('scroll', throttle(updateProgress, 16));
    }

    // ============================================
    // Custom Cursor (Optional Enhancement)
    // ============================================

    function initCustomCursor() {
        // Only enable on non-touch devices
        if ('ontouchstart' in window) return;

        const cursor = document.createElement('div');
        const cursorDot = document.createElement('div');

        cursor.className = 'custom-cursor';
        cursorDot.className = 'custom-cursor-dot';

        cursor.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            border: 1px solid rgba(201, 169, 98, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10001;
            transform: translate(-50%, -50%);
            transition: transform 0.15s ease-out, width 0.3s ease, height 0.3s ease, border-color 0.3s ease;
        `;

        cursorDot.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #c9a962;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10002;
            transform: translate(-50%, -50%);
        `;

        document.body.appendChild(cursor);
        document.body.appendChild(cursorDot);

        let cursorX = 0, cursorY = 0;
        let dotX = 0, dotY = 0;

        document.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
        });

        function animateCursor() {
            dotX = lerp(dotX, cursorX, 0.2);
            dotY = lerp(dotY, cursorY, 0.2);

            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            cursorDot.style.left = dotX + 'px';
            cursorDot.style.top = dotY + 'px';

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        // Hover effects for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, .feature-card');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '60px';
                cursor.style.height = '60px';
                cursor.style.borderColor = 'rgba(201, 169, 98, 0.8)';
            });

            el.addEventListener('mouseleave', () => {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.borderColor = 'rgba(201, 169, 98, 0.5)';
            });
        });

        // Hide default cursor
        document.body.style.cursor = 'none';
        interactiveElements.forEach(el => {
            el.style.cursor = 'none';
        });
    }

    // ============================================
    // Image Loading Enhancement
    // ============================================

    function initImageLoading() {
        const images = document.querySelectorAll('img');

        images.forEach(img => {
            if (img.complete) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', function() {
                    this.classList.add('loaded');
                });
            }
        });
    }

    // ============================================
    // Main Scroll Handler
    // ============================================

    function onScroll() {
        handleNavigation();
        calculateParallax();
    }

    // ============================================
    // Initialize Everything
    // ============================================

    function init() {
        // Core functionality
        initSmoothScroll();
        initIntersectionObserver();
        initFormHandling();
        initHoverEffects();
        initImageLoading();

        // Optional enhancements
        createScrollProgress();
        // Uncomment for custom cursor:
        // initCustomCursor();

        // Scroll handler
        window.addEventListener('scroll', throttle(onScroll, 16));

        // Start parallax animation loop
        calculateParallax();
        updateParallax();

        // Initial state
        onScroll();

        // Loading complete
        window.addEventListener('load', initLoadingSequence);
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
