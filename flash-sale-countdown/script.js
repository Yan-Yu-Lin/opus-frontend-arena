/**
 * MAISON NOIR - Private Sale Event
 * Flash Sale Countdown Page
 */

// ============================================================================
// Product Data
// ============================================================================

const products = [
    {
        id: 1,
        name: "Midnight Velvet Clutch",
        category: "accessories",
        originalPrice: 450,
        salePrice: 225,
        discount: 50,
        stock: 3,
        maxStock: 15,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop"
    },
    {
        id: 2,
        name: "Cashmere Noir Coat",
        category: "apparel",
        originalPrice: 1800,
        salePrice: 990,
        discount: 45,
        stock: 5,
        maxStock: 12,
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop"
    },
    {
        id: 3,
        name: "Artisan Gold Candle Set",
        category: "home",
        originalPrice: 185,
        salePrice: 111,
        discount: 40,
        stock: 12,
        maxStock: 30,
        image: "https://images.unsplash.com/photo-1602607447017-4b1a8a7aeb55?w=600&h=800&fit=crop"
    },
    {
        id: 4,
        name: "Noir Essence Perfume",
        category: "beauty",
        originalPrice: 320,
        salePrice: 192,
        discount: 40,
        stock: 8,
        maxStock: 20,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop"
    },
    {
        id: 5,
        name: "Italian Leather Tote",
        category: "accessories",
        originalPrice: 850,
        salePrice: 510,
        discount: 40,
        stock: 2,
        maxStock: 10,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop"
    },
    {
        id: 6,
        name: "Silk Evening Blouse",
        category: "apparel",
        originalPrice: 420,
        salePrice: 210,
        discount: 50,
        stock: 7,
        maxStock: 18,
        image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&h=800&fit=crop"
    },
    {
        id: 7,
        name: "Crystal Decanter Set",
        category: "home",
        originalPrice: 580,
        salePrice: 348,
        discount: 40,
        stock: 4,
        maxStock: 8,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=800&fit=crop"
    },
    {
        id: 8,
        name: "Midnight Face Serum",
        category: "beauty",
        originalPrice: 245,
        salePrice: 147,
        discount: 40,
        stock: 15,
        maxStock: 25,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=800&fit=crop"
    },
    {
        id: 9,
        name: "Heritage Watch Gold",
        category: "accessories",
        originalPrice: 2400,
        salePrice: 1440,
        discount: 40,
        stock: 1,
        maxStock: 5,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop"
    },
    {
        id: 10,
        name: "Tailored Wool Blazer",
        category: "apparel",
        originalPrice: 680,
        salePrice: 340,
        discount: 50,
        stock: 6,
        maxStock: 15,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop"
    },
    {
        id: 11,
        name: "Marble Serving Board",
        category: "home",
        originalPrice: 220,
        salePrice: 110,
        discount: 50,
        stock: 9,
        maxStock: 20,
        image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&h=800&fit=crop"
    },
    {
        id: 12,
        name: "Luxe Skincare Collection",
        category: "beauty",
        originalPrice: 450,
        salePrice: 270,
        discount: 40,
        stock: 11,
        maxStock: 25,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=800&fit=crop"
    }
];

// ============================================================================
// State Management
// ============================================================================

let cart = [];
let filteredProducts = [...products];
let currentCategory = 'all';
let currentSort = 'featured';

// ============================================================================
// Countdown Timer
// ============================================================================

function initCountdown() {
    // Set end date to 48 hours from now
    const endDate = new Date();
    endDate.setHours(endDate.getHours() + 48);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    let previousValues = {
        days: null,
        hours: null,
        minutes: null,
        seconds: null
    };

    function updateCountdown() {
        const now = new Date();
        const diff = endDate - now;

        if (diff <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const newDays = String(days).padStart(2, '0');
        const newHours = String(hours).padStart(2, '0');
        const newMinutes = String(minutes).padStart(2, '0');
        const newSeconds = String(seconds).padStart(2, '0');

        // Animate changed values
        if (previousValues.days !== newDays) {
            animateNumber(daysEl, newDays);
            previousValues.days = newDays;
        }
        if (previousValues.hours !== newHours) {
            animateNumber(hoursEl, newHours);
            previousValues.hours = newHours;
        }
        if (previousValues.minutes !== newMinutes) {
            animateNumber(minutesEl, newMinutes);
            previousValues.minutes = newMinutes;
        }
        if (previousValues.seconds !== newSeconds) {
            animateNumber(secondsEl, newSeconds);
            previousValues.seconds = newSeconds;
        }
    }

    function animateNumber(element, value) {
        element.classList.remove('flip');
        void element.offsetWidth; // Trigger reflow
        element.textContent = value;
        element.classList.add('flip');
    }

    // Initial update
    updateCountdown();

    // Update every second
    setInterval(updateCountdown, 1000);
}

// ============================================================================
// Product Rendering
// ============================================================================

function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToRender.forEach((product, index) => {
        const card = createProductCard(product, index);
        grid.appendChild(card);
    });
}

