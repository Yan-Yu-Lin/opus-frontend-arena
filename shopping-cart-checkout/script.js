/**
 * MAISON - Shopping Cart & Checkout
 * JavaScript functionality for cart management and checkout flow
 */

// ============================================
// State Management
// ============================================

const state = {
    currentStep: 1,
    cart: [
        {
            id: 1,
            name: 'Cashmere Blend Overcoat',
            variant: 'Charcoal / Size M',
            price: 495,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&q=80'
        },
        {
            id: 2,
            name: 'Merino Wool Sweater',
            variant: 'Ivory / Size S',
            price: 185,
            quantity: 2,
            image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80'
        },
        {
            id: 3,
            name: 'Leather Tote Bag',
            variant: 'Cognac',
            price: 325,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80'
        }
    ],
    shipping: {
        method: 'standard',
        cost: 0
    },
    payment: {
        method: 'card'
    },
    promo: {
        code: null,
        discount: 0
    },
    formData: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        address2: '',
        city: '',
        state: '',
        zip: '',
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: ''
    }
};

const promoCodes = {
    'WELCOME10': { type: 'percent', value: 10 },
    'SAVE20': { type: 'percent', value: 20 },
    'FREESHIP': { type: 'shipping', value: 0 },
    'FLAT50': { type: 'fixed', value: 50 }
};

// ============================================
// DOM Elements
// ============================================

const elements = {
    progressFill: document.getElementById('progressFill'),
    steps: document.querySelectorAll('.step'),
    checkoutSteps: document.querySelectorAll('.checkout-step'),
    cartItems: document.getElementById('cartItems'),
    summaryItems: document.getElementById('summaryItems'),
    promoCode: document.getElementById('promoCode'),
    applyPromo: document.getElementById('applyPromo'),
    promoMessage: document.getElementById('promoMessage'),
    subtotal: document.getElementById('subtotal'),
    discountRow: document.getElementById('discountRow'),
    appliedPromo: document.getElementById('appliedPromo'),
    discountAmount: document.getElementById('discountAmount'),
    shippingCost: document.getElementById('shippingCost'),
    taxAmount: document.getElementById('taxAmount'),
    totalAmount: document.getElementById('totalAmount'),
    shippingOptions: document.querySelectorAll('.shipping-option'),
    paymentOptions: document.querySelectorAll('.payment-option'),
    cardForm: document.getElementById('cardForm'),
    reviewShipping: document.getElementById('reviewShipping'),
    reviewPayment: document.getElementById('reviewPayment'),
    reviewItems: document.getElementById('reviewItems'),
    termsCheck: document.getElementById('termsCheck'),
    placeOrderBtn: document.getElementById('placeOrderBtn'),
    cartCount: document.querySelector('.cart-count')
};

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    renderCartItems();
    renderSummaryItems();
    updateSummary();
    bindEvents();
    updateProgress();
}

// ============================================
// Event Bindings
// ============================================

function bindEvents() {
    // Navigation buttons
    document.querySelectorAll('[data-next]').forEach(btn => {
        btn.addEventListener('click', () => {
            const nextStep = parseInt(btn.dataset.next);
            if (validateCurrentStep()) {
                goToStep(nextStep);
            }
        });
    });

    document.querySelectorAll('[data-prev]').forEach(btn => {
        btn.addEventListener('click', () => {
            const prevStep = parseInt(btn.dataset.prev);
            goToStep(prevStep);
        });
    });

    document.querySelectorAll('[data-edit]').forEach(btn => {
        btn.addEventListener('click', () => {
            const editStep = parseInt(btn.dataset.edit);
            goToStep(editStep);
        });
    });

    // Promo code
    elements.applyPromo.addEventListener('click', applyPromoCode);
    elements.promoCode.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') applyPromoCode();
    });

    // Shipping options
    elements.shippingOptions.forEach(option => {
        option.addEventListener('click', () => selectShippingOption(option));
    });

    // Payment options
    elements.paymentOptions.forEach(option => {
        option.addEventListener('click', () => selectPaymentOption(option));
    });

    // Form inputs - save data on change
    const formInputs = document.querySelectorAll('input, select');
    formInputs.forEach(input => {
        input.addEventListener('change', saveFormData);
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });

    // Card number formatting
    const cardNumber = document.getElementById('cardNumber');
    cardNumber.addEventListener('input', formatCardNumber);

    // Expiry date formatting
    const expiry = document.getElementById('expiry');
    expiry.addEventListener('input', formatExpiry);

    // Place order
    elements.placeOrderBtn.addEventListener('click', placeOrder);
}

