// ========================================
// RETRO 80S ARCADE - INTERACTIVE SCRIPT
// ========================================

// ========================================
// FLOATING PIXELS ANIMATION
// ========================================

function createFloatingPixels() {
    const container = document.getElementById('pixelContainer');
    const colors = ['#ff006e', '#00f5ff', '#39ff14', '#8338ec', '#b721ff'];
    const pixelCount = 30;

    for (let i = 0; i < pixelCount; i++) {
        const pixel = document.createElement('div');
        pixel.className = 'pixel';
        pixel.style.left = Math.random() * 100 + '%';
        pixel.style.background = colors[Math.floor(Math.random() * colors.length)];
        pixel.style.animationDuration = (Math.random() * 10 + 15) + 's';
        pixel.style.animationDelay = Math.random() * 5 + 's';
        pixel.style.width = pixel.style.height = (Math.random() * 6 + 4) + 'px';

        const glowColor = pixel.style.background;
        pixel.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px ${glowColor}`;

        container.appendChild(pixel);
    }
}

// ========================================
// STAT COUNTER ANIMATION
// ========================================

function animateStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-target'));
                animateCounter(element, target);
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// ========================================
// SMOOTH SCROLL NAVIGATION
// ========================================

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#tokens') return; // Skip for external links

            e.preventDefault();
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerOffset = 100;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// GAME CARD INTERACTIONS
// ========================================

function initGameCards() {
    const gameCards = document.querySelectorAll('.game-card');

    gameCards.forEach(card => {
        // Add hover sound effect (visual pulse)
        card.addEventListener('mouseenter', () => {
            const screen = card.querySelector('.game-title-screen');
            screen.style.animation = 'none';
            setTimeout(() => {
                screen.style.animation = 'title-glow 0.5s ease-in-out';
            }, 10);
        });

        // Add click interaction
        card.addEventListener('click', () => {
            // Create a "coin insert" effect
            createCoinEffect(card);
        });
    });
}

function createCoinEffect(card) {
    const coin = document.createElement('div');
    coin.style.position = 'absolute';
    coin.style.top = '50%';
    coin.style.left = '50%';
    coin.style.transform = 'translate(-50%, -50%)';
    coin.style.width = '30px';
    coin.style.height = '30px';
    coin.style.borderRadius = '50%';
    coin.style.background = 'linear-gradient(135deg, #ffd700, #ffed4e)';
    coin.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.8)';
    coin.style.zIndex = '100';
    coin.style.pointerEvents = 'none';
    coin.textContent = '$';
    coin.style.display = 'flex';
    coin.style.alignItems = 'center';
    coin.style.justifyContent = 'center';
    coin.style.fontFamily = 'var(--font-pixel)';
    coin.style.fontSize = '1.2rem';
    coin.style.color = '#000';
    coin.style.animation = 'coin-drop 0.8s ease-out forwards';

    card.style.position = 'relative';
    card.appendChild(coin);

    setTimeout(() => {
        coin.remove();
    }, 800);
}

// Add coin drop animation to CSS via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes coin-drop {
        0% {
            transform: translate(-50%, -200%) rotate(0deg);
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translate(-50%, 0) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// ARCADE MACHINE INTERACTION
// ========================================

function initArcadeMachine() {
    const joystick = document.querySelector('.joystick');
    const buttons = document.querySelectorAll('.game-btn');
    const pixelGame = document.querySelector('.pixel-art-game');

    // Joystick interaction
    if (joystick) {
        joystick.addEventListener('mousedown', () => {
            joystick.style.transform = 'scale(0.9)';
        });

        joystick.addEventListener('mouseup', () => {
            joystick.style.transform = 'scale(1)';
        });

        joystick.addEventListener('mouseleave', () => {
            joystick.style.transform = 'scale(1)';
        });
    }

    // Button interactions
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            button.style.transform = 'translateY(4px)';
            button.style.boxShadow = '0 0 0 rgba(0, 0, 0, 0.3)';

            // Flash the game screen
            if (pixelGame) {
                pixelGame.style.filter = 'brightness(1.5)';
                setTimeout(() => {
                    pixelGame.style.filter = 'brightness(1)';
                }, 100);
            }

            setTimeout(() => {
                button.style.transform = '';
                button.style.boxShadow = '';
            }, 100);
        });
    });
}

// ========================================
// CTA BUTTON EFFECTS
// ========================================

function initCTAButtons() {
    const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');

    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple-effect 0.6s ease-out';
            ripple.style.pointerEvents = 'none';

            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple-effect {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ========================================
// PARALLAX SCROLL EFFECT
// ========================================

function initParallaxScroll() {
    const retroGrid = document.querySelector('.retro-grid');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;

        if (retroGrid) {
            retroGrid.style.transform = `perspective(500px) rotateX(60deg) scale(2) translateY(${rate}px)`;
        }
    });
}

// ========================================
// EVENT CARD ANIMATIONS
// ========================================

function initEventCards() {
    const eventCards = document.querySelectorAll('.event-card');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    eventCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-50px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

// ========================================
// HEADER SCROLL EFFECT
// ========================================

function initHeaderScroll() {
    const header = document.querySelector('.arcade-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.background = 'rgba(10, 10, 31, 0.95)';
            header.style.boxShadow = '0 0 30px rgba(255, 0, 110, 0.5)';
        } else {
            header.style.background = 'rgba(10, 10, 31, 0.85)';
            header.style.boxShadow = '0 0 20px rgba(255, 0, 110, 0.3)';
        }

        // Hide header on scroll down, show on scroll up
        if (currentScroll > lastScroll && currentScroll > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });
}

// ========================================
// PIXEL CURSOR TRAIL
// ========================================

function initPixelCursor() {
    const trail = [];
    const trailLength = 12;
    const colors = ['#ff006e', '#00f5ff', '#39ff14', '#8338ec'];

    document.addEventListener('mousemove', (e) => {
        const pixel = document.createElement('div');
        pixel.style.position = 'fixed';
        pixel.style.left = e.clientX + 'px';
        pixel.style.top = e.clientY + 'px';
        pixel.style.width = '6px';
        pixel.style.height = '6px';
        pixel.style.background = colors[Math.floor(Math.random() * colors.length)];
        pixel.style.borderRadius = '2px';
        pixel.style.pointerEvents = 'none';
        pixel.style.zIndex = '10000';
        pixel.style.opacity = '0.8';
        pixel.style.transition = 'all 0.3s ease';

        document.body.appendChild(pixel);
        trail.push(pixel);

        if (trail.length > trailLength) {
            const oldPixel = trail.shift();
            oldPixel.style.opacity = '0';
            setTimeout(() => oldPixel.remove(), 300);
        }

        setTimeout(() => {
            pixel.style.opacity = '0';
            pixel.style.transform = 'scale(0)';
        }, 100);
    });
}

// ========================================
// KONAMI CODE EASTER EGG
// ========================================

function initKonamiCode() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;

            if (konamiIndex === konamiCode.length) {
                activateKonamiMode();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

function activateKonamiMode() {
    // Create full-screen flash effect
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100%';
    flash.style.height = '100%';
    flash.style.background = 'linear-gradient(135deg, #ff006e, #00f5ff)';
    flash.style.zIndex = '99999';
    flash.style.opacity = '0';
    flash.style.transition = 'opacity 0.3s ease';
    flash.style.pointerEvents = 'none';

    document.body.appendChild(flash);

    // Flash animation
    setTimeout(() => flash.style.opacity = '0.8', 10);
    setTimeout(() => flash.style.opacity = '0', 300);
    setTimeout(() => flash.remove(), 600);

    // Add power-up message
    const message = document.createElement('div');
    message.textContent = '🎮 POWER UP! EXTRA LIFE! 🎮';
    message.style.position = 'fixed';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.fontFamily = 'var(--font-pixel)';
    message.style.fontSize = '2rem';
    message.style.color = '#fff';
    message.style.textShadow = '0 0 30px #ff006e, 0 0 60px #00f5ff';
    message.style.zIndex = '100000';
    message.style.pointerEvents = 'none';
    message.style.animation = 'konami-message 2s ease-out forwards';

    document.body.appendChild(message);

    setTimeout(() => message.remove(), 2000);

    // Temporary rainbow mode
    document.body.style.animation = 'rainbow-bg 3s ease infinite';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 10000);
}

// Add konami message animation
const konamiStyle = document.createElement('style');
konamiStyle.textContent = `
    @keyframes konami-message {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0;
        }
    }

    @keyframes rainbow-bg {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(konamiStyle);

// ========================================
// ARCADE SOUND EFFECTS (Visual Feedback)
// ========================================

function createVisualSoundEffect(type) {
    const sound = document.createElement('div');
    sound.style.position = 'fixed';
    sound.style.top = '50%';
    sound.style.left = '50%';
    sound.style.transform = 'translate(-50%, -50%)';
    sound.style.fontFamily = 'var(--font-pixel)';
    sound.style.fontSize = '3rem';
    sound.style.color = '#fff';
    sound.style.zIndex = '100000';
    sound.style.pointerEvents = 'none';
    sound.style.animation = 'sound-popup 0.6s ease-out forwards';

    const effects = {
        coin: '🪙',
        powerup: '⚡',
        win: '🏆',
        start: '🎮'
    };

    sound.textContent = effects[type] || '✨';
    document.body.appendChild(sound);

    setTimeout(() => sound.remove(), 600);
}

const soundStyle = document.createElement('style');
soundStyle.textContent = `
    @keyframes sound-popup {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -150%) scale(1.5) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(soundStyle);

// ========================================
// INITIALIZE ALL FEATURES
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🎮 NEON ARCADE INITIALIZED 🎮', 'font-size: 20px; color: #ff006e; text-shadow: 0 0 10px #ff006e');
    console.log('%cTry the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A', 'font-size: 14px; color: #00f5ff');

    // Initialize all features
    createFloatingPixels();
    animateStatCounters();
    initSmoothScroll();
    initGameCards();
    initArcadeMachine();
    initCTAButtons();
    initParallaxScroll();
    initEventCards();
    initHeaderScroll();
    initPixelCursor();
    initKonamiCode();

    // Add click sound effect to buttons
    const allButtons = document.querySelectorAll('button, .nav-link, .game-card');
    allButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (Math.random() > 0.7) {
                createVisualSoundEffect('coin');
            }
        });
    });
});

// ========================================
// WINDOW LOAD ANIMATIONS
// ========================================

window.addEventListener('load', () => {
    // Fade in body content
    document.body.style.opacity = '1';

    // Create welcome message
    setTimeout(() => {
        createVisualSoundEffect('start');
    }, 500);
});

// Set initial body opacity
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Throttle scroll events for better performance
function throttle(func, wait) {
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

// Apply throttling to scroll handlers
const throttledScroll = throttle(() => {
    // Your scroll handlers here if needed
}, 100);

window.addEventListener('scroll', throttledScroll);
