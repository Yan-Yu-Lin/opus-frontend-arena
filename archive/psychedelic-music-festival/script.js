// ===================================
// PSYCHEDELIC FESTIVAL INTERACTIVE SCRIPTS
// Kaleidoscope effects, morphing blobs, color shifting, trippy interactions
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initKaleidoscope();
    initColorShifting();
    initInteractiveCursor();
    initScrollAnimations();
    initTicketButtons();
    initWavyText();
    initParticles();
});

// ===================================
// KALEIDOSCOPE ANIMATION
// Creates dynamic geometric patterns that respond to mouse movement
// ===================================

function initKaleidoscope() {
    const kaleidoscope = document.getElementById('kaleidoscope');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    // Track mouse position for kaleidoscope effect
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Calculate rotation based on mouse position
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const angleX = (mouseX - centerX) / centerX;
        const angleY = (mouseY - centerY) / centerY;

        kaleidoscope.style.transform = `
            rotate(${angleX * 20}deg)
            scale(${1.2 + angleY * 0.1})
        `;
    });

    // Add dynamic pattern changes
    setInterval(() => {
        const hueRotate = Math.random() * 360;
        kaleidoscope.style.filter = `hue-rotate(${hueRotate}deg)`;
    }, 3000);
}

// ===================================
// COLOR SHIFTING EFFECTS
// Cycles through psychedelic color palettes
// ===================================

function initColorShifting() {
    const colorPalettes = [
        ['#9D4EDD', '#FF006E', '#FF6B35', '#FFD60A'],
        ['#FF006E', '#3A86FF', '#ADFF2F', '#9D4EDD'],
        ['#FFD60A', '#FF6B35', '#5A189A', '#3A86FF'],
        ['#ADFF2F', '#FF5D8F', '#9D4EDD', '#FF6B35']
    ];

    let currentPaletteIndex = 0;

    setInterval(() => {
        currentPaletteIndex = (currentPaletteIndex + 1) % colorPalettes.length;
        const palette = colorPalettes[currentPaletteIndex];

        // Update CSS custom properties with new colors
        document.documentElement.style.setProperty('--electric-purple', palette[0]);
        document.documentElement.style.setProperty('--hot-pink', palette[1]);
        document.documentElement.style.setProperty('--cosmic-orange', palette[2]);
        document.documentElement.style.setProperty('--sunshine-yellow', palette[3]);
    }, 8000);
}

// ===================================
// INTERACTIVE CURSOR
// Creates a trailing psychedelic cursor effect
// ===================================

function initInteractiveCursor() {
    const cursorTrail = [];
    const trailLength = 8;

    // Create cursor trail elements
    for (let i = 0; i < trailLength; i++) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.cssText = `
            position: fixed;
            width: ${20 - i * 2}px;
            height: ${20 - i * 2}px;
            border-radius: 50%;
            background: radial-gradient(circle,
                rgba(255, 0, 110, ${0.8 - i * 0.1}),
                rgba(157, 78, 221, ${0.6 - i * 0.08}));
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: screen;
            transition: all 0.15s ease;
            transform: translate(-50%, -50%);
        `;
        document.body.appendChild(trail);
        cursorTrail.push(trail);
    }

    // Update cursor trail positions
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateCursorTrail() {
        cursorTrail.forEach((trail, index) => {
            setTimeout(() => {
                trail.style.left = mouseX + 'px';
                trail.style.top = mouseY + 'px';
            }, index * 30);
        });
        requestAnimationFrame(updateCursorTrail);
    }

    updateCursorTrail();
}

// ===================================
// SCROLL ANIMATIONS
// Reveals elements with psychedelic effects as user scrolls
// ===================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Add staggered animation to children
                const children = entry.target.querySelectorAll('.artist-card, .vibe-card, .ticket-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.animation = `fadeInUp 0.8s ease-out forwards`;
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => observer.observe(section));
}

