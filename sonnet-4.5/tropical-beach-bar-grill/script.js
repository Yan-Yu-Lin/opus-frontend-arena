// ========================================
// TROPICAL BEACH BAR & GRILL - JAVASCRIPT
// Interactive animations & effects
// ========================================

// ========================================
// NAVIGATION SCROLL EFFECT
// ========================================

const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ========================================
// SMOOTH SCROLL FOR NAVIGATION
// ========================================

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// CTA BUTTON SCROLL TO COCKTAILS
// ========================================

document.querySelector('.cta-button').addEventListener('click', () => {
    const cocktailsSection = document.getElementById('cocktails');
    const offsetTop = cocktailsSection.offsetTop - 80;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
});

// ========================================
// COCKTAIL CARD INTERACTIONS
// ========================================

const cocktailCards = document.querySelectorAll('.cocktail-card');

cocktailCards.forEach(card => {
    const color = card.getAttribute('data-color');

    card.addEventListener('mouseenter', () => {
        // Add color glow effect
        card.style.boxShadow = `0 20px 60px ${color}40`;

        // Trigger glass shake animation
        const glass = card.querySelector('.cocktail-glass');
        glass.style.animation = 'none';
        setTimeout(() => {
            glass.style.animation = 'shake-glass 0.5s ease';
        }, 10);
    });

    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';

        // Reset glass animation
        const glass = card.querySelector('.cocktail-glass');
        setTimeout(() => {
            glass.style.animation = 'bounce-glass 2s ease-in-out infinite';
        }, 500);
    });

    // Click effect - color burst
    card.addEventListener('click', () => {
        createColorBurst(card, color);
    });
});

// Color burst effect on cocktail card click
function createColorBurst(card, color) {
    const burst = document.createElement('div');
    burst.style.position = 'absolute';
    burst.style.top = '50%';
    burst.style.left = '50%';
    burst.style.width = '0';
    burst.style.height = '0';
    burst.style.borderRadius = '50%';
    burst.style.background = color;
    burst.style.opacity = '0.6';
    burst.style.transform = 'translate(-50%, -50%)';
    burst.style.pointerEvents = 'none';
    burst.style.transition = 'all 0.6s ease-out';
    burst.style.zIndex = '0';

    card.style.position = 'relative';
    card.appendChild(burst);

    setTimeout(() => {
        burst.style.width = '400px';
        burst.style.height = '400px';
        burst.style.opacity = '0';
    }, 10);

    setTimeout(() => {
        burst.remove();
    }, 600);
}

// ========================================
// SUNSET COLOR TRANSITION
// ========================================

let sunsetInterval;
const sunsetColors = [
    ['#FFD23F', '#FF8C42'], // Yellow to orange
    ['#FF8C42', '#FF6B35'], // Orange to coral
    ['#FF6B35', '#FF1654'], // Coral to pink
    ['#FF1654', '#9D4EDD'], // Pink to purple
    ['#9D4EDD', '#0A4D68'], // Purple to deep blue
];

let currentColorIndex = 0;

function animateSunsetTransition() {
    const hero = document.querySelector('.hero');
    const [color1, color2] = sunsetColors[currentColorIndex];

    hero.style.background = `linear-gradient(180deg,
        ${color1} 0%,
        ${color2} 100%)`;

    currentColorIndex = (currentColorIndex + 1) % sunsetColors.length;
}

// Start sunset animation on page load
sunsetInterval = setInterval(animateSunsetTransition, 8000);

// ========================================
// PARALLAX SCROLL EFFECTS
// ========================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Parallax for floating elements
    const floatingElements = document.querySelectorAll('.palm-leaf');
    floatingElements.forEach((element, index) => {
        const speed = 0.3 + (index * 0.1);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });

    // Parallax for hero sun
    const sun = document.querySelector('.sun-circle');
    if (sun) {
        const sunYPos = scrolled * 0.5;
        sun.style.transform = `translateY(${sunYPos}px) scale(${1 + scrolled * 0.0005})`;
        sun.style.opacity = Math.max(0.3, 1 - scrolled * 0.001);
    }

    // Wave speed adjustment based on scroll
    const waves = document.querySelectorAll('.wave');
    waves.forEach((wave, index) => {
        const baseSpeed = 20 + (index * 5);
        const scrollSpeed = Math.max(10, baseSpeed - scrolled * 0.02);
        wave.style.animationDuration = `${scrollSpeed}s`;
    });
});

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add scroll-reveal class to sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('scroll-reveal');
    observer.observe(section);
});

