/**
 * Alexandra Voss - Creative Portfolio
 * Interactive JavaScript for custom cursor, parallax, modals, and scroll reveals
 */

// =====================================================
// INITIALIZATION
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initMobileMenu();
    initScrollReveal();
    initParallax();
    initProjectModal();
    initSmoothScroll();
    initContactForm();
});

// =====================================================
// CUSTOM CURSOR
// =====================================================

function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorInner = cursor.querySelector('.cursor-inner');
    const cursorOuter = cursor.querySelector('.cursor-outer');

    // Check if it's a touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        cursor.style.display = 'none';
        return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let outerX = 0;
    let outerY = 0;

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor with smooth follow
    function animateCursor() {
        // Inner cursor - faster response
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        cursorInner.style.left = cursorX + 'px';
        cursorInner.style.top = cursorY + 'px';

        // Outer cursor - slower, more fluid
        outerX += (mouseX - outerX) * 0.1;
        outerY += (mouseY - outerY) * 0.1;
        cursorOuter.style.left = outerX + 'px';
        cursorOuter.style.top = outerY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const hoverElements = document.querySelectorAll('[data-hover]');

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });

    // Click effect
    document.addEventListener('mousedown', () => {
        cursor.classList.add('clicking');
    });

    document.addEventListener('mouseup', () => {
        cursor.classList.remove('clicking');
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
}

// =====================================================
// MOBILE MENU
// =====================================================

function initMobileMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    let isOpen = false;

    menuBtn.addEventListener('click', () => {
        isOpen = !isOpen;
        menuBtn.classList.toggle('active', isOpen);
        mobileMenu.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            isOpen = false;
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// =====================================================
// SCROLL REVEAL ANIMATIONS
// =====================================================

function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-reveal]');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay for elements in the same section
                const delay = index * 100;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Also observe project cards
    const projects = document.querySelectorAll('.project');
    projects.forEach((project, index) => {
        project.style.transitionDelay = `${index * 150}ms`;
        revealObserver.observe(project);
    });
}

// =====================================================
// PARALLAX EFFECTS
// =====================================================

function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length === 0) return;

    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;

        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.speed) || 0.5;
            const rect = el.parentElement.getBoundingClientRect();
            const inView = rect.top < window.innerHeight && rect.bottom > 0;

            if (inView) {
                const yPos = (rect.top - window.innerHeight) * speed;
                el.style.transform = `translateY(${yPos}px)`;
            }
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });

    // Initial call
    updateParallax();
}

// =====================================================
// PROJECT MODAL
// =====================================================

