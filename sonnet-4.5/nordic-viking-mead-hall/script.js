// =====================================================
// VALHALLA'S GATE — INTERACTIVE JAVASCRIPT
// Breathing life into the ancient hall
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    initializeTorchFlicker();
    initializeRuneAnimations();
    initializeShieldEffects();
    initializeMeadItemAnimations();
    initializeScrollAnimations();
    initializeFireGlowPulse();
    initializeCompassRotation();
});

// =====================================================
// TORCH FLICKER SYSTEM
// Dynamic, organic flame movement
// =====================================================

function initializeTorchFlicker() {
    const torches = document.querySelectorAll('.torch');

    torches.forEach((torch, index) => {
        // Create multiple layers of flickering light
        createTorchLayers(torch, index);

        // Randomize flicker patterns
        setInterval(() => {
            const randomDelay = Math.random() * 2;
            const randomDuration = 2 + Math.random() * 2;
            torch.style.animationDuration = `${randomDuration}s`;
            torch.style.animationDelay = `${randomDelay}s`;
        }, 3000);
    });
}

function createTorchLayers(torch, index) {
    // Add inner flame layers for depth
    for (let i = 0; i < 3; i++) {
        const layer = document.createElement('div');
        layer.className = 'torch-layer';
        layer.style.cssText = `
            position: absolute;
            top: ${20 + i * 10}%;
            left: ${20 + i * 10}%;
            width: ${60 - i * 10}%;
            height: ${60 - i * 10}%;
            background: radial-gradient(circle, rgba(255, 107, 26, ${0.3 - i * 0.08}) 0%, transparent 70%);
            border-radius: 50%;
            filter: blur(${30 + i * 15}px);
            animation: torch-layer-flicker ${2 + i * 0.5}s ease-in-out infinite;
            animation-delay: ${i * 0.3}s;
        `;
        torch.appendChild(layer);
    }
}

// Add torch layer animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes torch-layer-flicker {
        0%, 100% {
            opacity: 0.6;
            transform: scale(1) translateY(0);
        }
        25% {
            opacity: 0.9;
            transform: scale(1.1) translateY(-5px);
        }
        50% {
            opacity: 0.5;
            transform: scale(0.95) translateY(3px);
        }
        75% {
            opacity: 0.8;
            transform: scale(1.05) translateY(-3px);
        }
    }
