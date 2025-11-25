/**
 * TYPEX // Speed Terminal
 * A brutalist typing speed test game
 */

// ═══════════════════════════════════════════════════════════════
// QUOTES DATABASE
// ═══════════════════════════════════════════════════════════════

const QUOTES = [
    "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.",
    "In the middle of difficulty lies opportunity. Every problem is a gift without it we would not grow.",
    "Code is like humor. When you have to explain it, it's bad. Simple code is elegant code.",
    "First, solve the problem. Then, write the code. Programming is thinking, not typing.",
    "The best error message is the one that never shows up. Prevention is better than debugging.",
    "Talk is cheap. Show me the code. Actions speak louder than words in programming.",
    "Simplicity is the soul of efficiency. Complex solutions are often the wrong solutions.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Programming isn't about what you know; it's about what you can figure out when faced with the unknown.",
    "The function of good software is to make the complex appear to be simple and intuitive.",
    "Clean code always looks like it was written by someone who cares about the craft.",
    "Before software can be reusable it first has to be usable. Start with the basics.",
    "The most disastrous thing that you can ever learn is your first programming language.",
    "Debugging is twice as hard as writing the code in the first place.",
    "Programs must be written for people to read, and only incidentally for machines to execute.",
    "It's not a bug; it's an undocumented feature waiting to be discovered.",
    "The best way to predict the future is to implement it yourself today.",
    "Measuring programming progress by lines of code is like measuring aircraft progress by weight.",
    "Walking on water and developing software from a specification are easy if both are frozen solid.",
    "The computer was born to solve problems that did not exist before its creation.",
    "A language that doesn't affect the way you think about programming is not worth knowing.",
    "Experience is the name everyone gives to their mistakes. Learn from every error you make.",
    "The only way to learn a new programming language is by writing programs in it daily.",
    "Computers are good at following instructions, but not at reading your mind.",
    "Programming is the art of telling another human being what one wants the computer to do.",
    "The amateur practices until they get it right. The professional practices until they never get it wrong.",
    "Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.",
    "Sometimes it pays to stay in bed on Monday, rather than spending the rest of the week debugging code.",
    "Truth can only be found in one place: the code itself. Documentation lies, code doesn't.",
    "Java is to JavaScript what car is to carpet. Don't let the names confuse you.",
    "There are only two hard things in Computer Science: cache invalidation and naming things.",
    "Software is like entropy: it is difficult to grasp, weighs nothing, and obeys the second law.",
    "If debugging is the process of removing software bugs, then programming must be putting them in.",
    "The best thing about a boolean is even if you are wrong, you are only off by a bit.",
    "A good programmer is someone who always looks both ways before crossing a one-way street.",
    "Deleted code is debugged code. Sometimes the best solution is to remove complexity entirely.",
    "One of my most productive days was throwing away a thousand lines of unnecessary code.",
    "Don't comment bad code, rewrite it. Comments should explain why, not what.",
    "Code never lies, comments sometimes do. Trust the implementation over documentation.",
    "Make it work, make it right, make it fast. In that order, never skip steps."
];

// ═══════════════════════════════════════════════════════════════
// GAME STATE
// ═══════════════════════════════════════════════════════════════

const GameState = {
    duration: 60,
    timeLeft: 60,
    isRunning: false,
    hasStarted: false,
    timerInterval: null,

    currentQuote: '',
    currentPosition: 0,
    typedChars: [],

    totalCharsTyped: 0,
    correctChars: 0,
    incorrectChars: 0,
    startTime: null,

    reset() {
        this.timeLeft = this.duration;
        this.isRunning = false;
        this.hasStarted = false;
        this.currentQuote = '';
        this.currentPosition = 0;
        this.typedChars = [];
        this.totalCharsTyped = 0;
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.startTime = null;

        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }
};

// ═══════════════════════════════════════════════════════════════
// DOM ELEMENTS
// ═══════════════════════════════════════════════════════════════

