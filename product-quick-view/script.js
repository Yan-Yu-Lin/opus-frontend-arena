/**
 * CURATED - Product Quick View
 * Interactive functionality for e-commerce product page
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initAnimations();
    initGallery();
    initZoom();
    initColorSwatches();
    initSizeSelector();
    initQuantitySelector();
    initAddToCart();
    initWishlist();
    initTabs();
    initRatingBars();
    initHelpfulButtons();
    initQuickAdd();
});

/**
 * Scroll-triggered animations
 */
function initAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // Trigger initial animations for elements already in view
    setTimeout(() => {
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('animated');
            }
        });
    }, 100);
}

/**
 * Image Gallery
 */
function initGallery() {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const newSrc = thumb.dataset.image;

            // Fade out
            mainImage.style.opacity = '0';
            mainImage.style.transform = 'scale(0.98)';

            setTimeout(() => {
                mainImage.src = newSrc;
                // Fade in
                mainImage.style.opacity = '1';
                mainImage.style.transform = 'scale(1)';
            }, 200);

            // Update active state
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });

    // Add transition styles
    mainImage.style.transition = 'opacity 0.2s ease, transform 0.3s ease';
}

/**
 * Image Zoom on Hover
 */
function initZoom() {
    const mainImageWrapper = document.querySelector('.main-image-wrapper');
    const mainImage = document.getElementById('mainImage');
    const zoomLens = document.getElementById('zoomLens');
    const zoomResult = document.getElementById('zoomResult');

    if (!mainImageWrapper || !mainImage || !zoomLens || !zoomResult) return;

    // Only enable zoom on larger screens
    if (window.innerWidth < 1200) return;

    let isZooming = false;

    mainImageWrapper.addEventListener('mouseenter', () => {
        isZooming = true;
        zoomResult.classList.add('active');
        zoomResult.style.backgroundImage = `url(${mainImage.src})`;
    });

    mainImageWrapper.addEventListener('mouseleave', () => {
        isZooming = false;
        zoomResult.classList.remove('active');
    });

    mainImageWrapper.addEventListener('mousemove', (e) => {
        if (!isZooming) return;

        const rect = mainImageWrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate lens position
        const lensX = Math.max(0, Math.min(x, rect.width));
        const lensY = Math.max(0, Math.min(y, rect.height));

        zoomLens.style.left = `${lensX}px`;
        zoomLens.style.top = `${lensY}px`;

        // Calculate zoom result position
        const zoomFactor = 2;
        const bgPosX = (x / rect.width) * 100;
        const bgPosY = (y / rect.height) * 100;

        zoomResult.style.backgroundSize = `${rect.width * zoomFactor}px ${rect.height * zoomFactor}px`;
        zoomResult.style.backgroundPosition = `${bgPosX}% ${bgPosY}%`;
    });
}

/**
 * Color Swatch Selection
 */
function initColorSwatches() {
    const swatches = document.querySelectorAll('.color-swatch');
    const selectedColorText = document.getElementById('selectedColor');

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            // Update active state
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');

            // Update selected text
            const colorName = swatch.dataset.color;
            if (selectedColorText) {
                selectedColorText.textContent = colorName;
            }

            // Animate selection
            swatch.style.transform = 'scale(1.1)';
            setTimeout(() => {
                swatch.style.transform = 'scale(1)';
            }, 150);
        });

        swatch.style.transition = 'transform 0.15s ease';
    });
}

/**
 * Size Selector
 */
function initSizeSelector() {
    const sizeButtons = document.querySelectorAll('.size-btn');

    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Add ripple effect
            createRipple(btn);
        });
    });
}

/**
 * Quantity Selector
 */
function initQuantitySelector() {
    const minusBtn = document.querySelector('.qty-btn.minus');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const qtyInput = document.querySelector('.qty-input');

    if (!minusBtn || !plusBtn || !qtyInput) return;

    minusBtn.addEventListener('click', () => {
        let value = parseInt(qtyInput.value) || 1;
        if (value > 1) {
            qtyInput.value = value - 1;
            animateValue(qtyInput, 'down');
        }
    });

    plusBtn.addEventListener('click', () => {
        let value = parseInt(qtyInput.value) || 1;
        const max = parseInt(qtyInput.max) || 10;
        if (value < max) {
            qtyInput.value = value + 1;
            animateValue(qtyInput, 'up');
        }
    });

    qtyInput.addEventListener('change', () => {
        let value = parseInt(qtyInput.value) || 1;
        const min = parseInt(qtyInput.min) || 1;
        const max = parseInt(qtyInput.max) || 10;

        if (value < min) qtyInput.value = min;
        if (value > max) qtyInput.value = max;
    });
}

/**
 * Animate quantity value change
 */
function animateValue(input, direction) {
    input.style.transform = direction === 'up' ? 'translateY(-5px)' : 'translateY(5px)';
    input.style.opacity = '0.5';
    input.style.transition = 'all 0.1s ease';

    setTimeout(() => {
        input.style.transform = 'translateY(0)';
        input.style.opacity = '1';
    }, 100);
}

/**
 * Add to Cart Button
 */
