/**
 * STEAMPUNK WORKSHOP JAVASCRIPT
 * Mechanical Animations & Interactive Elements
 * Victorian Era Engineering Simulation
 */

// ===================================
// STEAM PARTICLE SYSTEM
// ===================================

class SteamParticleSystem {
    constructor(container) {
        this.container = container;
        this.particles = [];
        this.maxParticles = 20;
        this.isActive = false;
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'steam-particle';

        // Random positioning and sizing
        const size = Math.random() * 60 + 30;
        const leftPosition = Math.random() * 100;
        const duration = Math.random() * 4 + 6;
        const delay = Math.random() * 2;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${leftPosition}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        this.container.appendChild(particle);
        this.particles.push(particle);

        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
            this.particles = this.particles.filter(p => p !== particle);
        }, (duration + delay) * 1000);
    }

    start() {
        if (this.isActive) return;
        this.isActive = true;

        // Create initial burst
        for (let i = 0; i < 5; i++) {
            setTimeout(() => this.createParticle(), i * 200);
        }

        // Continue creating particles
        this.interval = setInterval(() => {
            if (this.particles.length < this.maxParticles) {
                this.createParticle();
            }
        }, 1000);
    }

    stop() {
        this.isActive = false;
        if (this.interval) {
            clearInterval(this.interval);
        }
    }
}

// Initialize steam system
const steamContainer = document.getElementById('steamContainer');
const steamSystem = new SteamParticleSystem(steamContainer);

// ===================================
// ACTIVATE WORKSHOP BUTTON
// ===================================

const steamButton = document.getElementById('steamButton');
let workshopActive = false;

steamButton.addEventListener('click', function() {
    workshopActive = !workshopActive;

    if (workshopActive) {
        steamSystem.start();
        this.querySelector('.button-text').textContent = 'Workshop Active';

        // Add pulsing effect to Edison bulbs
        document.querySelectorAll('.edison-bulb').forEach((bulb, index) => {
            setTimeout(() => {
                bulb.style.animation = 'bulbFlicker 1s ease-in-out infinite';
            }, index * 100);
        });

        // Activate all toggle switches
        document.querySelectorAll('.toggle-switch').forEach((toggle, index) => {
            setTimeout(() => {
                toggle.setAttribute('data-state', 'on');
                toggle.click();
            }, index * 150);
        });

    } else {
        steamSystem.stop();
        this.querySelector('.button-text').textContent = 'Activate Workshop';

        // Deactivate all toggle switches
        document.querySelectorAll('.toggle-switch').forEach(toggle => {
            toggle.setAttribute('data-state', 'off');
        });
    }
});

// ===================================
// TOGGLE SWITCHES (Invention Cards)
// ===================================

document.querySelectorAll('.toggle-switch').forEach(toggle => {
    toggle.addEventListener('click', function(e) {
        e.preventDefault();

        const currentState = this.getAttribute('data-state');
        const newState = currentState === 'on' ? 'off' : 'on';
        this.setAttribute('data-state', newState);

        // Create mechanical click sound effect (visual feedback)
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);

        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.width = '100%';
        ripple.style.height = '100%';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(218, 165, 32, 0.5)';
        ripple.style.top = '0';
        ripple.style.left = '0';
        ripple.style.animation = 'ripple 0.6s ease-out';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);

        // Add particle burst effect
        if (newState === 'on') {
            createSparkEffect(this);
        }
    });
});

// Add ripple animation to CSS dynamically
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ===================================
// SPARK EFFECT FOR TOGGLE ACTIVATION
// ===================================

function createSparkEffect(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 8; i++) {
        const spark = document.createElement('div');
        spark.style.position = 'fixed';
        spark.style.width = '4px';
        spark.style.height = '4px';
        spark.style.background = 'radial-gradient(circle, #ffd700, #ff8c00)';
        spark.style.borderRadius = '50%';
        spark.style.left = `${centerX}px`;
        spark.style.top = `${centerY}px`;
        spark.style.pointerEvents = 'none';
        spark.style.zIndex = '1000';
        spark.style.boxShadow = '0 0 8px #ffd700';

        const angle = (i / 8) * Math.PI * 2;
        const velocity = 50 + Math.random() * 30;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        document.body.appendChild(spark);

        let posX = centerX;
        let posY = centerY;
        let opacity = 1;
        let frame = 0;

        const animate = () => {
            frame++;
            posX += vx / 10;
            posY += vy / 10;
            opacity -= 0.02;

            spark.style.left = `${posX}px`;
            spark.style.top = `${posY}px`;
            spark.style.opacity = opacity;

            if (opacity > 0 && frame < 50) {
                requestAnimationFrame(animate);
            } else {
                spark.remove();
            }
        };

        requestAnimationFrame(animate);
    }
}

// ===================================
// GAUGE NEEDLE ANIMATION
// ===================================

const gaugeNeedle = document.getElementById('gaugeNeedle');
let currentAngle = 45;
let targetAngle = 45;

