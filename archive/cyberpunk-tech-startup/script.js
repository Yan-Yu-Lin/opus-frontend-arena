// ===================================
// INITIALIZATION & SETUP
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initGlitchEffects();
    initScrollAnimations();
    initCounterAnimations();
    initTerminalEffect();
    initMatrixBackground();
    initFormHandler();
    initSmoothScroll();
    initCursorEffect();
    initRandomGlitches();
});

// ===================================
// GLITCH EFFECTS
// ===================================

function initGlitchEffects() {
    const glitchElements = document.querySelectorAll('.glitch, .glitch-large');

    glitchElements.forEach(element => {
        // Random glitch trigger
        setInterval(() => {
            if (Math.random() > 0.7) {
                element.classList.add('active-glitch');
                setTimeout(() => {
                    element.classList.remove('active-glitch');
                }, 200);
            }
        }, 3000);
    });
}

// Random page glitches
function initRandomGlitches() {
    const glitchBg = document.querySelector('.glitch-bg');

    setInterval(() => {
        if (Math.random() > 0.8) {
            glitchBg.style.opacity = '0.1';
            setTimeout(() => {
                glitchBg.style.opacity = '0.03';
            }, 100);
        }
    }, 5000);
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Add staggered animation for children
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe all service cards
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    // Observe tech items
    document.querySelectorAll('.tech-item').forEach((item, index) => {
        item.classList.add('fade-in');
        item.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(item);
    });

    // Observe sections
    document.querySelectorAll('.section-header').forEach(header => {
        header.classList.add('fade-in');
        observer.observe(header);
    });
}

// ===================================
// COUNTER ANIMATIONS
// ===================================

function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-value');
    let animated = false;

    const animateCounter = (counter) => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = current.toFixed(target % 1 !== 0 ? 1 : 0);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toFixed(target % 1 !== 0 ? 1 : 0);
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    animateCounter(counter);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// ===================================
// TERMINAL TYPING EFFECT
// ===================================

function initTerminalEffect() {
    const terminalLines = document.querySelectorAll('.output-line');

    terminalLines.forEach((line, index) => {
        line.style.opacity = '0';
        setTimeout(() => {
            line.style.opacity = '1';
            typeText(line, line.textContent, 30);
        }, index * 500);
    });
}

function typeText(element, text, speed) {
    element.textContent = '';
    let i = 0;

    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };

    type();
}

// ===================================
// MATRIX RAIN BACKGROUND
// ===================================

