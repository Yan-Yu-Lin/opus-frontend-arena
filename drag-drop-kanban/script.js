/**
 * Flow Board - Editorial Kanban
 * A refined drag & drop task management experience
 */

(function () {
    'use strict';

    // ============================================
    // Configuration & State
    // ============================================

    const STORAGE_KEY = 'flowboard_data';

    const DEFAULT_COLUMNS = [
        { id: 'todo', title: 'To Do' },
        { id: 'progress', title: 'In Progress' },
        { id: 'done', title: 'Done' }
    ];

    const SAMPLE_CARDS = [
        {
            id: generateId(),
            title: 'Review project requirements',
            description: 'Go through the initial brief and note key deliverables',
            priority: 'high',
            columnId: 'todo',
            createdAt: Date.now() - 86400000
        },
        {
            id: generateId(),
            title: 'Create wireframes',
            description: 'Sketch out the main user flows',
            priority: 'medium',
            columnId: 'todo',
            createdAt: Date.now() - 72000000
        },
        {
            id: generateId(),
            title: 'Set up development environment',
            description: '',
            priority: 'low',
            columnId: 'progress',
            createdAt: Date.now() - 50000000
        },
        {
            id: generateId(),
            title: 'Research competitor products',
            description: 'Analyze 3-5 similar solutions in the market',
            priority: 'medium',
            columnId: 'done',
            createdAt: Date.now() - 100000000
        }
    ];

    let state = {
        columns: DEFAULT_COLUMNS,
        cards: []
    };

    let dragState = {
        draggedCard: null,
        draggedElement: null,
        sourceColumn: null,
        placeholder: null
    };

    // ============================================
    // DOM References
    // ============================================

    const board = document.getElementById('board');
    const modalOverlay = document.getElementById('modalOverlay');
    const cardModal = document.getElementById('cardModal');
    const cardForm = document.getElementById('cardForm');
    const cardTitleInput = document.getElementById('cardTitle');
    const cardDescriptionInput = document.getElementById('cardDescription');
    const modalClose = document.getElementById('modalClose');
    const cancelBtn = document.getElementById('cancelBtn');
    const deleteZone = document.getElementById('deleteZone');
    const dateDisplay = document.querySelector('.date-display');

    let currentColumnId = null;

    // ============================================
    // Utilities
    // ============================================

    function generateId() {
        return 'card_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
    }

    function formatDate(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) return 'Today';
        if (days === 1) return 'Yesterday';
        if (days < 7) return `${days} days ago`;

        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
    }

    function formatHeaderDate() {
        const options = { weekday: 'long', month: 'long', day: 'numeric' };
        return new Date().toLocaleDateString('en-US', options);
    }

    // ============================================
    // Storage
    // ============================================

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
        }
    }

    function loadState() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                state.cards = parsed.cards || [];
                state.columns = parsed.columns || DEFAULT_COLUMNS;
            } else {
                // Load sample cards for first-time users
                state.cards = SAMPLE_CARDS;
                saveState();
            }
        } catch (e) {
            console.warn('Could not load from localStorage:', e);
            state.cards = SAMPLE_CARDS;
        }
    }

    // ============================================
    // Rendering
    // ============================================

    function render() {
        board.innerHTML = '';

        state.columns.forEach((column, index) => {
            const columnEl = createColumnElement(column, index);
            board.appendChild(columnEl);
        });

        updateAllCounts();
    }

    function createColumnElement(column, index) {
        const columnEl = document.createElement('div');
        columnEl.className = 'column';
        columnEl.dataset.column = column.id;
        columnEl.style.animationDelay = `${index * 0.1}s`;

        const cards = state.cards.filter(card => card.columnId === column.id);

        columnEl.innerHTML = `
            <div class="column-header">
                <h2 class="column-title">
                    ${column.title}
                    <span class="column-count">${cards.length}</span>
                </h2>
                <button class="add-card-btn" data-column="${column.id}" title="Add card">+</button>
            </div>
            <div class="cards-container" data-column="${column.id}">
                ${cards.length === 0 ? createEmptyState() : ''}
            </div>
        `;

        const container = columnEl.querySelector('.cards-container');

        cards.forEach((card, cardIndex) => {
            const cardEl = createCardElement(card, cardIndex);
            container.appendChild(cardEl);
        });

        // Column event listeners
        const addBtn = columnEl.querySelector('.add-card-btn');
        addBtn.addEventListener('click', () => openModal(column.id));

        // Drag & drop events for column
        container.addEventListener('dragover', handleDragOver);
        container.addEventListener('dragenter', handleDragEnter);
        container.addEventListener('dragleave', handleDragLeave);
        container.addEventListener('drop', handleDrop);

        return columnEl;
    }

    function createCardElement(card, index) {
        const cardEl = document.createElement('div');
        cardEl.className = 'card';
        cardEl.draggable = true;
        cardEl.dataset.cardId = card.id;
        cardEl.style.animationDelay = `${index * 0.05 + 0.1}s`;

        cardEl.innerHTML = `
            <div class="card-priority priority-${card.priority}"></div>
            <div class="card-content">
                <h3 class="card-title">${escapeHtml(card.title)}</h3>
                ${card.description ? `<p class="card-description">${escapeHtml(card.description)}</p>` : ''}
                <div class="card-footer">
                    <span class="card-date">${formatDate(card.createdAt)}</span>
                    <button class="card-delete" title="Delete card">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3,6 5,6 21,6"></polyline>
                            <path d="M19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1 2-2h4a2,2 0 0,1 2,2v2"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;

        // Card event listeners
        cardEl.addEventListener('dragstart', handleDragStart);
        cardEl.addEventListener('dragend', handleDragEnd);

        const deleteBtn = cardEl.querySelector('.card-delete');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteCard(card.id);
        });

        return cardEl;
    }

    function createEmptyState() {
        return `
            <div class="empty-state">
                <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="12" y1="8" x2="12" y2="16"></line>
                    <line x1="8" y1="12" x2="16" y2="12"></line>
                </svg>
                <p class="empty-state-text">No tasks yet</p>
            </div>
        `;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function updateAllCounts() {
        state.columns.forEach(column => {
            const count = state.cards.filter(card => card.columnId === column.id).length;
            const countEl = document.querySelector(`.column[data-column="${column.id}"] .column-count`);
            if (countEl) {
                countEl.textContent = count;
            }
        });
    }

    // ============================================
    // Drag & Drop
    // ============================================

    function handleDragStart(e) {
        const cardEl = e.target.closest('.card');
        if (!cardEl) return;

        dragState.draggedElement = cardEl;
        dragState.draggedCard = state.cards.find(c => c.id === cardEl.dataset.cardId);
        dragState.sourceColumn = dragState.draggedCard.columnId;

        cardEl.classList.add('dragging');

        // Set drag data
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', cardEl.dataset.cardId);

        // Show delete zone
        setTimeout(() => {
            deleteZone.classList.add('active');
        }, 100);

        // Create placeholder
        dragState.placeholder = document.createElement('div');
        dragState.placeholder.className = 'drop-placeholder';
    }

    function handleDragEnd(e) {
        const cardEl = e.target.closest('.card');
        if (cardEl) {
            cardEl.classList.remove('dragging');
        }

        // Clean up
        deleteZone.classList.remove('active', 'drag-over');

        document.querySelectorAll('.column').forEach(col => {
            col.classList.remove('drag-over');
        });

        if (dragState.placeholder && dragState.placeholder.parentNode) {
            dragState.placeholder.remove();
        }

        // Remove any empty states that might have been added
        document.querySelectorAll('.empty-state').forEach(el => {
            const container = el.closest('.cards-container');
            if (container && container.querySelectorAll('.card').length > 0) {
                el.remove();
            }
        });

        dragState = {
            draggedCard: null,
            draggedElement: null,
            sourceColumn: null,
            placeholder: null
        };
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';

        if (!dragState.draggedCard || !dragState.placeholder) return;

        const container = e.target.closest('.cards-container');
        if (!container) return;

        // Remove empty state if present
        const emptyState = container.querySelector('.empty-state');
        if (emptyState) {
            emptyState.style.display = 'none';
        }

        const afterElement = getDragAfterElement(container, e.clientY);

        if (!container.contains(dragState.placeholder)) {
            if (afterElement) {
                container.insertBefore(dragState.placeholder, afterElement);
            } else {
                container.appendChild(dragState.placeholder);
            }
        } else {
            if (afterElement) {
                if (dragState.placeholder.nextSibling !== afterElement) {
                    container.insertBefore(dragState.placeholder, afterElement);
                }
            } else {
                if (dragState.placeholder.nextSibling !== null) {
                    container.appendChild(dragState.placeholder);
                }
            }
        }
    }

    function handleDragEnter(e) {
        e.preventDefault();
        const column = e.target.closest('.column');
        if (column) {
            column.classList.add('drag-over');
        }
    }

    function handleDragLeave(e) {
        const column = e.target.closest('.column');
        if (column && !column.contains(e.relatedTarget)) {
            column.classList.remove('drag-over');
        }
    }

    function handleDrop(e) {
        e.preventDefault();

        const container = e.target.closest('.cards-container');
        if (!container || !dragState.draggedCard) return;

        const newColumnId = container.dataset.column;
        const cards = Array.from(container.querySelectorAll('.card:not(.dragging)'));
        const afterElement = getDragAfterElement(container, e.clientY);

        // Calculate new position
        let newIndex;
        if (afterElement) {
            const afterCard = state.cards.find(c => c.id === afterElement.dataset.cardId);
            const cardsInColumn = state.cards.filter(c => c.columnId === newColumnId);
            newIndex = cardsInColumn.indexOf(afterCard);
        } else {
            newIndex = state.cards.filter(c => c.columnId === newColumnId).length;
        }

        // Move card in state
        moveCard(dragState.draggedCard.id, newColumnId, newIndex);

        // Re-render
        render();
    }

    function getDragAfterElement(container, y) {
        const draggableElements = [
            ...container.querySelectorAll('.card:not(.dragging):not(.drop-placeholder)')
        ];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // ============================================
    // Delete Zone
    // ============================================

    deleteZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        deleteZone.classList.add('drag-over');
    });

    deleteZone.addEventListener('dragleave', (e) => {
        deleteZone.classList.remove('drag-over');
    });

    deleteZone.addEventListener('drop', (e) => {
        e.preventDefault();

        if (dragState.draggedCard) {
            deleteCard(dragState.draggedCard.id, true);
        }

        deleteZone.classList.remove('active', 'drag-over');
    });

    // ============================================
    // Card Operations
    // ============================================

    function addCard(columnId, title, description, priority) {
        const newCard = {
            id: generateId(),
            title: title.trim(),
            description: description.trim(),
            priority: priority,
            columnId: columnId,
            createdAt: Date.now()
        };

        state.cards.unshift(newCard);
        saveState();
        render();
    }

    function deleteCard(cardId, skipAnimation = false) {
        if (!skipAnimation) {
            const cardEl = document.querySelector(`[data-card-id="${cardId}"]`);
            if (cardEl) {
                cardEl.style.transform = 'scale(0.8)';
                cardEl.style.opacity = '0';
                cardEl.style.transition = 'all 0.2s ease-out';

                setTimeout(() => {
                    state.cards = state.cards.filter(c => c.id !== cardId);
                    saveState();
                    render();
                }, 200);
                return;
            }
        }

        state.cards = state.cards.filter(c => c.id !== cardId);
        saveState();
        render();
    }

    function moveCard(cardId, newColumnId, newIndex) {
        const card = state.cards.find(c => c.id === cardId);
        if (!card) return;

        // Remove from current position
        state.cards = state.cards.filter(c => c.id !== cardId);

        // Update column
        card.columnId = newColumnId;

        // Get cards in target column
        const cardsInColumn = state.cards.filter(c => c.columnId === newColumnId);

        // Calculate insertion index in full array
        if (newIndex >= cardsInColumn.length) {
            // Add to end of column
            const lastCardInColumn = cardsInColumn[cardsInColumn.length - 1];
            if (lastCardInColumn) {
                const insertIndex = state.cards.indexOf(lastCardInColumn) + 1;
                state.cards.splice(insertIndex, 0, card);
            } else {
                state.cards.push(card);
            }
        } else {
            // Insert at specific position
            const targetCard = cardsInColumn[newIndex];
            if (targetCard) {
                const insertIndex = state.cards.indexOf(targetCard);
                state.cards.splice(insertIndex, 0, card);
            } else {
                state.cards.push(card);
            }
        }

        saveState();
    }

    // ============================================
    // Modal
    // ============================================

    function openModal(columnId) {
        currentColumnId = columnId;
        modalOverlay.classList.add('active');
        cardTitleInput.value = '';
        cardDescriptionInput.value = '';
        document.querySelector('input[name="priority"][value="medium"]').checked = true;

        setTimeout(() => {
            cardTitleInput.focus();
        }, 200);
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        currentColumnId = null;
    }

    modalClose.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    cardForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = cardTitleInput.value;
        const description = cardDescriptionInput.value;
        const priority = document.querySelector('input[name="priority"]:checked').value;

        if (title.trim() && currentColumnId) {
            addCard(currentColumnId, title, description, priority);
            closeModal();
        }
    });

    // ============================================
    // Initialize
    // ============================================

    function init() {
        // Set header date
        dateDisplay.textContent = formatHeaderDate();

        // Load saved state
        loadState();

        // Initial render
        render();

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Quick add with 'n' key (when not in modal or input)
            if (e.key === 'n' && !modalOverlay.classList.contains('active') &&
                !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
                openModal('todo');
            }
        });
    }

    // Start the app
    init();

})();
