// ====================================
// Art Deco Luxury Watch Brand - Script
// ====================================

// Smooth scroll animation observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    // Watch cards
    const watchCards = document.querySelectorAll('.watch-card');
    watchCards.forEach(card => observer.observe(card));

    // Heritage sections
    const heritageText = document.querySelector('.heritage-text');
    const heritageVisual = document.querySelector('.heritage-visual');
    if (heritageText) observer.observe(heritageText);
    if (heritageVisual) observer.observe(heritageVisual);

    // Craftsmanship cards
    const craftCards = document.querySelectorAll('.craft-card');
    craftCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });

    // Boutique cards
    const boutiqueCards = document.querySelectorAll('.boutique-card');
    boutiqueCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    // Initialize all interactive features
    initNavigation();
    initWatchAnimations();
    initParallax();
    initCustomCursor();
    initSmoothScroll();
});

// ====================================
// Navigation
// ====================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add backdrop blur on scroll
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // Highlight active section in nav
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'var(--gold)';
            }
        });
    });
}

// ====================================
// Watch Animations
// ====================================
function initWatchAnimations() {
    const watchCards = document.querySelectorAll('.watch-card');

    watchCards.forEach(card => {
        const watchSvg = card.querySelector('.watch-svg');
        const hourHand = watchSvg?.querySelector('.hour-hand');
        const minuteHand = watchSvg?.querySelector('.minute-hand');

        if (!watchSvg || !hourHand || !minuteHand) return;

        // Animate watch hands on hover
        card.addEventListener('mouseenter', () => {
            animateWatchHands(hourHand, minuteHand);
        });

        // Add subtle rotation to watch face
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 30;
            const rotateY = (centerX - x) / 30;

            watchSvg.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            watchSvg.style.transform = '';
        });
    });
}

function animateWatchHands(hourHand, minuteHand) {
    // Get current rotation or default
    const currentHourRotation = getRotation(hourHand) || 0;
    const currentMinuteRotation = getRotation(minuteHand) || 0;

    // Animate to new random positions
    const newHourRotation = currentHourRotation + (Math.random() * 60 + 30);
    const newMinuteRotation = currentMinuteRotation + (Math.random() * 120 + 60);

    animateRotation(hourHand, currentHourRotation, newHourRotation, 1500);
    animateRotation(minuteHand, currentMinuteRotation, newMinuteRotation, 1200);
}

function getRotation(element) {
    const transform = element.getAttribute('transform');
    if (transform && transform.includes('rotate')) {
        const match = transform.match(/rotate\(([-\d.]+)/);
        return match ? parseFloat(match[1]) : 0;
    }
    return 0;
}

function animateRotation(element, from, to, duration) {
    const start = performance.now();
    const cx = 100; // Center of watch face
    const cy = 100;

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function
        const eased = progress < 0.5
            ? 2 * progress * progress
            : -1 + (4 - 2 * progress) * progress;

        const current = from + (to - from) * eased;
        element.setAttribute('transform', `rotate(${current} ${cx} ${cy})`);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ====================================
// Parallax Effects
// ====================================
function initParallax() {
    const heroBackground = document.querySelector('.hero-background');
    const geometricPattern = document.querySelector('.geometric-pattern');

    if (!heroBackground || !geometricPattern) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;

        heroBackground.style.transform = `translateY(${rate}px)`;
        geometricPattern.style.transform = `translateY(${scrolled * 0.3}px)`;
    });

    // Parallax for heritage section
    const heritagePattern = document.querySelector('.heritage-pattern');
    if (heritagePattern) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heritagePattern.style.transform = `translateY(${scrolled * 0.1}px) rotate(${scrolled * 0.02}deg)`;
        });
    }
}

// ====================================
// Custom Cursor for Desktop
// ====================================
function initCustomCursor() {
    // Only on desktop
    if (window.innerWidth < 768) return;

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursorFollower);

    // Add cursor styles
    const style = document.createElement('style');
    style.textContent = `
        .custom-cursor {
            width: 8px;
            height: 8px;
            background: var(--gold);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 10001;
            mix-blend-mode: difference;
            transition: transform 0.15s ease;
        }

        .cursor-follower {
            width: 40px;
            height: 40px;
            border: 1px solid var(--gold);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 10000;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            opacity: 0.5;
        }

        .custom-cursor.hover,
        .cursor-follower.hover {
            transform: scale(1.5);
        }

        body {
            cursor: none;
        }

        a, button {
            cursor: none;
        }
    `;
    document.head.appendChild(style);

    // Track mouse movement
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor animation
    function animateCursor() {
        // Cursor
        cursorX += (mouseX - cursorX) * 0.9;
        cursorY += (mouseY - cursorY) * 0.9;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        // Follower
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;
        cursorFollower.style.left = (followerX - 20) + 'px';
        cursorFollower.style.top = (followerY - 20) + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .watch-card, .craft-card, .boutique-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorFollower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorFollower.classList.remove('hover');
        });
    });
}

// ====================================
// Smooth Scroll
// ====================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ====================================
// Dynamic Time Display (Optional Easter Egg)
// ====================================
function updateRealTime() {
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();

    // Calculate rotation angles
    const hourAngle = (hours * 30) + (minutes * 0.5); // 30 degrees per hour + minute offset
    const minuteAngle = minutes * 6; // 6 degrees per minute

    // Update first watch (Manhattan) with real time
    const manhattanWatch = document.querySelector('[data-watch="1"] .watch-svg');
    if (manhattanWatch) {
        const hourHand = manhattanWatch.querySelector('.hour-hand');
        const minuteHand = manhattanWatch.querySelector('.minute-hand');

        if (hourHand && minuteHand) {
            hourHand.setAttribute('transform', `rotate(${hourAngle} 100 100)`);
            minuteHand.setAttribute('transform', `rotate(${minuteAngle} 100 100)`);
        }
    }
}

// Update time every second
setInterval(updateRealTime, 1000);
updateRealTime(); // Initial call

// ====================================
// Performance Optimization
// ====================================

// Debounce function for scroll events
function debounce(func, wait) {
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

// Lazy load images if any are added later
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ====================================
// Loading Animation
// ====================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Animate decorative elements on load
    const ornaments = document.querySelectorAll('.logo-ornament');
    ornaments.forEach((ornament, index) => {
        setTimeout(() => {
            ornament.style.animation = 'pulse 3s ease-in-out infinite';
        }, index * 200);
    });
});

// ====================================
// Console Easter Egg
// ====================================
console.log('%c⌚ CHRONOS DECO', 'font-size: 24px; font-weight: bold; color: #d4af37;');
console.log('%cWhere geometric precision meets timeless elegance', 'font-size: 14px; color: #f4f1e8; font-style: italic;');
console.log('%cEst. 1925 • Paris', 'font-size: 12px; color: #d4af37;');
console.log(' ');
console.log('%cTempus Omnia Vincit - Time Conquers All', 'font-size: 11px; color: #f4f1e8; opacity: 0.7;');
