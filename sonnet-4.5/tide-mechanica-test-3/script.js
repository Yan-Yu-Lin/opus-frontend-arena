// ============================================
// TIDE MECHANICA - Interactive Controls
// ============================================

(function() {
    'use strict';

    // ============================================
    // TOGGLE SWITCHES
    // ============================================

    const toggleSwitches = document.querySelectorAll('.toggle-switch');

    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('click', function() {
            this.classList.toggle('active');

            // Add haptic feedback effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);

            // Log control action
            const control = this.dataset.control;
            const state = this.classList.contains('active') ? 'ENABLED' : 'DISABLED';
            console.log(`[CONTROL] ${control.toUpperCase()}: ${state}`);
        });
    });

    // ============================================
    // DIAL CONTROLS
    // ============================================

    const dials = document.querySelectorAll('.dial');
    let currentRotations = {};

    dials.forEach(dial => {
        const dialType = dial.dataset.dial;
        currentRotations[dialType] = 0;

        dial.addEventListener('click', function(e) {
            // Calculate rotation based on click position
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
            const degrees = (angle * 180 / Math.PI + 90) % 360;

            currentRotations[dialType] = degrees;

            // Rotate the dial inner
            const dialInner = this.querySelector('.dial-inner');
            dialInner.style.transform = `translate(-50%, -50%) rotate(${degrees}deg)`;
            dialInner.style.transition = 'transform 0.3s ease';

            // Log dial adjustment
            console.log(`[DIAL] ${dialType.toUpperCase()}: ${Math.round(degrees)}°`);
        });

        // Add drag functionality
        let isDragging = false;

        dial.addEventListener('mousedown', function() {
            isDragging = true;
        });

        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;

            dials.forEach(d => {
                if (d === dial) {
                    const rect = d.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
                    const degrees = (angle * 180 / Math.PI + 90) % 360;

                    currentRotations[dialType] = degrees;

                    const dialInner = d.querySelector('.dial-inner');
                    dialInner.style.transform = `translate(-50%, -50%) rotate(${degrees}deg)`;
                    dialInner.style.transition = 'none';
                }
            });
        });

        document.addEventListener('mouseup', function() {
            if (isDragging) {
                isDragging = false;
                console.log(`[DIAL] ${dialType.toUpperCase()}: ${Math.round(currentRotations[dialType])}° (RELEASED)`);
            }
        });
    });

    // ============================================
    // PANEL DIAL BUTTONS
    // ============================================

    const dialButtons = document.querySelectorAll('.dial-btn');

    dialButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active from siblings
            const parent = this.parentElement;
            parent.querySelectorAll('.dial-btn').forEach(b => b.classList.remove('active'));

            // Add active to this button
            this.classList.add('active');

            // Log selection
            const dialValue = this.dataset.dial;
            console.log(`[MODE] Selected mode: ${dialValue}`);
        });
    });

    // ============================================
    // REAL-TIME CLOCK UPDATE
    // ============================================

    function updateClock() {
        const timestamps = document.querySelectorAll('.timestamp');
        const now = new Date();
        const hours = String(now.getUTCHours()).padStart(2, '0');
        const minutes = String(now.getUTCMinutes()).padStart(2, '0');
        const seconds = String(now.getUTCSeconds()).padStart(2, '0');
        const timeString = `${hours}:${minutes}:${seconds} UTC`;

        timestamps.forEach(ts => {
            ts.textContent = timeString;
        });
    }

    // Update every second
    setInterval(updateClock, 1000);
    updateClock(); // Initial call

    // ============================================
    // UPTIME COUNTER
    // ============================================

    let uptime = {
        hours: 847,
        minutes: 23,
        seconds: 14
    };

    function updateUptime() {
        uptime.seconds++;
        if (uptime.seconds >= 60) {
            uptime.seconds = 0;
            uptime.minutes++;
        }
        if (uptime.minutes >= 60) {
            uptime.minutes = 0;
            uptime.hours++;
        }

        const uptimeString = `${uptime.hours}:${String(uptime.minutes).padStart(2, '0')}:${String(uptime.seconds).padStart(2, '0')}`;
        const uptimeElement = document.querySelector('.footer-section .footer-value:last-child');
        if (uptimeElement) {
            uptimeElement.textContent = uptimeString;
        }
    }

    setInterval(updateUptime, 1000);

    // ============================================
    // DIAGNOSTIC BAR ANIMATIONS
    // ============================================

    function animateDiagnostics() {
        const diagnosticFills = document.querySelectorAll('.diagnostic-fill');

        diagnosticFills.forEach(fill => {
            const currentWidth = parseInt(fill.style.width);
            // Simulate slight variations
            const variance = (Math.random() - 0.5) * 4; // +/- 2%
            let newWidth = currentWidth + variance;

            // Keep within bounds
            newWidth = Math.max(20, Math.min(95, newWidth));

            fill.style.width = `${newWidth}%`;
        });
    }

    // Update diagnostics every 5 seconds
    setInterval(animateDiagnostics, 5000);

    // ============================================
    // SWELL HEIGHT VARIATIONS
    // ============================================

    function updateSwellHeights() {
        const swellItems = document.querySelectorAll('.swell-item');

        swellItems.forEach((item, index) => {
            const heightElement = item.querySelector('.swell-height');
            const waveBar = item.querySelector('.wave-bar');

            if (index === 0) {
                // Only update the most recent reading
                const currentHeight = parseFloat(heightElement.textContent);
                const variance = (Math.random() - 0.5) * 0.3; // +/- 0.15m
                const newHeight = Math.max(1.0, Math.min(5.0, currentHeight + variance));

                heightElement.textContent = `${newHeight.toFixed(1)}M`;
                waveBar.style.height = `${(newHeight / 5) * 100}%`;
            }
        });

        // Update timestamp
        updateClock();
    }

    // Update swell data every 15 seconds
    setInterval(updateSwellHeights, 15000);

    // ============================================
    // ANOMALY ANIMATIONS
    // ============================================

    const anomalyItems = document.querySelectorAll('.anomaly-item');

    anomalyItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.anomaly-icon');
            icon.style.animation = 'none';
            setTimeout(() => {
                icon.style.animation = 'anomalyPulse 0.5s ease';
            }, 10);
        });
    });

    // Add anomaly pulse animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes anomalyPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // CREW LOG AUTO-SCROLL
    // ============================================

    function addCrewLogEntry() {
        const crewLog = document.querySelector('.crew-log');
        if (!crewLog) return;

        const crewMembers = [
            { initials: 'KM', name: 'K. MORRISON', messages: ['Sensor array calibration complete.', 'Zone Alpha readings nominal.', 'Pressure systems stable.'] },
            { initials: 'TH', name: 'T. HANSEN', messages: ['Anomaly tracking in progress.', 'Grid sector scan initiated.', 'Probe deployment successful.'] },
            { initials: 'RL', name: 'R. LARSEN', messages: ['Shift rotation complete.', 'System diagnostics passed.', 'Communication relay active.'] },
            { initials: 'JS', name: 'J. SVENSEN', messages: ['Tidal projection updated.', 'Data sync complete.', 'Monitoring stations online.'] }
        ];

        const randomCrew = crewMembers[Math.floor(Math.random() * crewMembers.length)];
        const randomMessage = randomCrew.messages[Math.floor(Math.random() * randomCrew.messages.length)];

        const now = new Date();
        const timeString = `${String(now.getUTCHours()).padStart(2, '0')}:${String(now.getUTCMinutes()).padStart(2, '0')}`;

        const newEntry = document.createElement('div');
        newEntry.className = 'log-entry';
        newEntry.style.opacity = '0';
        newEntry.style.transform = 'translateY(-10px)';
        newEntry.innerHTML = `
            <div class="log-avatar">${randomCrew.initials}</div>
            <div class="log-content">
                <div class="log-header">
                    <span class="log-name">${randomCrew.name}</span>
                    <span class="log-time">${timeString}</span>
                </div>
                <div class="log-message">${randomMessage}</div>
            </div>
        `;

        crewLog.insertBefore(newEntry, crewLog.firstChild);

        // Animate in
        setTimeout(() => {
            newEntry.style.transition = 'all 0.5s ease';
            newEntry.style.opacity = '1';
            newEntry.style.transform = 'translateY(0)';
        }, 10);

        // Keep only latest 3 entries
        while (crewLog.children.length > 3) {
            const lastEntry = crewLog.lastChild;
            lastEntry.style.transition = 'all 0.3s ease';
            lastEntry.style.opacity = '0';
            lastEntry.style.transform = 'translateY(10px)';
            setTimeout(() => {
                crewLog.removeChild(lastEntry);
            }, 300);
        }
    }

    // Add new crew log entry every 45 seconds
    setInterval(addCrewLogEntry, 45000);

    // ============================================
    // KEYBOARD SHORTCUTS
    // ============================================

    document.addEventListener('keydown', function(e) {
        // Press 'R' to randomize diagnostic readings
        if (e.key.toLowerCase() === 'r') {
            animateDiagnostics();
            console.log('[KEYBOARD] Diagnostics refreshed');
        }

        // Press 'S' to update swell data
        if (e.key.toLowerCase() === 's') {
            updateSwellHeights();
            console.log('[KEYBOARD] Swell data updated');
        }

        // Press 'L' to add crew log entry
        if (e.key.toLowerCase() === 'l') {
            addCrewLogEntry();
            console.log('[KEYBOARD] Crew log entry added');
        }
    });

    // ============================================
    // INITIALIZATION LOG
    // ============================================

    console.log('%c TIDE MECHANICA ', 'background: #d0ff00; color: #0a0f14; font-weight: bold; font-size: 20px; padding: 10px;');
    console.log('%c North Sea Research Station NS-047 ', 'background: #1a5555; color: #00ffcc; font-weight: bold; font-size: 14px; padding: 5px;');
    console.log('%c SYSTEM OPERATIONAL ', 'background: #d0ff00; color: #0a0f14; font-weight: bold; font-size: 12px; padding: 5px;');
    console.log('');
    console.log('Interactive Controls:');
    console.log('  - Click toggles to enable/disable systems');
    console.log('  - Click and drag dials to adjust parameters');
    console.log('  - Press R to refresh diagnostics');
    console.log('  - Press S to update swell data');
    console.log('  - Press L to add crew log entry');
    console.log('');
    console.log('Coordinates: 57.2°N 3.4°E');
    console.log('Depth: -42.7M');
    console.log('Status: All systems nominal');

})();