function animateGauge() {
    // Smoothly interpolate to target angle
    currentAngle += (targetAngle - currentAngle) * 0.1;
    gaugeNeedle.style.transform = `translate(-50%, -100%) rotate(${currentAngle}deg)`;

    // Randomly change target angle occasionally
    if (Math.random() < 0.02) {
        targetAngle = 45 + Math.random() * 90;
    }

    requestAnimationFrame(animateGauge);
}

animateGauge();

// ===================================
// WORKSHOP STATS METERS
// ===================================

document.querySelectorAll('.meter-dial').forEach(meter => {
    const targetValue = parseInt(meter.getAttribute('data-value'));
    const angle = (targetValue / 100) * 360;
    meter.style.setProperty('--angle', `${angle}deg`);

    // Animate the meter on load
    let currentValue = 0;
    const animationDuration = 2000;
    const startTime = Date.now();

    function animateMeter() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / animationDuration, 1);
        currentValue = Math.floor(progress * targetValue);

        const currentAngle = (currentValue / 100) * 360;
        meter.style.setProperty('--angle', `${currentAngle}deg`);
        meter.setAttribute('data-value', currentValue);

        if (progress < 1) {
            requestAnimationFrame(animateMeter);
        }
    }

    // Start animation after a delay
    setTimeout(() => animateMeter(), 500);
});

// ===================================
// TOOL ITEMS HOVER EFFECTS
// ===================================

document.querySelectorAll('.tool-item').forEach(tool => {
    tool.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.tool-icon');

        // Add bounce animation
        icon.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        icon.style.transform = 'scale(1.2) rotate(10deg)';

        // Create glow effect
        const glow = document.createElement('div');
        glow.className = 'tool-glow';
        glow.style.position = 'absolute';
        glow.style.top = '0';
        glow.style.left = '0';
        glow.style.right = '0';
        glow.style.bottom = '0';
        glow.style.background = 'radial-gradient(circle, rgba(218, 165, 32, 0.2), transparent)';
        glow.style.borderRadius = '8px';
        glow.style.pointerEvents = 'none';
        glow.style.animation = 'pulse 1s ease-in-out infinite';

        this.appendChild(glow);
    });

    tool.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.tool-icon');
        icon.style.transform = 'scale(1) rotate(0deg)';

        const glow = this.querySelector('.tool-glow');
        if (glow) glow.remove();
    });
});

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================

document.querySelectorAll('.nav-rivet').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }

        // Add mechanical click feedback
        this.style.transform = 'translateY(4px)';
        setTimeout(() => {
            this.style.transform = 'translateY(0)';
        }, 150);
    });
});

// ===================================
// BLUEPRINT CARD INTERACTIONS
// ===================================

document.querySelectorAll('.blueprint-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Add ink spread effect
        const inkSpread = document.createElement('div');
        inkSpread.style.position = 'absolute';
        inkSpread.style.top = '50%';
        inkSpread.style.left = '50%';
        inkSpread.style.width = '0';
        inkSpread.style.height = '0';
        inkSpread.style.background = 'radial-gradient(circle, rgba(0, 58, 93, 0.1), transparent)';
        inkSpread.style.borderRadius = '50%';
        inkSpread.style.transform = 'translate(-50%, -50%)';
        inkSpread.style.transition = 'width 0.5s ease, height 0.5s ease';
        inkSpread.style.pointerEvents = 'none';

        this.appendChild(inkSpread);

        setTimeout(() => {
            inkSpread.style.width = '200%';
            inkSpread.style.height = '200%';
        }, 10);
    });

    card.addEventListener('mouseleave', function() {
        const inkSpread = this.querySelector('div[style*="radial-gradient"]');
        if (inkSpread && inkSpread.style.background.includes('rgba(0, 58, 93')) {
            inkSpread.remove();
        }
    });
});

// ===================================
// INVENTION CARD PARALLAX EFFECT
// ===================================

document.querySelectorAll('.invention-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        this.style.transform = `
            translateY(-10px)
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// ===================================
// FORM SUBMISSION HANDLING
// ===================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.querySelector('.button-text').textContent;

    // Change button state
    submitBtn.querySelector('.button-text').textContent = 'Transmitting...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    // Create telegraph effect
    createTelegraphEffect(submitBtn);

    // Simulate form submission
    setTimeout(() => {
        submitBtn.querySelector('.button-text').textContent = 'Telegraph Sent!';

        // Reset form
        setTimeout(() => {
            this.reset();
            submitBtn.querySelector('.button-text').textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';

            // Show confirmation message
            showConfirmationMessage();
        }, 2000);
    }, 2000);
});

