// ================================
// MINIMALIST JAPANESE ARCHITECTURE
// Subtle Interactions & Scroll Effects
// ================================

// ================================
// SCROLL REVEAL ANIMATIONS
// ================================

class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll(
            '.section-header, .project, .philosophy-block, .philosophy-statement, .contact-block, .contact-form-wrapper'
        );
        this.init();
    }

    init() {
        // Create Intersection Observer
        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Add a subtle delay based on element type
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                        }, this.getDelay(entry.target));
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -100px 0px'
            }
        );

        // Observe all elements
        this.elements.forEach((el) => {
            this.observer.observe(el);
        });
    }

    getDelay(element) {
        // Stagger animations within project grids
        if (element.classList.contains('project')) {
            const index = Array.from(element.parentElement.children).indexOf(element);
            return index * 150;
        }

        // Stagger philosophy blocks
        if (element.classList.contains('philosophy-block')) {
            const index = Array.from(element.parentElement.children).indexOf(element);
            return index * 200;
        }

        // Stagger contact blocks
        if (element.classList.contains('contact-block')) {
            const index = Array.from(element.parentElement.children).indexOf(element);
            return index * 150;
        }

        return 0;
    }
}

// ================================
// NAVIGATION SCROLL BEHAVIOR
// ================================

class NavigationScroll {
    constructor() {
        this.nav = document.querySelector('.nav');
        this.lastScrollY = window.scrollY;
        this.ticking = false;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            this.lastScrollY = window.scrollY;

            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.updateNav();
                    this.ticking = false;
                });

                this.ticking = true;
            }
        });
    }

    updateNav() {
        // Add subtle shadow when scrolled
        if (this.lastScrollY > 100) {
            this.nav.style.boxShadow = '0 2px 12px rgba(42, 42, 40, 0.04)';
        } else {
            this.nav.style.boxShadow = 'none';
        }
    }
}

// ================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ================================

