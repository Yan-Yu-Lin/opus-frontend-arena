/**
 * Real Estate Listing Page - Interactive Features
 * Gallery, Mortgage Calculator, Tour Scheduling, and UI interactions
 */

// ==========================================================================
// Image Gallery
// ==========================================================================

const galleryImages = [
    { full: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80', thumb: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80', alt: 'Villa Exterior' },
    { full: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80', thumb: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80', alt: 'Living Room' },
    { full: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600&q=80', thumb: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&q=80', alt: 'Kitchen' },
    { full: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80', thumb: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80', alt: 'Pool' },
    { full: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80', thumb: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80', alt: 'Bedroom' },
    { full: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1600&q=80', thumb: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=400&q=80', alt: 'Bathroom' },
    { full: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=80', thumb: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&q=80', alt: 'Garden' },
    { full: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80', thumb: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&q=80', alt: 'Terrace' }
];

let currentSlideIndex = 0;

function updateGallery() {
    const mainImage = document.getElementById('mainImage');
    const currentSlide = document.getElementById('currentSlide');
    const thumbs = document.querySelectorAll('.gallery-thumbs .thumb');

    // Update main image with fade effect
    mainImage.style.opacity = '0';
    setTimeout(() => {
        mainImage.src = galleryImages[currentSlideIndex].full;
        mainImage.alt = galleryImages[currentSlideIndex].alt;
        mainImage.style.opacity = '1';
    }, 200);

    // Update counter
    currentSlide.textContent = currentSlideIndex + 1;

    // Update thumbnails
    thumbs.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentSlideIndex);
    });

    // Update lightbox if open
    const lightbox = document.getElementById('lightbox');
    if (lightbox.classList.contains('active')) {
        const lightboxImage = document.getElementById('lightboxImage');
        lightboxImage.src = galleryImages[currentSlideIndex].full;
        updateLightboxThumbs();
    }
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    if (currentSlideIndex >= galleryImages.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = galleryImages.length - 1;
    }
    updateGallery();
}

function goToSlide(index) {
    currentSlideIndex = index;
    updateGallery();
}

// Lightbox functions
function openLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');

    lightboxImage.src = galleryImages[currentSlideIndex].full;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    updateLightboxThumbs();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxThumbs() {
    const lightboxThumbs = document.getElementById('lightboxThumbs');
    lightboxThumbs.innerHTML = galleryImages.map((img, index) => `
        <div class="thumb ${index === currentSlideIndex ? 'active' : ''}" onclick="goToSlide(${index})">
            <img src="${img.thumb}" alt="${img.alt}">
        </div>
    `).join('');
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'ArrowLeft') changeSlide(-1);
    if (e.key === 'ArrowRight') changeSlide(1);
    if (e.key === 'Escape') closeLightbox();
});

// ==========================================================================
// Description Toggle
// ==========================================================================

function toggleDescription() {
    const content = document.getElementById('descriptionContent');
    const btn = document.getElementById('readMoreBtn');

    content.classList.toggle('expanded');
    btn.classList.toggle('expanded');

    btn.querySelector('span').textContent = content.classList.contains('expanded') ? 'Read Less' : 'Read More';
}

// ==========================================================================
// Mortgage Calculator
// ==========================================================================

let loanTerm = 30;

function parseNumber(str) {
    return parseFloat(str.replace(/[^0-9.-]+/g, '')) || 0;
}

function formatNumber(num) {
    return num.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

function formatCurrency(num) {
    return '$' + formatNumber(num);
}

function calculateMortgage() {
    const homePrice = parseNumber(document.getElementById('homePrice').value);
    const downPayment = parseNumber(document.getElementById('downPayment').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value) || 0;

    const loanAmount = homePrice - downPayment;
    const monthlyRate = (interestRate / 100) / 12;
    const numberOfPayments = loanTerm * 12;

    // Calculate principal and interest using the mortgage formula
    let monthlyPI;
    if (monthlyRate === 0) {
        monthlyPI = loanAmount / numberOfPayments;
    } else {
        monthlyPI = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
            (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }

    // Estimate property tax (1.25% annually for CA) and insurance
    const monthlyTax = (homePrice * 0.0125) / 12;
    const monthlyInsurance = (homePrice * 0.001) / 12;

    const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance;

    // Update display
    document.getElementById('monthlyPayment').textContent = formatCurrency(monthlyPI);
    document.getElementById('principalInterest').textContent = formatCurrency(monthlyPI);
    document.getElementById('propertyTax').textContent = formatCurrency(monthlyTax);
    document.getElementById('homeInsurance').textContent = formatCurrency(monthlyInsurance);
    document.getElementById('totalMonthly').textContent = formatCurrency(totalMonthly);
}

function updateDownPaymentPercent() {
    const homePrice = parseNumber(document.getElementById('homePrice').value);
    const downPayment = parseNumber(document.getElementById('downPayment').value);
    const percent = homePrice > 0 ? (downPayment / homePrice) * 100 : 0;
    document.getElementById('downPaymentPercent').value = Math.round(percent);
}

function updateDownPaymentAmount() {
    const homePrice = parseNumber(document.getElementById('homePrice').value);
    const percent = parseFloat(document.getElementById('downPaymentPercent').value) || 0;
    const downPayment = (percent / 100) * homePrice;
    document.getElementById('downPayment').value = formatNumber(downPayment);
}

function setTerm(years) {
    loanTerm = years;
    document.querySelectorAll('.term-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.includes(years));
    });
    calculateMortgage();
}

// Format currency inputs on blur
document.addEventListener('DOMContentLoaded', () => {
    const currencyInputs = ['homePrice', 'downPayment'];
    currencyInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('blur', function () {
                const value = parseNumber(this.value);
                this.value = formatNumber(value);
            });
        }
    });

    // Initial calculation
    calculateMortgage();
});

