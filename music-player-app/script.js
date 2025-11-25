/**
 * WAVELENGTH - Music Player
 * Interactive UI Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    // State
    const state = {
        isPlaying: false,
        isShuffle: false,
        repeatMode: 'off', // off, all, one
        volume: 0.7,
        isMuted: false,
        previousVolume: 0.7,
        progress: 43, // percentage
        currentTime: 154, // seconds (2:34)
        totalTime: 347, // seconds (5:47)
        isQueueOpen: false,
        isExpanded: false,
        isLiked: false
    };

    // DOM Elements
    const elements = {
        // Play/Pause buttons
        playPauseBtn: document.getElementById('playPauseBtn'),
        expandedPlayPause: document.getElementById('expandedPlayPause'),
        heroPlay: document.getElementById('heroPlay'),
        cardPlayBtns: document.querySelectorAll('.card-play'),

        // Navigation buttons
        prevBtn: document.getElementById('prevBtn'),
        nextBtn: document.getElementById('nextBtn'),
        expandedPrev: document.getElementById('expandedPrev'),
        expandedNext: document.getElementById('expandedNext'),

        // Shuffle & Repeat
        shuffleBtn: document.getElementById('shuffleBtn'),
        repeatBtn: document.getElementById('repeatBtn'),
        expandedShuffle: document.getElementById('expandedShuffle'),
        expandedRepeat: document.getElementById('expandedRepeat'),

        // Progress
        progressBar: document.getElementById('progressBar'),
        progressFill: document.getElementById('progressFill'),
        progressHandle: document.getElementById('progressHandle'),
        expandedProgressBar: document.getElementById('expandedProgressBar'),
        expandedProgressFill: document.getElementById('expandedProgressFill'),

        // Volume
        volumeBtn: document.getElementById('volumeBtn'),
        volumeSlider: document.getElementById('volumeSlider'),
        volumeFill: document.getElementById('volumeFill'),
        volumeHandle: document.getElementById('volumeHandle'),

        // Queue
        queueToggle: document.getElementById('queueToggle'),
        queuePanel: document.getElementById('queuePanel'),
        queueClose: document.getElementById('queueClose'),

        // Expanded View
        expandBtn: document.getElementById('expandBtn'),
        expandedView: document.getElementById('expandedView'),
        expandedClose: document.getElementById('expandedClose'),
        npArtwork: document.getElementById('npArtwork'),

        // Like
        npLike: document.getElementById('npLike'),

        // Navigation
        navItems: document.querySelectorAll('.nav-item'),

        // Cards
        cards: document.querySelectorAll('.card'),
        cardsLarge: document.querySelectorAll('.card-large'),
        trendingItems: document.querySelectorAll('.trending-item')
    };

    // Utility Functions
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    function lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    // Animation helper
    function animateValue(element, start, end, duration, callback) {
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const value = lerp(start, end, eased);

            callback(value);

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // Play/Pause Toggle
    function togglePlay() {
        state.isPlaying = !state.isPlaying;
        updatePlayState();

        if (state.isPlaying) {
            startProgressSimulation();
        } else {
            stopProgressSimulation();
        }
    }

    function updatePlayState() {
        const playBtns = [elements.playPauseBtn, elements.expandedPlayPause];

        playBtns.forEach(btn => {
            if (state.isPlaying) {
                btn.classList.add('playing');
            } else {
                btn.classList.remove('playing');
            }
        });

        // Update expanded view
        if (state.isPlaying) {
            elements.expandedView.classList.add('playing');
        } else {
            elements.expandedView.classList.remove('playing');
        }

        // Animate play button
        const activeBtn = state.isExpanded ? elements.expandedPlayPause : elements.playPauseBtn;
        activeBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            activeBtn.style.transform = '';
        }, 100);
    }

    // Progress Simulation
    let progressInterval = null;

    function startProgressSimulation() {
        if (progressInterval) return;

        progressInterval = setInterval(() => {
            if (state.currentTime < state.totalTime) {
                state.currentTime += 1;
                state.progress = (state.currentTime / state.totalTime) * 100;
                updateProgressUI();
            } else {
                // Song ended
                if (state.repeatMode === 'one') {
                    state.currentTime = 0;
                    state.progress = 0;
                } else {
                    skipNext();
                }
            }
        }, 1000);
    }

    function stopProgressSimulation() {
        if (progressInterval) {
            clearInterval(progressInterval);
            progressInterval = null;
        }
    }

    function updateProgressUI() {
        const progressPercent = state.progress + '%';

        elements.progressFill.style.width = progressPercent;
        elements.expandedProgressFill.style.width = progressPercent;

        // Update time displays
        document.querySelectorAll('.time-current, .expanded-time-current').forEach(el => {
            el.textContent = formatTime(state.currentTime);
        });
    }

    // Progress Bar Interaction
    function handleProgressClick(e, bar, isExpanded = false) {
        const rect = bar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percentage = (clickX / rect.width) * 100;

        state.progress = Math.max(0, Math.min(100, percentage));
        state.currentTime = (state.progress / 100) * state.totalTime;

        updateProgressUI();
    }

    function handleProgressDrag(bar, isExpanded = false) {
        let isDragging = false;

        bar.addEventListener('mousedown', (e) => {
            isDragging = true;
            handleProgressClick(e, bar, isExpanded);
            document.body.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                handleProgressClick(e, bar, isExpanded);
            }
        });

        document.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                document.body.style.cursor = '';
            }
        });
    }

    // Volume Control
    function setVolume(value) {
        state.volume = Math.max(0, Math.min(1, value));
        state.isMuted = state.volume === 0;
        updateVolumeUI();
    }

    function toggleMute() {
        if (state.isMuted) {
            state.volume = state.previousVolume || 0.7;
            state.isMuted = false;
        } else {
            state.previousVolume = state.volume;
            state.volume = 0;
            state.isMuted = true;
        }
        updateVolumeUI();
    }

    function updateVolumeUI() {
        elements.volumeFill.style.width = (state.volume * 100) + '%';

        if (state.isMuted || state.volume === 0) {
            elements.volumeBtn.classList.add('muted');
        } else {
            elements.volumeBtn.classList.remove('muted');
        }
    }

    function handleVolumeClick(e) {
        const rect = elements.volumeSlider.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percentage = clickX / rect.width;
        setVolume(percentage);
    }

    function handleVolumeDrag() {
        let isDragging = false;

        elements.volumeSlider.addEventListener('mousedown', (e) => {
            isDragging = true;
            handleVolumeClick(e);
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                handleVolumeClick(e);
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    // Shuffle Toggle
    function toggleShuffle() {
        state.isShuffle = !state.isShuffle;
        updateShuffleUI();
        showToast(state.isShuffle ? 'Shuffle On' : 'Shuffle Off');
    }

    function updateShuffleUI() {
        const shuffleBtns = [elements.shuffleBtn, elements.expandedShuffle];
        shuffleBtns.forEach(btn => {
            if (state.isShuffle) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Repeat Toggle
    function toggleRepeat() {
        const modes = ['off', 'all', 'one'];
        const currentIndex = modes.indexOf(state.repeatMode);
        state.repeatMode = modes[(currentIndex + 1) % modes.length];
        updateRepeatUI();

        const messages = {
            'off': 'Repeat Off',
            'all': 'Repeat All',
            'one': 'Repeat One'
        };
        showToast(messages[state.repeatMode]);
    }

    function updateRepeatUI() {
        const repeatBtns = [elements.repeatBtn, elements.expandedRepeat];
        repeatBtns.forEach(btn => {
            btn.classList.remove('active', 'repeat-one');
            if (state.repeatMode !== 'off') {
                btn.classList.add('active');
            }
            if (state.repeatMode === 'one') {
                btn.classList.add('repeat-one');
            }
        });
    }

    // Skip Functions
    function skipPrev() {
        // If more than 3 seconds in, restart song; otherwise go to previous
        if (state.currentTime > 3) {
            state.currentTime = 0;
            state.progress = 0;
        } else {
            // Simulate going to previous track
            state.currentTime = 0;
            state.progress = 0;
            simulateTrackChange();
        }
        updateProgressUI();
        animateSkipButton('prev');
    }

    function skipNext() {
        state.currentTime = 0;
        state.progress = 0;
        updateProgressUI();
        simulateTrackChange();
        animateSkipButton('next');
    }

    function animateSkipButton(direction) {
        const btns = direction === 'prev'
            ? [elements.prevBtn, elements.expandedPrev]
            : [elements.nextBtn, elements.expandedNext];

        btns.forEach(btn => {
            btn.style.transform = 'scale(0.85)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        });
    }

    function simulateTrackChange() {
        // Visual feedback for track change
        const artwork = document.querySelector('.np-artwork img');
        artwork.style.opacity = '0.5';
        artwork.style.transform = 'scale(0.95)';

        setTimeout(() => {
            artwork.style.opacity = '1';
            artwork.style.transform = '';
        }, 200);
    }

    // Queue Panel
    function toggleQueue() {
        state.isQueueOpen = !state.isQueueOpen;
        updateQueueUI();
    }

    function closeQueue() {
        state.isQueueOpen = false;
        updateQueueUI();
    }

    function updateQueueUI() {
        if (state.isQueueOpen) {
            elements.queuePanel.classList.add('open');
        } else {
            elements.queuePanel.classList.remove('open');
        }
    }

    // Expanded View
    function openExpandedView() {
        state.isExpanded = true;
        elements.expandedView.classList.add('open');
        document.body.style.overflow = 'hidden';

        // Sync play state
        if (state.isPlaying) {
            elements.expandedView.classList.add('playing');
            elements.expandedPlayPause.classList.add('playing');
        }
    }

    function closeExpandedView() {
        state.isExpanded = false;
        elements.expandedView.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Like Toggle
    function toggleLike() {
        state.isLiked = !state.isLiked;
        updateLikeUI();
        showToast(state.isLiked ? 'Added to Liked Songs' : 'Removed from Liked Songs');
    }

    function updateLikeUI() {
        if (state.isLiked) {
            elements.npLike.classList.add('active');
        } else {
            elements.npLike.classList.remove('active');
        }
    }

    // Navigation
    function handleNavClick(e) {
        e.preventDefault();
        elements.navItems.forEach(item => item.classList.remove('active'));
        e.currentTarget.classList.add('active');

        // Animate section
        const section = e.currentTarget.dataset.section;
        showToast(`Navigating to ${section.charAt(0).toUpperCase() + section.slice(1)}`);
    }

    // Card Interactions
    function handleCardClick(card) {
        // Simulate selecting a song/album
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);

        // If it's a play button, start playing
        if (!state.isPlaying) {
            togglePlay();
        }
    }

    // Toast Notifications
    let toastTimeout = null;

    function showToast(message) {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        if (toastTimeout) {
            clearTimeout(toastTimeout);
        }

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 120px;
            left: 50%;
            transform: translateX(-50%) translateY(20px);
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 12px 24px;
            border-radius: 24px;
            color: white;
            font-size: 0.9rem;
            font-weight: 500;
            z-index: 1000;
            opacity: 0;
            transition: all 0.3s ease;
        `;

        document.body.appendChild(toast);

        // Trigger animation
        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        });

        toastTimeout = setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // Hover Effects for Cards
    function initCardHoverEffects() {
        const allCards = [...elements.cards, ...elements.cardsLarge];

        allCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                // Add subtle parallax effect
                card.addEventListener('mousemove', handleCardParallax);
            });

            card.addEventListener('mouseleave', () => {
                card.removeEventListener('mousemove', handleCardParallax);
                const artwork = card.querySelector('.card-artwork img, .card-large-artwork img');
                if (artwork) {
                    artwork.style.transform = '';
                }
            });
        });
    }

    function handleCardParallax(e) {
        const card = e.currentTarget;
        const artwork = card.querySelector('.card-artwork img, .card-large-artwork img');
        if (!artwork) return;

        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        artwork.style.transform = `scale(1.05) translate(${x * 10}px, ${y * 10}px)`;
    }

    // Keyboard Shortcuts
    function initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ignore if typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

            switch (e.code) {
                case 'Space':
                    e.preventDefault();
                    togglePlay();
                    break;
                case 'ArrowLeft':
                    if (e.shiftKey) {
                        skipPrev();
                    } else {
                        state.currentTime = Math.max(0, state.currentTime - 10);
                        state.progress = (state.currentTime / state.totalTime) * 100;
                        updateProgressUI();
                    }
                    break;
                case 'ArrowRight':
                    if (e.shiftKey) {
                        skipNext();
                    } else {
                        state.currentTime = Math.min(state.totalTime, state.currentTime + 10);
                        state.progress = (state.currentTime / state.totalTime) * 100;
                        updateProgressUI();
                    }
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setVolume(state.volume + 0.1);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    setVolume(state.volume - 0.1);
                    break;
                case 'KeyM':
                    toggleMute();
                    break;
                case 'KeyS':
                    toggleShuffle();
                    break;
                case 'KeyR':
                    toggleRepeat();
                    break;
                case 'KeyQ':
                    toggleQueue();
                    break;
                case 'KeyF':
                    if (state.isExpanded) {
                        closeExpandedView();
                    } else {
                        openExpandedView();
                    }
                    break;
                case 'Escape':
                    if (state.isExpanded) {
                        closeExpandedView();
                    }
                    if (state.isQueueOpen) {
                        closeQueue();
                    }
                    break;
            }
        });
    }

    // Initialize Ambient Background Animation
    function initAmbientAnimation() {
        const orbs = document.querySelectorAll('.gradient-orb');

        // Add mouse movement influence
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;

            orbs.forEach((orb, index) => {
                const factor = (index + 1) * 0.3;
                orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        });
    }

    // Scroll-based header background
    function initScrollEffects() {
        const contentScroll = document.querySelector('.content-scroll');
        const header = document.querySelector('.main-header');

        contentScroll.addEventListener('scroll', () => {
            if (contentScroll.scrollTop > 50) {
                header.style.background = 'rgba(10, 10, 15, 0.95)';
                header.style.backdropFilter = 'blur(20px)';
            } else {
                header.style.background = 'linear-gradient(180deg, rgba(10, 10, 15, 0.9) 0%, transparent 100%)';
                header.style.backdropFilter = 'none';
            }
        });
    }

    // Event Listeners
    function initEventListeners() {
        // Play/Pause
        elements.playPauseBtn.addEventListener('click', togglePlay);
        elements.expandedPlayPause.addEventListener('click', togglePlay);
        elements.heroPlay.addEventListener('click', togglePlay);

        // Card play buttons
        elements.cardPlayBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                handleCardClick(btn.closest('.card, .card-large'));
            });
        });

        // Skip
        elements.prevBtn.addEventListener('click', skipPrev);
        elements.nextBtn.addEventListener('click', skipNext);
        elements.expandedPrev.addEventListener('click', skipPrev);
        elements.expandedNext.addEventListener('click', skipNext);

        // Shuffle & Repeat
        elements.shuffleBtn.addEventListener('click', toggleShuffle);
        elements.repeatBtn.addEventListener('click', toggleRepeat);
        elements.expandedShuffle.addEventListener('click', toggleShuffle);
        elements.expandedRepeat.addEventListener('click', toggleRepeat);

        // Progress
        handleProgressDrag(elements.progressBar);
        handleProgressDrag(elements.expandedProgressBar, true);

        // Volume
        elements.volumeBtn.addEventListener('click', toggleMute);
        handleVolumeDrag();

        // Queue
        elements.queueToggle.addEventListener('click', toggleQueue);
        elements.queueClose.addEventListener('click', closeQueue);

        // Expanded View
        elements.expandBtn.addEventListener('click', openExpandedView);
        elements.npArtwork.addEventListener('click', openExpandedView);
        elements.expandedClose.addEventListener('click', closeExpandedView);

        // Like
        elements.npLike.addEventListener('click', toggleLike);

        // Navigation
        elements.navItems.forEach(item => {
            item.addEventListener('click', handleNavClick);
        });

        // Cards
        elements.cards.forEach(card => {
            card.addEventListener('click', () => handleCardClick(card));
        });
        elements.cardsLarge.forEach(card => {
            card.addEventListener('click', () => handleCardClick(card));
        });
        elements.trendingItems.forEach(item => {
            item.addEventListener('click', () => handleCardClick(item));
        });

        // Queue items
        document.querySelectorAll('.queue-item').forEach(item => {
            item.addEventListener('click', () => {
                item.style.background = 'var(--glass-hover)';
                setTimeout(() => {
                    item.style.background = '';
                }, 200);
                if (!state.isPlaying) togglePlay();
            });
        });

        // Playlist items
        document.querySelectorAll('.playlist-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('Loading playlist...');
            });
        });

        // Close expanded view on background click
        elements.expandedView.addEventListener('click', (e) => {
            if (e.target === elements.expandedView || e.target.classList.contains('expanded-bg')) {
                closeExpandedView();
            }
        });
    }

    // Initialize
    function init() {
        initEventListeners();
        initKeyboardShortcuts();
        initCardHoverEffects();
        initAmbientAnimation();
        initScrollEffects();
        updateVolumeUI();
        updateProgressUI();

        // Show welcome toast
        setTimeout(() => {
            showToast('Press Space to play, Q for queue, F for fullscreen');
        }, 1500);
    }

    init();
});
