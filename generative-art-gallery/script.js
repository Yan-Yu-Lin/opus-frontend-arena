/**
 * Digital Atelier - Generative Art Gallery
 * A collection of procedural art algorithms
 */

// ============================================
// PERLIN NOISE IMPLEMENTATION
// ============================================

class PerlinNoise {
    constructor() {
        this.permutation = this.generatePermutation();
    }

    generatePermutation() {
        const perm = [];
        for (let i = 0; i < 256; i++) perm[i] = i;
        for (let i = 255; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [perm[i], perm[j]] = [perm[j], perm[i]];
        }
        return [...perm, ...perm];
    }

    fade(t) {
        return t * t * t * (t * (t * 6 - 15) + 10);
    }

    lerp(a, b, t) {
        return a + t * (b - a);
    }

    grad(hash, x, y) {
        const h = hash & 3;
        const u = h < 2 ? x : y;
        const v = h < 2 ? y : x;
        return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
    }

    noise(x, y) {
        const X = Math.floor(x) & 255;
        const Y = Math.floor(y) & 255;

        x -= Math.floor(x);
        y -= Math.floor(y);

        const u = this.fade(x);
        const v = this.fade(y);

        const A = this.permutation[X] + Y;
        const B = this.permutation[X + 1] + Y;

        return this.lerp(
            this.lerp(this.grad(this.permutation[A], x, y), this.grad(this.permutation[B], x - 1, y), u),
            this.lerp(this.grad(this.permutation[A + 1], x, y - 1), this.grad(this.permutation[B + 1], x - 1, y - 1), u),
            v
        );
    }

    octaveNoise(x, y, octaves, persistence = 0.5) {
        let total = 0;
        let frequency = 1;
        let amplitude = 1;
        let maxValue = 0;

        for (let i = 0; i < octaves; i++) {
            total += this.noise(x * frequency, y * frequency) * amplitude;
            maxValue += amplitude;
            amplitude *= persistence;
            frequency *= 2;
        }

        return total / maxValue;
    }
}

// ============================================
// COLOR PALETTES
// ============================================

const palettes = {
    dusk: {
        name: 'Dusk',
        colors: ['#1a1a2e', '#16213e', '#0f3460', '#e94560', '#ff6b6b', '#ffd93d'],
        background: '#0a0a14'
    },
    aurora: {
        name: 'Aurora',
        colors: ['#0d1b2a', '#1b263b', '#415a77', '#778da9', '#57cc99', '#80ed99', '#c7f9cc'],
        background: '#0a0f14'
    },
    ember: {
        name: 'Ember',
        colors: ['#1a0a0a', '#2d1810', '#6b3e26', '#c75643', '#ed6a5a', '#f4a261', '#e9c46a'],
        background: '#0f0a08'
    },
    ocean: {
        name: 'Ocean',
        colors: ['#03071e', '#370617', '#6a040f', '#023e8a', '#0077b6', '#00b4d8', '#90e0ef'],
        background: '#020a10'
    },
    mono: {
        name: 'Mono',
        colors: ['#0a0a0a', '#1a1a1a', '#2a2a2a', '#4a4a4a', '#8a8a8a', '#cacaca', '#fafafa'],
        background: '#050505'
    }
};

// ============================================
// ART DESCRIPTIONS
// ============================================

const artDescriptions = {
    perlin: {
        title: 'Perlin Terrain',
        description: 'Procedural landscape generated through layered noise functions, creating organic elevation patterns reminiscent of natural topography.'
    },
    particles: {
        title: 'Particle System',
        description: 'An emergent dance of thousands of particles, each following simple rules that collectively form complex, ever-changing patterns.'
    },
    fractal: {
        title: 'Fractal Geometry',
        description: 'Self-similar patterns that reveal infinite complexity at every scale, inspired by the mathematical beauty of recursive structures.'
    },
    flowfield: {
        title: 'Flow Field',
        description: 'Agents traversing an invisible force field, leaving traces that visualize the underlying mathematical currents.'
    }
};

// ============================================
// MAIN APPLICATION
// ============================================

