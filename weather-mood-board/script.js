/**
 * Weather Mood Board
 * Ethereal Atmospheric Interface
 */

// ========================================
// Configuration
// ========================================

const CONFIG = {
  quotes: {
    serene: [
      "The weather is perfect for staying present.",
      "Let the calm wash over you like gentle rain.",
      "Find your stillness in nature's rhythm.",
      "Breathe with the wind, flow with the clouds."
    ],
    energetic: [
      "The sky is charged with possibility!",
      "Feel the electricity in the air today.",
      "This weather calls for bold adventures.",
      "The atmosphere crackles with potential."
    ],
    cozy: [
      "Perfect weather for warm drinks and soft blankets.",
      "Embrace the gentle comfort of this moment.",
      "Let the warmth wrap around your soul.",
      "Sometimes the best adventures are indoors."
    ],
    dreamy: [
      "The clouds are painting stories just for you.",
      "Drift away on the whispers of the wind.",
      "Reality softens at the edges today.",
      "Let your imagination roam the skies."
    ]
  },
  forecast: [
    { day: 'Mon', icon: '☀️', high: 24, low: 16 },
    { day: 'Tue', icon: '⛅', high: 22, low: 15 },
    { day: 'Wed', icon: '🌧️', high: 18, low: 13 },
    { day: 'Thu', icon: '🌧️', high: 17, low: 12 },
    { day: 'Fri', icon: '⛅', high: 20, low: 14 },
    { day: 'Sat', icon: '☀️', high: 23, low: 16 },
    { day: 'Sun', icon: '☀️', high: 25, low: 17 }
  ],
  weatherIcons: {
    clear: '☀️',
    clouds: '☁️',
    rain: '🌧️',
    drizzle: '🌦️',
    thunderstorm: '⛈️',
    snow: '❄️',
    mist: '🌫️',
    default: '🌤️'
  }
};

// ========================================
// State
// ========================================

let currentMood = 'serene';
let weatherData = null;

// ========================================
// DOM Elements
// ========================================

const elements = {
  weatherCard: document.getElementById('weatherCard'),
  weatherIcon: document.getElementById('weatherIcon'),
  tempValue: document.getElementById('tempValue'),
  condition: document.getElementById('condition'),
  location: document.getElementById('location'),
  humidity: document.getElementById('humidity'),
  wind: document.getElementById('wind'),
  feelsLike: document.getElementById('feelsLike'),
  quote: document.getElementById('quote'),
  quoteMood: document.getElementById('quoteMood'),
  quoteSection: document.getElementById('quoteSection'),
  forecastTrack: document.getElementById('forecastTrack'),
  moodBtns: document.querySelectorAll('.mood-btn')
};

// ========================================
// Weather API (OpenWeatherMap - Free Tier)
// ========================================

async function fetchWeather(lat, lon) {
  // Using a demo API key for demonstration
  // In production, use your own API key
  const API_KEY = 'demo';

  // Since we're using demo, we'll simulate weather data
  // Replace with real API call when using actual key
  return simulateWeatherData();
}

function simulateWeatherData() {
  const conditions = [
    { main: 'Clear', description: 'clear skies', temp: 23, humidity: 45, wind: 12, feels: 21 },
    { main: 'Clouds', description: 'scattered clouds', temp: 19, humidity: 62, wind: 18, feels: 17 },
    { main: 'Rain', description: 'light rain', temp: 15, humidity: 78, wind: 24, feels: 12 },
    { main: 'Drizzle', description: 'misty drizzle', temp: 17, humidity: 85, wind: 8, feels: 16 }
  ];

  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];

  return {
    temp: randomCondition.temp,
    condition: randomCondition.main,
    description: randomCondition.description,
    humidity: randomCondition.humidity,
    wind: randomCondition.wind,
    feelsLike: randomCondition.feels
  };
}

// ========================================
// Geolocation
// ========================================

function getLocation() {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        weatherData = await fetchWeather(latitude, longitude);
        updateWeatherDisplay(weatherData);
        reverseGeocode(latitude, longitude);
      },
      (error) => {
        console.log('Geolocation error:', error);
        elements.location.textContent = 'Location unavailable';
        // Still show simulated weather
        weatherData = simulateWeatherData();
        updateWeatherDisplay(weatherData);
      }
    );
  } else {
    elements.location.textContent = 'Geolocation not supported';
    weatherData = simulateWeatherData();
    updateWeatherDisplay(weatherData);
  }
}

async function reverseGeocode(lat, lon) {
  // Simple reverse geocoding simulation
  // In production, use a geocoding API
  const cities = [
    'San Francisco, CA',
    'New York, NY',
    'Tokyo, Japan',
    'London, UK',
    'Paris, France',
    'Sydney, Australia'
  ];

  // Simulate location based on coordinates
  elements.location.textContent = cities[Math.floor(Math.random() * cities.length)];
}

// ========================================
// UI Updates
// ========================================

function updateWeatherDisplay(data) {
  if (!data) return;

  // Animate temperature change
  animateValue(elements.tempValue, 0, data.temp, 1000);

  // Update condition with fade
  fadeTransition(elements.condition, () => {
    elements.condition.textContent = capitalizeWords(data.description);
  });

  // Update details
  elements.humidity.textContent = `${data.humidity}%`;
  elements.wind.textContent = `${data.wind} km/h`;
  elements.feelsLike.textContent = `${data.feelsLike}°`;

  // Update weather card state
  const weatherState = data.condition.toLowerCase();
  elements.weatherCard.dataset.weather = weatherState;

  // Update icon based on condition
  updateWeatherIcon(weatherState);
}