`;
document.head.appendChild(style);

// =====================================================
// RUNE ANIMATIONS
// Ancient symbols coming to life
// =====================================================

function initializeRuneAnimations() {
    const runeElements = document.querySelectorAll('.rune-text, .rune-subtitle, .rune-mark');

    runeElements.forEach((rune, index) => {
        // Stagger the glow animation
        rune.style.animationDelay = `${index * 0.2}s`;

        // Add hover effect for interactive runes
        rune.addEventListener('mouseenter', () => {
            rune.style.textShadow = '0 0 20px rgba(255, 107, 26, 1), 0 0 40px rgba(255, 107, 26, 0.8)';
            rune.style.transform = 'scale(1.1) rotate(5deg)';
            rune.style.transition = 'all 0.3s ease';
        });

        rune.addEventListener('mouseleave', () => {
            rune.style.textShadow = '';
            rune.style.transform = '';
        });
    });

    // Animated rune appearance on scroll
    animateRunesOnScroll();
}

function animateRunesOnScroll() {
    const runeMarks = document.querySelectorAll('.rune-mark');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'rune-carve 1s ease-out forwards';
                }, index * 100);
            }
        });
    }, { threshold: 0.5 });

    runeMarks.forEach(rune => observer.observe(rune));

    // Add rune carving animation
    const runeStyle = document.createElement('style');
    runeStyle.textContent = `
        @keyframes rune-carve {
            from {
                opacity: 0;
                transform: scale(0.5) rotate(-180deg);
            }
            to {
                opacity: 0.4;
                transform: scale(1.2) rotate(15deg);
            }
        }
    `;
    document.head.appendChild(runeStyle);
}

// =====================================================
// SHIELD EFFECTS
// Interactive shield glow on hover
// =====================================================

function initializeShieldEffects() {
    const shields = document.querySelectorAll('.shield-emblem, .item-shield');

    shields.forEach(shield => {
        shield.addEventListener('mouseenter', () => {
            shield.style.boxShadow = '0 0 60px rgba(255, 107, 26, 0.9), inset 0 0 30px rgba(0, 0, 0, 0.5)';
            shield.style.transform = 'scale(1.1) rotate(10deg)';
            shield.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });

        shield.addEventListener('mouseleave', () => {
            shield.style.boxShadow = '';
            shield.style.transform = '';
        });
    });

    // Pulse effect on main shields
    const mainShields = document.querySelectorAll('.shield-emblem');
    mainShields.forEach((shield, index) => {
        setInterval(() => {
            shield.style.transform = 'scale(1.05)';
            setTimeout(() => {
                shield.style.transform = 'scale(1)';
            }, 200);
        }, 4000 + index * 2000);
    });
}

// =====================================================
// MEAD ITEM ANIMATIONS
// Enhanced hover interactions
// =====================================================

function initializeMeadItemAnimations() {
    const meadItems = document.querySelectorAll('.mead-item');

    meadItems.forEach((item, index) => {
        // Staggered entrance animation
        item.style.opacity = '0';
        item.style.transform = 'translateY(40px)';

        setTimeout(() => {
            item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 * index);

        // Enhanced click effect
        item.addEventListener('click', () => {
            item.style.animation = 'mead-select 0.6s ease';
            createEmberParticles(item);
        });
    });

    // Add mead selection animation
    const meadStyle = document.createElement('style');
    meadStyle.textContent = `
        @keyframes mead-select {
            0%, 100% {
                transform: translateY(-10px) scale(1.02);
            }
            50% {
                transform: translateY(-10px) scale(1.06);
                box-shadow: 0 20px 50px rgba(255, 107, 26, 0.6);
            }
        }
    `;
    document.head.appendChild(meadStyle);
}

// Create ember particle effect on interaction
function createEmberParticles(element) {
    for (let i = 0; i < 8; i++) {
        const ember = document.createElement('div');
        ember.className = 'ember-particle';

        const x = Math.random() * 100 - 50;
        const y = Math.random() * -80 - 20;

        ember.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, #ff6b1a, #d9541e);
            border-radius: 50%;
            top: 50%;
            left: 50%;
            pointer-events: none;
            box-shadow: 0 0 10px rgba(255, 107, 26, 0.8);
            animation: ember-rise 1.5s ease-out forwards;
            z-index: 100;
        `;

        ember.style.setProperty('--x', `${x}px`);
        ember.style.setProperty('--y', `${y}px`);

        element.appendChild(ember);

        setTimeout(() => ember.remove(), 1500);
    }

    // Add ember rise animation
    if (!document.querySelector('#ember-animation')) {
        const emberStyle = document.createElement('style');
        emberStyle.id = 'ember-animation';
        emberStyle.textContent = `
            @keyframes ember-rise {
                from {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                to {
                    transform: translate(var(--x), var(--y)) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(emberStyle);
    }
}

// =====================================================
// SCROLL ANIMATIONS
// Reveal elements as user scrolls
// =====================================================

function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.event-scroll, .lore-panel, .detail-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });
}

// =====================================================
// FIRE GLOW PULSE
// Ambient atmospheric breathing effect
// =====================================================

function initializeFireGlowPulse() {
    const fireGlow = document.querySelector('.fire-glow');

    let intensity = 0.5;
    let direction = 1;

    setInterval(() => {
        intensity += direction * 0.02;

        if (intensity >= 0.8 || intensity <= 0.5) {
            direction *= -1;
        }

        fireGlow.style.opacity = intensity;
    }, 100);
}

// =====================================================
// COMPASS ROTATION INTERACTION
// Interactive compass on hover
// =====================================================

function initializeCompassRotation() {
    const compass = document.querySelector('.compass-rose');

    if (compass) {
        compass.addEventListener('mouseenter', () => {
            compass.style.animationPlayState = 'paused';
            compass.style.transform = 'scale(1.1)';
            compass.style.boxShadow = '0 0 50px rgba(255, 107, 26, 0.6), inset 0 0 40px rgba(0, 0, 0, 0.5)';
        });

        compass.addEventListener('mouseleave', () => {
            compass.style.animationPlayState = 'running';
            compass.style.transform = '';
            compass.style.boxShadow = '';
        });

        compass.addEventListener('click', () => {
            compass.style.animation = 'none';
            setTimeout(() => {
                compass.style.animation = 'compass-spin 2s ease-in-out';
            }, 10);
        });

        // Add compass spin animation
        const compassStyle = document.createElement('style');
        compassStyle.textContent = `
            @keyframes compass-spin {
                from {
                    transform: rotate(0deg) scale(1.1);
                }
                to {
                    transform: rotate(720deg) scale(1);
                }
            }
        `;
        document.head.appendChild(compassStyle);
    }
}

// =====================================================
// AXES CROSSED ANIMATION
// Subtle battle-ready movement
// =====================================================

const axesCrossed = document.querySelector('.axes-crossed');

if (axesCrossed) {
    axesCrossed.addEventListener('mouseenter', () => {
        axesCrossed.style.animation = 'axes-clash 0.6s ease';
    });

    const axesStyle = document.createElement('style');
    axesStyle.textContent = `
        @keyframes axes-clash {
            0%, 100% {
                transform: rotate(0deg);
            }
            25% {
                transform: rotate(-10deg) scale(1.1);
            }
            75% {
                transform: rotate(10deg) scale(1.1);
            }
        }
    `;
    document.head.appendChild(axesStyle);
}

// =====================================================
// EVENT SCROLL HOVER ENHANCEMENT
// Fire glow on event cards
// =====================================================

const eventScrolls = document.querySelectorAll('.event-scroll');

eventScrolls.forEach(scroll => {
    scroll.addEventListener('mouseenter', function() {
        this.style.background = 'linear-gradient(to bottom, rgba(255, 107, 26, 0.15), var(--aged-oak), var(--charred-wood))';
    });

    scroll.addEventListener('mouseleave', function() {
        this.style.background = 'linear-gradient(to bottom, var(--aged-oak), var(--charred-wood))';
    });
});

// =====================================================
// LORE PANEL EMBER EFFECT
// Sparks fly when hovering over lore
// =====================================================

const lorePanels = document.querySelectorAll('.lore-panel');

lorePanels.forEach(panel => {
    panel.addEventListener('mouseenter', function() {
        createLoreEmbers(this);
    });
});

function createLoreEmbers(panel) {
    const emberCount = 5;

    for (let i = 0; i < emberCount; i++) {
        const ember = document.createElement('div');
        ember.className = 'lore-ember';

        const angle = (Math.PI * 2 * i) / emberCount;
        const distance = 50 + Math.random() * 30;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        ember.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: radial-gradient(circle, #ff6b1a, #d9541e);
            border-radius: 50%;
            top: 50%;
            left: 50%;
            pointer-events: none;
            box-shadow: 0 0 15px rgba(255, 107, 26, 1);
            animation: lore-ember-burst 1s ease-out forwards;
            z-index: 50;
        `;

        ember.style.setProperty('--ember-x', `${x}px`);
        ember.style.setProperty('--ember-y', `${y}px`);

        panel.appendChild(ember);

        setTimeout(() => ember.remove(), 1000);
    }

    // Add lore ember animation if not already present
    if (!document.querySelector('#lore-ember-animation')) {
        const loreStyle = document.createElement('style');
        loreStyle.id = 'lore-ember-animation';
        loreStyle.textContent = `
            @keyframes lore-ember-burst {
                from {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                to {
                    transform: translate(var(--ember-x), var(--ember-y)) scale(0.2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(loreStyle);
    }
}

// =====================================================
// FOOTER RUNES ANIMATION
// Glowing sequence effect
// =====================================================

const footerRunes = document.querySelector('.footer-runes');

if (footerRunes) {
    const runeText = footerRunes.textContent;
    footerRunes.innerHTML = '';

    runeText.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.animation = `rune-pulse 2s ease-in-out ${index * 0.1}s infinite`;
        footerRunes.appendChild(span);
    });

    const footerStyle = document.createElement('style');
    footerStyle.textContent = `
        @keyframes rune-pulse {
            0%, 100% {
                color: var(--ember-glow);
                text-shadow: 0 0 5px rgba(255, 107, 26, 0.3);
            }
            50% {
                color: var(--flame-core);
                text-shadow: 0 0 20px rgba(255, 107, 26, 0.8);
            }
        }
    `;
    document.head.appendChild(footerStyle);
}

// =====================================================
// CONSOLE EASTER EGG
// For the curious developer
// =====================================================

console.log(`
%c
╔═══════════════════════════════════════════╗
║                                           ║
║    🪓  WELCOME TO VALHALLA'S GATE  ⚔️    ║
║                                           ║
║   You've discovered the developer runes  ║
║   May your code be as strong as mead!    ║
║                                           ║
║        ᚢᚨᛚᚺᚨᛚᛚᚨ • ᚷᚨᛏᛖ                   ║
║                                           ║
╚═══════════════════════════════════════════╝
`,
'color: #ff6b1a; font-weight: bold; font-size: 14px; text-shadow: 0 0 10px rgba(255, 107, 26, 0.5);'
);
