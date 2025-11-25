// ==========================================
// TIDE MECHANICA — Interactive Dashboard
// ==========================================

// Utility: Update System Time
function updateSystemTime() {
    const now = new Date();
    const hours = String(now.getUTCHours()).padStart(2, '0');
    const minutes = String(now.getUTCMinutes()).padStart(2, '0');
    const seconds = String(now.getUTCSeconds()).padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds} UTC`;

    const timeElement = document.getElementById('systemTime');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// Utility: Update Log Date
function updateLogDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const dateString = `${day}.${month}.${year}`;

    const dateElement = document.getElementById('logDate');
    if (dateElement) {
        dateElement.textContent = dateString;
    }
}

// ==========================================
// TIDE MAP CANVAS
// ==========================================

function initTideMap() {
    const canvas = document.getElementById('tideCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;

    // Set canvas size
    function resizeCanvas() {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Tidal wave simulation
    let offset = 0;
    const points = 100;
    const amplitude = canvas.height * 0.15;
    const centerY = canvas.height * 0.5;

    function drawTideWave() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw multiple wave layers
        const layers = [
            { color: 'rgba(42, 136, 145, 0.3)', speed: 0.02, amp: amplitude },
            { color: 'rgba(61, 181, 194, 0.4)', speed: 0.015, amp: amplitude * 0.8 },
            { color: 'rgba(192, 255, 0, 0.2)', speed: 0.01, amp: amplitude * 0.6 }
        ];

        layers.forEach((layer, index) => {
            ctx.beginPath();
            ctx.moveTo(0, canvas.height);

            for (let i = 0; i <= points; i++) {
                const x = (canvas.width / points) * i;
                const wave1 = Math.sin((i * 0.05) + (offset * layer.speed)) * layer.amp;
                const wave2 = Math.sin((i * 0.03) + (offset * layer.speed * 0.5)) * (layer.amp * 0.5);
                const y = centerY + wave1 + wave2;

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }

            ctx.lineTo(canvas.width, canvas.height);
            ctx.lineTo(0, canvas.height);
            ctx.closePath();

            ctx.fillStyle = layer.color;
            ctx.fill();

            // Draw wave line
            ctx.beginPath();
            for (let i = 0; i <= points; i++) {
                const x = (canvas.width / points) * i;
                const wave1 = Math.sin((i * 0.05) + (offset * layer.speed)) * layer.amp;
                const wave2 = Math.sin((i * 0.03) + (offset * layer.speed * 0.5)) * (layer.amp * 0.5);
                const y = centerY + wave1 + wave2;

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.strokeStyle = layer.color.replace('0.', '0.6');
            ctx.lineWidth = 2;
            ctx.stroke();
        });

        // Draw center reference line
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(canvas.width, centerY);
        ctx.strokeStyle = 'rgba(192, 255, 0, 0.15)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        offset += 1;
        requestAnimationFrame(drawTideWave);
    }

    drawTideWave();

    // Animate current level readout
    animateValue('currentLevel', 1.84, 2.47, 2000);
}

// ==========================================
// SWELL GRAPH CANVAS
// ==========================================

function initSwellGraph() {
    const canvas = document.getElementById('swellCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;

    function resizeCanvas() {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Historical swell data visualization
    const dataPoints = 50;
    const data = [];

    // Generate random swell data
    for (let i = 0; i < dataPoints; i++) {
        data.push({
            height: 2.5 + Math.random() * 1.5,
            period: 7 + Math.random() * 3
        });
    }

    let animationProgress = 0;

    function drawSwellGraph() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const padding = 20;
        const graphWidth = canvas.width - (padding * 2);
        const graphHeight = canvas.height - (padding * 2);
        const stepX = graphWidth / (dataPoints - 1);

        // Animate graph reveal
        const visiblePoints = Math.floor(dataPoints * animationProgress);

        // Draw grid
        ctx.strokeStyle = 'rgba(58, 181, 194, 0.1)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 5; i++) {
            const y = padding + (graphHeight / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(canvas.width - padding, y);
            ctx.stroke();
        }

        // Draw swell height line
        ctx.beginPath();
        for (let i = 0; i < visiblePoints; i++) {
            const x = padding + (stepX * i);
            const normalizedHeight = (data[i].height - 2) / 2.5;
            const y = padding + graphHeight - (normalizedHeight * graphHeight);

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.strokeStyle = 'rgba(61, 181, 194, 0.8)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Fill area under curve
        if (visiblePoints > 0) {
            ctx.lineTo(padding + stepX * (visiblePoints - 1), canvas.height - padding);
            ctx.lineTo(padding, canvas.height - padding);
            ctx.closePath();

            const gradient = ctx.createLinearGradient(0, padding, 0, canvas.height - padding);
            gradient.addColorStop(0, 'rgba(192, 255, 0, 0.2)');
            gradient.addColorStop(1, 'rgba(42, 136, 145, 0.1)');
            ctx.fillStyle = gradient;
            ctx.fill();
        }

        // Draw data points
        ctx.fillStyle = 'rgba(192, 255, 0, 0.8)';
        for (let i = 0; i < visiblePoints; i++) {
            const x = padding + (stepX * i);
            const normalizedHeight = (data[i].height - 2) / 2.5;
            const y = padding + graphHeight - (normalizedHeight * graphHeight);

            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        if (animationProgress < 1) {
            animationProgress += 0.02;
            requestAnimationFrame(drawSwellGraph);
        }
    }

    drawSwellGraph();
}

// ==========================================
// CONTROL DIALS
// ==========================================

function initDials() {
    const dials = document.querySelectorAll('.dial');

    dials.forEach((dial, index) => {
        const value = parseInt(dial.getAttribute('data-value'));
        const fillCircle = dial.querySelector('.dial-fill');

        if (!fillCircle) return;

        const circumference = 314; // 2 * PI * 50
        const offset = circumference - (value / 100) * circumference;

        // Animate dial fill
        setTimeout(() => {
            fillCircle.style.strokeDashoffset = offset;
        }, 1000 + (index * 200));

        // Wobble on hover
        dial.addEventListener('mouseenter', function() {
            this.style.animation = 'dialWobble 0.4s ease';
        });

        dial.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
}

// Add wobble animation
const style = document.createElement('style');
style.textContent = `
    @keyframes dialWobble {
        0%, 100% { transform: scale(1.05) rotate(0deg); }
        25% { transform: scale(1.05) rotate(3deg); }
        75% { transform: scale(1.05) rotate(-3deg); }
    }