class GenerativeArtGallery {
    constructor() {
        this.canvas = document.getElementById('artCanvas');
        this.ctx = this.canvas.getContext('2d');

        this.currentArt = 'perlin';
        this.currentPalette = 'dusk';
        this.isAnimating = true;
        this.useGlow = true;
        this.useTrails = false;

        this.params = {
            scale: 50,
            complexity: 4,
            speed: 1.0,
            density: 100
        };

        this.seed = Math.random() * 10000;
        this.perlin = new PerlinNoise();
        this.animationId = null;
        this.time = 0;

        // Art-specific data
        this.particles = [];
        this.flowFieldAgents = [];
        this.fractalDepth = 0;

        this.init();
    }

    init() {
        this.setupCanvas();
        this.bindEvents();
        this.updateUI();
        this.generate();
    }

    setupCanvas() {
        const size = Math.min(800, window.innerWidth * 0.85, window.innerHeight * 0.85);
        const dpr = window.devicePixelRatio || 1;

        this.canvas.width = size * dpr;
        this.canvas.height = size * dpr;
        this.canvas.style.width = `${size}px`;
        this.canvas.style.height = `${size}px`;

        this.ctx.scale(dpr, dpr);
        this.width = size;
        this.height = size;

        document.getElementById('resDisplay').textContent = `${Math.round(size)}px`;
    }

