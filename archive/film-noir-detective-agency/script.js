/* ================================
   FILM NOIR DETECTIVE AGENCY SCRIPTS
   ================================ */

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', () => {
    initTypewriterEffect();
    initScrollAnimations();
    initContactForm();
    initDramaticReveals();
    initShadowMovement();
    initParallaxEffects();
});

// === TYPEWRITER TEXT EFFECT ===
function initTypewriterEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const lines = heroTitle.querySelectorAll('.typewriter-line');

    lines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        line.style.opacity = '1';

        const delay = index * 800 + 300;

        setTimeout(() => {
            typeText(line, text, 80);
        }, delay);
    });
}

function typeText(element, text, speed) {
    let index = 0;

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

// === SCROLL ANIMATIONS ===
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe case cards
    const caseCards = document.querySelectorAll('.case-card');
    caseCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        observer.observe(card);
    });

    // Observe service items with stagger effect
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-40px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // Observe detective section
    const detectiveBio = document.querySelector('.detective-bio');
    if (detectiveBio) {
        detectiveBio.style.opacity = '0';
        detectiveBio.style.transform = 'translateX(-40px)';
        detectiveBio.style.transition = 'all 0.8s ease';
        observer.observe(detectiveBio);
    }

    const detectiveImage = document.querySelector('.detective-image-container');
    if (detectiveImage) {
        detectiveImage.style.opacity = '0';
        detectiveImage.style.transform = 'translateX(40px)';
        detectiveImage.style.transition = 'all 0.8s ease 0.2s';
        observer.observe(detectiveImage);
    }
}

// Add animation class styling
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translate(0, 0) !important;
    }
`;
document.head.appendChild(style);

// === DRAMATIC REVEALS ===
function initDramaticReveals() {
    // Section title reveals
    const sectionTitles = document.querySelectorAll('.section-title');

    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'title-reveal 1s ease forwards';
            }
        });
    }, { threshold: 0.5 });

    sectionTitles.forEach(title => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(-20px)';
        titleObserver.observe(title);
    });

    // Add title reveal animation
    const titleStyle = document.createElement('style');
    titleStyle.textContent = `
        @keyframes title-reveal {
            0% {
                opacity: 0;
                transform: translateY(-20px);
                letter-spacing: 20px;
            }
            100% {
                opacity: 1;
                transform: translateY(0);
                letter-spacing: 6px;
            }
        }
    `;
    document.head.appendChild(titleStyle);
}

// === SHADOW MOVEMENT ===
function initShadowMovement() {
    const venetianBlinds = document.querySelector('.venetian-blinds');
    if (!venetianBlinds) return;

    let scrollPosition = 0;

    window.addEventListener('scroll', () => {
        scrollPosition = window.pageYOffset;

        // Subtle shadow movement on scroll
        const shadowOffset = (scrollPosition * 0.02) % 40;
        venetianBlinds.style.backgroundPosition = `0 ${shadowOffset}px`;
    });
}

// === PARALLAX EFFECTS ===
function initParallaxEffects() {
    const heroImage = document.querySelector('.hero-image');
    const smokeElements = document.querySelectorAll('.smoke');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        // Hero parallax
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        }

        // Smoke parallax
        smokeElements.forEach((smoke, index) => {
            const speed = 0.1 + (index * 0.05);
            smoke.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// === CONTACT FORM ===
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccess');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            caseType: document.getElementById('caseType').value,
            details: document.getElementById('details').value,
            urgent: document.getElementById('urgent').checked
        };

        // Simulate form submission
        submitCase(formData);
    });
}

function submitCase(data) {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccess');

    // Add loading state
    const submitButton = form.querySelector('.submit-button');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<span class="submit-text">PROCESSING...</span>';
    submitButton.disabled = true;

    // Simulate network delay
    setTimeout(() => {
        // Hide form with fade out
        form.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        form.style.opacity = '0';
        form.style.transform = 'scale(0.95)';

        setTimeout(() => {
            form.style.display = 'none';
            successMessage.classList.add('show');

            // Log to console (in production, this would be an API call)
            console.log('Case Consultation Submitted:', data);

            // Reset form after delay
            setTimeout(() => {
                form.reset();
                form.style.display = 'block';
                form.style.opacity = '1';
                form.style.transform = 'scale(1)';
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                successMessage.classList.remove('show');
            }, 5000);
        }, 500);
    }, 1500);
}

// === ENHANCED SMOKE ANIMATION ===
function initSmokeAnimation() {
    const smokeContainer = document.querySelector('.smoke-container');
    if (!smokeContainer) return;

    // Add random smoke puffs periodically
    setInterval(() => {
        if (Math.random() > 0.7) {
            createSmokePuff();
        }
    }, 3000);
}

function createSmokePuff() {
    const smokeContainer = document.querySelector('.smoke-container');
    const puff = document.createElement('div');
    puff.className = 'smoke-puff';

    const randomX = Math.random() * window.innerWidth;
    const randomY = Math.random() * window.innerHeight;

    puff.style.cssText = `
        position: absolute;
        left: ${randomX}px;
        top: ${randomY}px;
        width: 200px;
        height: 200px;
        border-radius: 50%;
        background: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.1) 0%,
            rgba(255, 255, 255, 0.05) 30%,
            transparent 70%
        );
        filter: blur(40px);
        pointer-events: none;
        animation: smoke-puff-rise 4s ease-out forwards;
    `;

    smokeContainer.appendChild(puff);

    setTimeout(() => {
        puff.remove();
    }, 4000);
}

// Add smoke puff animation
const smokePuffStyle = document.createElement('style');
smokePuffStyle.textContent = `
    @keyframes smoke-puff-rise {
        0% {
            transform: translateY(0) scale(0.5);
            opacity: 0.8;
        }
        100% {
            transform: translateY(-150px) scale(1.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(smokePuffStyle);

// Initialize smoke animation
initSmokeAnimation();

// === CASE CARD HOVER EFFECTS ===
document.querySelectorAll('.case-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.4s ease';

        // Random slight rotation on hover
        const randomRotation = (Math.random() - 0.5) * 2;
        this.style.transform = `translateY(-10px) rotate(${randomRotation}deg)`;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// === DETECTIVE SILHOUETTE EFFECT ===
const detectiveSilhouette = document.querySelector('.detective-silhouette');
if (detectiveSilhouette) {
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth - 0.5;
        mouseY = e.clientY / window.innerHeight - 0.5;

        // Subtle shadow movement based on mouse position
        const shadowX = mouseX * 20;
        const shadowY = mouseY * 20;

        detectiveSilhouette.style.filter = `drop-shadow(${shadowX}px ${shadowY}px 40px rgba(0, 0, 0, 0.9))`;
    });
}

// === FORM INPUT EFFECTS ===
const formInputs = document.querySelectorAll('.form-input, .form-select, .form-textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('input-focused');

        // Add typing sound effect (visual feedback)
        this.style.transition = 'all 0.2s ease';
    });

    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('input-focused');
    });

    // Typewriter effect for inputs
    if (input.classList.contains('form-input') || input.classList.contains('form-textarea')) {
        input.addEventListener('input', function() {
            // Add subtle shake on type
            this.style.transform = 'translateX(1px)';
            setTimeout(() => {
                this.style.transform = 'translateX(0)';
            }, 50);
        });
    }
});