// ===================================
// TICKET BUTTON INTERACTIONS
// Creates ripple effects and confetti on click
// ===================================

function initTicketButtons() {
    const buttons = document.querySelectorAll('.ticket-button');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            createRipple(e, this);

            // Trigger confetti explosion
            createConfetti(e.clientX, e.clientY);

            // Shake animation
            this.style.animation = 'button-shake 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
}

function createRipple(e, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: translate(${x}px, ${y}px) scale(0);
        animation: ripple-effect 0.8s ease-out;
        pointer-events: none;
    `;

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 800);
}

function createConfetti(x, y) {
    const colors = ['#FF006E', '#9D4EDD', '#FF6B35', '#FFD60A', '#ADFF2F', '#3A86FF'];
    const confettiCount = 30;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const angle = (Math.PI * 2 * i) / confettiCount;
        const velocity = 100 + Math.random() * 100;

        confetti.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 10px;
            height: 10px;
            background: ${color};
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            pointer-events: none;
            z-index: 9999;
        `;

        document.body.appendChild(confetti);

        // Animate confetti
        const animation = confetti.animate([
            {
                transform: 'translate(0, 0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity + 200}px) rotate(${Math.random() * 720}deg)`,
                opacity: 0
            }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        animation.onfinish = () => confetti.remove();
    }
}

// Add ripple keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-effect {
        to {
            transform: translate(var(--x), var(--y)) scale(2);
            opacity: 0;
        }
    }

    @keyframes button-shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px) rotate(-5deg); }
        75% { transform: translateX(10px) rotate(5deg); }
    }
`;
document.head.appendChild(style);

// ===================================
// WAVY TEXT EFFECT
// Makes text flow and distort like liquid
// ===================================

function initWavyText() {
    const titleWords = document.querySelectorAll('.title-word');

    titleWords.forEach((word, wordIndex) => {
        const text = word.textContent;
        word.textContent = '';

        // Split into individual letters
        text.split('').forEach((char, charIndex) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.cssText = `
                display: inline-block;
                animation: wave-letter 2s ease-in-out infinite;
                animation-delay: ${(wordIndex * 0.1 + charIndex * 0.05)}s;
            `;
            word.appendChild(span);
        });
    });

    // Add wave animation
    const waveStyle = document.createElement('style');
    waveStyle.textContent = `
        @keyframes wave-letter {
            0%, 100% {
                transform: translateY(0px) rotate(0deg) scale(1);
            }
            25% {
                transform: translateY(-10px) rotate(-5deg) scale(1.1);
            }
            75% {
                transform: translateY(10px) rotate(5deg) scale(0.9);
            }
        }
    `;
    document.head.appendChild(waveStyle);
}

// ===================================
// FLOATING PARTICLES
// Creates ambient floating elements across the screen
// ===================================

function initParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 5;
        overflow: hidden;
    `;
    document.body.appendChild(particleContainer);

    const particleSymbols = ['☮', '✨', '🌸', '🌈', '⭐', '💫', '🎵', '🌙'];
    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        createFloatingParticle(particleContainer, particleSymbols);
    }
}

function createFloatingParticle(container, symbols) {
    const particle = document.createElement('div');
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const size = 20 + Math.random() * 30;
    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight + 50;
    const duration = 15000 + Math.random() * 15000;
    const delay = Math.random() * 5000;

    particle.textContent = symbol;
    particle.style.cssText = `
        position: absolute;
        left: ${startX}px;
        top: ${startY}px;
        font-size: ${size}px;
        opacity: ${0.3 + Math.random() * 0.4};
        pointer-events: none;
        filter: drop-shadow(0 0 10px rgba(255, 107, 53, 0.6));
    `;

    container.appendChild(particle);

    // Animate particle floating upward with random drift
    const animation = particle.animate([
        {
            transform: 'translate(0, 0) rotate(0deg)',
            opacity: 0
        },
        {
            transform: `translate(${(Math.random() - 0.5) * 200}px, ${-window.innerHeight - 100}px) rotate(${Math.random() * 720}deg)`,
            opacity: particle.style.opacity,
            offset: 0.1
        },
        {
            transform: `translate(${(Math.random() - 0.5) * 400}px, ${-window.innerHeight - 200}px) rotate(${Math.random() * 1440}deg)`,
            opacity: 0
        }
    ], {
        duration: duration,
        delay: delay,
        easing: 'linear'
    });

    animation.onfinish = () => {
        particle.remove();
        // Create new particle to replace it
        createFloatingParticle(container, symbols);
    };
}