const DOM = {
    // Screens
    startScreen: document.getElementById('start-screen'),
    gameScreen: document.getElementById('game-screen'),
    resultsScreen: document.getElementById('results-screen'),

    // Start screen elements
    durationBtns: document.querySelectorAll('.duration-btn'),
    startBtn: document.getElementById('start-btn'),

    // Game screen elements
    timer: document.getElementById('timer'),
    wpm: document.getElementById('wpm'),
    accuracy: document.getElementById('accuracy'),
    chars: document.getElementById('chars'),
    quoteDisplay: document.getElementById('quote-display'),
    typingInput: document.getElementById('typing-input'),
    progressFill: document.getElementById('progress-fill'),

    // Results screen elements
    grade: document.getElementById('grade'),
    finalWpm: document.getElementById('final-wpm'),
    finalAccuracy: document.getElementById('final-accuracy'),
    finalChars: document.getElementById('final-chars'),
    finalErrors: document.getElementById('final-errors'),
    rawWpm: document.getElementById('raw-wpm'),
    correctCharsDisplay: document.getElementById('correct-chars'),
    testDuration: document.getElementById('test-duration'),
    restartBtn: document.getElementById('restart-btn'),
    homeBtn: document.getElementById('home-btn'),

    // Status
    statusText: document.querySelector('.status-text')
};

// ═══════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function getRandomQuote() {
    // Get multiple quotes to ensure enough text for typing
    const shuffled = [...QUOTES].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3).join(' ');
}

function calculateWPM() {
    if (!GameState.startTime) return 0;

    const timeElapsed = (Date.now() - GameState.startTime) / 1000 / 60; // in minutes
    if (timeElapsed === 0) return 0;

    // Standard: 5 characters = 1 word
    const words = GameState.correctChars / 5;
    return Math.round(words / timeElapsed);
}

function calculateRawWPM() {
    if (!GameState.startTime) return 0;

    const timeElapsed = (Date.now() - GameState.startTime) / 1000 / 60;
    if (timeElapsed === 0) return 0;

    const words = GameState.totalCharsTyped / 5;
    return Math.round(words / timeElapsed);
}

function calculateAccuracy() {
    if (GameState.totalCharsTyped === 0) return 100;
    return Math.round((GameState.correctChars / GameState.totalCharsTyped) * 100);
}

function getGrade(wpm, accuracy) {
    const score = wpm * (accuracy / 100);

    if (score >= 80 && accuracy >= 98) return { grade: 'S', class: 'grade-s' };
    if (score >= 60 && accuracy >= 95) return { grade: 'A+', class: 'grade-a' };
    if (score >= 50 && accuracy >= 92) return { grade: 'A', class: 'grade-a' };
    if (score >= 40 && accuracy >= 88) return { grade: 'B+', class: 'grade-b' };
    if (score >= 30 && accuracy >= 85) return { grade: 'B', class: 'grade-b' };
    if (score >= 20 && accuracy >= 80) return { grade: 'C', class: 'grade-c' };
    return { grade: 'D', class: 'grade-d' };
}

// ═══════════════════════════════════════════════════════════════
// SCREEN MANAGEMENT
// ═══════════════════════════════════════════════════════════════

function showScreen(screenId) {
    const screens = [DOM.startScreen, DOM.gameScreen, DOM.resultsScreen];

    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        // Small delay for transition effect
        setTimeout(() => {
            targetScreen.classList.add('active');
        }, 50);
    }
}

// ═══════════════════════════════════════════════════════════════
// QUOTE RENDERING
// ═══════════════════════════════════════════════════════════════

function renderQuote() {
    DOM.quoteDisplay.innerHTML = '';

    GameState.currentQuote.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = char;

        if (index === 0) {
            span.classList.add('current');
        }

        // Apply typed state
        if (index < GameState.typedChars.length) {
            const typedChar = GameState.typedChars[index];
            if (typedChar === char) {
                span.classList.add('correct');
            } else {
                span.classList.add('incorrect');
            }
            span.classList.remove('current');
        } else if (index === GameState.typedChars.length) {
            span.classList.add('current');
        }

        DOM.quoteDisplay.appendChild(span);
    });
}

