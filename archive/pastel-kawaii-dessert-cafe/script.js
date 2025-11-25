// ================================
// PASTEL KAWAII DESSERT CAFE
// Interactive JavaScript
// ================================

document.addEventListener('DOMContentLoaded', () => {
    initSparkles();
    initMenuItems();
    initScrollAnimations();
    initNavbar();
    initColorChangeElements();
});

// ================================
// FLOATING SPARKLES
// ================================

function initSparkles() {
    const sparklesContainer = document.getElementById('sparkles');
    const sparkleCount = 30;

    for (let i = 0; i < sparkleCount; i++) {
        createSparkle(sparklesContainer);
    }

    // Continuously create new sparkles
    setInterval(() => {
        if (document.querySelectorAll('.sparkle').length < sparkleCount) {
            createSparkle(sparklesContainer);
        }
    }, 3000);
}

function createSparkle(container) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';

    // Random position
    const left = Math.random() * 100;
    const animationDelay = Math.random() * 6;
    const size = 4 + Math.random() * 8;

    sparkle.style.left = `${left}%`;
    sparkle.style.animationDelay = `${animationDelay}s`;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;

    // Random sparkle color
    const colors = [
        'var(--yellow-400)',
        'var(--pink-400)',
        'var(--mint-400)',
        'var(--lavender-400)',
        'var(--peach-400)'
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.background = `radial-gradient(circle, ${color}, transparent)`;

    container.appendChild(sparkle);

    // Remove sparkle after animation completes
    setTimeout(() => {
        sparkle.remove();
    }, 6000);
}

// ================================
// MENU ITEMS INTERACTIONS
// ================================

function initMenuItems() {
    const menuItems = document.querySelectorAll('.menu-item');
    const loveButtons = document.querySelectorAll('.item-love');

    menuItems.forEach(item => {
        // Add bouncy hover effect
        item.addEventListener('mouseenter', () => {
            const kawaiiface = item.querySelector('.kawaii-face');
            if (kawaiiface) {
                kawaiiface.style.animation = 'bounce-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            }
        });

        // Change kawaii face on click
        item.addEventListener('click', (e) => {
            if (!e.target.closest('.item-love')) {
                const kawaiiface = item.querySelector('.kawaii-face');
                if (kawaiiface) {
                    cycleFaceExpression(kawaiiface);
                }
            }
        });
    });

    // Love button interactions
    loveButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            button.classList.toggle('loved');

            if (button.classList.contains('loved')) {
                createHearts(button);
            }
        });
    });
}

function cycleFaceExpression(face) {
    const expressions = ['happy', 'smile', 'blush', 'excited'];
    const currentExpression = expressions.find(exp => face.classList.contains(exp)) || expressions[0];
    const currentIndex = expressions.indexOf(currentExpression);
    const nextIndex = (currentIndex + 1) % expressions.length;

    face.classList.remove(...expressions);
    face.classList.add(expressions[nextIndex]);
}

