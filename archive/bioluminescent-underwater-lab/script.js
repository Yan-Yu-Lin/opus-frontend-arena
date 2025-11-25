// ===================================
// Particle System (Plankton & Debris)
// ===================================
const particleCanvas = document.getElementById('particleCanvas');
const ctx = particleCanvas.getContext('2d');

let particles = [];
const particleCount = 80;

function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.reset();
        this.y = Math.random() * particleCanvas.height;
    }

    reset() {
        this.x = Math.random() * particleCanvas.width;
        this.y = -10;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = Math.random() * 0.5 + 0.1;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.pulsePhase += this.pulseSpeed;

        if (this.y > particleCanvas.height) {
            this.reset();
        }

        if (this.x < 0 || this.x > particleCanvas.width) {
            this.speedX *= -1;
        }
    }

    draw() {
        const pulseFactor = Math.sin(this.pulsePhase) * 0.3 + 0.7;
        const glowSize = this.size * 3 * pulseFactor;

        // Glow effect
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, glowSize
        );
        gradient.addColorStop(0, `rgba(0, 217, 255, ${this.opacity * pulseFactor})`);
        gradient.addColorStop(0.5, `rgba(0, 217, 255, ${this.opacity * 0.3 * pulseFactor})`);
        gradient.addColorStop(1, 'rgba(0, 217, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        // Core particle
        ctx.fillStyle = `rgba(0, 255, 245, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateParticles);
}

resizeCanvas();
initParticles();
animateParticles();

window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
});

// ===================================
// Jellyfish Generation
// ===================================
const jellyfishContainer = document.getElementById('jellyfishContainer');
const jellyfishCount = 5;

function createJellyfish() {
    for (let i = 0; i < jellyfishCount; i++) {
        const jellyfish = document.createElement('div');
        jellyfish.className = 'jellyfish';

        const bell = document.createElement('div');
        bell.className = 'jellyfish-bell';

        const tentacles = document.createElement('div');
        tentacles.className = 'jellyfish-tentacles';

        for (let j = 0; j < 4; j++) {
            const tentacle = document.createElement('div');
            tentacle.className = 'tentacle';
            tentacles.appendChild(tentacle);
        }

        jellyfish.appendChild(bell);
        jellyfish.appendChild(tentacles);

        // Random positioning
        jellyfish.style.left = Math.random() * 100 + '%';
        jellyfish.style.top = Math.random() * 80 + 10 + '%';
        jellyfish.style.animationDelay = Math.random() * 8 + 's';
        jellyfish.style.animationDuration = (Math.random() * 4 + 6) + 's';

        // Random color tint
        const colors = [
            'rgba(0, 217, 255, 0.4)',
            'rgba(77, 159, 255, 0.4)',
            'rgba(0, 255, 204, 0.4)',
            'rgba(167, 139, 250, 0.4)'
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        bell.style.background = `radial-gradient(ellipse at 50% 30%, ${randomColor} 0%, ${randomColor.replace('0.4', '0.1')} 50%, transparent 100%)`;

        jellyfishContainer.appendChild(jellyfish);
    }
}

createJellyfish();

// ===================================
// Bubble Stream
// ===================================
const bubbleStream = document.getElementById('bubbleStream');
let bubbleInterval;

function createBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';

    const size = Math.random() * 15 + 5;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.bottom = '-20px';

    const duration = Math.random() * 6 + 8;
    bubble.style.animationDuration = duration + 's';
    bubble.style.animationDelay = Math.random() * 2 + 's';

    bubbleStream.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, (duration + 2) * 1000);
}

function startBubbleStream() {
    bubbleInterval = setInterval(createBubble, 800);
}

startBubbleStream();

// ===================================
// Sonar Pulse System
// ===================================
const sonarPulse = document.getElementById('sonarPulse');
let sonarActive = true;

function triggerSonar() {
    if (!sonarActive) return;

    sonarPulse.style.display = 'block';

    setTimeout(() => {
        sonarPulse.style.display = 'none';
    }, 3000);
}

// Trigger sonar every 8 seconds
setInterval(triggerSonar, 8000);
triggerSonar(); // Initial trigger

// ===================================
// Depth Pressure Gauge Animation
// ===================================
const depthValue = document.getElementById('depthValue');
const depthBar = document.getElementById('depthBar');

let currentDepth = 2847;
let targetDepth = 2847;

function updateDepthGauge() {
    // Simulate slight depth fluctuations
    if (Math.random() < 0.3) {
        targetDepth = 2847 + Math.floor(Math.random() * 20 - 10);
    }

    // Smooth interpolation
    currentDepth += (targetDepth - currentDepth) * 0.1;

    depthValue.textContent = Math.floor(currentDepth) + 'm';

    // Update bar (max depth 3500m for scale)
    const percentage = (currentDepth / 3500) * 100;
    depthBar.style.width = percentage + '%';

    requestAnimationFrame(updateDepthGauge);
}

updateDepthGauge();

// ===================================
// Scroll Animations
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.research-card, .facility-card, .team-member, .specimen-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeInObserver.observe(el);
});

// ===================================
// Research Card Glow Effects
// ===================================
const researchCards = document.querySelectorAll('.research-card');

researchCards.forEach(card => {
    const glowColor = card.getAttribute('data-glow');

    card.addEventListener('mouseenter', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const glow = document.createElement('div');
        glow.style.position = 'absolute';
        glow.style.left = x + 'px';
        glow.style.top = y + 'px';
        glow.style.width = '200px';
        glow.style.height = '200px';
        glow.style.background = `radial-gradient(circle, ${getGlowColor(glowColor)} 0%, transparent 70%)`;
        glow.style.transform = 'translate(-50%, -50%)';
        glow.style.pointerEvents = 'none';
        glow.style.opacity = '0.3';
        glow.style.transition = 'opacity 0.3s ease';

        card.style.position = 'relative';
        card.appendChild(glow);

        setTimeout(() => {
            glow.style.opacity = '0';
            setTimeout(() => glow.remove(), 300);
        }, 100);
    });
});

function getGlowColor(color) {
    const colors = {
        'cyan': 'rgba(0, 217, 255, 0.6)',
        'blue': 'rgba(77, 159, 255, 0.6)',
        'teal': 'rgba(0, 255, 204, 0.6)',
        'purple': 'rgba(167, 139, 250, 0.6)'
    };
    return colors[color] || colors['cyan'];
}

// ===================================
// Specimen Visual Interactions
// ===================================
const specimenItems = document.querySelectorAll('.specimen-item');

specimenItems.forEach(item => {
    const visual = item.querySelector('.specimen-visual');
    const glow = item.querySelector('.specimen-glow');

    item.addEventListener('mouseenter', () => {
        glow.style.transform = 'scale(1.2)';
        glow.style.transition = 'transform 0.6s ease';
    });

    item.addEventListener('mouseleave', () => {
        glow.style.transform = 'scale(1)';
    });
});

// ===================================
// Smooth Scroll for Navigation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offset = 80; // Account for fixed nav
            const targetPosition = target.offsetTop - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Navigation Background on Scroll
// ===================================
const mainNav = document.querySelector('.main-nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        mainNav.style.background = 'rgba(2, 8, 21, 0.95)';
        mainNav.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.5)';
    } else {
        mainNav.style.background = 'rgba(2, 8, 21, 0.8)';
        mainNav.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ===================================
// Progress Bar Animations
// ===================================
const progressBars = document.querySelectorAll('.progress-fill');

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            bar.style.width = '0';

            setTimeout(() => {
                bar.style.width = width;
            }, 200);

            progressObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

progressBars.forEach(bar => {
    progressObserver.observe(bar);
});

// ===================================
// Team Member Avatar Interactions
// ===================================
const teamMembers = document.querySelectorAll('.team-member');

teamMembers.forEach(member => {
    const avatarGlow = member.querySelector('.avatar-glow');

    member.addEventListener('mouseenter', () => {
        avatarGlow.style.transform = 'translate(-50%, -50%) scale(1.3)';
        avatarGlow.style.opacity = '1';
    });

    member.addEventListener('mouseleave', () => {
        avatarGlow.style.transform = 'translate(-50%, -50%) scale(1)';
        avatarGlow.style.opacity = '0.6';
    });
});

// ===================================
// Porthole Parallax Effect
// ===================================
const portholeView = document.querySelector('.porthole-view');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.3;

    if (portholeView && scrolled < window.innerHeight) {
        portholeView.style.transform = `translate(-50%, -50%) scale(${1 + scrolled * 0.0005})`;
        portholeView.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ===================================
// Dynamic Water Caustics
// ===================================
const caustics = document.querySelector('.caustics');
let causticsAngle = 0;

function animateCaustics() {
    causticsAngle += 0.001;
    caustics.style.transform = `rotate(${Math.sin(causticsAngle) * 5}deg) scale(${1 + Math.sin(causticsAngle * 2) * 0.05})`;
    requestAnimationFrame(animateCaustics);
}

animateCaustics();

// ===================================
// Mouse Ripple Effect
// ===================================
let rippleTimeout;

document.addEventListener('mousemove', (e) => {
    clearTimeout(rippleTimeout);

    rippleTimeout = setTimeout(() => {
        createRipple(e.clientX, e.clientY);
    }, 150);
});

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '5px';
    ripple.style.height = '5px';
    ripple.style.borderRadius = '50%';
    ripple.style.border = '1px solid rgba(0, 217, 255, 0.3)';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '9999';
    ripple.style.animation = 'rippleExpand 1s ease-out forwards';

    document.body.appendChild(ripple);

    setTimeout(() => ripple.remove(), 1000);
}

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleExpand {
        0% {
            width: 5px;
            height: 5px;
            opacity: 1;
        }
        100% {
            width: 80px;
            height: 80px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Performance Optimization
// ===================================
// Pause animations when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        sonarActive = false;
        clearInterval(bubbleInterval);
    } else {
        sonarActive = true;
        startBubbleStream();
    }
});

// ===================================
// Console Easter Egg
// ===================================
console.log('%c🌊 Abyssal Research Station Alpha', 'color: #00d9ff; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #00d9ff;');
console.log('%cWelcome to the depths...', 'color: #94a3b8; font-size: 14px;');
console.log('%cCurrent Depth: 2,847 meters', 'color: #00ffcc; font-size: 12px;');
console.log('%cOxygen Level: Stable', 'color: #34d399; font-size: 12px;');
console.log('%cPressure: 284.7 bar', 'color: #4d9fff; font-size: 12px;');