// ============================================
// Cart Rendering
// ============================================

function renderCartItems() {
    elements.cartItems.innerHTML = state.cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="item-details">
                <h3 class="item-name">${item.name}</h3>
                <p class="item-variant">${item.variant}</p>
                <div class="item-actions">
                    <div class="quantity-control">
                        <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-btn" data-id="${item.id}">Remove</button>
                </div>
            </div>
            <div class="item-pricing">
                <span class="item-price">$${item.price.toFixed(2)} each</span>
                <span class="item-subtotal">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        </div>
    `).join('');

    // Bind cart item events
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', handleQuantityChange);
    });

    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', handleRemoveItem);
    });

    updateCartCount();
}

function renderSummaryItems() {
    elements.summaryItems.innerHTML = state.cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-image">
                <img src="${item.image}" alt="${item.name}">
                <span class="summary-item-qty">${item.quantity}</span>
            </div>
            <div class="summary-item-info">
                <p class="summary-item-name">${item.name}</p>
                <p class="summary-item-variant">${item.variant}</p>
            </div>
            <span class="summary-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
}

// ============================================
// Cart Operations
// ============================================

function handleQuantityChange(e) {
    const id = parseInt(e.target.dataset.id);
    const action = e.target.dataset.action;
    const item = state.cart.find(i => i.id === id);

    if (action === 'increase') {
        item.quantity++;
    } else if (action === 'decrease' && item.quantity > 1) {
        item.quantity--;
    }

    renderCartItems();
    renderSummaryItems();
    updateSummary();
}

function handleRemoveItem(e) {
    const id = parseInt(e.target.dataset.id);
    const itemEl = e.target.closest('.cart-item');

    itemEl.classList.add('removing');

    setTimeout(() => {
        state.cart = state.cart.filter(i => i.id !== id);
        renderCartItems();
        renderSummaryItems();
        updateSummary();
    }, 400);
}

function updateCartCount() {
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = count;
}

// ============================================
// Summary Calculations
// ============================================

function updateSummary() {
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Calculate discount
    let discount = 0;
    if (state.promo.code) {
        const promo = promoCodes[state.promo.code];
        if (promo.type === 'percent') {
            discount = subtotal * (promo.value / 100);
        } else if (promo.type === 'fixed') {
            discount = promo.value;
        }
    }

    // Shipping
    const shipping = state.promo.code === 'FREESHIP' ? 0 : state.shipping.cost;

    // Tax (estimated 8%)
    const taxableAmount = subtotal - discount;
    const tax = taxableAmount * 0.08;

    // Total
    const total = taxableAmount + shipping + tax;

    // Update DOM
    elements.subtotal.textContent = `$${subtotal.toFixed(2)}`;

    if (discount > 0) {
        elements.discountRow.style.display = 'flex';
        elements.appliedPromo.textContent = state.promo.code;
        elements.discountAmount.textContent = `-$${discount.toFixed(2)}`;
    } else {
        elements.discountRow.style.display = 'none';
    }

    elements.shippingCost.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    elements.taxAmount.textContent = `$${tax.toFixed(2)}`;
    elements.totalAmount.textContent = `$${total.toFixed(2)}`;
}

// ============================================
// Promo Code
// ============================================

function applyPromoCode() {
    const code = elements.promoCode.value.trim().toUpperCase();

    if (!code) {
        showPromoMessage('Please enter a promo code', 'error');
        return;
    }

    if (promoCodes[code]) {
        state.promo.code = code;
        state.promo.discount = promoCodes[code].value;

        let message = '';
        const promo = promoCodes[code];
        if (promo.type === 'percent') {
            message = `${promo.value}% discount applied!`;
        } else if (promo.type === 'fixed') {
            message = `$${promo.value} discount applied!`;
        } else if (promo.type === 'shipping') {
            message = 'Free shipping applied!';
        }

        showPromoMessage(message, 'success');
        updateSummary();
        elements.promoCode.disabled = true;
        elements.applyPromo.textContent = 'Applied';
        elements.applyPromo.disabled = true;
    } else {
        showPromoMessage('Invalid promo code', 'error');
        elements.promoCode.classList.add('shake');
        setTimeout(() => elements.promoCode.classList.remove('shake'), 500);
    }
}

function showPromoMessage(message, type) {
    elements.promoMessage.textContent = message;
    elements.promoMessage.className = `promo-message ${type}`;
}

// ============================================
// Shipping & Payment Selection
// ============================================

function selectShippingOption(option) {
    elements.shippingOptions.forEach(opt => opt.classList.remove('selected'));
    option.classList.add('selected');

    const method = option.dataset.shipping;
    state.shipping.method = method;

    switch(method) {
        case 'standard':
            state.shipping.cost = 0;
            break;
        case 'express':
            state.shipping.cost = 15;
            break;
        case 'overnight':
            state.shipping.cost = 25;
            break;
    }

    updateSummary();
}

function selectPaymentOption(option) {
    elements.paymentOptions.forEach(opt => opt.classList.remove('selected'));
    option.classList.add('selected');

    const method = option.dataset.payment;
    state.payment.method = method;

    // Show/hide card form
    if (method === 'card') {
        elements.cardForm.style.display = 'block';
    } else {
        elements.cardForm.style.display = 'none';
    }
}

// ============================================
// Form Handling
// ============================================

function saveFormData() {
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        if (input.name && state.formData.hasOwnProperty(input.name)) {
            state.formData[input.name] = input.value;
        } else if (input.id) {
            state.formData[input.id] = input.value;
        }
    });
}

function formatCardNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    e.target.value = value.substring(0, 19);
}

function formatExpiry(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

// ============================================
// Validation
// ============================================

function validateCurrentStep() {
    switch(state.currentStep) {
        case 1:
            return state.cart.length > 0;
        case 2:
            return validateShippingForm();
        case 3:
            return validatePaymentForm();
        case 4:
            return validateReview();
        default:
            return true;
    }
}

function validateShippingForm() {
    const form = document.getElementById('shippingForm');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

function validatePaymentForm() {
    if (state.payment.method !== 'card') return true;

    const fields = ['cardNumber', 'cardName', 'expiry', 'cvv'];
    let isValid = true;

    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!validateField(field)) {
            isValid = false;
        }
    });

    // Additional card validation
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    if (cardNumber.length < 15) {
        markFieldError(document.getElementById('cardNumber'));
        isValid = false;
    }

    return isValid;
}

function validateReview() {
    if (!elements.termsCheck.checked) {
        elements.termsCheck.closest('.checkbox-label').classList.add('shake');
        setTimeout(() => {
            elements.termsCheck.closest('.checkbox-label').classList.remove('shake');
        }, 500);
        return false;
    }
    return true;
}

function validateField(field) {
    const parent = field.closest('.form-group');
    let isValid = true;

    if (field.required && !field.value.trim()) {
        isValid = false;
    }

    if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
        }
    }

    if (field.pattern && field.value) {
        const regex = new RegExp(field.pattern);
        if (!regex.test(field.value)) {
            isValid = false;
        }
    }

    if (parent) {
        if (isValid) {
            parent.classList.remove('error');
        } else {
            parent.classList.add('error');
        }
    }

    return isValid;
}

function markFieldError(field) {
    const parent = field.closest('.form-group');
    if (parent) {
        parent.classList.add('error');
    }
}

// ============================================
// Navigation
// ============================================

function goToStep(step) {
    state.currentStep = step;
    updateProgress();

    // Update step classes
    elements.checkoutSteps.forEach(stepEl => {
        stepEl.classList.remove('active');
    });
    document.getElementById(`step${step}`).classList.add('active');

    // Update progress indicators
    elements.steps.forEach((stepEl, index) => {
        const stepNum = index + 1;
        stepEl.classList.remove('active', 'completed');

        if (stepNum < step) {
            stepEl.classList.add('completed');
        } else if (stepNum === step) {
            stepEl.classList.add('active');
        }
    });

    // Populate review section if going to step 4
    if (step === 4) {
        populateReview();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgress() {
    const progress = ((state.currentStep - 1) / 4 * 100) + 12.5;
    elements.progressFill.style.width = `${progress}%`;
}

// ============================================
// Review Population
// ============================================

function populateReview() {
    // Shipping info
    const shippingMethod = state.shipping.method.charAt(0).toUpperCase() + state.shipping.method.slice(1);
    elements.reviewShipping.innerHTML = `
        <p>${state.formData.firstName} ${state.formData.lastName}</p>
        <p>${state.formData.address}${state.formData.address2 ? ', ' + state.formData.address2 : ''}</p>
        <p>${state.formData.city}, ${state.formData.state} ${state.formData.zip}</p>
        <p>${state.formData.email}</p>
        <p>${state.formData.phone}</p>
        <p style="margin-top: 8px;"><strong>${shippingMethod} Shipping</strong></p>
    `;

    // Payment info
    const cardNumber = state.formData.cardNumber || '';
    const lastFour = cardNumber.replace(/\s/g, '').slice(-4);

    if (state.payment.method === 'card') {
        elements.reviewPayment.innerHTML = `
            <p>Credit Card ending in ${lastFour}</p>
            <p>${state.formData.cardName}</p>
        `;
    } else {
        elements.reviewPayment.innerHTML = `
            <p>${state.payment.method.charAt(0).toUpperCase() + state.payment.method.slice(1)}</p>
        `;
    }

    // Order items
    elements.reviewItems.innerHTML = state.cart.map(item => `
        <div class="review-item">
            <div class="review-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="review-item-details">
                <p class="review-item-name">${item.name}</p>
                <p class="review-item-qty">Qty: ${item.quantity}</p>
            </div>
            <span class="review-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
}

// ============================================
// Place Order
// ============================================

function placeOrder() {
    if (!validateReview()) return;

    elements.placeOrderBtn.classList.add('loading');
    elements.placeOrderBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Generate order number
        const orderNumber = 'MN-' + new Date().getFullYear() + '-' + Math.floor(Math.random() * 90000 + 10000);
        document.getElementById('orderNumber').textContent = orderNumber;

        // Hide all steps and show success
        elements.checkoutSteps.forEach(step => step.classList.remove('active'));
        document.getElementById('stepSuccess').classList.add('active');

        // Update progress to complete
        elements.progressFill.style.width = '100%';
        elements.steps.forEach(step => {
            step.classList.remove('active');
            step.classList.add('completed');
        });

        // Hide order summary on success
        document.getElementById('orderSummary').style.display = 'none';

        elements.placeOrderBtn.classList.remove('loading');
    }, 2000);
}

// ============================================
// Utility: Shake Animation
// ============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-8px); }
        40% { transform: translateX(8px); }
        60% { transform: translateX(-8px); }
        80% { transform: translateX(8px); }
    }
    .shake {
        animation: shake 0.5s ease;
    }
`;
document.head.appendChild(style);
