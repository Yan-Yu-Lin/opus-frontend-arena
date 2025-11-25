// ========================================
// TIDE MECHANICA - Interactive Control System
// North Sea Research Lab Control Room
// ========================================

// ========================================
// CLOCK - Real-time UTC Display
// ========================================
function updateClock() {
    const now = new Date();
    const hours = String(now.getUTCHours()).padStart(2, '0');
    const minutes = String(now.getUTCMinutes()).padStart(2, '0');
    const seconds = String(now.getUTCSeconds()).padStart(2, '0');

    const timestampElement = document.getElementById('timestamp');
    if (timestampElement) {
        timestampElement.textContent = `${hours}:${minutes}:${seconds} UTC`;
    }
}

// Update clock every second
setInterval(updateClock, 1000);
updateClock();

// ========================================
// SWELL GRAPH - Live Wave Visualization
// ========================================
class SwellGraph {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.dataPoints = [];
        this.maxPoints = 50;
        this.animationFrame = null;

        // Generate initial data
        for (let i = 0; i < this.maxPoints; i++) {
            this.dataPoints.push(this.generateWaveHeight());
        }

        this.animate();
    }

    generateWaveHeight() {
        // Simulate wave heights between 2-6 meters with some randomness
        const base = 4.2;
        const variance = (Math.random() - 0.5) * 2;
        return Math.max(2, Math.min(6, base + variance));
    }

    updateData() {
        // Remove oldest point and add new one
        this.dataPoints.shift();
        this.dataPoints.push(this.generateWaveHeight());

        // Update display values
        const currentHeight = this.dataPoints[this.dataPoints.length - 1];
        document.getElementById('swellHeight').textContent = `${currentHeight.toFixed(1)}m`;

        // Update period (simulated)
        const period = 8.5 + (Math.random() - 0.5) * 0.5;
        document.getElementById('swellPeriod').textContent = `${period.toFixed(1)}s`;
    }

    draw() {
        const { canvas, ctx, dataPoints } = this;
        const width = canvas.width;
        const height = canvas.height;
        const padding = 20;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Background grid
        ctx.strokeStyle = 'rgba(13, 90, 95, 0.2)';
        ctx.lineWidth = 1;

        for (let i = 0; i < 5; i++) {
            const y = padding + (i * (height - 2 * padding) / 4);
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        }

        // Draw wave line
        ctx.strokeStyle = '#1cd4dd';
        ctx.lineWidth = 2;
        ctx.beginPath();

        dataPoints.forEach((point, index) => {
            const x = padding + (index / (this.maxPoints - 1)) * (width - 2 * padding);
            // Normalize height to canvas (2-6m range)
            const normalizedHeight = (point - 2) / 4;
            const y = height - padding - normalizedHeight * (height - 2 * padding);

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Draw glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#1cd4dd';
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Draw fill area
        const lastX = width - padding;
        const lastY = height - padding - ((dataPoints[dataPoints.length - 1] - 2) / 4) * (height - 2 * padding);
        ctx.lineTo(lastX, height - padding);
        ctx.lineTo(padding, height - padding);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, 'rgba(28, 212, 221, 0.3)');
        gradient.addColorStop(1, 'rgba(28, 212, 221, 0)');
        ctx.fillStyle = gradient;
        ctx.fill();
    }

    animate() {
        this.draw();
        this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    start() {
        // Update data every 2 seconds
        this.interval = setInterval(() => this.updateData(), 2000);
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
        }
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}

// Initialize swell graph
const swellGraph = new SwellGraph('swellCanvas');
swellGraph.start();

// ========================================
// CONTROL DIALS - Animated Gauges
// ========================================
function initializeDials() {
    const dials = document.querySelectorAll('.dial');

    dials.forEach(dial => {
        const value = parseInt(dial.getAttribute('data-value'));
        const needle = dial.querySelector('.dial-needle');

        if (needle) {
            // Convert value (0-100) to rotation angle (-130 to 130 degrees)
            const angle = -130 + (value / 100) * 260;

            // Animate needle to position
            setTimeout(() => {
                needle.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
            }, 100);
        }

        // Add wobble on hover
        dial.addEventListener('mouseenter', function() {
            const currentTransform = this.style.transform || '';
            this.style.transform = currentTransform + ' rotate(3deg)';
        });

        dial.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // Periodically update dial values
    setInterval(() => {
        dials.forEach(dial => {
            const currentValue = parseInt(dial.getAttribute('data-value'));
            // Random fluctuation ±5
            const newValue = Math.max(0, Math.min(100, currentValue + (Math.random() - 0.5) * 10));
            dial.setAttribute('data-value', Math.round(newValue));

            const needle = dial.querySelector('.dial-needle');
            if (needle) {
                const angle = -130 + (newValue / 100) * 260;
                needle.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
            }
        });
    }, 5000);
}

initializeDials();

// ========================================
// TELEMETRY STREAM - Auto-scrolling Data
// ========================================
class TelemetryStream {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
        if (!this.element) return;

        this.messages = [
            'TX > BUOY_A12: DEPTH=34.2m TEMP=8.1C PRESS=1013hPa',
            'TX > BUOY_B08: DEPTH=28.7m TEMP=8.4C PRESS=1013hPa',
            'SYS > Sensor array: nominal operation',
            'TX > MAINLAND: Data packet transmitted [OK]',
            'SYS > Memory usage: 67% | CPU: 34%',
            'TX > BUOY_C15: DEPTH=31.5m TEMP=8.2C PRESS=1012hPa',
            'SYS > Network latency: 23ms',
            'TX > SATELLITE: Uplink established [OK]',
            'SYS > Power consumption: 3.2kW',
            'TX > BUOY_A12: Current speed: 2.1kts Direction: NW',
        ];

        this.alertMessages = [
            'ALT > SECTOR_7N: Anomaly threshold exceeded',
            'ALT > PRESSURE: Rapid descent detected',
            'ALT > WIND: Speed threshold exceeded - 45kts',
            'ALT > BUOY_A12: Communication timeout',
        ];

        this.startStream();
    }

    addMessage(isAlert = false) {
        const messagePool = isAlert ? this.alertMessages : this.messages;
        const message = messagePool[Math.floor(Math.random() * messagePool.length)];

        const line = document.createElement('div');
        line.className = isAlert ? 'stream-line alert-line' : 'stream-line';
        line.textContent = message;

        this.element.appendChild(line);

        // Remove old messages to prevent overflow
        while (this.element.children.length > 8) {
            this.element.removeChild(this.element.firstChild);
        }

        // Auto-scroll to bottom
        this.element.scrollTop = this.element.scrollHeight;
    }

    startStream() {
        // Add new message every 3-7 seconds
        const scheduleNext = () => {
            const delay = 3000 + Math.random() * 4000;
            const isAlert = Math.random() < 0.2; // 20% chance of alert

            setTimeout(() => {
                this.addMessage(isAlert);
                scheduleNext();
            }, delay);
        };

        scheduleNext();
    }
}

const telemetryStream = new TelemetryStream('telemetryStream');

// ========================================
// MODULE CONTROLS - Interactive Toggles
// ========================================
function initializeControls() {
    // Toggle buttons for tide map
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentElement.querySelectorAll('.toggle-btn').forEach(b => {
                b.classList.remove('active');
            });
            // Add active class to clicked button
            this.classList.add('active');
        });
    });

    // Log filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentElement.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('active');
            });
            // Add active class to clicked button
            this.classList.add('active');

            // Filter log entries (basic implementation)
            const filter = this.textContent.toLowerCase();
            const logEntries = document.querySelectorAll('.log-entry');

            logEntries.forEach(entry => {
                if (filter === 'all') {
                    entry.style.display = 'grid';
                } else if (filter === 'alerts' && entry.classList.contains('alert')) {
                    entry.style.display = 'grid';
                } else if (filter === 'alerts') {
                    entry.style.display = 'none';
                }
            });
        });
    });
}

