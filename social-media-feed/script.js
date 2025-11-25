/**
 * VELVET - Social Media Feed
 * Interactive functionality and micro-interactions
 */

// ========================================
// DOM ELEMENTS
// ========================================

const elements = {
    // Navigation
    notificationsBtn: document.getElementById('notificationsBtn'),
    notificationsDropdown: document.getElementById('notificationsDropdown'),

    // Compose
    composeBtn: document.getElementById('composeBtn'),
    composeModal: document.getElementById('composeModal'),
    closeModal: document.getElementById('closeModal'),
    postTextarea: document.getElementById('postTextarea'),
    composePreview: document.getElementById('composePreview'),
    previewImage: document.getElementById('previewImage'),
    removePreview: document.getElementById('removePreview'),
    addImageBtn: document.getElementById('addImageBtn'),
    submitPost: document.getElementById('submitPost'),

    // Feed
    feed: document.getElementById('feed'),
    storiesContainer: document.getElementById('storiesContainer'),

    // Like animation
    likeAnimation: document.getElementById('likeAnimation'),
};

// ========================================
// STATE
// ========================================

const state = {
    selectedImage: null,
    notificationsOpen: false,
    lastTap: 0,
};

// ========================================
// NOTIFICATIONS
// ========================================

function toggleNotifications() {
    state.notificationsOpen = !state.notificationsOpen;
    elements.notificationsDropdown.classList.toggle('active', state.notificationsOpen);

    if (state.notificationsOpen) {
        // Close on outside click
        setTimeout(() => {
            document.addEventListener('click', closeNotificationsOnOutsideClick);
        }, 0);
    }
}

function closeNotificationsOnOutsideClick(e) {
    if (!elements.notificationsDropdown.contains(e.target) &&
        !elements.notificationsBtn.contains(e.target)) {
        closeNotifications();
    }
}

function closeNotifications() {
    state.notificationsOpen = false;
    elements.notificationsDropdown.classList.remove('active');
    document.removeEventListener('click', closeNotificationsOnOutsideClick);
}

function markNotificationsAsRead() {
    const unreadItems = elements.notificationsDropdown.querySelectorAll('.notification-item.unread');
    const badge = elements.notificationsBtn.querySelector('.notification-badge');

    unreadItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.remove('unread');
        }, index * 100);
    });

    // Animate badge removal
    if (badge) {
        badge.style.transform = 'scale(0)';
        setTimeout(() => {
            badge.style.display = 'none';
        }, 200);
    }
}

// ========================================
// COMPOSE MODAL
// ========================================

function openComposeModal() {
    elements.composeModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus textarea after animation
    setTimeout(() => {
        elements.postTextarea.focus();
    }, 300);
}

function closeComposeModal() {
    elements.composeModal.classList.remove('active');
    document.body.style.overflow = '';

    // Reset form
    elements.postTextarea.value = '';
    clearImagePreview();
}

function handleImageSelection() {
    // Simulate image selection with a random Unsplash image
    const imageUrls = [
        'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1682695797221-8164ff1fafc9?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1682686581498-5e85c7228f2d?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1682687218147-9806132dc697?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop',
    ];

    const randomImage = imageUrls[Math.floor(Math.random() * imageUrls.length)];
    state.selectedImage = randomImage;

    elements.previewImage.src = randomImage;
    elements.composePreview.classList.add('active');

    // Add loading effect
    elements.previewImage.style.opacity = '0';
    elements.previewImage.onload = () => {
        elements.previewImage.style.transition = 'opacity 0.3s ease';
        elements.previewImage.style.opacity = '1';
    };
}

function clearImagePreview() {
    state.selectedImage = null;
    elements.composePreview.classList.remove('active');
    elements.previewImage.src = '';
}