function initAddToCart() {
    const addToCartBtn = document.getElementById('addToCartBtn');
    const cartCount = document.querySelector('.cart-count');

    if (!addToCartBtn) return;

    addToCartBtn.addEventListener('click', () => {
        // Prevent double-click
        if (addToCartBtn.classList.contains('success')) return;

        // Add success state
        addToCartBtn.classList.add('success');

        // Update cart count
        if (cartCount) {
            const currentCount = parseInt(cartCount.textContent) || 0;
            const qtyInput = document.querySelector('.qty-input');
            const qty = parseInt(qtyInput?.value) || 1;
            cartCount.textContent = currentCount + qty;

            // Animate cart count
            cartCount.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartCount.style.transform = 'scale(1)';
            }, 200);
            cartCount.style.transition = 'transform 0.2s ease';
        }

        // Show toast
        showToast('Added to cart successfully!');

        // Reset button after delay
        setTimeout(() => {
            addToCartBtn.classList.remove('success');
        }, 2000);
    });
}

/**
 * Wishlist Button
 */
function initWishlist() {
    const wishlistBtn = document.querySelector('.btn-wishlist');

    if (!wishlistBtn) return;

    wishlistBtn.addEventListener('click', () => {
        wishlistBtn.classList.toggle('active');

        const isActive = wishlistBtn.classList.contains('active');
        showToast(isActive ? 'Added to wishlist!' : 'Removed from wishlist');

        // Animate heart
        wishlistBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            wishlistBtn.style.transform = 'scale(1)';
        }, 150);
        wishlistBtn.style.transition = 'transform 0.15s ease, color 0.25s ease, background-color 0.25s ease';
    });
}

/**
 * Tabs System
 */
function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    const panels = document.querySelectorAll('.tab-panel');
    const indicator = document.querySelector('.tab-indicator');

    if (!tabs.length || !indicator) return;

    // Set initial indicator position
    updateIndicator(tabs[0]);

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.tab;
            const targetPanel = document.getElementById(targetId);

            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update panels
            panels.forEach(p => p.classList.remove('active'));
            if (targetPanel) {
                targetPanel.classList.add('active');
            }

            // Update indicator
            updateIndicator(tab);
        });
    });

    function updateIndicator(activeTab) {
        const tabRect = activeTab.getBoundingClientRect();
        const containerRect = activeTab.parentElement.getBoundingClientRect();

        indicator.style.width = `${tabRect.width}px`;
        indicator.style.left = `${tabRect.left - containerRect.left}px`;
    }

    // Update on resize
    window.addEventListener('resize', () => {
        const activeTab = document.querySelector('.tab.active');
        if (activeTab) {
            updateIndicator(activeTab);
        }
    });
}

/**
 * Animate Rating Bars
 */
function initRatingBars() {
    const bars = document.querySelectorAll('.bar-fill');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const fill = bar.style.getPropertyValue('--fill');
                bar.style.width = '0%';

                setTimeout(() => {
                    bar.style.width = fill;
                }, 100);

                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    bars.forEach(bar => {
        bar.style.width = '0%';
        observer.observe(bar);
    });
}

/**
 * Helpful Buttons
 */
function initHelpfulButtons() {
    const helpfulBtns = document.querySelectorAll('.helpful-btn');

    helpfulBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Extract current count
            const text = btn.textContent;
            const match = text.match(/\((\d+)\)/);

            if (match) {
                const currentCount = parseInt(match[1]);
                const newCount = currentCount + 1;
                btn.textContent = `Helpful (${newCount})`;
                btn.style.color = 'var(--color-accent)';
                btn.style.borderColor = 'var(--color-accent)';
                btn.disabled = true;

                showToast('Thanks for your feedback!');
            }
        });
    });
}

/**
 * Quick Add Buttons on Related Products
 */
function initQuickAdd() {
    const quickAddBtns = document.querySelectorAll('.quick-add');

    quickAddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();

            const productCard = btn.closest('.product-card');
            const productName = productCard?.querySelector('h3')?.textContent || 'Item';

            // Animate button
            btn.textContent = '...';
            btn.style.transform = 'scale(0.9)';

            setTimeout(() => {
                btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12L10 17L20 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
                btn.style.transform = 'scale(1)';
                btn.style.backgroundColor = 'var(--color-success)';
                btn.style.color = 'var(--color-bg)';

                // Update cart count
                const cartCount = document.querySelector('.cart-count');
                if (cartCount) {
                    const currentCount = parseInt(cartCount.textContent) || 0;
                    cartCount.textContent = currentCount + 1;
                }

                showToast(`${productName} added to cart!`);

                // Reset button
                setTimeout(() => {
                    btn.textContent = '+';
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                }, 1500);
            }, 500);
        });

        btn.style.transition = 'all 0.2s ease';
    });
}

/**
 * Toast Notification
 */
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = toast?.querySelector('.toast-message');

    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Create Ripple Effect
 */
function createRipple(element) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.4);
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.marginLeft = `-${size / 2}px`;
    ripple.style.marginTop = `-${size / 2}px`;

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/**
 * Smooth scroll for anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/**
 * Newsletter Form
 */
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input[type="email"]');

        if (input && input.value) {
            showToast('Thanks for subscribing!');
            input.value = '';
        }
    });
}
