// ========================================
// NEON TOKYO OBSERVATORY
// Interactive JavaScript Features
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initDataCards();
    initTerminal();
    initGlitchEffects();
    initParallax();
    initCounterAnimations();
});

// ========================================
// NAVIGATION
// ========================================

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked item
            item.classList.add('active');

            // Get section from data attribute
            const section = item.getAttribute('data-section');

            // Create glitch effect on click
            createGlitchPulse(item);

            // Log to terminal
            addTerminalLine(`$ switching to sector ${section.toUpperCase()}`);
            setTimeout(() => {
                addTerminalLine(`✓ Sector ${section.toUpperCase()} loaded successfully`, 'success');
            }, 500);
        });
    });
}

// ========================================
// DATA CARDS INTERACTIVITY
// ========================================

function initDataCards() {
    const cards = document.querySelectorAll('.data-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Create subtle glow effect
            card.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';

            // Random data update simulation
            const metrics = card.querySelectorAll('.metric-value');
            metrics.forEach(metric => {
                if (!metric.textContent.includes('ly')) {
                    animateValue(metric);
                }
            });
        });

        card.addEventListener('click', () => {
            // Card click effect
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 200);

            // Show details in terminal
            const cardTitle = card.querySelector('.card-title');
            if (cardTitle) {
                addTerminalLine(`$ analyze ${cardTitle.textContent.toLowerCase().replace(/\s/g, '_')}`);
                setTimeout(() => {
                    addTerminalLine(`✓ Analysis complete: ${Math.floor(Math.random() * 1000)} data points processed`, 'success');
                }, 600);
            }
        });
    });
}

// ========================================
// TERMINAL FUNCTIONALITY
// ========================================

function initTerminal() {
    const terminalContent = document.querySelector('.terminal-content');

    // Add random system messages periodically
    setInterval(() => {
        const messages = [
            '→ Quantum flux detected in sector D-4',
            '→ Neural network optimization: +2.3%',
            '→ Deep space scan progress: 87%',
            '→ Gravitational wave analysis complete',
            '→ Stellar cartography updated',
            '→ Anomaly detected: investigating...',
            '→ Synchronizing with satellite array',
            '→ Dark matter concentration measured'
        ];

        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        addTerminalLine(randomMessage);
    }, 8000);
}

function addTerminalLine(text, type = '') {
    const terminalContent = document.querySelector('.terminal-content');
    const cursorLine = terminalContent.querySelector('.terminal-line:last-child');

    // Create new line
    const newLine = document.createElement('div');
    newLine.className = `terminal-line ${type}`;
    newLine.textContent = text;

    // Insert before cursor line
    terminalContent.insertBefore(newLine, cursorLine);

    // Trigger animation
    setTimeout(() => {
        newLine.style.opacity = '1';
        newLine.style.transform = 'translateX(0)';
    }, 10);

    // Keep terminal scrolled to bottom
    terminalContent.scrollTop = terminalContent.scrollHeight;

    // Limit terminal lines to prevent overflow
    const lines = terminalContent.querySelectorAll('.terminal-line:not(:last-child)');
    if (lines.length > 20) {
        lines[0].remove();
    }
}

// ========================================
// GLITCH EFFECTS
// ========================================

function initGlitchEffects() {
    const glitchElements = document.querySelectorAll('.glitch');

    // Random glitch on title periodically
    setInterval(() => {
        glitchElements.forEach(element => {
            element.style.animation = 'none';
            setTimeout(() => {
                element.style.animation = '';
            }, 10);
        });
    }, 15000);
}

function createGlitchPulse(element) {
    const originalBg = element.style.background;
    element.style.background = 'rgba(0, 255, 255, 0.3)';

    setTimeout(() => {
        element.style.background = originalBg;
    }, 100);

    setTimeout(() => {
        element.style.background = 'rgba(0, 255, 255, 0.3)';
    }, 150);

    setTimeout(() => {
        element.style.background = originalBg;
    }, 200);
}

// ========================================
// PARALLAX SCROLLING
// ========================================

function initParallax() {
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleParallax();
                ticking = false;
            });
            ticking = true;
        }
    });
}

function handleParallax() {
    const scrolled = window.pageYOffset;
    const cards = document.querySelectorAll('.data-card');

    cards.forEach((card, index) => {
        const speed = 0.05 + (index * 0.01);
        const yPos = -(scrolled * speed);
        card.style.transform = `translateY(${yPos}px)`;
    });
}

// ========================================
// COUNTER ANIMATIONS
// ========================================

function initCounterAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statsLarge = entry.target.querySelector('.stats-large');
                if (statsLarge && !statsLarge.dataset.animated) {
                    animateCounter(statsLarge, 847392);
                    statsLarge.dataset.animated = 'true';
                }
            }
        });
    }, { threshold: 0.5 });

    const accentCard = document.querySelector('.accent-card');
    if (accentCard) {
        observer.observe(accentCard);
    }
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
}