function updateCharacterDisplay(index, isCorrect) {
    const chars = DOM.quoteDisplay.querySelectorAll('.char');

    // Update the character that was just typed
    if (chars[index]) {
        chars[index].classList.remove('current');
        chars[index].classList.add(isCorrect ? 'correct' : 'incorrect');
    }

    // Mark the next character as current
    if (chars[index + 1]) {
        chars[index + 1].classList.add('current');
    }
}

// ═══════════════════════════════════════════════════════════════
// TIMER
// ═══════════════════════════════════════════════════════════════

function startTimer() {
    GameState.timerInterval = setInterval(() => {
        GameState.timeLeft--;
        updateTimerDisplay();

        if (GameState.timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function updateTimerDisplay() {
    DOM.timer.textContent = GameState.timeLeft;

    // Add warning/critical classes
    DOM.timer.classList.remove('warning', 'critical');

    if (GameState.timeLeft <= 10) {
        DOM.timer.classList.add('critical');
    } else if (GameState.timeLeft <= 20) {
        DOM.timer.classList.add('warning');
    }
}

// ═══════════════════════════════════════════════════════════════
// STATS UPDATE
// ═══════════════════════════════════════════════════════════════

function updateStats() {
    const wpm = calculateWPM();
    const accuracy = calculateAccuracy();

    DOM.wpm.textContent = wpm;
    DOM.accuracy.innerHTML = `${accuracy}<span class="stat-unit">%</span>`;
    DOM.chars.textContent = GameState.correctChars;

    // Update progress
    const progress = (GameState.currentPosition / GameState.currentQuote.length) * 100;
    DOM.progressFill.style.width = `${Math.min(progress, 100)}%`;
}

// ═══════════════════════════════════════════════════════════════
// GAME LOGIC
// ═══════════════════════════════════════════════════════════════

function initGame() {
    GameState.reset();
    GameState.duration = GameState.duration;
    GameState.timeLeft = GameState.duration;
    GameState.currentQuote = getRandomQuote();

    renderQuote();
    updateTimerDisplay();
    updateStats();

    DOM.typingInput.value = '';
    DOM.typingInput.focus();
    DOM.progressFill.style.width = '0%';
    DOM.statusText.textContent = 'AWAITING INPUT';
}

function startGame() {
    if (GameState.hasStarted) return;

    GameState.hasStarted = true;
    GameState.isRunning = true;
    GameState.startTime = Date.now();

    DOM.statusText.textContent = 'TEST IN PROGRESS';

    startTimer();
}

function handleInput(e) {
    const inputValue = e.target.value;

    // Start the game on first input
    if (!GameState.hasStarted && inputValue.length > 0) {
        startGame();
    }

    if (!GameState.isRunning) return;

    // Process the latest character typed
    const lastCharIndex = inputValue.length - 1;
    const expectedChar = GameState.currentQuote[lastCharIndex];
    const typedChar = inputValue[lastCharIndex];

    // Handle backspace (input shortened)
    if (inputValue.length < GameState.typedChars.length) {
        // Recalculate from scratch for accuracy
        GameState.typedChars = inputValue.split('');
        GameState.currentPosition = inputValue.length;

        // Recalculate correct/incorrect
        let correct = 0;
        let incorrect = 0;
        GameState.typedChars.forEach((char, i) => {
            if (char === GameState.currentQuote[i]) {
                correct++;
            } else {
                incorrect++;
            }
        });
        GameState.correctChars = correct;
        GameState.incorrectChars = incorrect;
        GameState.totalCharsTyped = inputValue.length;

        renderQuote();
        updateStats();
        return;
    }

    // New character typed
    if (typedChar !== undefined) {
        GameState.typedChars.push(typedChar);
        GameState.totalCharsTyped++;
        GameState.currentPosition = inputValue.length;

        const isCorrect = typedChar === expectedChar;

        if (isCorrect) {
            GameState.correctChars++;
        } else {
            GameState.incorrectChars++;
            // Subtle shake on error
            DOM.quoteDisplay.classList.add('shake');
            setTimeout(() => DOM.quoteDisplay.classList.remove('shake'), 400);
        }

        updateCharacterDisplay(lastCharIndex, isCorrect);
        updateStats();

        // Check if quote is complete
        if (GameState.currentPosition >= GameState.currentQuote.length) {
            // Load next quote seamlessly
            loadNextQuote();
        }
    }
}

function loadNextQuote() {
    // Append more text
    const additionalQuote = ' ' + getRandomQuote();
    GameState.currentQuote += additionalQuote;
    renderQuote();

    // Flash success indicator
    DOM.quoteDisplay.classList.add('success-flash');
    setTimeout(() => DOM.quoteDisplay.classList.remove('success-flash'), 300);
}

function endGame() {
    GameState.isRunning = false;

    if (GameState.timerInterval) {
        clearInterval(GameState.timerInterval);
    }

    DOM.statusText.textContent = 'TEST COMPLETE';

    // Calculate final stats
    const finalWPM = calculateWPM();
    const finalAccuracy = calculateAccuracy();
    const rawWPM = calculateRawWPM();
    const gradeInfo = getGrade(finalWPM, finalAccuracy);

    // Populate results
    DOM.finalWpm.textContent = finalWPM;
    DOM.finalAccuracy.textContent = `${finalAccuracy}%`;
    DOM.finalChars.textContent = GameState.totalCharsTyped;
    DOM.finalErrors.textContent = GameState.incorrectChars;
    DOM.rawWpm.textContent = `${rawWPM} WPM`;
    DOM.correctCharsDisplay.textContent = GameState.correctChars;
    DOM.testDuration.textContent = `${GameState.duration}s`;

    // Set grade
    DOM.grade.textContent = gradeInfo.grade;
    DOM.grade.className = 'results-grade ' + gradeInfo.class;

    // Show results with glitch effect
    document.querySelector('.terminal').classList.add('glitch');
    setTimeout(() => {
        document.querySelector('.terminal').classList.remove('glitch');
        showScreen('results-screen');
    }, 200);
}

// ═══════════════════════════════════════════════════════════════
// EVENT LISTENERS
// ═══════════════════════════════════════════════════════════════

// Duration selection
DOM.durationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        DOM.durationBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        GameState.duration = parseInt(btn.dataset.duration);
    });
});