`;
document.head.appendChild(style);

// ==========================================
// ANOMALY TAPE DUPLICATION
// ==========================================

function initAnomalyTape() {
    const tapeTrack = document.querySelector('.tape-track');
    if (!tapeTrack) return;

    // Duplicate tape items for seamless loop
    const items = tapeTrack.innerHTML;
    tapeTrack.innerHTML = items + items;
}

// ==========================================
// UTILITY: ANIMATE NUMBER VALUES
// ==========================================

function animateValue(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const range = end - start;
    const startTime = performance.now();

    function updateValue(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = start + (range * easeOutQuart);

        element.textContent = current >= 0 ? `+${current.toFixed(2)}M` : `${current.toFixed(2)}M`;

        if (progress < 1) {
            requestAnimationFrame(updateValue);
        }
    }

    requestAnimationFrame(updateValue);
}

// ==========================================
// INITIALIZE ALL SYSTEMS
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Update time displays
    updateSystemTime();
    updateLogDate();
    setInterval(updateSystemTime, 1000);

    // Initialize interactive components
    initTideMap();
    initSwellGraph();
    initDials();
    initAnomalyTape();

    // Add random data updates
    setInterval(() => {
        const currentLevel = document.getElementById('currentLevel');
        if (currentLevel) {
            const currentValue = parseFloat(currentLevel.textContent);
            const newValue = currentValue + (Math.random() - 0.5) * 0.1;
            currentLevel.textContent = newValue >= 0 ? `+${newValue.toFixed(2)}M` : `${newValue.toFixed(2)}M`;
        }
    }, 5000);

    console.log('%c⚓ TIDE MECHANICA SYSTEMS ONLINE', 'color: #c0ff00; font-size: 16px; font-weight: bold;');
    console.log('%cNorth Sea Research Laboratory — Station NS-047', 'color: #3db5c2; font-size: 12px;');
});

// ==========================================
// CONTROL BUTTON INTERACTIONS
// ==========================================

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('control-btn')) {
        // Remove active class from siblings
        const siblings = e.target.parentElement.querySelectorAll('.control-btn');
        siblings.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        e.target.classList.add('active');
    }
});