function updateWeatherIcon(condition) {
  const iconSvg = elements.weatherIcon.querySelector('.icon-svg');

  // Map conditions to visual states
  const iconMap = {
    clear: { coreColor: '#f9c784', rayOpacity: 1 },
    clouds: { coreColor: '#a0b4c7', rayOpacity: 0.3 },
    rain: { coreColor: '#7ec8e3', rayOpacity: 0 },
    drizzle: { coreColor: '#7ec8e3', rayOpacity: 0.2 },
    thunderstorm: { coreColor: '#c8b6ff', rayOpacity: 0.5 },
    snow: { coreColor: '#ffffff', rayOpacity: 0.4 }
  };

  const config = iconMap[condition] || iconMap.clear;
  const sunCore = iconSvg.querySelector('.sun-core');
  const sunRays = iconSvg.querySelector('.sun-rays');

  if (sunCore) {
    sunCore.style.fill = config.coreColor;
    sunCore.style.filter = `drop-shadow(0 0 20px ${config.coreColor}66)`;
  }

  if (sunRays) {
    sunRays.style.opacity = config.rayOpacity;
  }
}

function updateQuote() {
  const quotes = CONFIG.quotes[currentMood];
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  fadeTransition(elements.quote, () => {
    elements.quote.textContent = `"${randomQuote}"`;
  });

  fadeTransition(elements.quoteMood, () => {
    elements.quoteMood.textContent = `— for ${currentMood} moments`;
  });
}

function renderForecast() {
  elements.forecastTrack.innerHTML = CONFIG.forecast.map((day, index) => `
    <div class="forecast-item glass" style="animation-delay: ${0.5 + index * 0.1}s">
      <span class="forecast-day">${day.day}</span>
      <span class="forecast-icon">${day.icon}</span>
      <span class="forecast-temp">${day.high}°</span>
      <span class="forecast-temp-low">${day.low}°</span>
    </div>
  `).join('');

  // Add staggered animation
  const items = elements.forecastTrack.querySelectorAll('.forecast-item');
  items.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';

    setTimeout(() => {
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, 500 + index * 100);
  });
}

// ========================================
// Mood System
// ========================================

function setMood(mood) {
  if (mood === currentMood) return;

  currentMood = mood;

  // Update button states
  elements.moodBtns.forEach(btn => {
    const btnMood = btn.dataset.mood;
    btn.classList.toggle('active', btnMood === mood);
  });

  // Update body class for global theme
  document.body.className = `mood-${mood}`;

  // Update quote
  updateQuote();

  // Animate orbs color transition
  animateOrbsForMood(mood);
}

function animateOrbsForMood(mood) {
  const moodColors = {
    serene: { primary: '#7ec8e3', secondary: '#a8d8ea' },
    energetic: { primary: '#ffbe0b', secondary: '#fb5607' },
    cozy: { primary: '#f4845f', secondary: '#f27059' },
    dreamy: { primary: '#c8b6ff', secondary: '#e0c3fc' }
  };

  const colors = moodColors[mood];
  const orb1 = document.querySelector('.orb-1');

  if (orb1) {
    orb1.style.transition = 'background 1s ease';
    orb1.style.background = `radial-gradient(circle, ${colors.primary} 0%, transparent 70%)`;
  }
}

// ========================================
// Animation Utilities
// ========================================

function animateValue(element, start, end, duration) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(start + (end - start) * eased);

    element.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

function fadeTransition(element, callback, duration = 300) {
  element.style.transition = `opacity ${duration}ms ease`;
  element.style.opacity = '0';

  setTimeout(() => {
    callback();
    element.style.opacity = '1';
  }, duration);
}

// ========================================
// Utility Functions
// ========================================

function capitalizeWords(str) {
  return str.replace(/\b\w/g, char => char.toUpperCase());
}

// ========================================
// Event Listeners
// ========================================

function initEventListeners() {
  // Mood button clicks
  elements.moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mood = btn.dataset.mood;
      setMood(mood);
    });
  });

  // Quote click to refresh
  elements.quoteSection.addEventListener('click', () => {
    updateQuote();
  });

  // Parallax effect on mouse move
  document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const moveX = (clientX - centerX) / 50;
    const moveY = (clientY - centerY) / 50;

    document.querySelectorAll('.orb').forEach((orb, index) => {
      const factor = (index + 1) * 0.3;
      orb.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
    });
  });

  // Touch support for mobile parallax
  document.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const moveX = (touch.clientX - centerX) / 80;
      const moveY = (touch.clientY - centerY) / 80;

      document.querySelectorAll('.orb').forEach((orb, index) => {
        const factor = (index + 1) * 0.2;
        orb.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
      });
    }
  });
}

// ========================================
// Initialization
// ========================================

function init() {
  // Set initial mood
  document.body.className = `mood-${currentMood}`;

  // Get weather data
  getLocation();

  // Render forecast
  renderForecast();

  // Set up event listeners
  initEventListeners();

  // Initial quote
  setTimeout(updateQuote, 1000);
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