// Start button
DOM.startBtn.addEventListener('click', () => {
    showScreen('game-screen');
    setTimeout(() => {
        initGame();
    }, 100);
});

// Typing input
DOM.typingInput.addEventListener('input', handleInput);

// Prevent paste
DOM.typingInput.addEventListener('paste', (e) => {
    e.preventDefault();
});

// Restart button
DOM.restartBtn.addEventListener('click', () => {
    showScreen('game-screen');
    setTimeout(() => {
        initGame();
    }, 100);
});

// Home button
DOM.homeBtn.addEventListener('click', () => {
    GameState.reset();
    DOM.statusText.textContent = 'SYSTEM READY';
    showScreen('start-screen');
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // ESC - reset/go home
    if (e.key === 'Escape') {
        if (GameState.isRunning) {
            endGame();
        } else {
            GameState.reset();
            DOM.statusText.textContent = 'SYSTEM READY';
            showScreen('start-screen');
        }
    }

    // TAB - restart (when in game or results)
    if (e.key === 'Tab') {
        e.preventDefault();
        if (DOM.gameScreen.classList.contains('active') || DOM.resultsScreen.classList.contains('active')) {
            showScreen('game-screen');
            setTimeout(() => {
                initGame();
            }, 100);
        }
    }

    // Keep focus on input during game
    if (DOM.gameScreen.classList.contains('active') && GameState.isRunning) {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) {
            DOM.typingInput.focus();
        }
    }
});

// Maintain focus
DOM.gameScreen.addEventListener('click', () => {
    DOM.typingInput.focus();
});

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    // Set initial duration
    const activeDurationBtn = document.querySelector('.duration-btn.active');
    if (activeDurationBtn) {
        GameState.duration = parseInt(activeDurationBtn.dataset.duration);
    }

    // Focus start button for quick start
    DOM.startBtn.focus();
});
