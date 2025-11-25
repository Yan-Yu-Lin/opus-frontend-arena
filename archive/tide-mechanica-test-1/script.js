// ============================================
// TIDE MECHANICA - North Sea Research Lab
// Interactive Control System
// ============================================

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initializeStation();
    initializeControls();
    initializeWaveGraph();
    initializeDataStream();
});

// ============================================
// Station Time & Status Updates
// ============================================

function initializeStation() {
    updateStationTime();
    setInterval(updateStationTime, 1000);

    // Simulate tidal phase changes
    setInterval(updateTidalPhase, 30000);

    // Simulate swell height fluctuations
    setInterval(updateSwellHeight, 5000);
}

function updateStationTime() {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0];
    const timeElement = document.getElementById('stationTime');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

function updateTidalPhase() {
    const phases = ['FLOOD', 'EBB', 'SLACK HIGH', 'SLACK LOW'];
    const phaseElement = document.getElementById('tidalPhase');
    if (phaseElement) {
        const currentIndex = phases.indexOf(phaseElement.textContent);
        const nextIndex = (currentIndex + 1) % phases.length;
        phaseElement.textContent = phases[nextIndex];

        // Add flash effect
        phaseElement.style.animation = 'none';
        setTimeout(() => {
            phaseElement.style.animation = 'flash 0.5s ease';
        }, 10);
    }
}

function updateSwellHeight() {
    const swellElement = document.getElementById('swellHeight');
    if (swellElement) {
        const currentHeight = parseFloat(swellElement.textContent);
        const variation = (Math.random() - 0.5) * 0.4;
        const newHeight = Math.max(2.0, Math.min(5.0, currentHeight + variation));
        swellElement.textContent = newHeight.toFixed(1) + 'M';
    }
}

// ============================================
// Interactive Controls
// ============================================

function initializeControls() {
    // Toggle buttons
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const parent = this.parentElement;
            parent.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const parent = this.parentElement;
            parent.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter log entries
            filterLogEntries(this.textContent);
        });
    });

    // Switch toggles
    const switches = document.querySelectorAll('.switch-toggle');
    switches.forEach(switchBtn => {
        switchBtn.addEventListener('click', function() {
            this.classList.toggle('active');

            // Add haptic feedback effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });

    // Dial controls
    const dials = document.querySelectorAll('.dial-inner');
    dials.forEach(dial => {
        let isDragging = false;
        let startAngle = 0;
        let currentRotation = 45;

        dial.addEventListener('mousedown', (e) => {
            isDragging = true;
            const rect = dial.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            const rect = dial.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
            const deltaAngle = (angle - startAngle) * (180 / Math.PI);

            currentRotation += deltaAngle;
            currentRotation = Math.max(-135, Math.min(135, currentRotation));

            dial.style.transform = `rotate(${currentRotation}deg)`;

            // Update value display
            const percentage = Math.round(((currentRotation + 135) / 270) * 100);
            const valueDisplay = dial.closest('.control-dial').querySelector('.dial-value');
            if (valueDisplay) {
                valueDisplay.textContent = percentage + '%';
            }

            startAngle = angle;
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    });

    // Anomaly action buttons
    const anomalyButtons = document.querySelectorAll('.anomaly-action');
    anomalyButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const anomalyItem = this.closest('.anomaly-item');
            const anomalyId = anomalyItem.querySelector('.anomaly-id').textContent;

            // Add visual feedback
            this.textContent = 'INVESTIGATING...';
            this.style.opacity = '0.6';

            setTimeout(() => {
                this.textContent = 'INVESTIGATE';
                this.style.opacity = '1';
                console.log(`Investigating anomaly: ${anomalyId}`);
            }, 2000);
        });
    });

    // Tidal markers
    const tidalMarkers = document.querySelectorAll('.tidal-marker');
    tidalMarkers.forEach(marker => {
        marker.addEventListener('click', function() {
            // Remove active from all markers
            tidalMarkers.forEach(m => m.classList.remove('active'));
            // Add active to clicked marker
            this.classList.add('active');
        });
    });
}

function filterLogEntries(filter) {
    const logEntries = document.querySelectorAll('.log-entry');

    logEntries.forEach(entry => {
        if (filter === 'ALL') {
            entry.style.display = 'grid';
        } else if (filter === 'ALERTS') {
            if (entry.classList.contains('alert')) {
                entry.style.display = 'grid';
            } else {
                entry.style.display = 'none';
            }
        }
    });
}

// ============================================
// Wave Graph Animation
// ============================================

function initializeWaveGraph() {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    let offset = 0;

    function drawWave() {
        ctx.clearRect(0, 0, width, height);

        // Draw grid
        ctx.strokeStyle = 'rgba(208, 255, 0, 0.1)';
        ctx.lineWidth = 0.5;

        for (let x = 0; x < width; x += 20) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }

        for (let y = 0; y < height; y += 20) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Draw wave
        ctx.strokeStyle = '#d0ff00';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x++) {
            const y = height / 2 +
                     Math.sin((x + offset) * 0.02) * 15 +
                     Math.sin((x + offset) * 0.05) * 8 +
                     Math.sin((x + offset) * 0.08) * 5;

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.stroke();

        // Add glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#d0ff00';
        ctx.stroke();
        ctx.shadowBlur = 0;

        offset += 2;
        requestAnimationFrame(drawWave);
    }

    drawWave();
}