// ==========================================================================
// Tour Modal and Calendar
// ==========================================================================

let selectedDate = null;
let selectedTime = null;
let selectedTourType = 'in-person';
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

function openTourModal() {
    const modal = document.getElementById('tourModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCalendar();
}

function closeTourModal() {
    const modal = document.getElementById('tourModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function selectTourType(btn, type) {
    document.querySelectorAll('.tour-type').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedTourType = type;
}

function renderCalendar() {
    const calendarDays = document.getElementById('calendarDays');
    const calendarMonth = document.getElementById('calendarMonth');

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    calendarMonth.textContent = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today = new Date();

    let html = '';

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        html += '<div class="calendar-day empty"></div>';
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const isToday = date.toDateString() === today.toDateString();
        const isPast = date < today && !isToday;
        const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();

        let classes = 'calendar-day';
        if (isToday) classes += ' today';
        if (isPast) classes += ' disabled';
        if (isSelected) classes += ' selected';

        html += `<div class="${classes}" ${!isPast ? `onclick="selectDate(${day})"` : ''}>${day}</div>`;
    }

    calendarDays.innerHTML = html;
}

function changeMonth(direction) {
    currentMonth += direction;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
}

function selectDate(day) {
    selectedDate = new Date(currentYear, currentMonth, day);
    renderCalendar();

    // Show time slots
    document.getElementById('timeSlots').style.display = 'block';
}

function selectTimeSlot(btn) {
    document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedTime = btn.textContent;
}

function submitTourForm(e) {
    e.preventDefault();

    if (!selectedDate) {
        showToast('Please select a date for your tour');
        return;
    }

    if (!selectedTime) {
        showToast('Please select a time slot');
        return;
    }

    const formData = new FormData(e.target);
    console.log('Tour request submitted:', {
        type: selectedTourType,
        date: selectedDate,
        time: selectedTime,
        formData: Object.fromEntries(formData)
    });

    closeTourModal();
    showToast('Tour request submitted successfully!');

    // Reset form
    e.target.reset();
    selectedDate = null;
    selectedTime = null;
    document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
}

// ==========================================================================
// Contact Form
// ==========================================================================

function submitContactForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    console.log('Contact form submitted:', Object.fromEntries(formData));
    showToast('Message sent successfully!');
    e.target.reset();
}

// ==========================================================================
// Quick Actions
// ==========================================================================

function toggleSave(btn) {
    btn.classList.toggle('saved');
    const isSaved = btn.classList.contains('saved');

    // Update heart icon fill
    const svg = btn.querySelector('svg path');
    if (svg) {
        svg.setAttribute('fill', isSaved ? 'currentColor' : 'none');
    }

    showToast(isSaved ? 'Property saved to favorites' : 'Property removed from favorites');
}

function shareListing() {
    if (navigator.share) {
        navigator.share({
            title: 'Villa Serena | Prestige Estates',
            text: 'Check out this stunning luxury property!',
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback - copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('Link copied to clipboard');
        }).catch(() => {
            showToast('Unable to share');
        });
    }
}

function printListing() {
    window.print();
}

// ==========================================================================
// Toast Notification
// ==========================================================================

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==========================================================================
// Smooth Scroll and Animations
// ==========================================================================

// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to sections on load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize total slides counter
    document.getElementById('totalSlides').textContent = galleryImages.length;

    // Add smooth fade-in to main image
    const mainImage = document.getElementById('mainImage');
    mainImage.style.transition = 'opacity 0.3s ease';

    // Close modal on outside click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function () {
            const modal = this.closest('.modal');
            if (modal.id === 'tourModal') {
                closeTourModal();
            }
        });
    });

    // Close lightbox on background click
    const lightbox = document.getElementById('lightbox');
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
});

// Navbar scroll effect
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    const currentScrollY = window.scrollY;

    if (currentScrollY > 100) {
        nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.08)';
    } else {
        nav.style.boxShadow = 'none';
    }

    lastScrollY = currentScrollY;
});