initializeControls();

// ========================================
// DYNAMIC LOG UPDATES
// ========================================
class StationLog {
    constructor() {
        this.logEntries = document.querySelector('.log-entries');
        if (!this.logEntries) return;

        this.messages = [
            { type: 'normal', text: 'Routine sensor calibration completed' },
            { type: 'normal', text: 'Data transmission to mainland - successful' },
            { type: 'normal', text: 'Buoy telemetry restored' },
            { type: 'normal', text: 'System diagnostics: all nominal' },
            { type: 'alert', text: 'Wind speed exceeded threshold - 45 kts' },
            { type: 'alert', text: 'Pressure drop rate elevated' },
            { type: 'alert', text: 'Communication delay detected' },
        ];

        this.startLogging();
    }

    addLogEntry(message, isAlert = false) {
        const now = new Date();
        const hours = String(now.getUTCHours()).padStart(2, '0');
        const minutes = String(now.getUTCMinutes()).padStart(2, '0');

        const entry = document.createElement('div');
        entry.className = isAlert ? 'log-entry alert' : 'log-entry';

        entry.innerHTML = `
            <span class="log-time">${hours}:${minutes}</span>
            <span class="log-icon">${isAlert ? '⚠' : '●'}</span>
            <span class="log-text">${message}</span>
        `;

        // Insert at the top
        this.logEntries.insertBefore(entry, this.logEntries.firstChild);

        // Remove old entries to prevent overflow
        while (this.logEntries.children.length > 10) {
            this.logEntries.removeChild(this.logEntries.lastChild);
        }
    }