// Staggered reveal for cocktail cards
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

cocktailCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    cardObserver.observe(card);
});

// ========================================
// MENU ITEM HOVER EFFECTS
// ========================================

const menuItems = document.querySelectorAll('.menu-item');

menuItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const itemName = item.querySelector('.item-name');
        itemName.style.transform = 'translateX(10px)';
        itemName.style.transition = 'transform 0.3s ease';
    });

    item.addEventListener('mouseleave', () => {
        const itemName = item.querySelector('.item-name');
        itemName.style.transform = 'translateX(0)';
    });
});

// ========================================
// EVENT CARD ANIMATIONS
// ========================================

const eventCards = document.querySelectorAll('.event-card');

eventCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// ========================================
// BACKGROUND MUSIC TOGGLE
// ========================================

const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;

// Note: This is a placeholder for music functionality
// In production, you would integrate actual audio here
musicToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    const icon = musicToggle.querySelector('.music-icon');

    if (isPlaying) {
        icon.textContent = '🔊';
        musicToggle.style.background = 'linear-gradient(135deg, #00D9FF, #06FFA5)';
        createMusicNotes();
    } else {
        icon.textContent = '🎵';
        musicToggle.style.background = 'linear-gradient(135deg, var(--sunset-orange), var(--sunset-coral))';
    }
});

function createMusicNotes() {
    const notes = ['🎵', '🎶', '♪', '♫'];
    const container = document.body;

    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const note = document.createElement('div');
            note.textContent = notes[Math.floor(Math.random() * notes.length)];
            note.style.position = 'fixed';
            note.style.top = `${musicToggle.offsetTop}px`;
            note.style.left = `${musicToggle.offsetLeft}px`;
            note.style.fontSize = '2rem';
            note.style.zIndex = '10000';
            note.style.pointerEvents = 'none';
            note.style.transition = 'all 2s ease-out';
            note.style.opacity = '1';

            container.appendChild(note);

            setTimeout(() => {
                note.style.transform = `translate(${Math.random() * 200 - 100}px, -${Math.random() * 300 + 100}px) rotate(${Math.random() * 720 - 360}deg)`;
                note.style.opacity = '0';
            }, 100);

            setTimeout(() => {
                note.remove();
            }, 2100);
        }, i * 200);
    }
}

// ========================================
// HAPPY HOUR TIMER
// ========================================

function updateHappyHourStatus() {
    const now = new Date();
    const hour = now.getHours();
    const banner = document.querySelector('.happy-hour-banner');

    if (hour >= 16 && hour < 19) {
        banner.style.animation = 'pulse-banner 2s ease-in-out infinite';
    }
}

