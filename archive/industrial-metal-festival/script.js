// Fire Canvas Animation
const fireCanvas = document.getElementById('fireCanvas');
const fireCtx = fireCanvas.getContext('2d');

fireCanvas.width = window.innerWidth;
fireCanvas.height = window.innerHeight;

const fireParticles = [];
const maxFireParticles = 80;

class FireParticle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * fireCanvas.width;
        this.y = fireCanvas.height + 20;
        this.size = Math.random() * 4 + 2;
        this.speedY = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.life = 1;
        this.decay = Math.random() * 0.01 + 0.005;
        this.color = Math.random() > 0.5 ? '#ff3300' : '#ff6600';
    }

    update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        this.life -= this.decay;
        this.size -= 0.02;

        if (this.life <= 0 || this.size <= 0) {
            this.reset();
        }
    }

    draw() {
        fireCtx.save();
        fireCtx.globalAlpha = this.life;
        fireCtx.beginPath();

        const gradient = fireCtx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(0.5, '#ff3300');
        gradient.addColorStop(1, 'transparent');

        fireCtx.fillStyle = gradient;
        fireCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        fireCtx.fill();
        fireCtx.restore();
    }
}

// Initialize fire particles
for (let i = 0; i < maxFireParticles; i++) {
    fireParticles.push(new FireParticle());
}

function animateFire() {
    fireCtx.clearRect(0, 0, fireCanvas.width, fireCanvas.height);

    fireParticles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateFire);
}

animateFire();

// Sparks Canvas Animation
const sparksCanvas = document.getElementById('sparksCanvas');
const sparksCtx = sparksCanvas.getContext('2d');

sparksCanvas.width = window.innerWidth;
sparksCanvas.height = window.innerHeight;

const sparks = [];
const maxSparks = 50;

class Spark {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * sparksCanvas.width;
        this.y = Math.random() * sparksCanvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 3;
        this.speedY = Math.random() * -2 - 1;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.01;
        this.brightness = Math.random() * 0.5 + 0.5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += 0.1; // gravity
        this.life -= this.decay;

        if (this.life <= 0) {
            this.reset();
        }
    }

    draw() {
        sparksCtx.save();
        sparksCtx.globalAlpha = this.life * this.brightness;
        sparksCtx.fillStyle = '#ffaa00';
        sparksCtx.shadowBlur = 10;
        sparksCtx.shadowColor = '#ff6600';
        sparksCtx.fillRect(this.x, this.y, this.size, this.size);
        sparksCtx.restore();
    }
}

// Initialize sparks
for (let i = 0; i < maxSparks; i++) {
    sparks.push(new Spark());
}

function animateSparks() {
    sparksCtx.clearRect(0, 0, sparksCanvas.width, sparksCanvas.height);

    sparks.forEach(spark => {
        spark.update();
        spark.draw();
    });

    requestAnimationFrame(animateSparks);
}

animateSparks();

// Countdown Timer
const festivalDate = new Date('2025-06-20T13:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = festivalDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(3, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = '<h2>EVENT LIVE NOW!</h2>';
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, observerOptions);

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const bandCards = document.querySelectorAll('.band-card');
    bandCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    const ticketCards = document.querySelectorAll('.ticket-card');
    ticketCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(card);
    });

    const merchItems = document.querySelectorAll('.merch-item');
    merchItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
});

// Band Card Interactions
const bandCards = document.querySelectorAll('.band-card');

bandCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Create temporary spark effect on hover
        const rect = card.getBoundingClientRect();
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createSpark(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }, i * 50);
        }
    });

    // Add click effect
    card.addEventListener('click', () => {
        card.style.transform = 'translateY(-10px) scale(0.98)';
        setTimeout(() => {
            card.style.transform = 'translateY(-10px) scale(1)';
        }, 100);
    });
});

function createSpark(x, y) {
    const spark = new Spark();
    spark.x = x + (Math.random() - 0.5) * 50;
    spark.y = y + (Math.random() - 0.5) * 50;
    sparks.push(spark);
}

// Audio Visualizer Effect (simulated)
class AudioVisualizer {
    constructor() {
        this.bars = [];
        this.createBars();
        this.animate();
    }

    createBars() {
        // This is a visual effect, not connected to actual audio
        for (let i = 0; i < 32; i++) {
            this.bars.push({
                height: Math.random(),
                speed: Math.random() * 0.02 + 0.01,
                direction: Math.random() > 0.5 ? 1 : -1
            });
        }
    }

    animate() {
        this.bars.forEach(bar => {
            bar.height += bar.speed * bar.direction;
            if (bar.height >= 1 || bar.height <= 0.1) {
                bar.direction *= -1;
            }
        });

        requestAnimationFrame(() => this.animate());
    }

    getBarHeight(index) {
        return this.bars[index]?.height || 0;
    }
}

const visualizer = new AudioVisualizer();

// Distortion/Glitch Effect on Scroll
let lastScrollY = window.scrollY;
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const scrollDelta = Math.abs(scrollY - lastScrollY);

    if (scrollDelta > 5 && scrollY < window.innerHeight) {
        // Apply subtle glitch effect
        const glitchAmount = Math.min(scrollDelta / 10, 3);
        hero.style.filter = `contrast(${1 + glitchAmount * 0.1}) brightness(${1 + glitchAmount * 0.05})`;

        setTimeout(() => {
            hero.style.filter = 'contrast(1) brightness(1)';
        }, 50);
    }

    lastScrollY = scrollY;
});