    startLogging() {
        // Add new log entry every 20-40 seconds
        const scheduleNext = () => {
            const delay = 20000 + Math.random() * 20000;

            setTimeout(() => {
                const messageObj = this.messages[Math.floor(Math.random() * this.messages.length)];
                this.addLogEntry(messageObj.text, messageObj.type === 'alert');
                scheduleNext();
            }, delay);
        };

        scheduleNext();
    }
}

const stationLog = new StationLog();

// ========================================
// ANOMALY UPDATES
// ========================================
function updateAnomalyTimestamps() {
    const timestamps = document.querySelectorAll('.anomaly-timestamp');
    const now = new Date();

    timestamps.forEach((timestamp, index) => {
        // Simulate different time offsets
        const offset = (index + 1) * 5 * 60 * 1000; // 5, 10, 15 minutes ago
        const time = new Date(now - offset);

        const hours = String(time.getUTCHours()).padStart(2, '0');
        const minutes = String(time.getUTCMinutes()).padStart(2, '0');
        const seconds = String(time.getUTCSeconds()).padStart(2, '0');

        timestamp.textContent = `${hours}:${minutes}:${seconds} UTC`;
    });
}

updateAnomalyTimestamps();
setInterval(updateAnomalyTimestamps, 60000); // Update every minute

// ========================================
// TIDAL MAP ANIMATIONS
// ========================================
function animateTidalZones() {
    // The CSS animations handle most of this, but we can add
    // additional interactivity here if needed

    const monitoringPoints = document.querySelectorAll('.monitoring-points .point');

    // Randomly activate different monitoring points
    setInterval(() => {
        monitoringPoints.forEach(point => {
            point.classList.remove('active');
        });

        const randomPoint = monitoringPoints[Math.floor(Math.random() * monitoringPoints.length)];
        randomPoint.classList.add('active');
    }, 8000);
}

animateTidalZones();

// ========================================
// MODULE HOVER EFFECTS
// ========================================
function initializeModuleEffects() {
    const modules = document.querySelectorAll('.module');

    modules.forEach(module => {
        module.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        module.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

initializeModuleEffects();

// ========================================
// KEYBOARD SHORTCUTS (Optional Enhancement)
// ========================================
document.addEventListener('keydown', function(e) {
    // Press 'R' to refresh telemetry
    if (e.key === 'r' || e.key === 'R') {
        telemetryStream.addMessage(false);
    }

    // Press 'A' to add alert
    if (e.key === 'a' || e.key === 'A') {
        telemetryStream.addMessage(true);
    }
});

// ========================================
// PERFORMANCE MONITORING
// ========================================
console.log('%c⚓ TIDE MECHANICA CONTROL SYSTEM ONLINE', 'color: #c6ff00; font-size: 14px; font-weight: bold;');
console.log('%cNorth Sea Research Station | Systems Nominal', 'color: #1cd4dd; font-size: 11px;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #0d5a5f;');

// Log system initialization
console.log('✓ Clock system initialized');
console.log('✓ Swell monitoring active');
console.log('✓ Sensor dials calibrated');
console.log('✓ Telemetry stream connected');
console.log('✓ Station log active');
console.log('✓ Anomaly tracker online');

// ========================================
// CLEANUP ON PAGE UNLOAD
// ========================================
window.addEventListener('beforeunload', function() {
    if (swellGraph) {
        swellGraph.stop();
    }
});
