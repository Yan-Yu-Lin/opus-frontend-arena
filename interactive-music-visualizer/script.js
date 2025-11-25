/**
 * NEBULA Audio Visualizer
 * A cosmic particle-based audio visualization system
 */

class NebulaVisualizer {
    constructor() {
        this.canvas = document.getElementById('visualizer');
        this.ctx = this.canvas.getContext('2d');

        // Audio context and nodes
        this.audioContext = null;
        this.analyser = null;
        this.microphone = null;
        this.demoOscillators = [];

        // State
        this.isActive = false;
        this.isDemoMode = false;
        this.currentMode = 'nebula';

        // Settings
        this.sensitivity = 1.0;
        this.particleCount = 500;
        this.chaos = 0.5;

        // Particles
        this.particles = [];

        // Audio data
        this.frequencyData = null;
        this.timeDomainData = null;
        this.smoothedFrequencies = new Array(64).fill(0);

        // Animation
        this.animationId = null;
        this.lastTime = 0;
        this.frameCount = 0;
        this.fps = 60;

        // Demo mode audio simulation
        this.demoPhase = 0;
        this.demoBeatPhase = 0;

        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.setupControls();
        this.createFrequencyBars();
        this.initParticles();

        // Start render loop (but not audio)
        this.render();
    }

    resize() {
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = window.innerWidth * dpr;
        this.canvas.height = window.innerHeight * dpr;
        this.canvas.style.width = window.innerWidth + 'px';
        this.canvas.style.height = window.innerHeight + 'px';
        this.ctx.scale(dpr, dpr);

        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.centerX = this.width / 2;
        this.centerY = this.height / 2;
    }