// Parallax Effect for Hero Background
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroContent = document.querySelector('.hero-content');
    const smokeLayers = document.querySelector('.smoke-effect');

    if (scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        smokeLayers.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Ticket Button Effects
const ticketButtons = document.querySelectorAll('.ticket-button');

ticketButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();

        // Create explosion effect
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createSpark(centerX, centerY);
            }, i * 20);
        }

        // Button animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            alert('Ticket purchasing would be integrated with payment system');
        }, 100);
    });
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Enhanced Spark Effect for CTA Button
const ctaButton = document.querySelector('.cta-button');

if (ctaButton) {
    ctaButton.addEventListener('mouseenter', () => {
        const rect = ctaButton.getBoundingClientRect();
        const interval = setInterval(() => {
            createSpark(
                rect.left + Math.random() * rect.width,
                rect.top + Math.random() * rect.height
            );
        }, 100);

        ctaButton.addEventListener('mouseleave', () => {
            clearInterval(interval);
        }, { once: true });
    });
}

// Timeline Item Animations
const timelineItems = document.querySelectorAll('.timeline-item');

timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = `all 0.5s ease ${index * 0.1}s`;

    observer.observe(item);
});

// Metal Shine Animation Enhancement
const festivalTitle = document.querySelector('.festival-title');

if (festivalTitle) {
    setInterval(() => {
        festivalTitle.style.filter = `
            drop-shadow(0 0 ${20 + Math.random() * 10}px var(--fire-red))
            drop-shadow(0 0 ${40 + Math.random() * 20}px var(--fire-orange))
        `;
    }, 100);
}

// Countdown Block Pulse on Update
const countdownBlocks = document.querySelectorAll('.countdown-block');

let previousValues = {
    days: null,
    hours: null,
    minutes: null,
    seconds: null
};

setInterval(() => {
    const currentValues = {
        days: document.getElementById('days').textContent,
        hours: document.getElementById('hours').textContent,
        minutes: document.getElementById('minutes').textContent,
        seconds: document.getElementById('seconds').textContent
    };

    Object.keys(currentValues).forEach((key, index) => {
        if (previousValues[key] !== null && previousValues[key] !== currentValues[key]) {
            countdownBlocks[index].style.transform = 'scale(1.1)';
            countdownBlocks[index].style.boxShadow = '0 0 30px var(--fire-red), inset 0 0 20px var(--fire-orange)';

            setTimeout(() => {
                countdownBlocks[index].style.transform = 'scale(1)';
                countdownBlocks[index].style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.5), inset 0 0 10px rgba(255, 51, 0, 0.1)';
            }, 200);
        }
    });

    previousValues = { ...currentValues };
}, 1000);

// Merch Item Rotation Effect
const merchItems = document.querySelectorAll('.merch-item');

merchItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const visual = item.querySelector('.product-visual');
        visual.style.transform = 'scale(1.1) rotate(5deg)';
    });

    item.addEventListener('mouseleave', () => {
        const visual = item.querySelector('.product-visual');
        visual.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Social Link Spark Effect
const socialLinks = document.querySelectorAll('.social-link');

socialLinks.forEach(link => {
    link.addEventListener('mouseenter', (e) => {
        const rect = link.getBoundingClientRect();
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                createSpark(
                    rect.left + rect.width / 2,
                    rect.top + rect.height / 2
                );
            }, i * 50);
        }
    });
});

// Resize Handler
window.addEventListener('resize', () => {
    fireCanvas.width = window.innerWidth;
    fireCanvas.height = window.innerHeight;
    sparksCanvas.width = window.innerWidth;
    sparksCanvas.height = window.innerHeight;
});

// Screen Shake Effect on Heavy Interactions
function screenShake(intensity = 5, duration = 200) {
    const body = document.body;
    const startTime = Date.now();

    const shake = () => {
        const elapsed = Date.now() - startTime;
        if (elapsed < duration) {
            const x = (Math.random() - 0.5) * intensity;
            const y = (Math.random() - 0.5) * intensity;
            body.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(shake);
        } else {
            body.style.transform = 'translate(0, 0)';
        }
    };

    shake();
}

// Add screen shake to headliner clicks
const headliners = document.querySelectorAll('.timeline-item.headliner');

headliners.forEach(headliner => {
    headliner.addEventListener('click', () => {
        screenShake(3, 150);
    });
});

// Easter Egg: Konami Code for Extra Sparks
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateMetalMode();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateMetalMode() {
    // Increase spark count dramatically
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            createSpark(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }, i * 10);
    }

    screenShake(10, 500);

    // Flash effect
    document.body.style.animation = 'flash 0.1s ease-in-out 5';
}

// Add flash animation
const style = document.createElement('style');
style.textContent = `
    @keyframes flash {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(2); }
    }
`;
document.head.appendChild(style);

// Loading Animation Complete
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('%c🔥 STEEL FORGE FESTIVAL 2025 🔥', 'font-size: 24px; font-weight: bold; color: #ff3300; text-shadow: 0 0 10px #ff6600;');
console.log('%cINDUSTRIAL METAL UPRISING', 'font-size: 16px; color: #ff6600; letter-spacing: 4px;');
console.log('%cTry the Konami Code for a surprise...', 'font-size: 12px; color: #666;');