function createTelegraphEffect(button) {
    const rect = button.getBoundingClientRect();
    const dots = [];

    for (let i = 0; i < 15; i++) {
        const dot = document.createElement('div');
        dot.style.position = 'fixed';
        dot.style.width = '3px';
        dot.style.height = '3px';
        dot.style.background = '#daa520';
        dot.style.borderRadius = '50%';
        dot.style.left = `${rect.left + rect.width / 2}px`;
        dot.style.top = `${rect.top + rect.height / 2}px`;
        dot.style.pointerEvents = 'none';
        dot.style.zIndex = '1000';
        dot.style.boxShadow = '0 0 6px #daa520';

        document.body.appendChild(dot);
        dots.push(dot);

        const angle = (i / 15) * Math.PI * 2;
        const distance = 100 + Math.random() * 50;
        const targetX = rect.left + rect.width / 2 + Math.cos(angle) * distance;
        const targetY = rect.top + rect.height / 2 + Math.sin(angle) * distance;

        let progress = 0;
        function animate() {
            progress += 0.02;

            if (progress <= 1) {
                const currentX = rect.left + rect.width / 2 + (targetX - rect.left - rect.width / 2) * progress;
                const currentY = rect.top + rect.height / 2 + (targetY - rect.top - rect.height / 2) * progress;

                dot.style.left = `${currentX}px`;
                dot.style.top = `${currentY}px`;
                dot.style.opacity = 1 - progress;

                requestAnimationFrame(animate);
            } else {
                dot.remove();
            }
        }

        setTimeout(() => animate(), i * 50);
    }
}

function showConfirmationMessage() {
    const message = document.createElement('div');
    message.textContent = 'Telegraph received! We shall respond posthaste.';
    message.style.position = 'fixed';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.background = 'linear-gradient(135deg, rgba(107, 68, 35, 0.95), rgba(74, 44, 42, 0.95))';
    message.style.border = '3px solid #daa520';
    message.style.borderRadius = '10px';
    message.style.padding = '30px 50px';
    message.style.fontFamily = 'Cinzel Decorative, serif';
    message.style.fontSize = '1.3rem';
    message.style.color = '#f4e9d9';
    message.style.zIndex = '10000';
    message.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.6)';
    message.style.textAlign = 'center';
    message.style.opacity = '0';
    message.style.transition = 'opacity 0.5s ease';

    document.body.appendChild(message);

    setTimeout(() => {
        message.style.opacity = '1';
    }, 10);

    setTimeout(() => {
        message.style.opacity = '0';
        setTimeout(() => message.remove(), 500);
    }, 3000);
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('.section-header, .tool-bench, .blueprints-grid, .contact-container').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// ===================================
// DYNAMIC GEAR BACKGROUND RESPONSE
// ===================================

let scrollPosition = 0;

window.addEventListener('scroll', () => {
    scrollPosition = window.pageYOffset;

    // Rotate gears based on scroll
    document.querySelectorAll('.gear').forEach((gear, index) => {
        const speed = (index % 2 === 0 ? 0.1 : -0.1) * (index + 1);
        const rotation = scrollPosition * speed;
        gear.style.transform = `rotate(${rotation}deg)`;
    });
});

// ===================================
// CURSOR EFFECTS (Optional Enhancement)
// ===================================

const cursor = document.createElement('div');
cursor.style.position = 'fixed';
cursor.style.width = '20px';
cursor.style.height = '20px';
cursor.style.borderRadius = '50%';
cursor.style.border = '2px solid rgba(218, 165, 32, 0.5)';
cursor.style.pointerEvents = 'none';
cursor.style.zIndex = '10000';
cursor.style.transition = 'transform 0.1s ease';
cursor.style.display = 'none';
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    cursor.style.transform = 'translate(-50%, -50%)';
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
    cursor.style.display = 'none';
});

// ===================================
// INITIAL PAGE LOAD ANIMATIONS
// ===================================

window.addEventListener('load', () => {
    // Fade in header
    const header = document.querySelector('.main-header');
    header.style.opacity = '0';
    header.style.transform = 'translateY(-30px)';
    header.style.transition = 'opacity 1s ease, transform 1s ease';

    setTimeout(() => {
        header.style.opacity = '1';
        header.style.transform = 'translateY(0)';
    }, 100);

    // Stagger animation for Edison bulbs
    document.querySelectorAll('.edison-bulb').forEach((bulb, index) => {
        bulb.style.opacity = '0';
        setTimeout(() => {
            bulb.style.transition = 'opacity 0.5s ease';
            bulb.style.opacity = '1';
        }, 500 + index * 200);
    });

    // Create initial steam burst
    setTimeout(() => {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => steamSystem.createParticle(), i * 300);
        }
    }, 1500);
});

// ===================================
// CONSOLE MESSAGE (Easter Egg)
// ===================================

console.log('%c⚙️ STEAMPUNK WORKSHOP INITIATED ⚙️', 'font-size: 20px; color: #daa520; font-weight: bold; text-shadow: 2px 2px 4px #000;');
console.log('%cProfessor Archibald\'s Mechanized Curiosities', 'font-size: 14px; color: #b87333; font-style: italic;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #6b4423;');
console.log('%cWelcome to the workshop, fellow inventor!', 'color: #f4e9d9;');
console.log('%cAll systems operational. Steam pressure: OPTIMAL', 'color: #7c9d96;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #6b4423;');

console.log('🔧 Toggle switches activated');
console.log('⚙️ Gears synchronized');
console.log('💨 Steam system ready');
console.log('🎨 Victorian aesthetics loaded');
console.log('✨ Workshop magic initialized');

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Additional scroll-based logic can go here
    }, 100);
}, { passive: true });

// ===================================
// END OF STEAMPUNK WORKSHOP SCRIPT
// ===================================