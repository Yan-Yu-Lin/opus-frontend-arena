// Staggered reveal on load
const reveals = document.querySelectorAll('.reveal');
window.addEventListener('load', () => {
  reveals.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 120);
  });
  buildWaveform();
  spinNeedle();
  startMarquee();
});

// Waveform bars
const feedEl = document.getElementById('feed');
function buildWaveform() {
  if (!feedEl) return;
  const bars = 38;
  for (let i = 0; i < bars; i++) {
    const bar = document.createElement('div');
    bar.className = 'feed__bar';
    const offset = Math.sin(i * 0.4) * 20 + 60;
    bar.style.height = `${Math.max(30, offset)}px`;
    bar.style.animationDelay = `${(i % 5) * 0.1}s`;
    feedEl.appendChild(bar);
  }
  setInterval(() => {
    [...feedEl.children].forEach((bar, idx) => {
      const variance = 30 + Math.random() * 90;
      bar.style.height = `${variance}px`;
      bar.style.animationDuration = `${1 + Math.random() * 0.8}s`;
      bar.style.animationDelay = `${(idx % 7) * 0.08}s`;
    });
  }, 1800);
}

// Dial wobble
const needle = document.querySelector('.dial__needle');
function spinNeedle() {
  if (!needle) return;
  const wobble = () => {
    const angle = -40 + Math.random() * 140;
    const wobbleTime = 600 + Math.random() * 900;
    needle.style.transition = `transform ${wobbleTime}ms cubic-bezier(0.34, 1.56, 0.64, 1)`;
    needle.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
  };
  wobble();
  setInterval(wobble, 1300);
}

// Marquee speed adjust for dynamism
const marqueeInner = document.getElementById('marqueeInner');
function startMarquee() {
  if (!marqueeInner) return;
  const durations = [14, 11, 16];
  let idx = 0;
  const tune = () => {
    marqueeInner.style.animationDuration = `${durations[idx % durations.length]}s`;
    idx += 1;
  };
  tune();
  setInterval(tune, 5000);
}

// Subtle parallax on hero buttons and cards
const parallaxTargets = document.querySelectorAll('.card, .btn, .dial, .radar');
window.addEventListener('pointermove', (e) => {
  const { innerWidth, innerHeight } = window;
  const rx = (e.clientX / innerWidth - 0.5) * 4;
  const ry = (e.clientY / innerHeight - 0.5) * 4;
  parallaxTargets.forEach((el, i) => {
    const depth = (i % 6) * 0.4 + 0.6;
    el.style.transform = `translate(${ry * depth}px, ${rx * depth}px)`;
  });
});

// Hover wobble for dial
const dial = document.querySelector('.dial');
if (dial) {
  dial.addEventListener('mouseenter', () => dial.classList.add('hovered'));
  dial.addEventListener('mouseleave', () => dial.classList.remove('hovered'));
}
