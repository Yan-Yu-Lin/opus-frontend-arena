// ============================================
// NEXUS VOYAGER - Interactive Space Experience
// ============================================

// ============================================
// PARALLAX STARFIELD GENERATOR
// ============================================

class StarField {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.starCount = 200;
        this.shootingStars = [];

        this.init();
    }

    init() {
        const container = document.getElementById('starfield');
        container.appendChild(this.canvas);

        this.resize();
        this.createStars();
        this.animate();

        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        window.addEventListener('scroll', () => this.handleScroll());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createStars() {
        this.stars = [];
        for (let i = 0; i < this.starCount; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2,
                speedX: (Math.random() - 0.5) * 0.2,
                speedY: (Math.random() - 0.5) * 0.2,
                opacity: Math.random(),
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                layer: Math.floor(Math.random() * 3) // 0, 1, or 2 for depth
            });
        }
    }

    handleMouseMove(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        this.stars.forEach(star => {
            const depth = (star.layer + 1) / 3;
            star.x += (mouseX - 0.5) * depth * 0.5;
            star.y += (mouseY - 0.5) * depth * 0.5;
        });
    }

    handleScroll() {
        const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);

        this.stars.forEach(star => {
            const depth = (star.layer + 1) / 3;
            star.y -= scrollPercent * depth * 0.5;
        });
    }

    createShootingStar() {
        if (Math.random() < 0.01) { // 1% chance per frame
            this.shootingStars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height * 0.5,
                length: Math.random() * 80 + 40,
                speed: Math.random() * 8 + 4,
                angle: Math.PI / 4 + (Math.random() - 0.5) * 0.5,
                opacity: 1
            });
        }
    }

    updateShootingStars() {
        this.shootingStars = this.shootingStars.filter(star => {
            star.x += Math.cos(star.angle) * star.speed;
            star.y += Math.sin(star.angle) * star.speed;
            star.opacity -= 0.02;
            return star.opacity > 0;
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Update and draw regular stars
        this.stars.forEach(star => {
            // Twinkle effect
            star.opacity += star.twinkleSpeed;
            if (star.opacity >= 1 || star.opacity <= 0.2) {
                star.twinkleSpeed *= -1;
            }

            // Slow drift
            star.x += star.speedX;
            star.y += star.speedY;

            // Wrap around
            if (star.x < 0) star.x = this.canvas.width;
            if (star.x > this.canvas.width) star.x = 0;
            if (star.y < 0) star.y = this.canvas.height;
            if (star.y > this.canvas.height) star.y = 0;

            // Draw star
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(232, 241, 255, ${star.opacity})`;
            this.ctx.fill();

            // Add glow for larger stars
            if (star.size > 1.5) {
                const gradient = this.ctx.createRadialGradient(
                    star.x, star.y, 0,
                    star.x, star.y, star.size * 3
                );
                gradient.addColorStop(0, `rgba(0, 217, 255, ${star.opacity * 0.5})`);
                gradient.addColorStop(1, 'rgba(0, 217, 255, 0)');
                this.ctx.fillStyle = gradient;
                this.ctx.beginPath();
                this.ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });

        // Create and update shooting stars
        this.createShootingStar();
        this.updateShootingStars();

        // Draw shooting stars
        this.shootingStars.forEach(star => {
            const gradient = this.ctx.createLinearGradient(
                star.x, star.y,
                star.x - Math.cos(star.angle) * star.length,
                star.y - Math.sin(star.angle) * star.length
            );
            gradient.addColorStop(0, `rgba(0, 217, 255, ${star.opacity})`);
            gradient.addColorStop(1, 'rgba(0, 217, 255, 0)');

            this.ctx.strokeStyle = gradient;
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(star.x, star.y);
            this.ctx.lineTo(
                star.x - Math.cos(star.angle) * star.length,
                star.y - Math.sin(star.angle) * star.length
            );
            this.ctx.stroke();
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// LAUNCH COUNTDOWN TIMER
// ============================================

class CountdownTimer {
    constructor() {
        this.targetDate = new Date();
        this.targetDate.setDate(this.targetDate.getDate() + 7); // 7 days from now
        this.targetDate.setHours(9, 30, 0, 0); // 9:30 AM

        this.elements = {
            days: document.getElementById('days'),
            hours: document.getElementById('hours'),
            minutes: document.getElementById('minutes'),
            seconds: document.getElementById('seconds')
        };

        this.start();
    }

    start() {
        this.update();
        setInterval(() => this.update(), 1000);
    }

    update() {
        const now = new Date();
        const difference = this.targetDate - now;

        if (difference <= 0) {
            // Reset to next launch
            this.targetDate.setDate(this.targetDate.getDate() + 7);
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        this.elements.days.textContent = String(days).padStart(2, '0');
        this.elements.hours.textContent = String(hours).padStart(2, '0');
        this.elements.minutes.textContent = String(minutes).padStart(2, '0');
        this.elements.seconds.textContent = String(seconds).padStart(2, '0');

        // Add pulse animation on seconds change
        this.elements.seconds.style.animation = 'none';
        setTimeout(() => {
            this.elements.seconds.style.animation = '';
        }, 10);
    }
}

// ============================================
// FLOATING ELEMENTS ANIMATION
// ============================================

class FloatingElements {
    constructor() {
        this.elements = document.querySelectorAll('.destination-card, .spacecraft, .timeline-item');
        this.init();
    }

    init() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'floatIn 0.8s ease-out forwards';
                    entry.target.style.opacity = '1';
                }
            });
        }, observerOptions);

        this.elements.forEach(element => {
            element.style.opacity = '0';
            observer.observe(element);
        });
    }
}

// Add CSS animation for float-in effect
const style = document.createElement('style');
style.textContent = `
    @keyframes floatIn {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ============================================
// DESTINATION CARD INTERACTIONS
// ============================================

class DestinationCards {
    constructor() {
        this.cards = document.querySelectorAll('.destination-card');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            // Create particle effect on hover
            card.addEventListener('mouseenter', (e) => {
                this.createParticles(e.currentTarget);
            });

            // 3D tilt effect
            card.addEventListener('mousemove', (e) => {
                this.handleTilt(e, e.currentTarget);
            });

            card.addEventListener('mouseleave', (e) => {
                this.resetTilt(e.currentTarget);
            });

            // Rotate destination icons
            const icon = card.querySelector('.destination-icon');
            if (icon) {
                card.addEventListener('mouseenter', () => {
                    icon.style.transform = 'translateY(-10px) rotateY(360deg)';
                    icon.style.transition = 'transform 1s ease';
                });

                card.addEventListener('mouseleave', () => {
                    icon.style.transform = '';
                });
            }
        });
    }

    handleTilt(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    }

    resetTilt(card) {
        card.style.transform = '';
    }

    createParticles(card) {
        const particleCount = 10;
        const rect = card.getBoundingClientRect();

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '3px';
            particle.style.height = '3px';
            particle.style.background = '#00d9ff';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            particle.style.boxShadow = '0 0 10px #00d9ff';

            const startX = rect.left + Math.random() * rect.width;
            const startY = rect.top + Math.random() * rect.height;

            particle.style.left = startX + 'px';
            particle.style.top = startY + 'px';

            document.body.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 100 + 50;
            const endX = startX + Math.cos(angle) * distance;
            const endY = startY + Math.sin(angle) * distance;

            particle.animate([
                { transform: 'translate(0, 0)', opacity: 1 },
                { transform: `translate(${endX - startX}px, ${endY - startY}px)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'ease-out'
            }).onfinish = () => particle.remove();
        }
    }
}

// ============================================
// SMOOTH SCROLL WITH PHYSICS
// ============================================

class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    const targetPosition = target.offsetTop - 100;
                    const startPosition = window.pageYOffset;
                    const distance = targetPosition - startPosition;
                    const duration = 1200;
                    let start = null;

                    const animation = (currentTime) => {
                        if (start === null) start = currentTime;
                        const timeElapsed = currentTime - start;
                        const progress = Math.min(timeElapsed / duration, 1);

                        // Easing function for smooth deceleration
                        const ease = t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

                        window.scrollTo(0, startPosition + distance * ease(progress));

                        if (timeElapsed < duration) {
                            requestAnimationFrame(animation);
                        }
                    };

                    requestAnimationFrame(animation);
                }
            });
        });
    }
}

// ============================================
// PARALLAX SCROLL EFFECTS
// ============================================

class ParallaxScroll {
    constructor() {
        this.elements = {
            planet: document.querySelector('.floating-planet'),
            cosmicGlow: document.querySelector('.cosmic-glow')
        };
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.update());
    }

    update() {
        const scrolled = window.pageYOffset;

        if (this.elements.planet) {
            const speed = 0.5;
            this.elements.planet.style.transform = `translateY(calc(-50% + ${scrolled * speed}px))`;
        }

        if (this.elements.cosmicGlow) {
            const speed = 0.3;
            this.elements.cosmicGlow.style.transform = `translateY(${scrolled * speed}px)`;
        }

        // Parallax for destination cards
        document.querySelectorAll('.destination-card').forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

            if (isVisible) {
                const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
                const movement = scrollPercent * 30 * (index % 2 === 0 ? 1 : -1);
                card.style.transform = `translateY(${movement}px)`;
            }
        });
    }
}

// ============================================
// ORBITAL ANIMATIONS
// ============================================

class OrbitalAnimations {
    constructor() {
        this.init();
    }

    init() {
        // Animate spacecraft holograms
        const holograms = document.querySelectorAll('.spacecraft-hologram');
        holograms.forEach((hologram, index) => {
            this.createOrbitingElements(hologram, 3, index * 1000);
        });

        // Animate planet ring
        const planetRing = document.querySelector('.planet-ring');
        if (planetRing) {
            this.animatePlanetRing(planetRing);
        }
    }

    createOrbitingElements(container, count, delay) {
        setTimeout(() => {
            for (let i = 0; i < count; i++) {
                const orbit = document.createElement('div');
                orbit.style.position = 'absolute';
                orbit.style.width = '6px';
                orbit.style.height = '6px';
                orbit.style.background = '#00d9ff';
                orbit.style.borderRadius = '50%';
                orbit.style.boxShadow = '0 0 10px #00d9ff';
                orbit.style.top = '50%';
                orbit.style.left = '50%';

                const angle = (i / count) * Math.PI * 2;
                const radius = 100 + Math.random() * 50;
                const duration = 3 + Math.random() * 2;

                container.appendChild(orbit);

                orbit.animate([
                    {
                        transform: `translate(-50%, -50%) rotate(0deg) translateX(${radius}px) rotate(0deg)`
                    },
                    {
                        transform: `translate(-50%, -50%) rotate(360deg) translateX(${radius}px) rotate(-360deg)`
                    }
                ], {
                    duration: duration * 1000,
                    iterations: Infinity,
                    delay: angle * 100
                });
            }
        }, delay);
    }

    animatePlanetRing(ring) {
        // Add additional decorative elements to the ring
        const particleCount = 20;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.background = 'rgba(0, 217, 255, 0.6)';
            particle.style.borderRadius = '50%';
            particle.style.top = '50%';
            particle.style.left = '50%';

            const angle = (i / particleCount) * Math.PI * 2;
            const radius = 50;

            particle.style.transform = `translate(-50%, -50%) rotate(${angle}rad) translateX(${radius}%)`;
            ring.appendChild(particle);
        }
    }
}

// ============================================
// FORM HANDLING
// ============================================

class FormHandler {
    constructor() {
        this.form = document.getElementById('reservationForm');
        this.init();
    }

    init() {
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Add real-time validation
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;

        if (field.hasAttribute('required') && !value) {
            isValid = false;
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
        } else if (field.type === 'tel' && value) {
            const phoneRegex = /^[0-9\s\-\+\(\)]+$/;
            isValid = phoneRegex.test(value);
        }

        if (isValid) {
            field.classList.remove('error');
            field.style.borderColor = 'var(--aurora-cyan)';
        } else {
            field.classList.add('error');
            field.style.borderColor = '#ff4d4d';
        }

        return isValid;
    }

    handleSubmit() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        let allValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                allValid = false;
            }
        });

        if (allValid) {
            this.showSuccessMessage();
            this.form.reset();

            // Reset field styles
            inputs.forEach(input => {
                input.style.borderColor = '';
                input.classList.remove('error');
            });
        } else {
            this.showErrorMessage();
        }
    }

    showSuccessMessage() {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            padding: 40px 60px;
            background: var(--glass-bg);
            border: 2px solid var(--aurora-cyan);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            color: var(--starlight);
            font-family: var(--font-display);
            font-size: 24px;
            font-weight: 700;
            text-align: center;
            z-index: 10000;
            box-shadow: 0 20px 60px rgba(0, 217, 255, 0.4);
        `;
        message.innerHTML = `
            <div style="font-size: 48px; margin-bottom: 20px;">✓</div>
            MISSION REQUEST RECEIVED
            <div style="font-family: var(--font-body); font-size: 14px; font-weight: 400; margin-top: 15px; opacity: 0.8;">
                Our flight crew will contact you within 24 hours
            </div>
        `;

        document.body.appendChild(message);

        // Animate in
        message.style.opacity = '0';
        message.style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => {
            message.style.transition = 'all 0.4s ease';
            message.style.opacity = '1';
            message.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 10);

        // Remove after 3 seconds
        setTimeout(() => {
            message.style.opacity = '0';
            message.style.transform = 'translate(-50%, -50%) scale(0.8)';
            setTimeout(() => message.remove(), 400);
        }, 3000);
    }

    showErrorMessage() {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 100px;
            right: 40px;
            padding: 20px 30px;
            background: rgba(255, 77, 77, 0.1);
            border: 2px solid #ff4d4d;
            backdrop-filter: blur(10px);
            border-radius: 12px;
            color: #ff4d4d;
            font-family: var(--font-body);
            font-size: 14px;
            font-weight: 600;
            z-index: 10000;
        `;
        message.textContent = 'Please fill in all required fields correctly';

        document.body.appendChild(message);

        setTimeout(() => {
            message.style.transition = 'opacity 0.3s ease';
            message.style.opacity = '0';
            setTimeout(() => message.remove(), 300);
        }, 3000);
    }
}

// ============================================
// NAVIGATION SCROLL EFFECT
// ============================================

class NavigationScroll {
    constructor() {
        this.nav = document.querySelector('.main-nav');
        this.lastScroll = 0;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                this.nav.style.background = 'rgba(10, 14, 23, 0.98)';
                this.nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
            } else {
                this.nav.style.background = '';
                this.nav.style.boxShadow = '';
            }

            // Hide nav on scroll down, show on scroll up
            if (currentScroll > this.lastScroll && currentScroll > 200) {
                this.nav.style.transform = 'translateY(-100%)';
            } else {
                this.nav.style.transform = 'translateY(0)';
            }

            this.lastScroll = currentScroll;
        });
    }
}

// ============================================
// INITIALIZE ALL SYSTEMS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Nexus Voyager Systems Initializing...');

    // Initialize all components
    new StarField();
    new CountdownTimer();
    new FloatingElements();
    new DestinationCards();
    new SmoothScroll();
    new ParallaxScroll();
    new OrbitalAnimations();
    new FormHandler();
    new NavigationScroll();

    console.log('✓ All systems operational. Mission ready for launch.');

    // Add loading animation completion
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.6s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// EASTER EGG: KONAMI CODE
// ============================================

(function() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateHyperspace();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    function activateHyperspace() {
        console.log('🌌 HYPERSPACE ACTIVATED!');
        document.body.style.animation = 'hyperspace 2s ease-in-out';

        const style = document.createElement('style');
        style.textContent = `
            @keyframes hyperspace {
                0% { filter: blur(0px); }
                50% { filter: blur(20px); transform: scale(1.5); }
                100% { filter: blur(0px); transform: scale(1); }
            }
        `;
        document.head.appendChild(style);

        setTimeout(() => {
            document.body.style.animation = '';
            style.remove();
        }, 2000);
    }
})();