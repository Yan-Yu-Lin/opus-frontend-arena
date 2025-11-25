/**
 * AURA Pro X - 3D Product Showcase
 * Interactive mouse-tracking with 3D parallax effects
 */

(function() {
    'use strict';

    // ================================================
    // Configuration
    // ================================================

    const CONFIG = {
        // 3D rotation settings
        maxRotationX: 15,       // degrees
        maxRotationY: 15,       // degrees
        perspective: 1200,      // pixels

        // Parallax depth layers
        productDepth: 40,       // pixels - how much the product moves
        lightDepth: 80,         // pixels - how much the light spot moves

        // Smoothing
        smoothingFactor: 0.08,  // lower = smoother but slower
        resetDuration: 600,     // ms - time to reset to center

        // Light effect
        glowIntensity: 0.15,

        // Idle animation
        idleDelay: 3000,        // ms before idle animation starts
    };

    // ================================================
    // State
    // ================================================

    const state = {
        // Current interpolated values
        currentRotationX: 0,
        currentRotationY: 0,
        currentProductX: 0,
        currentProductY: 0,
        currentLightX: 50,
        currentLightY: 50,

        // Target values (from mouse)
        targetRotationX: 0,
        targetRotationY: 0,
        targetProductX: 0,
        targetProductY: 0,
        targetLightX: 50,
        targetLightY: 50,

        // Interaction state
        isHovering: false,
        lastInteraction: Date.now(),
        animationFrame: null,
        isIdle: false,
    };

    // ================================================
    // DOM Elements
    // ================================================

    let elements = {};

    function initElements() {
        elements = {
            productStage: document.getElementById('productStage'),
            productCard: document.getElementById('productCard'),
            headphoneVisual: document.getElementById('headphoneVisual'),
            lightSpot: document.getElementById('lightSpot'),
            buyButton: document.getElementById('buyButton'),
            cardGlow: document.querySelector('.card-glow'),
        };
    }

    // ================================================
    // Math Utilities
    // ================================================

    function lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    function mapRange(value, inMin, inMax, outMin, outMax) {
        return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
    }

    // ================================================
    // Mouse Tracking
    // ================================================

    function handleMouseMove(e) {
        if (!elements.productCard) return;

        const rect = elements.productCard.getBoundingClientRect();

        // Check if mouse is over the card
        const isOverCard =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;

        if (!isOverCard && !state.isHovering) return;

        state.lastInteraction = Date.now();
        state.isIdle = false;

        // Calculate mouse position relative to card center (normalized -1 to 1)
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const normalizedX = (e.clientX - centerX) / (rect.width / 2);
        const normalizedY = (e.clientY - centerY) / (rect.height / 2);

        // Calculate target rotations (inverted for natural feel)
        state.targetRotationX = -normalizedY * CONFIG.maxRotationX;
        state.targetRotationY = normalizedX * CONFIG.maxRotationY;

        // Calculate parallax offsets for product
        state.targetProductX = normalizedX * CONFIG.productDepth;
        state.targetProductY = normalizedY * CONFIG.productDepth;

        // Calculate light position (percentage for CSS variable)
        state.targetLightX = mapRange(normalizedX, -1, 1, 20, 80);
        state.targetLightY = mapRange(normalizedY, -1, 1, 20, 80);

        // Update CSS custom properties for glow position
        if (elements.cardGlow) {
            const glowX = mapRange(e.clientX - rect.left, 0, rect.width, 0, 100);
            const glowY = mapRange(e.clientY - rect.top, 0, rect.height, 0, 100);
            elements.productCard.style.setProperty('--mouse-x', `${glowX}%`);
            elements.productCard.style.setProperty('--mouse-y', `${glowY}%`);
        }
    }

    function handleMouseEnter() {
        state.isHovering = true;
        state.isIdle = false;
        state.lastInteraction = Date.now();

        // Pause idle animation
        if (elements.headphoneVisual) {
            elements.headphoneVisual.style.animationPlayState = 'paused';
        }
    }

    function handleMouseLeave() {
        state.isHovering = false;

        // Reset targets to center
        state.targetRotationX = 0;
        state.targetRotationY = 0;
        state.targetProductX = 0;
        state.targetProductY = 0;
        state.targetLightX = 50;
        state.targetLightY = 50;

        // Resume idle animation after a delay
        setTimeout(() => {
            if (!state.isHovering && elements.headphoneVisual) {
                elements.headphoneVisual.style.animationPlayState = 'running';
            }
        }, CONFIG.resetDuration);
    }

    // ================================================
    // Animation Loop
    // ================================================

    function animate() {
        // Smooth interpolation towards targets
        state.currentRotationX = lerp(
            state.currentRotationX,
            state.targetRotationX,
            CONFIG.smoothingFactor
        );
        state.currentRotationY = lerp(
            state.currentRotationY,
            state.targetRotationY,
            CONFIG.smoothingFactor
        );
        state.currentProductX = lerp(
            state.currentProductX,
            state.targetProductX,
            CONFIG.smoothingFactor
        );
        state.currentProductY = lerp(
            state.currentProductY,
            state.targetProductY,
            CONFIG.smoothingFactor
        );
        state.currentLightX = lerp(
            state.currentLightX,
            state.targetLightX,
            CONFIG.smoothingFactor
        );
        state.currentLightY = lerp(
            state.currentLightY,
            state.targetLightY,
            CONFIG.smoothingFactor
        );

        // Apply transforms
        applyTransforms();

        // Check for idle state
        checkIdleState();

        // Continue animation loop
        state.animationFrame = requestAnimationFrame(animate);
    }

    function applyTransforms() {
        // Apply 3D rotation to card
        if (elements.productCard) {
            elements.productCard.style.transform = `
                rotateX(${state.currentRotationX}deg)
                rotateY(${state.currentRotationY}deg)
            `;
        }

        // Apply parallax to product visual
        if (elements.headphoneVisual) {
            const baseTransform = state.isHovering
                ? `translateZ(30px)`
                : `translateZ(30px)`;

            elements.headphoneVisual.style.transform = `
                ${baseTransform}
                translateX(${state.currentProductX}px)
                translateY(${state.currentProductY}px)
            `;
        }

        // Position light spot
        if (elements.lightSpot) {
            elements.lightSpot.style.left = `${state.currentLightX}%`;
            elements.lightSpot.style.top = `${state.currentLightY}%`;
        }
    }

    function checkIdleState() {
        const timeSinceInteraction = Date.now() - state.lastInteraction;

        if (timeSinceInteraction > CONFIG.idleDelay && !state.isIdle && !state.isHovering) {
            state.isIdle = true;
            // Idle animations are handled by CSS
        }
    }

    // ================================================
    // Button Interactions
    // ================================================

    function initButtonEffects() {
        if (!elements.buyButton) return;

        // Ripple effect on click
        elements.buyButton.addEventListener('click', function(e) {
            // Create ripple
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 0;
                height: 0;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.4);
                transform: translate(-50%, -50%);
                animation: rippleEffect 0.6s ease-out forwards;
                pointer-events: none;
            `;

            const rect = this.getBoundingClientRect();
            ripple.style.left = `${e.clientX - rect.left}px`;
            ripple.style.top = `${e.clientY - rect.top}px`;

            this.appendChild(ripple);

            // Animate button
            this.style.transform = 'translateY(-2px) scale(0.98)';

            setTimeout(() => {
                this.style.transform = '';
                ripple.remove();
            }, 600);

            // Simulate adding to cart
            const originalText = this.querySelector('.button-text').textContent;
            this.querySelector('.button-text').textContent = 'Added!';

            setTimeout(() => {
                this.querySelector('.button-text').textContent = originalText;
            }, 2000);
        });

        // Add ripple animation style
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rippleEffect {
                to {
                    width: 300px;
                    height: 300px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ================================================
    // Touch Support
    // ================================================

    function initTouchSupport() {
        if (!elements.productCard) return;

        let touchStartX = 0;
        let touchStartY = 0;

        elements.productCard.addEventListener('touchstart', function(e) {
            if (e.touches.length === 1) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                handleMouseEnter();
            }
        }, { passive: true });

        elements.productCard.addEventListener('touchmove', function(e) {
            if (e.touches.length === 1) {
                const touch = e.touches[0];
                handleMouseMove({
                    clientX: touch.clientX,
                    clientY: touch.clientY
                });
            }
        }, { passive: true });

        elements.productCard.addEventListener('touchend', function() {
            handleMouseLeave();
        }, { passive: true });
    }

    // ================================================
    // Gyroscope Support (Mobile)
    // ================================================

    function initGyroscope() {
        if (!window.DeviceOrientationEvent) return;

        // Request permission for iOS 13+
        if (typeof DeviceOrientationEvent.requestPermission === 'function') {
            // We'd need a user interaction to request permission
            // For now, we'll skip this on iOS
            return;
        }

        window.addEventListener('deviceorientation', function(e) {
            if (state.isHovering) return; // Don't override touch

            const gamma = e.gamma || 0; // Left/right tilt (-90 to 90)
            const beta = e.beta || 0;   // Front/back tilt (-180 to 180)

            // Normalize to -1 to 1 range
            const normalizedX = clamp(gamma / 45, -1, 1);
            const normalizedY = clamp((beta - 45) / 45, -1, 1);

            state.targetRotationX = -normalizedY * CONFIG.maxRotationX * 0.5;
            state.targetRotationY = normalizedX * CONFIG.maxRotationY * 0.5;

            state.lastInteraction = Date.now();
        }, { passive: true });
    }

    // ================================================
    // Ambient Light Effect (follows mouse globally)
    // ================================================

    function initAmbientLight() {
        document.addEventListener('mousemove', function(e) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            // Subtle movement of ambient orbs
            const orbs = document.querySelectorAll('.ambient-orb');
            orbs.forEach((orb, index) => {
                const intensity = (index + 1) * 10;
                const offsetX = (x - 0.5) * intensity;
                const offsetY = (y - 0.5) * intensity;

                orb.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
            });
        }, { passive: true });
    }

    // ================================================
    // Scroll-triggered animations
    // ================================================

    function initScrollEffects() {
        // Parallax on scroll
        let ticking = false;

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    const scrollY = window.scrollY;
                    const maxScroll = document.body.scrollHeight - window.innerHeight;
                    const scrollProgress = scrollY / maxScroll;

                    // Subtle vertical parallax for ambient orbs
                    const orbs = document.querySelectorAll('.ambient-orb');
                    orbs.forEach((orb, index) => {
                        const speed = (index + 1) * 0.1;
                        orb.style.top = `${parseInt(getComputedStyle(orb).top) + scrollY * speed}px`;
                    });

                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    // ================================================
    // Performance Optimization
    // ================================================

    function initPerformanceOptimizations() {
        // Reduce motion for users who prefer it
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            CONFIG.maxRotationX = 5;
            CONFIG.maxRotationY = 5;
            CONFIG.productDepth = 10;
            CONFIG.smoothingFactor = 0.15;

            // Disable floating animation
            if (elements.headphoneVisual) {
                elements.headphoneVisual.style.animation = 'none';
            }
        }

        // Pause animations when tab is not visible
        document.addEventListener('visibilitychange', function() {
            if (document.hidden) {
                if (state.animationFrame) {
                    cancelAnimationFrame(state.animationFrame);
                    state.animationFrame = null;
                }
            } else {
                if (!state.animationFrame) {
                    state.animationFrame = requestAnimationFrame(animate);
                }
            }
        });
    }

    // ================================================
    // Initialization
    // ================================================

    function init() {
        initElements();

        if (!elements.productCard) {
            console.warn('Product card element not found');
            return;
        }

        // Set up event listeners
        elements.productCard.addEventListener('mouseenter', handleMouseEnter);
        elements.productCard.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mousemove', handleMouseMove, { passive: true });

        // Initialize features
        initButtonEffects();
        initTouchSupport();
        initGyroscope();
        initAmbientLight();
        initPerformanceOptimizations();

        // Start animation loop
        state.animationFrame = requestAnimationFrame(animate);

        console.log('AURA Pro X Showcase initialized');
    }

    // Wait for DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
