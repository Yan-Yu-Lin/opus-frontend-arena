/**
 * Weather Mood Spirit
 * Interactive weather card with an expressive character
 */

// Weather data configurations
const weatherData = {
    sunny: {
        label: 'Sunny',
        temp: 28,
        humidity: 35,
        wind: 8
    },
    cloudy: {
        label: 'Cloudy',
        temp: 18,
        humidity: 55,
        wind: 15
    },
    rainy: {
        label: 'Rainy',
        temp: 14,
        humidity: 85,
        wind: 20
    },
    stormy: {
        label: 'Stormy',
        temp: 12,
        humidity: 90,
        wind: 45
    },
    snowy: {
        label: 'Snowy',
        temp: -2,
        humidity: 70,
        wind: 10
    }
};

// DOM Elements
const scene = document.querySelector('.scene');
const weatherButtons = document.querySelectorAll('.weather-btn');
const tempValue = document.querySelector('.temp-value');
const weatherLabel = document.querySelector('.weather-label');
const infoItems = document.querySelectorAll('.info-value');
const spirit = document.querySelector('.spirit');

// Current weather state
let currentWeather = 'sunny';

/**
 * Animate number counting up or down
 */
function animateNumber(element, start, end, duration = 500, suffix = '') {
    const startTime = performance.now();
    const diff = end - start;

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease-out-cubic)
        const easeOut = 1 - Math.pow(1 - progress, 3);

        const current = Math.round(start + diff * easeOut);
        element.textContent = current + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/**
 * Update the weather display
 */
function setWeather(weather) {
    if (weather === currentWeather) return;

    const oldData = weatherData[currentWeather];
    const newData = weatherData[weather];

    // Update scene data attribute (triggers CSS transitions)
    scene.setAttribute('data-weather', weather);

    // Animate temperature
    animateNumber(tempValue, oldData.temp, newData.temp, 600);

    // Update label with fade effect
    weatherLabel.style.opacity = '0';
    setTimeout(() => {
        weatherLabel.textContent = newData.label;
        weatherLabel.style.opacity = '1';
    }, 200);

    // Update info items
    animateNumber(infoItems[0], oldData.humidity, newData.humidity, 400, '%');
    animateNumber(infoItems[1], oldData.wind, newData.wind, 400, ' km/h');

    // Update active button
    weatherButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.weather === weather);
    });

    // Add a little bounce to the spirit on change
    spirit.style.animation = 'none';
    spirit.offsetHeight; // Trigger reflow
    spirit.style.animation = '';

    // Play a transition effect
    playTransitionEffect(currentWeather, weather);

    currentWeather = weather;
}

/**
 * Special transition effects between weather states
 */
function playTransitionEffect(from, to) {
    const spiritBody = document.querySelector('.spirit-body');

    // Quick scale pulse on spirit
    spiritBody.style.transform = 'translate(-50%, -50%) scale(0.9)';
    setTimeout(() => {
        spiritBody.style.transform = 'translate(-50%, -50%) scale(1.05)';
    }, 100);
    setTimeout(() => {
        spiritBody.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 250);

    // Special effects for certain transitions
    if (to === 'stormy') {
        // Add shake effect
        scene.classList.add('shake');
        setTimeout(() => scene.classList.remove('shake'), 500);
    }

    if (from === 'stormy' && to === 'sunny') {
        // Rainbow flash effect could go here
        const card = document.querySelector('.card');
        card.style.boxShadow = '0 0 60px rgba(255, 215, 0, 0.5)';
        setTimeout(() => {
            card.style.boxShadow = '';
        }, 500);
    }
}

/**
 * Add interactivity to the spirit - it looks at the cursor
 */
function initSpiritInteraction() {
    const eyes = document.querySelectorAll('.eye');

    document.addEventListener('mousemove', (e) => {
        // Only do eye tracking for states that show pupils
        if (currentWeather === 'sunny' || currentWeather === 'snowy') return;
        if (currentWeather === 'stormy') return; // Has its own animation

        eyes.forEach(eye => {
            const rect = eye.getBoundingClientRect();
            const eyeCenterX = rect.left + rect.width / 2;
            const eyeCenterY = rect.top + rect.height / 2;

            const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
            const distance = Math.min(4, Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 50);

            const pupil = eye.querySelector('.pupil');
            if (pupil) {
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                pupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
            }
        });
    });
}

/**
 * Add hover effect to spirit
 */
function initSpiritHover() {
    const spiritContainer = document.querySelector('.spirit-container');

    spiritContainer.addEventListener('mouseenter', () => {
        const spiritBody = document.querySelector('.spirit-body');
        spiritBody.style.transform = 'translate(-50%, -50%) scale(1.08)';
    });

    spiritContainer.addEventListener('mouseleave', () => {
        const spiritBody = document.querySelector('.spirit-body');
        spiritBody.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Click for a little surprise
    spiritContainer.addEventListener('click', () => {
        const spiritBody = document.querySelector('.spirit-body');

        // Quick bounce
        spiritBody.style.transform = 'translate(-50%, -50%) scale(0.85)';
        setTimeout(() => {
            spiritBody.style.transform = 'translate(-50%, -50%) scale(1.15)';
        }, 100);
        setTimeout(() => {
            spiritBody.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 250);

        // Add sparkle effect
        createSparkles();
    });
}

/**
 * Create sparkle particles around the spirit
 */
function createSparkles() {
    const spiritContainer = document.querySelector('.spirit-container');
    const rect = spiritContainer.getBoundingClientRect();

    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: var(--accent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            animation: sparkleOut 0.6s ease-out forwards;
            --angle: ${(i / 8) * 360}deg;
        `;
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 600);
    }
}

/**
 * Add keyboard navigation
 */
function initKeyboardNav() {
    const weatherOrder = ['sunny', 'cloudy', 'rainy', 'stormy', 'snowy'];

    document.addEventListener('keydown', (e) => {
        const currentIndex = weatherOrder.indexOf(currentWeather);

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            const nextIndex = (currentIndex + 1) % weatherOrder.length;
            setWeather(weatherOrder[nextIndex]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            const prevIndex = (currentIndex - 1 + weatherOrder.length) % weatherOrder.length;
            setWeather(weatherOrder[prevIndex]);
        } else if (e.key >= '1' && e.key <= '5') {
            setWeather(weatherOrder[parseInt(e.key) - 1]);
        }
    });
}

/**
 * Initialize everything
 */
function init() {
    // Button click handlers
    weatherButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            setWeather(btn.dataset.weather);
        });
    });

    // Spirit interactions
    initSpiritInteraction();
    initSpiritHover();
    initKeyboardNav();

    // Add dynamic sparkle animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkleOut {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            100% {
                transform: translate(
                    calc(-50% + cos(var(--angle)) * 60px),
                    calc(-50% + sin(var(--angle)) * 60px)
                ) scale(1);
                opacity: 0;
            }
        }

        .shake {
            animation: sceneShake 0.5s ease-in-out;
        }

        @keyframes sceneShake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);

    // Set initial state
    tempValue.textContent = weatherData.sunny.temp;
    infoItems[0].textContent = weatherData.sunny.humidity + '%';
    infoItems[1].textContent = weatherData.sunny.wind + ' km/h';
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