// ============================================
// Data Stream Simulation
// ============================================

function initializeDataStream() {
    const streamLine = document.getElementById('streamLine');
    if (!streamLine) return;

    const dataTypes = [
        'SENSOR_ARRAY_01',
        'BUOY_TELEMETRY_03',
        'PRESSURE_GAUGE_07',
        'TEMP_PROBE_12',
        'CURRENT_METER_05',
        'DEPTH_SOUNDER_04'
    ];

    const statusCodes = ['OK', 'OK', 'OK', 'WARN', 'OK', 'OK', 'OK', 'ERR'];

    function generateDataLine() {
        const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
        const dataType = dataTypes[Math.floor(Math.random() * dataTypes.length)];
        const status = statusCodes[Math.floor(Math.random() * statusCodes.length)];
        const value = (Math.random() * 100).toFixed(2);
        const unit = ['M', 'KPA', 'C', 'M/S'][Math.floor(Math.random() * 4)];

        const line = `[${timestamp}] ${dataType} | STATUS: ${status} | VAL: ${value}${unit}\n`;

        streamLine.textContent += line;

        // Keep only last 15 lines
        const lines = streamLine.textContent.split('\n');
        if (lines.length > 15) {
            streamLine.textContent = lines.slice(-15).join('\n');
        }

        // Auto-scroll
        streamLine.scrollTop = streamLine.scrollHeight;
    }

    // Generate initial data
    for (let i = 0; i < 10; i++) {
        generateDataLine();
    }

    // Continue generating data
    setInterval(generateDataLine, 2000);
}

// ============================================
// CSS Animation Helpers
// ============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes flash {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.3; }
    }
`;
document.head.appendChild(style);

// ============================================
// Easter Egg: Konami Code
// ============================================

let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1, konamiCode.length - konamiPattern.length);

    if (konamiCode.join('').includes(konamiPattern.join(''))) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    const body = document.body;
    body.style.animation = 'rainbow 2s ease-in-out';

    setTimeout(() => {
        body.style.animation = '';
    }, 2000);

    console.log('🌊 TIDE MECHANICA SYSTEMS OPTIMIZED 🌊');
}

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// ============================================
// Performance Monitoring
// ============================================

if (performance && performance.mark) {
    performance.mark('tide-mechanica-loaded');

    window.addEventListener('load', () => {
        performance.mark('tide-mechanica-interactive');

        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('TIDE MECHANICA Performance Metrics:');
        console.log(`Load Time: ${perfData.loadEventEnd - perfData.loadEventStart}ms`);
        console.log(`DOM Content Loaded: ${perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart}ms`);
    });
}