// === NAVIGATION SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// === FEDORA ICON INTERACTION ===
const fedoraIcon = document.querySelector('.fedora-icon');
if (fedoraIcon) {
    fedoraIcon.addEventListener('click', () => {
        fedoraIcon.style.animation = 'none';
        setTimeout(() => {
            fedoraIcon.style.animation = 'fedora-spin 1s ease';
        }, 10);
    });
}

// Add fedora spin animation
const fedoraStyle = document.createElement('style');
fedoraStyle.textContent = `
    @keyframes fedora-spin {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.2); }
        100% { transform: rotate(360deg) scale(1); }
    }
`;
document.head.appendChild(fedoraStyle);

// === RED ACCENT GLOW ON SCROLL ===
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const caseStamps = document.querySelectorAll('.case-stamp');

    caseStamps.forEach((stamp, index) => {
        const stampPosition = stamp.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (stampPosition < windowHeight * 0.8) {
            stamp.style.textShadow = '0 0 20px rgba(185, 28, 28, 0.8)';
            stamp.style.transform = 'rotate(15deg) scale(1.05)';
        } else {
            stamp.style.textShadow = 'none';
            stamp.style.transform = 'rotate(15deg) scale(1)';
        }
    });

    lastScrollTop = scrollTop;
}, { passive: true });

// === CURSOR EFFECT (OPTIONAL) ===
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #b91c1c;
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        transition: transform 0.15s ease;
        display: none;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.display = 'block';
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });

    // Expand on clickable elements
    const clickables = document.querySelectorAll('a, button, .case-card, .service-item');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.borderColor = '#dc2626';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = '#b91c1c';
        });
    });
}

// Uncomment to enable custom cursor
// initCustomCursor();

// === CIGARETTE SMOKE CONTINUOUS ANIMATION ===
function enhanceCigaretteSmoke() {
    const cigaretteSmoke = document.querySelector('.cigarette-smoke');
    if (!cigaretteSmoke) return;

    setInterval(() => {
        cigaretteSmoke.style.animation = 'none';
        setTimeout(() => {
            cigaretteSmoke.style.animation = 'cigarette-smoke-rise 8s ease-in-out infinite';
        }, 10);
    }, 8000);
}

enhanceCigaretteSmoke();

// === LOADING SCREEN (OPTIONAL) ===
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// === CONSOLE EASTER EGG ===
console.log('%c MIDNIGHT INVESTIGATIONS ', 'background: #b91c1c; color: #f5f5f5; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Est. 1947 • Los Angeles, California ', 'background: #1a1a1a; color: #8a8a8a; font-size: 12px; padding: 5px;');
console.log('%c The truth doesn\'t hide in the shadows. We find it. ', 'color: #c0c0c0; font-size: 14px; font-style: italic; padding: 5px;');
console.log('%c Looking for something? Call MAdison 4-7829 ', 'color: #b91c1c; font-size: 12px; padding: 5px;');

// === PERFORMANCE MONITORING ===
if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            console.log('Performance:', entry.name, entry.startTime);
        }
    });
    observer.observe({ entryTypes: ['navigation', 'resource'] });
}