class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }

    init() {
        this.links.forEach((link) => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');

                // Ignore empty hash
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const offsetTop = target.offsetTop - 100;

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ================================
// PROJECT HOVER EFFECTS
// ================================

class ProjectInteractions {
    constructor() {
        this.projects = document.querySelectorAll('.project');
        this.init();
    }

    init() {
        this.projects.forEach((project) => {
            const image = project.querySelector('.project-image');

            project.addEventListener('mouseenter', () => {
                this.onEnter(project, image);
            });

            project.addEventListener('mouseleave', () => {
                this.onLeave(project, image);
            });

            // Add subtle parallax on mouse move
            project.addEventListener('mousemove', (e) => {
                this.onMove(e, project, image);
            });
        });
    }

    onEnter(project, image) {
        // Subtle lift effect
        project.style.transform = 'translateY(-4px)';
        project.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    onLeave(project, image) {
        project.style.transform = 'translateY(0)';
        image.style.transform = 'scale(1)';
    }

    onMove(e, project, image) {
        const rect = project.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const deltaX = (x - centerX) / centerX;
        const deltaY = (y - centerY) / centerY;

        // Very subtle movement
        const moveX = deltaX * 3;
        const moveY = deltaY * 3;

        image.style.transform = `scale(1.03) translate(${moveX}px, ${moveY}px)`;
    }
}

// ================================
// FORM INTERACTIONS
// ================================

class FormHandler {
    constructor() {
        this.form = document.querySelector('.contact-form');
        this.init();
    }

    init() {
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Add focus effects to inputs
        const inputs = this.form.querySelectorAll('.form-input');
        inputs.forEach((input) => {
            input.addEventListener('focus', () => {
                input.parentElement.style.transform = 'translateX(4px)';
                input.parentElement.style.transition = 'transform 0.3s ease';
            });

            input.addEventListener('blur', () => {
                input.parentElement.style.transform = 'translateX(0)';
            });
        });
    }

    handleSubmit() {
        const button = this.form.querySelector('.form-submit');
        const originalText = button.textContent;

        // Simulate submission
        button.textContent = 'Sending...';
        button.style.pointerEvents = 'none';

        setTimeout(() => {
            button.textContent = 'Sent';
            button.style.background = 'var(--color-text)';
            button.style.color = 'var(--color-bg)';

            setTimeout(() => {
                button.textContent = originalText;
                button.style.pointerEvents = 'auto';
                button.style.background = 'transparent';
                button.style.color = 'var(--color-text)';
                this.form.reset();
            }, 2000);
        }, 1500);
    }
}

// ================================
// CURSOR ENHANCEMENT (Optional)
// ================================

class CursorEnhancement {
    constructor() {
        this.cursor = null;
        this.cursorFollower = null;
        this.init();
    }

    init() {
        // Only on devices with fine pointer (desktop)
        if (window.matchMedia('(pointer: fine)').matches) {
            this.createCursor();
            this.addListeners();
        }
    }

    createCursor() {
        // Create custom cursor dot
        this.cursor = document.createElement('div');
        this.cursor.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: var(--color-accent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(this.cursor);

        // Create cursor follower
        this.cursorFollower = document.createElement('div');
        this.cursorFollower.style.cssText = `
            position: fixed;
            width: 32px;
            height: 32px;
            border: 1px solid var(--color-accent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            opacity: 0;
            transition: opacity 0.3s ease, transform 0.2s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(this.cursorFollower);
    }

    addListeners() {
        let mouseX = 0;
        let mouseY = 0;
        let followerX = 0;
        let followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            this.cursor.style.opacity = '1';
            this.cursorFollower.style.opacity = '0.5';
            this.cursor.style.left = `${mouseX}px`;
            this.cursor.style.top = `${mouseY}px`;
        });

        // Smooth follow animation
        const animateFollower = () => {
            const distX = mouseX - followerX;
            const distY = mouseY - followerY;

            followerX += distX * 0.1;
            followerY += distY * 0.1;

            this.cursorFollower.style.left = `${followerX - 16}px`;
            this.cursorFollower.style.top = `${followerY - 16}px`;

            requestAnimationFrame(animateFollower);
        };
        animateFollower();

        // Expand on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea');
        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                this.cursorFollower.style.transform = 'scale(1.5)';
            });

            el.addEventListener('mouseleave', () => {
                this.cursorFollower.style.transform = 'scale(1)';
            });
        });

        // Hide on mouse leave
        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = '0';
            this.cursorFollower.style.opacity = '0';
        });
    }
}

// ================================
// PARALLAX SCROLL EFFECT
// ================================

class ParallaxScroll {
    constructor() {
        this.hero = document.querySelector('.hero');
        this.heroText = document.querySelector('.hero-text');
        this.ticking = false;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.update();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        });
    }

    update() {
        const scrolled = window.scrollY;

        // Subtle parallax on hero
        if (scrolled < window.innerHeight) {
            const opacity = 1 - scrolled / (window.innerHeight * 0.8);
            const translateY = scrolled * 0.3;

            this.heroText.style.transform = `translateY(${translateY}px)`;
            this.heroText.style.opacity = Math.max(opacity, 0);
        }
    }
}

// ================================
// INITIALIZE ALL MODULES
// ================================

document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    new ScrollReveal();
    new NavigationScroll();
    new SmoothScroll();
    new ProjectInteractions();
    new FormHandler();
    new ParallaxScroll();

    // Optional enhancement
    new CursorEnhancement();

    // Log initialization
    console.log('%c MA Studio ', 'background: #2a2a28; color: #fafaf8; padding: 8px 16px; font-family: serif;');
    console.log('%c Architecture of Stillness ', 'color: #8c8c80; font-family: serif; font-style: italic;');
});

// ================================
// PERFORMANCE: Debounce Helper
// ================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ================================
// RESIZE HANDLER
// ================================

const handleResize = debounce(() => {
    // Recalculate any dynamic values on resize
    console.log('Window resized');
}, 250);

window.addEventListener('resize', handleResize);