// Add pulse animation for happy hour
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse-banner {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
`;
document.head.appendChild(style);

updateHappyHourStatus();
setInterval(updateHappyHourStatus, 60000); // Check every minute

// ========================================
// NEWSLETTER FORM INTERACTION
// ========================================

const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-input');
const newsletterButton = document.querySelector('.newsletter-button');

newsletterButton.addEventListener('click', (e) => {
    e.preventDefault();
    const email = newsletterInput.value;

    if (email && email.includes('@')) {
        // Success animation
        newsletterButton.textContent = '✓';
        newsletterButton.style.background = '#95D600';
        newsletterInput.value = 'Thanks for subscribing!';
        newsletterInput.style.borderColor = '#95D600';

        setTimeout(() => {
            newsletterButton.textContent = '→';
            newsletterButton.style.background = 'var(--sunset-orange)';
            newsletterInput.value = '';
            newsletterInput.style.borderColor = 'var(--sand-dark)';
        }, 3000);
    } else {
        // Error shake animation
        newsletterInput.style.animation = 'shake 0.5s ease';
        newsletterInput.style.borderColor = '#FF1654';

        setTimeout(() => {
            newsletterInput.style.animation = '';
            newsletterInput.style.borderColor = 'var(--sand-dark)';
        }, 500);
    }
});

// Add shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(shakeStyle);

// ========================================
// TIKI TORCH CURSOR TRAIL (Desktop)
// ========================================

if (window.innerWidth > 1024) {
    const trailElements = [];
    const maxTrailElements = 10;

    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.7) { // Only create trail occasionally
            const trail = document.createElement('div');
            trail.style.position = 'fixed';
            trail.style.left = `${e.clientX}px`;
            trail.style.top = `${e.clientY}px`;
            trail.style.width = '8px';
            trail.style.height = '8px';
            trail.style.borderRadius = '50%';
            trail.style.background = `linear-gradient(135deg, ${getRandomTropicalColor()}, transparent)`;
            trail.style.pointerEvents = 'none';
            trail.style.zIndex = '9999';
            trail.style.transition = 'all 0.8s ease-out';
            trail.style.opacity = '0.6';

            document.body.appendChild(trail);
            trailElements.push(trail);

            setTimeout(() => {
                trail.style.transform = 'scale(3)';
                trail.style.opacity = '0';
            }, 10);

            setTimeout(() => {
                trail.remove();
                trailElements.shift();
            }, 800);

            // Limit trail elements
            if (trailElements.length > maxTrailElements) {
                const oldTrail = trailElements.shift();
                if (oldTrail) oldTrail.remove();
            }
        }
    });
}

function getRandomTropicalColor() {
    const colors = [
        '#FF6B35', '#FF1654', '#FF8C42', '#FFD23F',
        '#00D9FF', '#06FFA5', '#95D600', '#E63946'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ========================================
// WATER RIPPLE EFFECT ON CLICK
// ========================================

document.addEventListener('click', (e) => {
    createRipple(e.clientX, e.clientY);
});

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.width = '0';
    ripple.style.height = '0';
    ripple.style.borderRadius = '50%';
    ripple.style.border = '3px solid rgba(0, 217, 255, 0.6)';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '9999';
    ripple.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';

    document.body.appendChild(ripple);

    setTimeout(() => {
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.opacity = '0';
    }, 10);

    setTimeout(() => {
        ripple.remove();
    }, 800);
}

// ========================================
// BEACH VIBES DYNAMIC EFFECTS
// ========================================

// Random sparkle effects on page
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = `${Math.random() * window.innerWidth}px`;
    sparkle.style.top = `${Math.random() * window.innerHeight}px`;
    sparkle.style.fontSize = '1.5rem';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '1';
    sparkle.style.opacity = '0';
    sparkle.style.transition = 'all 2s ease-in-out';

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.style.opacity = '0.6';
        sparkle.style.transform = `translateY(-50px) rotate(${Math.random() * 360}deg)`;
    }, 10);

    setTimeout(() => {
        sparkle.style.opacity = '0';
    }, 1000);

    setTimeout(() => {
        sparkle.remove();
    }, 2000);
}

// Create sparkles periodically
setInterval(createSparkle, 5000);

// ========================================
// PAGE LOAD ANIMATION
// ========================================

window.addEventListener('load', () => {
    // Fade in body
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    // Create initial celebration sparkles
    for (let i = 0; i < 15; i++) {
        setTimeout(createSparkle, i * 200);
    }
});

// ========================================
// RESPONSIVE MENU TOGGLE (Mobile)
// ========================================

// Note: For a full mobile menu, you would add a hamburger button
// and toggle functionality. This is a basic implementation.

if (window.innerWidth <= 768) {
    console.log('Mobile view - simplified navigation active');
}

// ========================================
// CONSOLE EASTER EGG
// ========================================

console.log('%c🌴 Welcome to Sunset Tides! 🍹', 'font-size: 24px; color: #FF6B35; font-weight: bold;');
console.log('%c🌊 Where the code is as smooth as our cocktails 🌊', 'font-size: 14px; color: #00D9FF;');
console.log('%cEnjoy your stay in paradise! ☀️', 'font-size: 12px; color: #FFD23F;');

// ========================================
// END OF SCRIPT
// ========================================