function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalDesc = document.getElementById('modalDesc');
    const modalClient = document.getElementById('modalClient');
    const modalRole = document.getElementById('modalRole');
    const modalYear = document.getElementById('modalYear');

    const projects = document.querySelectorAll('.project');

    // Project data
    const projectData = {
        1: {
            image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=90',
            title: 'Ethereal Forms',
            category: 'Digital Art / 2024',
            desc: 'An exploration of organic shapes and gradients in digital space. This series examines how color transitions can evoke emotional responses, creating a sense of calm and wonder through carefully crafted compositions.',
            client: 'Personal Project',
            role: 'Art Direction, Digital Design',
            year: '2024'
        },
        2: {
            image: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?w=1200&q=90',
            title: 'Velvet Shadows',
            category: 'Photography / 2024',
            desc: 'A fashion photography series exploring the interplay of light and shadow on fabric and form. Shot entirely with natural light during golden hour, this collection celebrates the beauty of imperfection and the poetry of darkness.',
            client: 'Vogue Italia',
            role: 'Photography, Creative Direction',
            year: '2024'
        },
        3: {
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=90',
            title: 'Void Spaces',
            category: 'Interior Design / 2023',
            desc: 'Minimalist interior design project for a private residence in Malibu. The concept centered on creating moments of stillness through negative space, using natural materials and a restrained color palette.',
            client: 'Private Residence',
            role: 'Interior Design, Spatial Planning',
            year: '2023'
        },
        4: {
            image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=1200&q=90',
            title: 'Liquid Dreams',
            category: 'Mixed Media / 2023',
            desc: 'A mixed media exploration combining photography, digital manipulation, and generative elements. This piece represents the fluid nature of consciousness and the way memories shift and blend over time.',
            client: 'Gallery Exhibition',
            role: 'Mixed Media Art, Digital Manipulation',
            year: '2023'
        },
        5: {
            image: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=90',
            title: 'Noir Collective',
            category: 'Branding / 2023',
            desc: 'Complete brand identity for a luxury fashion collective. The visual language draws from film noir aesthetics, creating a sophisticated and mysterious presence that resonates with discerning clientele.',
            client: 'Noir Collective',
            role: 'Brand Strategy, Visual Identity',
            year: '2023'
        },
        6: {
            image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1200&q=90',
            title: 'Chromatic Shift',
            category: 'Digital Art / 2023',
            desc: 'A digital art series exploring color psychology and emotional resonance. Each piece in the collection represents a different emotional state, translated through carefully selected color harmonies and gradients.',
            client: 'Art Basel Miami',
            role: 'Digital Art, Installation Design',
            year: '2023'
        }
    };

    // Open modal
    projects.forEach(project => {
        project.addEventListener('click', () => {
            const projectId = project.dataset.project;
            const data = projectData[projectId];

            if (data) {
                modalImage.src = data.image;
                modalImage.alt = data.title;
                modalTitle.textContent = data.title;
                modalCategory.textContent = data.category;
                modalDesc.textContent = data.desc;
                modalClient.textContent = data.client;
                modalRole.textContent = data.role;
                modalYear.textContent = data.year;

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// =====================================================
// SMOOTH SCROLL
// =====================================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =====================================================
// CONTACT FORM
// =====================================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('.form-submit');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Simple validation
        if (!data.name || !data.email || !data.message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        // Simulate form submission
        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').textContent = 'Sending...';

        setTimeout(() => {
            // Reset form
            form.reset();
            submitBtn.disabled = false;
            submitBtn.querySelector('.btn-text').textContent = 'Send Message';

            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        }, 1500);
    });
}

// =====================================================
// NOTIFICATION SYSTEM
// =====================================================

function showNotification(message, type = 'success') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        padding: '1rem 1.5rem',
        background: type === 'success' ? '#c9a87c' : '#e74c3c',
        color: type === 'success' ? '#0a0a0a' : '#ffffff',
        fontFamily: 'var(--font-body)',
        fontSize: '0.875rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        zIndex: '3000',
        opacity: '0',
        transform: 'translateY(20px)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
    });

    const closeBtn = notification.querySelector('.notification-close');
    Object.assign(closeBtn.style, {
        background: 'none',
        border: 'none',
        color: 'inherit',
        fontSize: '1.25rem',
        cursor: 'pointer',
        padding: '0',
        lineHeight: '1'
    });

    document.body.appendChild(notification);

    // Trigger animation
    requestAnimationFrame(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    });

    // Close handlers
    const removeNotification = () => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        setTimeout(() => notification.remove(), 400);
    };

    closeBtn.addEventListener('click', removeNotification);
    setTimeout(removeNotification, 5000);
}

// =====================================================
// NAVIGATION SCROLL EFFECT
// =====================================================

(() => {
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 100) {
            nav.style.background = 'rgba(10, 10, 10, 0.8)';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.background = 'transparent';
            nav.style.backdropFilter = 'none';
        }

        lastScroll = currentScroll;
    }, { passive: true });
})();

// =====================================================
// MAGNETIC HOVER EFFECT (for buttons)
// =====================================================

(() => {
    const magneticElements = document.querySelectorAll('.form-submit, .nav-logo');

    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
})();

// =====================================================
// HERO BACKGROUND TEXT PARALLAX
// =====================================================

(() => {
    const heroBgText = document.querySelector('.hero-bg-text');
    if (!heroBgText) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroHeight = document.querySelector('.hero').offsetHeight;

        if (scrollY < heroHeight) {
            const progress = scrollY / heroHeight;
            heroBgText.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.3}px)) scale(${1 - progress * 0.1})`;
            heroBgText.style.opacity = 1 - progress;
        }
    }, { passive: true });
})();

// =====================================================
// IMAGE LAZY LOADING
// =====================================================

(() => {
    const images = document.querySelectorAll('img[src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';

                img.onload = () => {
                    img.style.opacity = '1';
                };

                // Force reload for cached images
                if (img.complete) {
                    img.style.opacity = '1';
                }

                imageObserver.unobserve(img);
            }
        });
    }, { rootMargin: '50px' });

    images.forEach(img => imageObserver.observe(img));
})();

// =====================================================
// KEYBOARD NAVIGATION ENHANCEMENTS
// =====================================================

document.addEventListener('keydown', (e) => {
    // Tab navigation styling
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add focus styles when using keyboard
const style = document.createElement('style');
style.textContent = `
    .keyboard-nav *:focus {
        outline: 2px solid var(--color-accent) !important;
        outline-offset: 4px;
    }
`;
document.head.appendChild(style);