    bindEvents() {
        // Navigation (desktop)
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.mobile-nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                // Sync mobile nav
                document.querySelector(`.mobile-nav-btn[data-art="${btn.dataset.art}"]`)?.classList.add('active');
                this.currentArt = btn.dataset.art;
                this.updateUI();
                this.regenerate();
            });
        });

        // Navigation (mobile)
        document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.mobile-nav-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                // Sync desktop nav
                document.querySelector(`.nav-btn[data-art="${btn.dataset.art}"]`)?.classList.add('active');
                this.currentArt = btn.dataset.art;
                this.updateUI();
                this.regenerate();
            });
        });

        // Palette buttons
        document.querySelectorAll('.palette-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.palette-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentPalette = btn.dataset.palette;
                this.regenerate();
            });
        });

        // Sliders
        const sliderBindings = [
            { id: 'scaleSlider', param: 'scale', display: 'scaleValue' },
            { id: 'complexitySlider', param: 'complexity', display: 'complexityValue' },
            { id: 'speedSlider', param: 'speed', display: 'speedValue', transform: v => (v / 10).toFixed(1) },
            { id: 'densitySlider', param: 'density', display: 'densityValue' }
        ];

        sliderBindings.forEach(({ id, param, display, transform }) => {
            const slider = document.getElementById(id);
            slider.addEventListener('input', () => {
                const value = parseFloat(slider.value);
                this.params[param] = transform ? parseFloat(transform(value)) : value;
                document.getElementById(display).textContent = transform ? transform(value) : value;

                if (param === 'density') {
                    this.regenerate();
                }
            });
        });

        // Toggles
        document.getElementById('animationToggle').addEventListener('change', (e) => {
            this.isAnimating = e.target.checked;
            if (this.isAnimating) {
                this.animate();
            } else {
                cancelAnimationFrame(this.animationId);
            }
        });

        document.getElementById('glowToggle').addEventListener('change', (e) => {
            this.useGlow = e.target.checked;
        });

        document.getElementById('trailToggle').addEventListener('change', (e) => {
            this.useTrails = e.target.checked;
        });

        // Action buttons
        document.getElementById('regenerateBtn').addEventListener('click', () => {
            this.regenerate();
        });

        document.getElementById('saveBtn').addEventListener('click', () => {
            this.saveImage();
        });

        // Panel toggle
        const controlsToggle = document.querySelector('.controls-toggle');
        const controlsPanel = document.querySelector('.controls-panel');
        const panelClose = document.querySelector('.panel-close');

        controlsToggle.addEventListener('click', () => {
            const isOpen = controlsPanel.getAttribute('aria-hidden') === 'false';
            controlsPanel.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
            controlsToggle.classList.toggle('active', !isOpen);
            document.body.classList.toggle('panel-open', !isOpen);
        });

        panelClose.addEventListener('click', () => {
            controlsPanel.setAttribute('aria-hidden', 'true');
            controlsToggle.classList.remove('active');
            document.body.classList.remove('panel-open');
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT') return;

            switch (e.key) {
                case ' ':
                    e.preventDefault();
                    this.regenerate();
                    break;
                case 'p':
                case 'P':
                    controlsToggle.click();
                    break;
                case '1':
                    document.querySelector('[data-art="perlin"]').click();
                    break;
                case '2':
                    document.querySelector('[data-art="particles"]').click();
                    break;
                case '3':
                    document.querySelector('[data-art="fractal"]').click();
                    break;
                case '4':
                    document.querySelector('[data-art="flowfield"]').click();
                    break;
            }
        });

        // Resize handling
        window.addEventListener('resize', () => {
            this.setupCanvas();
            this.regenerate();
        });
    }

    updateUI() {
        const info = artDescriptions[this.currentArt];
        document.querySelector('.artwork-title').textContent = info.title;
        document.querySelector('.artwork-description').textContent = info.description;
    }

    regenerate() {
        this.seed = Math.random() * 10000;
        this.perlin = new PerlinNoise();
        document.getElementById('seedDisplay').textContent = Math.floor(this.seed);

        this.time = 0;
        cancelAnimationFrame(this.animationId);
        this.generate();
    }

    generate() {
        switch (this.currentArt) {
            case 'perlin':
                this.generatePerlinTerrain();
                break;
            case 'particles':
                this.initParticleSystem();
                break;
            case 'fractal':
                this.generateFractal();
                break;
            case 'flowfield':
                this.initFlowField();
                break;
        }

        if (this.isAnimating) {
            this.animate();
        }
    }

    getPalette() {
        return palettes[this.currentPalette];
    }

    getColor(value, palette = null) {
        const p = palette || this.getPalette();
        const colors = p.colors;
        const index = Math.abs(value) * (colors.length - 1);
        const i = Math.floor(index);
        const t = index - i;

        if (i >= colors.length - 1) return colors[colors.length - 1];

        return this.lerpColor(colors[i], colors[i + 1], t);
    }

    lerpColor(color1, color2, t) {
        const c1 = this.hexToRgb(color1);
        const c2 = this.hexToRgb(color2);

        const r = Math.round(c1.r + (c2.r - c1.r) * t);
        const g = Math.round(c1.g + (c2.g - c1.g) * t);
        const b = Math.round(c1.b + (c2.b - c1.b) * t);

        return `rgb(${r}, ${g}, ${b})`;
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }

    // ============================================
    // PERLIN TERRAIN
    // ============================================

    generatePerlinTerrain() {
        const palette = this.getPalette();
        this.ctx.fillStyle = palette.background;
        this.ctx.fillRect(0, 0, this.width, this.height);

        const scale = this.params.scale;
        const octaves = this.params.complexity;
        const timeOffset = this.time * this.params.speed * 0.01;

        // Draw terrain layers (back to front)
        const layers = 6;
        for (let layer = 0; layer < layers; layer++) {
            const layerOffset = layer * 0.3;
            const yStart = this.height * (0.3 + layer * 0.12);
            const alpha = 0.4 + (layer / layers) * 0.6;

            this.ctx.beginPath();
            this.ctx.moveTo(0, this.height);

            for (let x = 0; x <= this.width; x += 2) {
                const noiseX = (x + this.seed) / scale + layerOffset;
                const noiseY = timeOffset + layerOffset;
                const noise = this.perlin.octaveNoise(noiseX, noiseY, octaves);

                const height = noise * this.height * 0.3;
                const y = yStart - height;

                this.ctx.lineTo(x, y);
            }

            this.ctx.lineTo(this.width, this.height);
            this.ctx.closePath();

            const colorIndex = layer / (layers - 1);
            const color = this.getColor(colorIndex);

            if (this.useGlow && layer > 2) {
                this.ctx.shadowColor = color;
                this.ctx.shadowBlur = 20;
            } else {
                this.ctx.shadowBlur = 0;
            }

            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = color;
            this.ctx.fill();
        }

        this.ctx.globalAlpha = 1;
        this.ctx.shadowBlur = 0;

        // Add stars/particles in sky
        this.drawStars();
    }

    drawStars() {
        const palette = this.getPalette();
        const starCount = 50;

        for (let i = 0; i < starCount; i++) {
            const x = (this.seed * (i + 1) * 7) % this.width;
            const y = ((this.seed * (i + 1) * 13) % (this.height * 0.4));
            const size = 1 + Math.random() * 2;
            const alpha = 0.3 + Math.sin(this.time * 0.02 + i) * 0.3;

            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fillStyle = palette.colors[palette.colors.length - 1];
            this.ctx.globalAlpha = alpha;
            this.ctx.fill();
        }

        this.ctx.globalAlpha = 1;
    }

    // ============================================
    // PARTICLE SYSTEM
    // ============================================

    initParticleSystem() {
        this.particles = [];
        const count = this.params.density * 10;

        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: 1 + Math.random() * 3,
                colorIndex: Math.random(),
                life: 1,
                maxLife: 0.5 + Math.random() * 0.5
            });
        }
    }

    updateParticles() {
        const palette = this.getPalette();
        const speedFactor = this.params.speed;
        const scale = this.params.scale * 2;

        if (!this.useTrails) {
            this.ctx.fillStyle = palette.background;
            this.ctx.fillRect(0, 0, this.width, this.height);
        } else {
            this.ctx.fillStyle = `${palette.background}20`;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }

        // Attract to center with noise
        const centerX = this.width / 2;
        const centerY = this.height / 2;

        this.particles.forEach(p => {
            // Perlin noise-based movement
            const noiseX = p.x / scale;
            const noiseY = p.y / scale;
            const angle = this.perlin.noise(noiseX, noiseY + this.time * 0.001) * Math.PI * 4;

            p.vx += Math.cos(angle) * 0.1 * speedFactor;
            p.vy += Math.sin(angle) * 0.1 * speedFactor;

            // Gentle attraction to center
            const dx = centerX - p.x;
            const dy = centerY - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist > 50) {
                p.vx += (dx / dist) * 0.02;
                p.vy += (dy / dist) * 0.02;
            }

            // Apply velocity with damping
            p.vx *= 0.99;
            p.vy *= 0.99;
            p.x += p.vx * speedFactor;
            p.y += p.vy * speedFactor;

            // Wrap around
            if (p.x < 0) p.x = this.width;
            if (p.x > this.width) p.x = 0;
            if (p.y < 0) p.y = this.height;
            if (p.y > this.height) p.y = 0;

            // Update color based on velocity
            const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
            p.colorIndex = Math.min(1, speed * 0.3);

            // Draw particle
            const color = this.getColor(p.colorIndex);
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = color;

            if (this.useGlow) {
                this.ctx.shadowColor = color;
                this.ctx.shadowBlur = p.size * 3;
            }

            this.ctx.fill();
        });

        this.ctx.shadowBlur = 0;

        // Draw connections between nearby particles
        this.drawParticleConnections();
    }

    drawParticleConnections() {
        const maxDist = 60;
        const palette = this.getPalette();

        this.ctx.strokeStyle = palette.colors[palette.colors.length - 2];
        this.ctx.lineWidth = 0.5;

        for (let i = 0; i < this.particles.length; i++) {
            const p1 = this.particles[i];

            for (let j = i + 1; j < Math.min(i + 20, this.particles.length); j++) {
                const p2 = this.particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    this.ctx.globalAlpha = (1 - dist / maxDist) * 0.3;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }

        this.ctx.globalAlpha = 1;
    }

    // ============================================
    // FRACTAL PATTERNS
    // ============================================

    generateFractal() {
        const palette = this.getPalette();
        this.ctx.fillStyle = palette.background;
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Julia Set fractal
        const zoom = this.params.scale / 50;
        const maxIter = this.params.complexity * 25;
        const timeOffset = this.time * this.params.speed * 0.0001;

        // Julia set constants (animated)
        const cReal = -0.7 + Math.sin(timeOffset) * 0.1;
        const cImag = 0.27015 + Math.cos(timeOffset * 0.7) * 0.1;

        const imageData = this.ctx.createImageData(this.width, this.height);
        const data = imageData.data;

        for (let px = 0; px < this.width; px++) {
            for (let py = 0; py < this.height; py++) {
                let x = (px - this.width / 2) / (this.width / 4) / zoom;
                let y = (py - this.height / 2) / (this.height / 4) / zoom;

                let iteration = 0;

                while (x * x + y * y < 4 && iteration < maxIter) {
                    const xTemp = x * x - y * y + cReal;
                    y = 2 * x * y + cImag;
                    x = xTemp;
                    iteration++;
                }

                const index = (py * this.width + px) * 4;

                if (iteration === maxIter) {
                    data[index] = 0;
                    data[index + 1] = 0;
                    data[index + 2] = 0;
                    data[index + 3] = 255;
                } else {
                    const colorValue = iteration / maxIter;
                    const color = this.hexToRgb(this.getColor(colorValue));

                    data[index] = color.r;
                    data[index + 1] = color.g;
                    data[index + 2] = color.b;
                    data[index + 3] = 255;
                }
            }
        }

        this.ctx.putImageData(imageData, 0, 0);

        // Add glow effect on top
        if (this.useGlow) {
            this.ctx.globalCompositeOperation = 'screen';
            const gradient = this.ctx.createRadialGradient(
                this.width / 2, this.height / 2, 0,
                this.width / 2, this.height / 2, this.width / 2
            );
            gradient.addColorStop(0, `${palette.colors[palette.colors.length - 1]}40`);
            gradient.addColorStop(1, 'transparent');
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, 0, this.width, this.height);
            this.ctx.globalCompositeOperation = 'source-over';
        }
    }

    // ============================================
    // FLOW FIELD
    // ============================================

    initFlowField() {
        this.flowFieldAgents = [];
        const count = this.params.density * 5;

        for (let i = 0; i < count; i++) {
            this.flowFieldAgents.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                prevX: 0,
                prevY: 0,
                colorIndex: Math.random(),
                age: 0,
                maxAge: 100 + Math.random() * 200
            });
        }

        // Clear canvas for trails
        const palette = this.getPalette();
        this.ctx.fillStyle = palette.background;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    updateFlowField() {
        const palette = this.getPalette();
        const scale = this.params.scale;
        const speedFactor = this.params.speed;
        const complexity = this.params.complexity;

        if (!this.useTrails) {
            this.ctx.fillStyle = `${palette.background}08`;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }

        this.flowFieldAgents.forEach(agent => {
            agent.prevX = agent.x;
            agent.prevY = agent.y;

            // Multi-octave noise for flow direction
            const noiseX = agent.x / scale;
            const noiseY = agent.y / scale;
            const noiseT = this.time * 0.0005;

            const angle = this.perlin.octaveNoise(noiseX, noiseY + noiseT, complexity) * Math.PI * 4;

            // Move agent
            const stepSize = 2 * speedFactor;
            agent.x += Math.cos(angle) * stepSize;
            agent.y += Math.sin(angle) * stepSize;
            agent.age++;

            // Reset if out of bounds or too old
            if (agent.x < 0 || agent.x > this.width ||
                agent.y < 0 || agent.y > this.height ||
                agent.age > agent.maxAge) {
                agent.x = Math.random() * this.width;
                agent.y = Math.random() * this.height;
                agent.prevX = agent.x;
                agent.prevY = agent.y;
                agent.age = 0;
                agent.colorIndex = Math.random();
            }

            // Draw line
            const color = this.getColor(agent.colorIndex);
            const alpha = Math.min(1, agent.age / 20) * (1 - agent.age / agent.maxAge);

            this.ctx.strokeStyle = color;
            this.ctx.lineWidth = 1;
            this.ctx.globalAlpha = alpha * 0.8;

            if (this.useGlow) {
                this.ctx.shadowColor = color;
                this.ctx.shadowBlur = 3;
            }

            this.ctx.beginPath();
            this.ctx.moveTo(agent.prevX, agent.prevY);
            this.ctx.lineTo(agent.x, agent.y);
            this.ctx.stroke();
        });

        this.ctx.globalAlpha = 1;
        this.ctx.shadowBlur = 0;
    }

    // ============================================
    // ANIMATION LOOP
    // ============================================

    animate() {
        if (!this.isAnimating) return;

        this.time++;

        switch (this.currentArt) {
            case 'perlin':
                this.generatePerlinTerrain();
                break;
            case 'particles':
                this.updateParticles();
                break;
            case 'fractal':
                this.generateFractal();
                break;
            case 'flowfield':
                this.updateFlowField();
                break;
        }

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    // ============================================
    // UTILITIES
    // ============================================

    saveImage() {
        const link = document.createElement('a');
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        link.download = `digital-atelier-${this.currentArt}-${timestamp}.png`;
        link.href = this.canvas.toDataURL('image/png');
        link.click();
    }
}

// ============================================
// INITIALIZE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    new GenerativeArtGallery();
});