function createHearts(button) {
    const rect = button.getBoundingClientRect();
    const heartCount = 5;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.textContent = '💗';
        heart.style.position = 'fixed';
        heart.style.left = `${rect.left + rect.width / 2}px`;
        heart.style.top = `${rect.top + rect.height / 2}px`;
        heart.style.fontSize = '1.5rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = `heart-float-${i} 1.5s ease-out forwards`;

        // Create unique animation for each heart
        const style = document.createElement('style');
        const angle = (i - 2) * 30;
        const distance = 50 + Math.random() * 50;
        style.textContent = `
            @keyframes heart-float-${i} {
                0% {
                    opacity: 1;
                    transform: translate(0, 0) scale(0);
                }
                50% {
                    opacity: 1;
                    transform: translate(${Math.cos(angle * Math.PI / 180) * distance}px, ${Math.sin(angle * Math.PI / 180) * distance}px) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translate(${Math.cos(angle * Math.PI / 180) * distance * 1.5}px, ${Math.sin(angle * Math.PI / 180) * distance * 1.5 - 50}px) scale(0.5);
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
            style.remove();
        }, 1500);
    }
}

// ================================
// SCROLL ANIMATIONS
// ================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(card);
    });

    // Observe info cards
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-30px)';
        card.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(card);
    });

    // Observe stat items
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = `all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s`;
        observer.observe(item);
    });
}

// ================================
// NAVBAR INTERACTIONS
// ================================

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleNavbar();
                ticking = false;
            });
            ticking = true;
        }
    });

    function handleNavbar() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(255, 77, 166, 0.2)';
        } else {
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    }

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ================================
// COLOR CHANGING ELEMENTS
// ================================

function initColorChangeElements() {
    // Gallery items color rotation
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const image = item.querySelector('.gallery-image');
            image.style.filter = 'hue-rotate(10deg) brightness(1.1)';
        });

        item.addEventListener('mouseleave', () => {
            const image = item.querySelector('.gallery-image');
            image.style.filter = 'none';
        });
    });

    // Instagram items pulse on hover
    const instagramItems = document.querySelectorAll('.instagram-item');
    instagramItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.filter = 'brightness(1.1) saturate(1.2)';
        });

        item.addEventListener('mouseleave', () => {
            item.style.filter = 'none';
        });
    });

    // Menu item background shift
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const image = item.querySelector('.menu-item-image');
            if (image) {
                image.style.backgroundSize = '200% 200%';
            }
        });

        item.addEventListener('mouseleave', () => {
            const image = item.querySelector('.menu-item-image');
            if (image) {
                image.style.backgroundSize = '100% 100%';
            }
        });
    });
}

// ================================
// KAWAII FACE REACTIONS
// ================================

// Add random kawaii face reactions to menu items
setInterval(() => {
    const kawaiifaces = document.querySelectorAll('.kawaii-face');
    if (kawaiifaces.length > 0) {
        const randomFace = kawaiifaces[Math.floor(Math.random() * kawaiifaces.length)];
        randomFace.style.transform = 'scale(1.1) rotate(5deg)';

        setTimeout(() => {
            randomFace.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }
}, 5000);

// ================================
// FLOATING EMOJI INTERACTIONS
// ================================

const floatEmojis = document.querySelectorAll('.float-emoji');
floatEmojis.forEach(emoji => {
    emoji.addEventListener('click', () => {
        createEmojiExplosion(emoji);
    });
});

function createEmojiExplosion(emoji) {
    const rect = emoji.getBoundingClientRect();
    const emojiText = emoji.textContent;
    const explosionCount = 8;

    for (let i = 0; i < explosionCount; i++) {
        const particle = document.createElement('div');
        particle.textContent = emojiText;
        particle.style.position = 'fixed';
        particle.style.left = `${rect.left + rect.width / 2}px`;
        particle.style.top = `${rect.top + rect.height / 2}px`;
        particle.style.fontSize = '2rem';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.opacity = '1';

        const angle = (360 / explosionCount) * i;
        const distance = 100 + Math.random() * 50;

        particle.style.animation = `emoji-explode-${i} 1s ease-out forwards`;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes emoji-explode-${i} {
                0% {
                    opacity: 1;
                    transform: translate(0, 0) scale(1) rotate(0deg);
                }
                100% {
                    opacity: 0;
                    transform: translate(
                        ${Math.cos(angle * Math.PI / 180) * distance}px,
                        ${Math.sin(angle * Math.PI / 180) * distance}px
                    ) scale(0.3) rotate(${angle}deg);
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
            style.remove();
        }, 1000);
    }

    // Make the original emoji bounce
    emoji.style.animation = 'none';
    setTimeout(() => {
        emoji.style.animation = 'float-around 8s infinite ease-in-out';
    }, 10);
}

// ================================
// BUTTON INTERACTIONS
// ================================

const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        createRipple(e, button);
    });
});

function createRipple(event, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    ripple.style.pointerEvents = 'none';

    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ================================
// GALLERY INTERACTIONS
// ================================

const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const icon = item.querySelector('.gallery-icon');
        if (icon) {
            icon.style.animation = 'none';
            setTimeout(() => {
                icon.style.animation = 'bounce-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            }, 10);
        }
    });
});

// ================================
// INSTAGRAM LINK INTERACTION
// ================================

const instagramLink = document.querySelector('.instagram-link');
if (instagramLink) {
    instagramLink.addEventListener('click', (e) => {
        e.preventDefault();
        createConfetti();
        setTimeout(() => {
            alert('Thanks for your interest! This is a demo website. 💖');
        }, 500);
    });
}

function createConfetti() {
    const confettiCount = 50;
    const colors = [
        'var(--pink-400)',
        'var(--mint-400)',
        'var(--lavender-400)',
        'var(--peach-400)',
        'var(--yellow-400)',
        'var(--blue-400)'
    ];

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.opacity = '1';

        const duration = 2 + Math.random() * 2;
        const drift = (Math.random() - 0.5) * 200;

        confetti.style.animation = `confetti-fall-${i} ${duration}s ease-out forwards`;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes confetti-fall-${i} {
                0% {
                    opacity: 1;
                    transform: translateY(0) translateX(0) rotate(0deg);
                }
                100% {
                    opacity: 0;
                    transform: translateY(100vh) translateX(${drift}px) rotate(${Math.random() * 720}deg);
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
            style.remove();
        }, duration * 1000);
    }
}

// ================================
// KEYBOARD SHORTCUTS (Easter Egg)
// ================================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiSequence.length);

    if (konamiCode.join('') === konamiSequence.join('')) {
        activateRainbowMode();
    }
});

function activateRainbowMode() {
    const style = document.createElement('style');
    style.id = 'rainbow-mode';
    style.textContent = `
        * {
            animation: rainbow-text 3s linear infinite !important;
        }
        @keyframes rainbow-text {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    createConfetti();

    setTimeout(() => {
        const rainbowStyle = document.getElementById('rainbow-mode');
        if (rainbowStyle) {
            rainbowStyle.remove();
        }
    }, 10000);
}

// ================================
// PERFORMANCE OPTIMIZATION
// ================================

// Lazy load images when implemented
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ================================
// CONSOLE MESSAGE (Easter Egg)
// ================================

console.log('%c✨ Welcome to Sugar Cloud Cafe! ✨', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #ff4da6, #9957ff); color: white; padding: 10px 20px; border-radius: 10px;');
console.log('%cMade with love and magic! 💖', 'font-size: 16px; color: #ff4da6; padding: 5px;');
console.log('%cTry the Konami Code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'font-size: 12px; color: #9957ff;');
