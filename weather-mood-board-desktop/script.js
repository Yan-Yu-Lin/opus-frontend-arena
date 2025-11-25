/**
 * Weather Mood Board - Desktop Edition
 * Ethereal Atmospheric Dashboard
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
      "Breathe with the wind, flow with the clouds.",
      "Peace flows through every moment today."
    ],
    energetic: [
      "The sky is charged with possibility!",
      "Feel the electricity in the air today.",
      "This weather calls for bold adventures.",
      "The atmosphere crackles with potential.",
      "Seize the momentum in the air!"
    ],
    cozy: [
      "Perfect weather for warm drinks and soft blankets.",
      "Embrace the gentle comfort of this moment.",
      "Let the warmth wrap around your soul.",
      "Sometimes the best adventures are indoors.",
      "Savor the slow rhythm of this day."
    ],
    dreamy: [
      "The clouds are painting stories just for you.",
      "Drift away on the whispers of the wind.",
      "Reality softens at the edges today.",
      "Let your imagination roam the skies.",
      "Magic lingers in the atmosphere."
    ]
  },
  forecast: [
    { day: 'Today', icon: '☀️', high: 24, low: 16, isToday: true },
    { day: 'Tue', icon: '⛅', high: 22, low: 15 },
    { day: 'Wed', icon: '🌧️', high: 18, low: 13 },
    { day: 'Thu', icon: '🌧️', high: 17, low: 12 },
    { day: 'Fri', icon: '⛅', high: 20, low: 14 },
    { day: 'Sat', icon: '☀️', high: 23, low: 16 },
    { day: 'Sun', icon: '☀️', high: 25, low: 17 }
  ],
  hourlyData: [
    { time: '6AM', temp: 16 },
    { time: '9AM', temp: 19 },
    { time: '12PM', temp: 23 },
    { time: '3PM', temp: 24 },
    { time: '6PM', temp: 22 },
    { time: '9PM', temp: 19 },
    { time: '12AM', temp: 17 }
  ],
  insights: {
    serene: [
      { icon: '🧘', text: 'Perfect conditions for outdoor meditation' },
      { icon: '🌿', text: 'Great day for a nature walk' },
      { icon: '📖', text: 'Ideal reading weather by the window' }
    ],
    energetic: [
      { icon: '🏃', text: 'Excellent conditions for outdoor exercise' },
      { icon: '⚡', text: 'High energy day - tackle big projects' },
      { icon: '🎯', text: 'Peak productivity hours ahead' }
    ],
    cozy: [
      { icon: '☕', text: 'Perfect for hot beverages and comfort food' },
      { icon: '🎬', text: 'Movie marathon weather' },
      { icon: '🧶', text: 'Ideal for indoor hobbies' }
    ],
    dreamy: [
      { icon: '✨', text: 'Creative inspiration is in the air' },
      { icon: '🎨', text: 'Great day for artistic pursuits' },
      { icon: '💭', text: 'Let your mind wander freely' }
    ]
  }
};

// ========================================
// State
// ========================================

let currentMood = 'serene';
let currentView = 'week';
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
  visibility: document.getElementById('visibility'),
  uvIndex: document.getElementById('uvIndex'),
  sunrise: document.getElementById('sunrise'),
  quote: document.getElementById('quote'),
  quoteMood: document.getElementById('quoteMood'),
  sidebarQuote: document.getElementById('sidebarQuote'),
  forecastGrid: document.getElementById('forecastGrid'),
  hourlyChart: document.getElementById('hourlyChart'),
  insightsList: document.getElementById('insightsList'),
  moodBtns: document.querySelectorAll('.mood-btn'),
  toggleBtns: document.querySelectorAll('.toggle-btn')
};

// ========================================
// Weather Data Simulation
// ========================================

function simulateWeatherData() {
  const conditions = [
    { main: 'Clear', description: 'clear skies', temp: 23, humidity: 45, wind: 12, feels: 21, visibility: 10, uv: 6, sunrise: '6:42 AM' },
    { main: 'Clouds', description: 'scattered clouds', temp: 19, humidity: 62, wind: 18, feels: 17, visibility: 8, uv: 4, sunrise: '6:45 AM' },
    { main: 'Rain', description: 'light rain', temp: 15, humidity: 78, wind: 24, feels: 12, visibility: 5, uv: 2, sunrise: '6:48 AM' },
    { main: 'Drizzle', description: 'misty drizzle', temp: 17, humidity: 85, wind: 8, feels: 16, visibility: 6, uv: 3, sunrise: '6:50 AM' }
  ];

  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];

  return {
    temp: randomCondition.temp,
    condition: randomCondition.main,
    description: randomCondition.description,
    humidity: randomCondition.humidity,
    wind: randomCondition.wind,
    feelsLike: randomCondition.feels,
    visibility: randomCondition.visibility,
    uvIndex: randomCondition.uv,
    sunrise: randomCondition.sunrise
  };
}

// ========================================
// Geolocation
// ========================================

function getLocation() {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        weatherData = simulateWeatherData();
        updateWeatherDisplay(weatherData);
        reverseGeocode(position.coords.latitude, position.coords.longitude);
      },
      () => {
        elements.location.textContent = 'San Francisco, CA';
        weatherData = simulateWeatherData();
        updateWeatherDisplay(weatherData);
      }
    );
  } else {
    elements.location.textContent = 'San Francisco, CA';
    weatherData = simulateWeatherData();
    updateWeatherDisplay(weatherData);
  }
}

function reverseGeocode(lat, lon) {
  const cities = [
    'San Francisco, CA',
    'New York, NY',
    'Tokyo, Japan',
    'London, UK',
    'Paris, France',
    'Sydney, Australia'
  ];
  elements.location.textContent = cities[Math.floor(Math.random() * cities.length)];
}

// ========================================
// UI Updates
// ========================================

function updateWeatherDisplay(data) {
  if (!data) return;

  // Animate temperature
  animateValue(elements.tempValue, 0, data.temp, 1200);

  // Update condition
  fadeTransition(elements.condition, () => {
    elements.condition.textContent = capitalizeWords(data.description);
  });

  // Update all stats
  elements.humidity.textContent = `${data.humidity}%`;
  elements.wind.textContent = `${data.wind} km/h`;
  elements.feelsLike.textContent = `${data.feelsLike}°`;
  elements.visibility.textContent = `${data.visibility} km`;
  elements.uvIndex.textContent = data.uvIndex;
  elements.sunrise.textContent = data.sunrise;

  // Update weather state
  elements.weatherCard.dataset.weather = data.condition.toLowerCase();
  updateWeatherIcon(data.condition.toLowerCase());
}

function updateWeatherIcon(condition) {
  const iconSvg = elements.weatherIcon.querySelector('.icon-svg');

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
    sunCore.style.filter = `drop-shadow(0 0 25px ${config.coreColor}66)`;
  }

  if (sunRays) {
    sunRays.style.opacity = config.rayOpacity;
    sunRays.querySelectorAll('line').forEach(line => {
      line.style.stroke = config.coreColor;
    });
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

// ========================================
// Forecast Rendering
// ========================================

function renderForecast() {
  elements.forecastGrid.innerHTML = CONFIG.forecast.map((day, index) => `
    <div class="forecast-card glass ${day.isToday ? 'today' : ''}" style="animation-delay: ${0.4 + index * 0.08}s">
      <span class="forecast-day">${day.day}</span>
      <span class="forecast-icon">${day.icon}</span>
      <div class="forecast-temps">
        <span class="forecast-high">${day.high}°</span>
        <span class="forecast-low">${day.low}°</span>
      </div>
    </div>
  `).join('');

  // Staggered animation
  const cards = elements.forecastGrid.querySelectorAll('.forecast-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';

    setTimeout(() => {
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 400 + index * 80);
  });
}

// ========================================
// Hourly Chart
// ========================================

function renderHourlyChart() {
  const maxTemp = Math.max(...CONFIG.hourlyData.map(h => h.temp));
  const minTemp = Math.min(...CONFIG.hourlyData.map(h => h.temp));
  const range = maxTemp - minTemp || 1;

  elements.hourlyChart.innerHTML = CONFIG.hourlyData.map((hour, index) => {
    const heightPercent = ((hour.temp - minTemp) / range) * 100;
    const height = 40 + heightPercent * 0.6; // 40-100% height range

    return `
      <div class="chart-bar" style="animation-delay: ${0.5 + index * 0.1}s">
        <div class="bar-fill" style="height: ${height}%" data-temp="${hour.temp}°"></div>
        <span class="bar-time">${hour.time}</span>
      </div>
    `;
  }).join('');

  // Animate bars
  const bars = elements.hourlyChart.querySelectorAll('.chart-bar');
  bars.forEach((bar, index) => {
    const fill = bar.querySelector('.bar-fill');
    const targetHeight = fill.style.height;
    fill.style.height = '0%';

    setTimeout(() => {
      fill.style.height = targetHeight;
    }, 500 + index * 100);
  });
}

// ========================================
// Insights
// ========================================

function updateInsights() {
  const insights = CONFIG.insights[currentMood];

  elements.insightsList.innerHTML = insights.map((insight, index) => `
    <div class="insight-item" style="animation-delay: ${0.6 + index * 0.1}s">
      <span class="insight-icon">${insight.icon}</span>
      <p class="insight-text">${insight.text}</p>
    </div>
  `).join('');

  // Animate items
  const items = elements.insightsList.querySelectorAll('.insight-item');
  items.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-10px)';

    setTimeout(() => {
      item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, 600 + index * 100);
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
    btn.classList.toggle('active', btn.dataset.mood === mood);
  });

  // Update body class
  document.body.className = `mood-${mood}`;

  // Update dynamic content
  updateQuote();
  updateInsights();
  animateOrbsForMood(mood);
}

function animateOrbsForMood(mood) {
  const moodColors = {
    serene: '#7ec8e3',
    energetic: '#ffbe0b',
    cozy: '#f4845f',
    dreamy: '#c8b6ff'
  };

  const orb1 = document.querySelector('.orb-1');
  if (orb1) {
    orb1.style.background = `radial-gradient(circle, ${moodColors[mood]} 0%, transparent 70%)`;
  }
}

// ========================================
// View Toggle
// ========================================

function setView(view) {
  if (view === currentView) return;
  currentView = view;

  elements.toggleBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });

  // Could switch between week/hourly views here
  // For now, both are visible
}

// ========================================
// Animation Utilities
// ========================================

function animateValue(element, start, end, duration) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(start + (end - start) * eased);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

function fadeTransition(element, callback, duration = 250) {
  element.style.transition = `opacity ${duration}ms ease`;
  element.style.opacity = '0';

  setTimeout(() => {
    callback();
    element.style.opacity = '1';
  }, duration);
}

function capitalizeWords(str) {
  return str.replace(/\b\w/g, char => char.toUpperCase());
}

// ========================================
// Event Listeners
// ========================================

function initEventListeners() {
  // Mood buttons
  elements.moodBtns.forEach(btn => {
    btn.addEventListener('click', () => setMood(btn.dataset.mood));
  });

  // View toggle
  elements.toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => setView(btn.dataset.view));
  });

  // Quote refresh on click
  elements.sidebarQuote.addEventListener('click', updateQuote);

  // Desktop parallax - enhanced for larger screens
  document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const moveX = (clientX - centerX) / 40;
    const moveY = (clientY - centerY) / 40;

    document.querySelectorAll('.orb').forEach((orb, index) => {
      const factor = (index + 1) * 0.25;
      const delay = index * 0.02;
      orb.style.transition = `transform ${0.3 + delay}s ease-out`;
      orb.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
    });
  });

  // Keyboard navigation for mood
  document.addEventListener('keydown', (e) => {
    const moodKeys = { '1': 'serene', '2': 'energetic', '3': 'cozy', '4': 'dreamy' };
    if (moodKeys[e.key]) {
      setMood(moodKeys[e.key]);
    }
  });

  // Hover effects for forecast cards
  elements.forecastGrid.addEventListener('mouseover', (e) => {
    const card = e.target.closest('.forecast-card');
    if (card) {
      card.style.transform = 'translateY(-8px) scale(1.02)';
    }
  });

  elements.forecastGrid.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.forecast-card');
    if (card) {
      card.style.transform = '';
    }
  });
}

// ========================================
// Initialization
// ========================================

function init() {
  // Set initial mood
  document.body.className = `mood-${currentMood}`;

  // Get weather
  getLocation();

  // Render components
  renderForecast();
  renderHourlyChart();
  updateInsights();

  // Set up listeners
  initEventListeners();

  // Initial quote after delay
  setTimeout(updateQuote, 800);
}

// Start
document.addEventListener('DOMContentLoaded', init);