// ========================================
// VALUE ANIMATION (for metrics)
// ========================================

function animateValue(element) {
    const currentValue = parseFloat(element.textContent.replace(/,/g, ''));

    if (isNaN(currentValue)) return;

    // Create slight variation
    const variation = currentValue * 0.05;
    const newValue = currentValue + (Math.random() - 0.5) * variation;

    // Animate to new value
    let current = currentValue;
    const increment = (newValue - currentValue) / 20;

    const timer = setInterval(() => {
        current += increment;

        if (Math.abs(current - newValue) < Math.abs(increment)) {
            current = newValue;
            clearInterval(timer);
        }

        // Format based on original format
        if (element.textContent.includes(',')) {
            element.textContent = Math.floor(current).toLocaleString();
        } else if (element.textContent.includes('.')) {
            element.textContent = current.toFixed(1) + '%';
        } else {
            element.textContent = Math.floor(current);
        }
    }, 50);
}

// ========================================
// CTA BUTTON INTERACTION
// ========================================

const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        // Create visual feedback
        ctaButton.style.transform = 'scale(0.95)';

        setTimeout(() => {
            ctaButton.style.transform = '';
        }, 200);

        // Terminal feedback
        addTerminalLine('$ initialize deep_space_scan --sector all --priority critical');

        setTimeout(() => {
            addTerminalLine('✓ Initializing quantum sensors...', 'success');
        }, 500);

        setTimeout(() => {
            addTerminalLine('✓ Calibrating neural network...', 'success');
        }, 1000);

        setTimeout(() => {
            addTerminalLine('✓ Deep space scan initiated successfully', 'success');
        }, 1500);

        setTimeout(() => {
            addTerminalLine(`→ Estimated completion: ${Math.floor(Math.random() * 60)} minutes`);
        }, 2000);

        // Trigger card animations
        const cards = document.querySelectorAll('.data-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = '';
                }, 10);
            }, index * 100);
        });
    });
}

// ========================================
// MOUSE TRAIL EFFECT (Optional Enhancement)
// ========================================

let mouseTrailActive = false;

document.addEventListener('mousemove', (e) => {
    if (!mouseTrailActive && Math.random() > 0.95) {
        createParticle(e.clientX, e.clientY);
    }
});

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '3px';
    particle.style.height = '3px';
    particle.style.background = 'rgba(0, 255, 255, 0.8)';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '10000';
    particle.style.boxShadow = '0 0 10px rgba(0, 255, 255, 0.8)';

    document.body.appendChild(particle);

    // Animate and remove
    particle.animate([
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(0)' }
    ], {
        duration: 1000,
        easing: 'ease-out'
    }).onfinish = () => {
        particle.remove();
    };
}

// ========================================
// STATUS UPDATES
// ========================================

function updateSystemStatus() {
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.querySelector('.status-text');

    // Occasionally show "SCANNING" status
    if (Math.random() > 0.9) {
        statusDot.style.background = 'var(--neon-yellow)';
        statusText.textContent = 'SCANNING';
        statusText.style.color = 'var(--neon-yellow)';

        setTimeout(() => {
            statusDot.style.background = 'var(--neon-green)';
            statusText.textContent = 'SYSTEM ONLINE';
            statusText.style.color = 'var(--neon-green)';
        }, 3000);
    }
}

// Update status periodically
setInterval(updateSystemStatus, 20000);

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', (e) => {
    // Press 'T' to focus terminal
    if (e.key === 't' || e.key === 'T') {
        const terminal = document.querySelector('.terminal-section');
        if (terminal) {
            terminal.scrollIntoView({ behavior: 'smooth' });
            addTerminalLine('$ user_interaction detected');
        }
    }

    // Press '1-4' to switch sectors
    if (e.key >= '1' && e.key <= '4') {
        const navItems = document.querySelectorAll('.nav-item');
        const index = parseInt(e.key) - 1;
        if (navItems[index]) {
            navItems[index].click();
        }
    }
});

// ========================================
// RANDOM DATA FLUCTUATIONS
// ========================================

setInterval(() => {
    const metricValues = document.querySelectorAll('.metric-value');
    const randomMetric = metricValues[Math.floor(Math.random() * metricValues.length)];

    if (randomMetric && !randomMetric.textContent.includes('ly')) {
        // Subtle visual indicator of update
        randomMetric.style.transition = 'all 0.3s ease';
        randomMetric.style.color = 'var(--neon-yellow)';

        setTimeout(() => {
            randomMetric.style.color = '';
        }, 300);

        animateValue(randomMetric);
    }
}, 5000);

// ========================================
// INITIALIZATION COMPLETE
// ========================================

console.log('%c NEON TOKYO OBSERVATORY ', 'background: #00ffff; color: #0a0a0f; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c System initialized successfully ', 'background: #39ff14; color: #0a0a0f; font-size: 12px; padding: 5px;');
console.log('Press T to focus terminal');
console.log('Press 1-4 to switch sectors');