// ===================================
// BLOB MORPHING ENHANCEMENT
// Adds interactive blob behavior on hover
// ===================================

const blobs = document.querySelectorAll('.blob');

blobs.forEach((blob, index) => {
    blob.addEventListener('mouseenter', () => {
        blob.style.animation = 'none';
        blob.style.transform = 'scale(1.3)';
        blob.style.filter = 'blur(80px)';
    });

    blob.addEventListener('mouseleave', () => {
        blob.style.animation = `morph 20s ease-in-out infinite, float 30s ease-in-out infinite`;
        blob.style.animationDelay = `${-index * 5}s`;
        blob.style.transform = '';
        blob.style.filter = 'blur(60px)';
    });
});

// ===================================
// PSYCHEDELIC BACKGROUND PULSE
// Syncs background intensity with time of day concept
// ===================================

function initBackgroundPulse() {
    const blobContainer = document.querySelector('.blob-container');
    let intensity = 0.5;
    let direction = 1;

    setInterval(() => {
        intensity += direction * 0.01;

        if (intensity >= 0.7 || intensity <= 0.3) {
            direction *= -1;
        }

        blobs.forEach(blob => {
            blob.style.opacity = intensity;
        });
    }, 100);
}

initBackgroundPulse();

// ===================================
// PEACE SIGN INTERACTION
// Makes peace sign respond to clicks
// ===================================

const peaceSigns = document.querySelectorAll('.peace-sign, .footer-peace');

peaceSigns.forEach(peace => {
    peace.addEventListener('click', () => {
        // Create expanding rainbow ring
        const ring = document.createElement('div');
        const rect = peace.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        ring.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 0;
            height: 0;
            border: 5px solid transparent;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
        `;

        document.body.appendChild(ring);

        ring.animate([
            {
                width: '0px',
                height: '0px',
                borderColor: '#FF006E',
                opacity: 1
            },
            {
                width: '200px',
                height: '200px',
                borderColor: '#9D4EDD',
                opacity: 0.7,
                offset: 0.5
            },
            {
                width: '400px',
                height: '400px',
                borderColor: '#ADFF2F',
                opacity: 0
            }
        ], {
            duration: 1500,
            easing: 'ease-out'
        }).onfinish = () => ring.remove();

        // Spin the peace sign
        peace.style.animation = 'none';
        setTimeout(() => {
            peace.style.animation = 'spin-peace 10s linear infinite, rainbow-shift 5s ease-in-out infinite';
        }, 10);
    });
});

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// PERFORMANCE OPTIMIZATION
// Reduces animations on low-power devices
// ===================================

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable intensive animations
    document.querySelectorAll('.blob, .kaleidoscope').forEach(el => {
        el.style.animation = 'none';
    });
}

// ===================================
// RESPONSIVE ADJUSTMENTS
// ===================================

function handleResize() {
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
        // Reduce particle count on mobile
        const particles = document.querySelectorAll('.cursor-trail');
        particles.forEach((p, i) => {
            if (i > 3) p.remove();
        });
    }
}

window.addEventListener('resize', handleResize);
handleResize();

console.log('🌈 Welcome to Cosmic Groove Festival! ☮️ Peace, love, and groovy vibes! ✨');