    setupControls() {
        // Start/Stop button
        const startBtn = document.getElementById('startBtn');
        startBtn.addEventListener('click', () => this.toggle());

        // Mode toggle (mic/demo)
        const modeBtn = document.getElementById('modeBtn');
        modeBtn.addEventListener('click', () => this.toggleMode());

        // Sensitivity slider
        const sensitivitySlider = document.getElementById('sensitivity');
        const sensitivityValue = document.getElementById('sensitivityValue');
        sensitivitySlider.addEventListener('input', (e) => {
            this.sensitivity = parseFloat(e.target.value);
            sensitivityValue.textContent = this.sensitivity.toFixed(1) + 'x';
        });

        // Density slider
        const densitySlider = document.getElementById('density');
        const densityValue = document.getElementById('densityValue');
        densitySlider.addEventListener('input', (e) => {
            this.particleCount = parseInt(e.target.value);
            densityValue.textContent = this.particleCount;
            this.initParticles();
        });

        // Chaos slider
        const chaosSlider = document.getElementById('chaos');
        const chaosValue = document.getElementById('chaosValue');
        chaosSlider.addEventListener('input', (e) => {
            this.chaos = parseInt(e.target.value) / 100;
            chaosValue.textContent = e.target.value + '%';
        });

        // Visualization mode buttons
        const modeButtons = document.querySelectorAll('.mode-btn');
        modeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                modeButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentMode = btn.dataset.mode;
            });
        });
    }

    createFrequencyBars() {
        const container = document.getElementById('freqBars');
        for (let i = 0; i < 32; i++) {
            const bar = document.createElement('div');
            bar.className = 'freq-bar';
            bar.style.height = '2px';
            container.appendChild(bar);
        }
    }

    initParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(this.createParticle());
        }
    }

    createParticle() {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * Math.min(this.width, this.height) * 0.4;

        return {
            x: this.centerX + Math.cos(angle) * radius,
            y: this.centerY + Math.sin(angle) * radius,
            baseX: this.centerX + Math.cos(angle) * radius,
            baseY: this.centerY + Math.sin(angle) * radius,
            vx: 0,
            vy: 0,
            size: Math.random() * 3 + 1,
            baseSize: Math.random() * 3 + 1,
            hue: Math.random() * 60 + 160, // Cyan to purple range
            saturation: 80 + Math.random() * 20,
            lightness: 50 + Math.random() * 20,
            alpha: 0.3 + Math.random() * 0.5,
            angle: angle,
            radius: radius,
            speed: 0.0005 + Math.random() * 0.001,
            frequencyBand: Math.floor(Math.random() * 8),
            trail: []
        };
    }

    async toggle() {
        if (this.isActive) {
            this.stop();
        } else {
            await this.start();
        }
    }

    async start() {
        try {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                this.analyser = this.audioContext.createAnalyser();
                this.analyser.fftSize = 256;
                this.analyser.smoothingTimeConstant = 0.8;

                this.frequencyData = new Uint8Array(this.analyser.frequencyBinCount);
                this.timeDomainData = new Uint8Array(this.analyser.fftSize);
            }

            if (this.audioContext.state === 'suspended') {
                await this.audioContext.resume();
            }

            if (this.isDemoMode) {
                this.startDemoAudio();
            } else {
                await this.startMicrophone();
            }

            this.isActive = true;
            document.body.classList.add('active');
            document.getElementById('startBtn').classList.add('active');
            this.updateStatus('ACTIVE');

        } catch (error) {
            console.error('Error starting visualizer:', error);
            // Fall back to demo mode
            this.isDemoMode = true;
            document.body.classList.add('demo-mode');
            this.startDemoAudio();
            this.isActive = true;
            document.body.classList.add('active');
            document.getElementById('startBtn').classList.add('active');
            this.updateStatus('DEMO');
        }
    }

    async startMicrophone() {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.microphone = this.audioContext.createMediaStreamSource(stream);
        this.microphone.connect(this.analyser);
    }

    startDemoAudio() {
        // Create demo oscillators for simulated audio
        this.stopDemoAudio();

        const frequencies = [60, 120, 240, 480, 960, 1920];
        const gains = [0.3, 0.2, 0.15, 0.1, 0.08, 0.05];

        frequencies.forEach((freq, i) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();

            osc.frequency.value = freq;
            osc.type = ['sine', 'triangle', 'sawtooth'][i % 3];
            gain.gain.value = 0;

            osc.connect(gain);
            gain.connect(this.analyser);
            osc.start();

            this.demoOscillators.push({ osc, gain, baseGain: gains[i] });
        });
    }

    stopDemoAudio() {
        this.demoOscillators.forEach(({ osc, gain }) => {
            try {
                osc.stop();
                osc.disconnect();
                gain.disconnect();
            } catch (e) {}
        });
        this.demoOscillators = [];
    }

    stop() {
        this.isActive = false;
        document.body.classList.remove('active');
        document.getElementById('startBtn').classList.remove('active');
        this.updateStatus('STANDBY');

        if (this.microphone) {
            this.microphone.disconnect();
            this.microphone = null;
        }

        this.stopDemoAudio();
    }

    toggleMode() {
        this.isDemoMode = !this.isDemoMode;
        document.body.classList.toggle('demo-mode', this.isDemoMode);

        if (this.isActive) {
            this.stop();
            this.start();
        }
    }

    updateStatus(text) {
        document.querySelector('.status-text').textContent = text;
    }

    updateDemoAudio(time) {
        if (!this.isDemoMode || this.demoOscillators.length === 0) return;

        this.demoPhase += 0.02;
        this.demoBeatPhase += 0.05;

        // Create rhythmic patterns
        const beat = Math.pow(Math.sin(this.demoBeatPhase), 4);
        const subBeat = Math.pow(Math.sin(this.demoBeatPhase * 2), 8);
        const ambient = (Math.sin(this.demoPhase * 0.3) + 1) * 0.5;

        this.demoOscillators.forEach(({ gain, baseGain }, i) => {
            let targetGain = baseGain * ambient;

            if (i === 0) { // Bass
                targetGain *= 0.5 + beat * 1.5;
            } else if (i === 1) { // Sub-bass
                targetGain *= 0.3 + subBeat * 1.2;
            } else {
                targetGain *= 0.5 + Math.sin(this.demoPhase * (i + 1) * 0.5) * 0.5;
            }

            gain.gain.setTargetAtTime(targetGain, this.audioContext.currentTime, 0.1);
        });
    }

    getAudioData() {
        if (!this.analyser) return;

        this.analyser.getByteFrequencyData(this.frequencyData);
        this.analyser.getByteTimeDomainData(this.timeDomainData);

        // Smooth frequency data
        const binCount = this.frequencyData.length;
        const bandsPerGroup = Math.floor(binCount / 8);

        for (let i = 0; i < 8; i++) {
            let sum = 0;
            for (let j = 0; j < bandsPerGroup; j++) {
                sum += this.frequencyData[i * bandsPerGroup + j];
            }
            const avg = sum / bandsPerGroup / 255 * this.sensitivity;
            this.smoothedFrequencies[i] = this.smoothedFrequencies[i] * 0.7 + avg * 0.3;
        }
    }

    updateFrequencyDisplay() {
        const bars = document.querySelectorAll('.freq-bar');
        const binCount = this.frequencyData ? this.frequencyData.length : 32;
        const binsPerBar = Math.floor(binCount / bars.length);

        bars.forEach((bar, i) => {
            let value = 0;
            if (this.frequencyData && this.isActive) {
                for (let j = 0; j < binsPerBar; j++) {
                    value += this.frequencyData[i * binsPerBar + j];
                }
                value = (value / binsPerBar / 255) * this.sensitivity;
            }
            bar.style.height = Math.max(2, value * 40) + 'px';
        });
    }

    updateLevelMeter() {
        if (!this.timeDomainData || !this.isActive) {
            document.getElementById('levelFill').style.width = '0%';
            document.getElementById('levelDb').textContent = '-60 dB';
            return;
        }

        let sum = 0;
        for (let i = 0; i < this.timeDomainData.length; i++) {
            const val = (this.timeDomainData[i] - 128) / 128;
            sum += val * val;
        }
        const rms = Math.sqrt(sum / this.timeDomainData.length);
        const db = 20 * Math.log10(Math.max(rms, 0.0001));
        const normalized = Math.max(0, Math.min(100, (db + 60) / 60 * 100));

        document.getElementById('levelFill').style.width = normalized + '%';
        document.getElementById('levelDb').textContent = Math.round(db) + ' dB';
    }

    updateParticles(deltaTime) {
        const time = performance.now() * 0.001;

        this.particles.forEach(p => {
            // Get frequency influence for this particle
            const freq = this.smoothedFrequencies[p.frequencyBand] || 0;
            const freqInfluence = freq * this.sensitivity;

            if (this.currentMode === 'nebula') {
                this.updateNebulaParticle(p, time, freqInfluence, deltaTime);
            } else if (this.currentMode === 'aurora') {
                this.updateAuroraParticle(p, time, freqInfluence, deltaTime);
            } else if (this.currentMode === 'pulse') {
                this.updatePulseParticle(p, time, freqInfluence, deltaTime);
            }

            // Update trail
            if (this.isActive && freqInfluence > 0.1) {
                p.trail.unshift({ x: p.x, y: p.y, alpha: p.alpha });
                if (p.trail.length > 10) p.trail.pop();
            } else {
                if (p.trail.length > 0) p.trail.pop();
            }
        });
    }

    updateNebulaParticle(p, time, freqInfluence, deltaTime) {
        // Orbital motion with frequency-based radius expansion
        p.angle += p.speed * (1 + freqInfluence * 2);

        const radiusExpansion = freqInfluence * 150 * this.chaos;
        const targetRadius = p.radius + radiusExpansion;

        // Add turbulence
        const turbulence = this.chaos * freqInfluence;
        const noiseX = Math.sin(time * 2 + p.angle * 3) * turbulence * 50;
        const noiseY = Math.cos(time * 1.5 + p.angle * 2) * turbulence * 50;

        const targetX = this.centerX + Math.cos(p.angle) * targetRadius + noiseX;
        const targetY = this.centerY + Math.sin(p.angle) * targetRadius + noiseY;

        // Smooth movement
        p.x += (targetX - p.x) * 0.08;
        p.y += (targetY - p.y) * 0.08;

        // Update visual properties
        p.size = p.baseSize * (1 + freqInfluence * 3);
        p.alpha = 0.3 + freqInfluence * 0.7;

        // Color shift based on frequency
        p.hue = 160 + freqInfluence * 100 + p.frequencyBand * 15;
        p.lightness = 50 + freqInfluence * 30;
    }

    updateAuroraParticle(p, time, freqInfluence, deltaTime) {
        // Flowing wave motion
        const waveOffset = p.baseY / this.height * Math.PI * 4;
        const wave = Math.sin(time + waveOffset) * 100 * (1 + freqInfluence);

        p.x += (p.baseX + wave - p.x) * 0.05;

        // Vertical oscillation
        const verticalWave = Math.cos(time * 0.5 + p.baseX / this.width * Math.PI * 2) * 30;
        p.y += (p.baseY + verticalWave * freqInfluence - p.y) * 0.05;

        // Aurora color shift (green to pink)
        p.hue = 120 + Math.sin(time * 0.3 + p.baseX / this.width * Math.PI) * 60;
        p.saturation = 70 + freqInfluence * 30;
        p.lightness = 50 + freqInfluence * 30;
        p.alpha = 0.2 + freqInfluence * 0.6;
        p.size = p.baseSize * (1 + freqInfluence * 2);
    }

    updatePulseParticle(p, time, freqInfluence, deltaTime) {
        // Radial pulse from center
        const distFromCenter = Math.sqrt(
            Math.pow(p.baseX - this.centerX, 2) +
            Math.pow(p.baseY - this.centerY, 2)
        );

        const pulsePhase = time * 3 - distFromCenter * 0.005;
        const pulse = Math.pow(Math.max(0, Math.sin(pulsePhase)), 2);

        // Expand outward on beat
        const expansion = pulse * freqInfluence * 100;
        const angle = Math.atan2(p.baseY - this.centerY, p.baseX - this.centerX);

        const targetX = p.baseX + Math.cos(angle) * expansion;
        const targetY = p.baseY + Math.sin(angle) * expansion;

        p.x += (targetX - p.x) * 0.15;
        p.y += (targetY - p.y) * 0.15;

        // Pulsing size and brightness
        p.size = p.baseSize * (1 + pulse * freqInfluence * 4);
        p.alpha = 0.2 + pulse * freqInfluence * 0.8;

        // Color cycling
        p.hue = (time * 30 + distFromCenter * 0.3) % 360;
        p.lightness = 50 + pulse * freqInfluence * 30;
    }

    drawParticles() {
        // Create gradient background
        const gradient = this.ctx.createRadialGradient(
            this.centerX, this.centerY, 0,
            this.centerX, this.centerY, Math.max(this.width, this.height) * 0.7
        );
        gradient.addColorStop(0, 'rgba(26, 10, 46, 0.95)');
        gradient.addColorStop(0.5, 'rgba(10, 10, 26, 0.98)');
        gradient.addColorStop(1, 'rgba(3, 3, 8, 1)');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Draw connecting lines between nearby particles
        if (this.isActive) {
            this.drawConnections();
        }

        // Draw particles
        this.particles.forEach(p => {
            // Draw trail
            p.trail.forEach((t, i) => {
                const trailAlpha = t.alpha * (1 - i / p.trail.length) * 0.3;
                const trailSize = p.size * (1 - i / p.trail.length);

                this.ctx.beginPath();
                this.ctx.arc(t.x, t.y, trailSize, 0, Math.PI * 2);
                this.ctx.fillStyle = `hsla(${p.hue}, ${p.saturation}%, ${p.lightness}%, ${trailAlpha})`;
                this.ctx.fill();
            });

            // Draw main particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            // Glow effect
            const glowGradient = this.ctx.createRadialGradient(
                p.x, p.y, 0,
                p.x, p.y, p.size * 3
            );
            glowGradient.addColorStop(0, `hsla(${p.hue}, ${p.saturation}%, ${p.lightness}%, ${p.alpha})`);
            glowGradient.addColorStop(0.5, `hsla(${p.hue}, ${p.saturation}%, ${p.lightness}%, ${p.alpha * 0.3})`);
            glowGradient.addColorStop(1, `hsla(${p.hue}, ${p.saturation}%, ${p.lightness}%, 0)`);

            this.ctx.fillStyle = glowGradient;
            this.ctx.fill();

            // Core
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
            this.ctx.fillStyle = `hsla(${p.hue}, ${p.saturation}%, ${Math.min(90, p.lightness + 30)}%, ${p.alpha})`;
            this.ctx.fill();
        });
    }

    drawConnections() {
        const maxDist = 80;

        for (let i = 0; i < this.particles.length; i++) {
            const p1 = this.particles[i];
            if (p1.alpha < 0.3) continue;

            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                if (p2.alpha < 0.3) continue;

                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    const alpha = (1 - dist / maxDist) * Math.min(p1.alpha, p2.alpha) * 0.2;

                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `hsla(${(p1.hue + p2.hue) / 2}, 80%, 60%, ${alpha})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            }
        }
    }

    updateFPS(timestamp) {
        this.frameCount++;
        if (timestamp - this.lastTime >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastTime = timestamp;
            document.getElementById('fps').textContent = this.fps;
        }
    }

    render(timestamp = 0) {
        const deltaTime = timestamp - (this.lastRenderTime || timestamp);
        this.lastRenderTime = timestamp;

        // Update demo audio if active
        if (this.isActive && this.isDemoMode) {
            this.updateDemoAudio(timestamp);
        }

        // Get audio data
        if (this.isActive) {
            this.getAudioData();
        }

        // Update particles
        this.updateParticles(deltaTime);

        // Draw
        this.drawParticles();

        // Update UI
        this.updateFrequencyDisplay();
        this.updateLevelMeter();
        this.updateFPS(timestamp);

        // Continue loop
        this.animationId = requestAnimationFrame((t) => this.render(t));
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    const visualizer = new NebulaVisualizer();
});