function submitNewPost() {
    const content = elements.postTextarea.value.trim();

    if (!content && !state.selectedImage) {
        // Shake the textarea to indicate error
        elements.postTextarea.style.animation = 'shake 0.4s ease';
        setTimeout(() => {
            elements.postTextarea.style.animation = '';
        }, 400);
        return;
    }

    // Create new post element
    const newPost = createPostElement(content, state.selectedImage);

    // Insert at the top of the feed with animation
    newPost.style.opacity = '0';
    newPost.style.transform = 'translateY(-20px)';
    elements.feed.insertBefore(newPost, elements.feed.firstChild);

    // Trigger reflow and animate in
    requestAnimationFrame(() => {
        newPost.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        newPost.style.opacity = '1';
        newPost.style.transform = 'translateY(0)';
    });

    // Close modal
    closeComposeModal();

    // Scroll to top of feed
    elements.feed.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function createPostElement(content, imageUrl) {
    const post = document.createElement('article');
    post.className = imageUrl ? 'post' : 'post text-post';
    post.dataset.postId = Date.now();

    const timestamp = 'Just now';

    post.innerHTML = `
        <header class="post-header">
            <div class="post-author">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" alt="Aria Chen" class="author-avatar">
                <div class="author-info">
                    <span class="author-name">Aria Chen</span>
                    <span class="post-time">${timestamp}</span>
                </div>
            </div>
            <button class="post-menu-btn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="5" r="1.5"/>
                    <circle cx="12" cy="12" r="1.5"/>
                    <circle cx="12" cy="19" r="1.5"/>
                </svg>
            </button>
        </header>

        ${imageUrl ? `
        <div class="post-image-container">
            <img src="${imageUrl}" alt="Post image" class="post-image">
        </div>
        ` : `
        <div class="text-content">
            <p class="featured-text">${content}</p>
        </div>
        `}

        <div class="post-actions">
            <div class="actions-left">
                <button class="action-btn like-btn" data-liked="false">
                    <svg class="heart-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                    <svg class="heart-filled" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
                <button class="action-btn comment-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                </button>
                <button class="action-btn share-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22,2 15,22 11,13 2,9"/>
                    </svg>
                </button>
            </div>
            <button class="action-btn save-btn" data-saved="false">
                <svg class="bookmark-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
                <svg class="bookmark-filled" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
            </button>
        </div>

        <div class="post-content">
            <span class="like-count"><strong>0</strong> admirers</span>
            ${imageUrl && content ? `
            <p class="post-caption">
                <strong>Aria Chen</strong> ${content}
            </p>
            ` : ''}
            <button class="view-comments">View comments</button>
        </div>
    `;

    // Attach event listeners to new post
    attachPostEventListeners(post);

    return post;
}

// ========================================
// POST INTERACTIONS
// ========================================

function attachPostEventListeners(post) {
    const likeBtn = post.querySelector('.like-btn');
    const saveBtn = post.querySelector('.save-btn');
    const postImage = post.querySelector('.post-image-container');

    // Like button
    likeBtn?.addEventListener('click', () => toggleLike(likeBtn, post));

    // Save button
    saveBtn?.addEventListener('click', () => toggleSave(saveBtn));

    // Double-tap to like on image
    postImage?.addEventListener('click', (e) => handleDoubleTapLike(e, likeBtn, post));
}

function toggleLike(btn, post) {
    const isLiked = btn.dataset.liked === 'true';
    btn.dataset.liked = !isLiked;

    // Update like count
    const likeCountEl = post.querySelector('.like-count strong');
    if (likeCountEl) {
        const currentCount = parseInt(likeCountEl.textContent.replace(/,/g, ''));
        const newCount = isLiked ? currentCount - 1 : currentCount + 1;
        likeCountEl.textContent = formatNumber(newCount);
    }

    // Haptic feedback simulation (visual pulse)
    if (!isLiked) {
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 200);
    }
}

function toggleSave(btn) {
    const isSaved = btn.dataset.saved === 'true';
    btn.dataset.saved = !isSaved;
}

function handleDoubleTapLike(e, likeBtn, post) {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - state.lastTap;

    if (tapLength < 300 && tapLength > 0) {
        // Double tap detected
        if (likeBtn && likeBtn.dataset.liked !== 'true') {
            toggleLike(likeBtn, post);
        }

        // Show heart animation
        showLikeAnimation(e);
    }

    state.lastTap = currentTime;
}

function showLikeAnimation(e) {
    const animation = elements.likeAnimation;

    // Position at click location or center
    if (e) {
        animation.style.left = e.clientX + 'px';
        animation.style.top = e.clientY + 'px';
        animation.style.transform = 'translate(-50%, -50%) scale(0)';
    }

    animation.classList.add('active');

    setTimeout(() => {
        animation.classList.remove('active');
    }, 800);
}

// ========================================
// FOLLOW BUTTONS
// ========================================

function initializeFollowButtons() {
    const followBtns = document.querySelectorAll('.follow-btn');

    followBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const isFollowing = btn.classList.contains('following');

            if (isFollowing) {
                btn.classList.remove('following');
                btn.textContent = 'Follow';
            } else {
                btn.classList.add('following');
                btn.textContent = 'Following';

                // Add confetti-like animation
                createFollowParticles(btn);
            }
        });
    });
}