function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${index * 0.1}s`;

    const stockPercent = (product.stock / product.maxStock) * 100;
    const isLowStock = product.stock <= 3;

    let stockText = `${product.stock} in stock`;
    if (product.stock === 1) {
        stockText = 'Last one!';
    } else if (product.stock <= 3) {
        stockText = `Only ${product.stock} left!`;
    }

    card.innerHTML = `
        <div class="product-image-wrapper">
            <img
                class="product-image"
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >
            <div class="product-badge">${product.discount}% OFF</div>
            <div class="product-overlay"></div>
            <button class="product-quick-add" data-id="${product.id}">
                ADD TO CART
            </button>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category.toUpperCase()}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-prices">
                <span class="product-price-original">$${product.originalPrice}</span>
                <span class="product-price-sale">$${product.salePrice}</span>
            </div>
            <div class="stock-indicator">
                <div class="stock-bar">
                    <div
                        class="stock-bar-fill ${isLowStock ? 'low' : ''}"
                        style="width: ${stockPercent}%"
                    ></div>
                </div>
                <span class="stock-text ${isLowStock ? 'urgent' : ''}">${stockText}</span>
            </div>
        </div>
    `;

    // Add click handler for quick add button
    const addBtn = card.querySelector('.product-quick-add');
    addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(product);
    });

    return card;
}

// ============================================================================
// Filtering & Sorting
// ============================================================================

function filterProducts() {
    let result = [...products];

    // Filter by category
    if (currentCategory !== 'all') {
        result = result.filter(p => p.category === currentCategory);
    }

    // Sort products
    switch (currentSort) {
        case 'price-low':
            result.sort((a, b) => a.salePrice - b.salePrice);
            break;
        case 'price-high':
            result.sort((a, b) => b.salePrice - a.salePrice);
            break;
        case 'discount':
            result.sort((a, b) => b.discount - a.discount);
            break;
        default:
            // Featured - keep original order
            break;
    }

    filteredProducts = result;
    renderProducts(filteredProducts);
}

function initFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');

    categoryFilter.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            categoryFilter.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            e.target.classList.add('active');
            currentCategory = e.target.dataset.filter;
            filterProducts();
        }
    });

    sortFilter.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            sortFilter.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            e.target.classList.add('active');
            currentSort = e.target.dataset.sort;
            filterProducts();
        }
    });
}

// ============================================================================
// Cart Functionality
// ============================================================================

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        showToast(`${product.name} is already in your cart`);
        return;
    }

    cart.push({
        id: product.id,
        name: product.name,
        price: product.salePrice,
        image: product.image
    });

    updateCartUI();
    showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');

    // Update count badge
    countEl.textContent = cart.length;
    if (cart.length > 0) {
        countEl.classList.add('visible');
    } else {
        countEl.classList.remove('visible');
    }

    // Update cart items
    if (cart.length === 0) {
        itemsEl.innerHTML = '<p class="cart-empty">Your selection is empty</p>';
    } else {
        itemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img class="cart-item-image" src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">$${item.price}</span>
                    <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `).join('');

        // Add remove handlers
        itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                removeFromCart(parseInt(btn.dataset.id));
            });
        });
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalEl.textContent = `$${total}`;
}

function initCart() {
    const floatingCart = document.getElementById('floatingCart');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartClose = document.getElementById('cartClose');

    function openCart() {
        cartOverlay.classList.add('active');
        cartSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartOverlay.classList.remove('active');
        cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
    }

    floatingCart.addEventListener('click', openCart);
    cartOverlay.addEventListener('click', closeCart);
    cartClose.addEventListener('click', closeCart);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
        }
    });

    // Initialize cart UI
    updateCartUI();
}

// ============================================================================
// Toast Notification
// ============================================================================

let toastTimeout = null;

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    // Clear any existing timeout
    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }

    // Update message and show
    toastMessage.textContent = message;
    toast.classList.add('active');

    // Hide after delay
    toastTimeout = setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ============================================================================
// Scroll Animations
// ============================================================================

function initScrollAnimations() {
    // Observe products for re-animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, {
        threshold: 0.1
    });

    // Re-observe after filter changes
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
}

// ============================================================================
// Initialize
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initFilters();
    initCart();
    renderProducts(products);

    // Small delay to ensure CSS animations trigger properly
    setTimeout(() => {
        initScrollAnimations();
    }, 100);
});