function initMatrixBackground() {
    const canvas = document.createElement('canvas');
    const matrixBg = document.getElementById('matrixBg');

    if (!matrixBg) return;

    matrixBg.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function drawMatrix() {
        ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00f0ff';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = charArray[Math.floor(Math.random() * charArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(drawMatrix, 50);

    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===================================
// FORM HANDLER
// ===================================

function initFormHandler() {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const button = form.querySelector('.form-submit');
            const originalText = button.querySelector('.btn-text').textContent;

            // Simulate sending
            button.querySelector('.btn-text').textContent = 'TRANSMITTING...';
            button.disabled = true;

            // Add glitch effect
            button.style.animation = 'glitch-before 0.3s infinite';

            setTimeout(() => {
                button.querySelector('.btn-text').textContent = 'MESSAGE SENT ✓';
                button.style.animation = 'none';
                button.style.background = 'var(--color-green)';

                setTimeout(() => {
                    form.reset();
                    button.querySelector('.btn-text').textContent = originalText;
                    button.style.background = 'var(--color-cyan)';
                    button.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
}

// ===================================
// SMOOTH SCROLL
// ===================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// CUSTOM CURSOR EFFECT
// ===================================

function initCursorEffect() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        .custom-cursor {
            width: 20px;
            height: 20px;
            border: 2px solid var(--color-cyan);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 10000;
            transition: transform 0.2s, background 0.2s;
            mix-blend-mode: difference;
        }
        .custom-cursor.hover {
            transform: scale(1.5);
            background: rgba(0, 240, 255, 0.3);
        }
    `;
    document.head.appendChild(cursorStyle);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;

        cursorX += dx * 0.2;
        cursorY += dy * 0.2;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animate);
    }
    animate();

    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .service-card, .tech-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// ===================================
// PARALLAX SCROLL EFFECT
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Parallax for hero elements
    const heroGrid = document.querySelector('.hero-grid');
    if (heroGrid) {
        heroGrid.style.transform = `perspective(500px) rotateX(60deg) translateY(${scrolled * 0.1}px)`;
    }

    // Parallax for ASCII art
    const asciiArt = document.querySelector('.ascii-art');
    if (asciiArt) {
        asciiArt.style.transform = `translateY(${scrolled * -0.2}px)`;
    }

    // Update navigation on scroll
    const nav = document.querySelector('.nav');
    if (scrolled > 100) {
        nav.style.background = 'rgba(10, 10, 15, 0.95)';
        nav.style.boxShadow = '0 0 20px rgba(0, 240, 255, 0.3)';
    } else {
        nav.style.background = 'rgba(10, 10, 15, 0.8)';
        nav.style.boxShadow = 'none';
    }
});

// ===================================
// HOLOGRAM CUBE INTERACTION
// ===================================

const hologramCube = document.querySelector('.hologram-cube');
if (hologramCube) {
    let rotationX = 0;
    let rotationY = 0;

    document.addEventListener('mousemove', (e) => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const deltaX = (e.clientX - centerX) / centerX;
        const deltaY = (e.clientY - centerY) / centerY;

        rotationY = deltaX * 20;
        rotationX = deltaY * -20;

        hologramCube.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
    });
}

// ===================================
// DATA STREAM ANIMATION
// ===================================

function createDataParticle() {
    const techVisual = document.querySelector('.tech-visual');
    if (!techVisual) return;

    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 10px;
        background: linear-gradient(to bottom, transparent, var(--color-cyan));
        top: 0;
        left: ${Math.random() * 100}%;
        animation: particle-fall ${2 + Math.random() * 3}s linear;
        pointer-events: none;
    `;

    techVisual.appendChild(particle);

    const style = document.createElement('style');
    style.textContent = `
        @keyframes particle-fall {
            to {
                transform: translateY(500px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    setTimeout(() => particle.remove(), 5000);
}

setInterval(createDataParticle, 300);

// ===================================
// SERVICE CARD HOVER EFFECTS
// ===================================

document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';

        // Add pulse to card number
        const cardNumber = this.querySelector('.card-number');
        cardNumber.style.color = 'var(--color-cyan)';
        cardNumber.style.textShadow = '0 0 20px var(--color-cyan-glow)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';

        const cardNumber = this.querySelector('.card-number');
        cardNumber.style.color = 'rgba(0, 240, 255, 0.2)';
        cardNumber.style.textShadow = 'none';
    });
});

// ===================================
// DYNAMIC SCANLINE INTENSITY
// ===================================

setInterval(() => {
    const scanlines = document.querySelector('.scanlines');
    if (scanlines && Math.random() > 0.7) {
        scanlines.style.opacity = Math.random() * 0.3 + 0.7;
    }
}, 2000);

// ===================================
// TERMINAL BUTTON INTERACTION
// ===================================

const terminalBtn = document.querySelector('.terminal-btn');
if (terminalBtn) {
    terminalBtn.addEventListener('click', () => {
        const terminal = document.querySelector('.terminal-display');
        if (terminal) {
            terminal.scrollIntoView({ behavior: 'smooth' });

            // Flash effect
            terminal.style.boxShadow = '0 0 50px rgba(0, 240, 255, 0.8)';
            setTimeout(() => {
                terminal.style.boxShadow = '0 0 30px rgba(0, 240, 255, 0.2)';
            }, 500);
        }
    });
}

// ===================================
// GLITCH TEXT ON HOVER
// ===================================

document.querySelectorAll('.card-title, .tech-item-title').forEach(title => {
    title.addEventListener('mouseenter', function() {
        const original = this.textContent;
        let glitchCount = 0;

        const glitchInterval = setInterval(() => {
            if (glitchCount > 5) {
                this.textContent = original;
                clearInterval(glitchInterval);
                return;
            }

            const chars = '!@#$%^&*()_+{}|:<>?';
            const glitched = original.split('').map(char =>
                Math.random() > 0.7 ? chars[Math.floor(Math.random() * chars.length)] : char
            ).join('');

            this.textContent = glitched;
            glitchCount++;
        }, 50);
    });
});

// ===================================
// HERO BADGE LIVE STATUS
// ===================================

const badgeDot = document.querySelector('.badge-dot');
if (badgeDot) {
    setInterval(() => {
        // Simulate system check
        const statuses = ['online', 'processing', 'optimal'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

        // Just keep it green and pulsing
        badgeDot.style.background = 'var(--color-green)';
    }, 3000);
}

// ===================================
// FORM INPUT EFFECTS
// ===================================

document.querySelectorAll('.form-input, .form-textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.style.boxShadow = '0 0 20px var(--color-cyan-glow)';
        this.style.borderColor = 'var(--color-cyan)';
    });

    input.addEventListener('blur', function() {
        this.style.boxShadow = 'none';
        this.style.borderColor = 'rgba(0, 240, 255, 0.3)';
    });

    // Typing effect
    input.addEventListener('input', function() {
        if (Math.random() > 0.9) {
            this.style.color = 'var(--color-cyan)';
            setTimeout(() => {
                this.style.color = 'var(--color-white)';
            }, 100);
        }
    });
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll-dependent animations handled here
    });
});

// Lazy load heavy animations
const lazyAnimations = () => {
    if ('IntersectionObserver' in window) {
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        });

        document.querySelectorAll('.tech-visual, .hologram-container').forEach(el => {
            animationObserver.observe(el);
        });
    }
};

lazyAnimations();

// ===================================
// CONSOLE EASTER EGG
// ===================================

console.log('%c⚡ NEURALYX QUANTUM SYSTEMS ⚡', 'color: #00f0ff; font-size: 20px; font-weight: bold;');
console.log('%cWelcome to the quantum age.', 'color: #ff00ff; font-size: 14px;');
console.log('%cSystem Status: OPERATIONAL', 'color: #00ff41; font-size: 12px;');
console.log('%c[HIRING] Quantum Engineers | Neural Architects | Reality Hackers', 'color: #00f0ff; font-size: 11px;');