function createFollowParticles(btn) {
    const rect = btn.getBoundingClientRect();
    const particles = 8;

    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: var(--accent-primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
        `;

        document.body.appendChild(particle);

        const angle = (i / particles) * Math.PI * 2;
        const velocity = 50 + Math.random() * 30;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 600,
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        }).onfinish = () => particle.remove();
    }
}

// ========================================
// STORIES
// ========================================

function initializeStories() {
    const stories = document.querySelectorAll('.story[data-has-story="true"]');

    stories.forEach(story => {
        story.addEventListener('click', () => {
            const ring = story.querySelector('.story-ring');

            // Mark as viewed
            if (ring.classList.contains('unviewed')) {
                ring.classList.remove('unviewed');
                ring.classList.add('viewed');

                // Show story viewer (placeholder animation)
                showStoryViewer(story);
            }
        });
    });
}

function showStoryViewer(story) {
    // Create a simple overlay to simulate story viewing
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.95);
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    const img = story.querySelector('img');
    const userName = story.querySelector('.story-name').textContent;

    overlay.innerHTML = `
        <div style="text-align: center; color: white;">
            <img src="${img.src}" alt="${userName}" style="width: 80px; height: 80px; border-radius: 50%; margin-bottom: 1rem; border: 3px solid var(--accent-primary);">
            <p style="font-size: 1.25rem; margin-bottom: 0.5rem;">${userName}</p>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Viewing story...</p>
        </div>
    `;

    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
        overlay.style.opacity = '1';
    });

    // Auto-close after 2 seconds
    setTimeout(() => {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    }, 2000);

    // Close on click
    overlay.addEventListener('click', () => {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    });
}

// ========================================
// HORIZONTAL SCROLL
// ========================================

function initializeHorizontalScroll() {
    const container = elements.storiesContainer;

    let isScrolling = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
        isScrolling = true;
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
        container.style.cursor = 'grabbing';
    });

    container.addEventListener('mouseleave', () => {
        isScrolling = false;
        container.style.cursor = 'grab';
    });

    container.addEventListener('mouseup', () => {
        isScrolling = false;
        container.style.cursor = 'grab';
    });

    container.addEventListener('mousemove', (e) => {
        if (!isScrolling) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    });

    container.style.cursor = 'grab';
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
}

// Add shake animation keyframes dynamically
function addShakeAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-8px); }
            50% { transform: translateX(8px); }
            75% { transform: translateX(-8px); }
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// SMOOTH SCROLL FOR INTERNAL LINKS
// ========================================

function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// SHARE BUTTON FUNCTIONALITY
// ========================================

function initializeShareButtons() {
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            // Simple share simulation with visual feedback
            btn.style.transform = 'scale(1.2) rotate(15deg)';

            setTimeout(() => {
                btn.style.transform = '';
            }, 300);

            // If Web Share API is available
            if (navigator.share) {
                try {
                    await navigator.share({
                        title: 'Velvet - Social Feed',
                        text: 'Check out this amazing post on Velvet!',
                        url: window.location.href
                    });
                } catch (err) {
                    console.log('Share cancelled');
                }
            }
        });
    });
}

// ========================================
// LAZY LOADING IMAGES
// ========================================

function initializeLazyLoading() {
    const images = document.querySelectorAll('.post-image, .author-avatar');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.1
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Escape to close modals
        if (e.key === 'Escape') {
            if (elements.composeModal.classList.contains('active')) {
                closeComposeModal();
            }
            if (state.notificationsOpen) {
                closeNotifications();
            }
        }

        // N to open compose (when not in input)
        if (e.key === 'n' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            openComposeModal();
        }
    });
}

// ========================================
// INITIALIZATION
// ========================================

function init() {
    // Add custom animations
    addShakeAnimation();

    // Initialize all features
    initializeFollowButtons();
    initializeStories();
    initializeHorizontalScroll();
    initializeSmoothScroll();
    initializeShareButtons();
    initializeLazyLoading();
    initializeKeyboardShortcuts();

    // Attach event listeners to existing posts
    document.querySelectorAll('.post').forEach(post => {
        attachPostEventListeners(post);
    });

    // Event Listeners
    elements.notificationsBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleNotifications();
    });

    // Mark notifications as read button
    document.querySelector('.mark-read-btn')?.addEventListener('click', markNotificationsAsRead);

    elements.composeBtn?.addEventListener('click', openComposeModal);
    elements.closeModal?.addEventListener('click', closeComposeModal);

    // Close modal on overlay click
    elements.composeModal?.addEventListener('click', (e) => {
        if (e.target === elements.composeModal) {
            closeComposeModal();
        }
    });

    elements.addImageBtn?.addEventListener('click', handleImageSelection);
    elements.removePreview?.addEventListener('click', clearImagePreview);
    elements.submitPost?.addEventListener('click', submitNewPost);

    // Enable submit button based on content
    elements.postTextarea?.addEventListener('input', () => {
        const hasContent = elements.postTextarea.value.trim() || state.selectedImage;
        elements.submitPost.disabled = !hasContent;
    });

    // Add entrance animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    console.log('Velvet Social Feed initialized');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
