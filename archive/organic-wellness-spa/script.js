// ================================
// Navigation Scroll Effect
// ================================

const nav = document.querySelector('.nav-container');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Add scrolled class to nav on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ================================
// Smooth Scroll for Navigation Links
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// Intersection Observer for Scroll Animations
// ================================

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');

            // Apply staggered delay for service cards
            const delay = entry.target.getAttribute('data-delay');
            if (delay) {
                entry.target.style.transitionDelay = `${delay}ms`;
            }
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
const animatedElements = document.querySelectorAll('[data-aos]');
animatedElements.forEach(element => {
    observer.observe(element);
});

// ================================
// Service Card Interactions
// ================================

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    // Add ripple effect on click
    card.addEventListener('click', function(e) {
        const ripple = document.createElement('div');
        ripple.classList.add('ripple-effect');

        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: rgba(107, 124, 89, 0.3);
            pointer-events: none;
            left: ${x}px;
            top: ${y}px;
            transform: translate(-50%, -50%) scale(0);
            animation: rippleAnimation 0.8s ease-out;
        `;

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 800);
    });
});

// Add ripple animation to stylesheet dynamically
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleAnimation {
        to {
            transform: translate(-50%, -50%) scale(20);
            opacity: 0;
        }
    }

    .service-card {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(rippleStyle);

// ================================
// Philosophy Circle Animation Enhancement
// ================================

const philosophyCircles = document.querySelectorAll('.philosophy-circle');
const philosophySection = document.querySelector('.philosophy-section');

const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            philosophyCircles.forEach((circle, index) => {
                setTimeout(() => {
                    circle.style.animation = `rippleExpand 4s ease-out infinite ${index * 1.3}s`;
                }, index * 400);
            });
        }
    });
}, { threshold: 0.3 });

if (philosophySection) {
    circleObserver.observe(philosophySection);
}

// ================================
// Contact Form Handling
// ================================

const contactForm = document.getElementById('bookingForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success-message';
        successMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0);
            background: white;
            padding: 3rem 4rem;
            border-radius: 25px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            text-align: center;
            max-width: 500px;
            animation: popIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        `;

        successMessage.innerHTML = `
            <div style="font-size: 4rem; margin-bottom: 1rem;">🌿</div>
            <h3 style="font-family: 'Cormorant Garamond', serif; font-size: 2rem; color: #4a4238; margin-bottom: 1rem;">Booking Request Received</h3>
            <p style="font-family: 'Lora', serif; color: #8b8478; line-height: 1.8; margin-bottom: 2rem;">
                Thank you, ${data.name}! We've received your request and will contact you within 24 hours to confirm your ${data.treatment || 'selected treatment'}.
            </p>
            <button onclick="this.parentElement.remove(); document.body.style.overflow = 'auto';" style="
                padding: 1rem 2.5rem;
                font-family: 'Lora', serif;
                background: #6b7c59;
                color: white;
                border: none;
                border-radius: 50px;
                cursor: pointer;
                font-size: 1rem;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='#4a4238'" onmouseout="this.style.background='#6b7c59'">
                Close
            </button>
        `;

        // Add pop-in animation
        const popInStyle = document.createElement('style');
        popInStyle.textContent = `
            @keyframes popIn {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 0;
                }
                100% {
                    transform: translate(-50%, -50%) scale(1);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(popInStyle);

        document.body.appendChild(successMessage);
        document.body.style.overflow = 'hidden';

        // Reset form
        this.reset();

        // Log form data (in real app, this would send to server)
        console.log('Form submitted:', data);
    });

    // Add focus animations to form inputs
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateX(5px)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateX(0)';
        });
    });
}

// ================================
// Parallax Effect for Hero Elements
// ================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImageFrame = document.querySelector('.hero-image-frame');
    const floatingElements = document.querySelectorAll('.floating-element');

    if (heroImageFrame && scrolled < window.innerHeight) {
        heroImageFrame.style.transform = `translateY(${scrolled * 0.3}px)`;
    }

    floatingElements.forEach((element, index) => {
        if (scrolled < window.innerHeight) {
            const speed = 0.2 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        }
    });
});

// ================================
// Testimonial Card Tilt Effect
// ================================

const testimonialCards = document.querySelectorAll('.testimonial-card');

testimonialCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        this.style.transform = `
            translateY(-8px)
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// ================================
// Dynamic Background Blob Movement with Mouse
// ================================

const blobs = document.querySelectorAll('.blob');
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;

    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 10;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;

        blob.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ================================
// Scroll Progress Indicator
// ================================

const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #9ca986, #6b7c59);
        z-index: 10000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createScrollProgress();

// ================================
// Add Gentle Cursor Effect
// ================================

const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
cursor.style.cssText = `
    width: 12px;
    height: 12px;
    border: 2px solid #6b7c59;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: all 0.15s ease;
    opacity: 0;
`;
document.body.appendChild(cursor);

const cursorFollower = document.createElement('div');
cursorFollower.className = 'cursor-follower';
cursorFollower.style.cssText = `
    width: 40px;
    height: 40px;
    border: 1px solid rgba(107, 124, 89, 0.3);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    transition: all 0.3s ease;
    opacity: 0;
`;
document.body.appendChild(cursorFollower);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.opacity = '1';

    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
    cursorFollower.style.opacity = '1';
});

// Expand cursor on hover over interactive elements
const interactiveElements = document.querySelectorAll('a, button, .service-card, .testimonial-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.3)';
    });

    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// ================================
// Console Welcome Message
// ================================

console.log('%c🌿 Terra Verde Wellness Spa', 'font-size: 24px; font-family: serif; color: #6b7c59; font-style: italic;');
console.log('%cWelcome to our sanctuary of natural wellness', 'font-size: 14px; color: #8b8478;');
console.log('%cBuilt with organic code and peaceful intentions ☮', 'font-size: 12px; color: #9ca986; font-style: italic;');

// ================================
// Performance Optimization
// ================================

// Lazy load images (if any are added later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
}

// ================================
// Reduce Motion for Accessibility
// ================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Disable animations for users who prefer reduced motion
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
    });
}

// ================================
// Easter Egg: Zen Mode
// ================================

let clickCount = 0;
const philosophySymbol = document.querySelector('.philosophy-symbol');

if (philosophySymbol) {
    philosophySymbol.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 3) {
            document.body.style.filter = 'sepia(0.3) saturate(0.8)';
            philosophySymbol.style.animation = 'rotateSymbol 2s linear infinite';

            // Create zen message
            const zenMessage = document.createElement('div');
            zenMessage.textContent = '✨ Zen Mode Activated ✨';
            zenMessage.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(107, 124, 89, 0.95);
                color: white;
                padding: 1rem 2rem;
                border-radius: 50px;
                font-family: 'Lora', serif;
                font-style: italic;
                z-index: 10000;
                animation: fadeInUp 0.5s ease;
            `;
            document.body.appendChild(zenMessage);

            setTimeout(() => {
                zenMessage.style.animation = 'fadeOut 0.5s ease';
                setTimeout(() => zenMessage.remove(), 500);
            }, 3000);

            // Reset after 10 seconds
            setTimeout(() => {
                document.body.style.filter = 'none';
                clickCount = 0;
            }, 10000);
        }
    });
}

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(fadeOutStyle);
