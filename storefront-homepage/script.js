/**
 * TERRE - Considered Living
 * Storefront Homepage JavaScript
 */

(function() {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================

  const elements = {
    // Navigation
    navToggle: document.querySelector('.nav-toggle'),
    mobileMenu: document.querySelector('.mobile-menu'),
    header: document.querySelector('.header'),

    // Carousel
    carouselTrack: document.querySelector('.carousel-track'),
    carouselContainer: document.querySelector('.carousel-container'),
    prevBtn: document.querySelector('.carousel-btn--prev'),
    nextBtn: document.querySelector('.carousel-btn--next'),
    progressBar: document.querySelector('.carousel-progress-bar'),

    // Newsletter
    newsletterForm: document.getElementById('newsletter-form'),

    // Reveal elements
    revealElements: document.querySelectorAll('.collection-card, .story-content, .editorial-grid, .newsletter-content')
  };

  // ============================================
  // State
  // ============================================

  const state = {
    carousel: {
      currentPosition: 0,
      isDragging: false,
      startX: 0,
      scrollLeft: 0,
      velocity: 0,
      momentum: null
    },
    scrollY: 0,
    headerHidden: false
  };

  // ============================================
  // Mobile Navigation
  // ============================================

  function initMobileNav() {
    if (!elements.navToggle || !elements.mobileMenu) return;

    elements.navToggle.addEventListener('click', () => {
      elements.navToggle.classList.toggle('active');
      elements.mobileMenu.classList.toggle('active');
      document.body.style.overflow = elements.mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    const mobileLinks = elements.mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        elements.navToggle.classList.remove('active');
        elements.mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================
  // Header Scroll Behavior
  // ============================================

  function initHeaderScroll() {
    if (!elements.header) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateHeader() {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;
      const pastThreshold = currentScrollY > 100;

      if (scrollingDown && pastThreshold && !state.headerHidden) {
        elements.header.style.transform = 'translateY(-100%)';
        state.headerHidden = true;
      } else if (!scrollingDown && state.headerHidden) {
        elements.header.style.transform = 'translateY(0)';
        state.headerHidden = false;
      }

      // Add background when scrolled
      if (currentScrollY > 50) {
        elements.header.style.backgroundColor = 'rgba(249, 247, 244, 0.98)';
        elements.header.style.backdropFilter = 'blur(10px)';
      } else {
        elements.header.style.backgroundColor = '';
        elements.header.style.backdropFilter = '';
      }

      lastScrollY = currentScrollY;
      ticking = false;
    }

    elements.header.style.transition = 'transform 0.3s ease, background-color 0.3s ease, backdrop-filter 0.3s ease';

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });
  }

  // ============================================
  // Product Carousel
  // ============================================

  function initCarousel() {
    if (!elements.carouselTrack || !elements.carouselContainer) return;

    const cards = elements.carouselTrack.querySelectorAll('.product-card');
    if (cards.length === 0) return;

    const cardWidth = cards[0].offsetWidth;
    const gap = 24; // var(--space-lg)
    const slideWidth = cardWidth + gap;
    const totalWidth = elements.carouselTrack.scrollWidth;
    const containerWidth = elements.carouselContainer.offsetWidth;
    const maxScroll = totalWidth - containerWidth;

    // Update progress bar
    function updateProgress() {
      const progress = Math.abs(state.carousel.currentPosition) / maxScroll;
      const clampedProgress = Math.min(Math.max(progress, 0), 1);
      if (elements.progressBar) {
        elements.progressBar.style.setProperty('--progress', clampedProgress);
        elements.progressBar.querySelector('::after')?.style?.transform = `translateX(${clampedProgress * 100}%)`;
        // Update progress bar via CSS
        const afterWidth = 30 + (70 * clampedProgress);
        elements.progressBar.style.background = `linear-gradient(to right, var(--color-ink) ${afterWidth}%, var(--color-sand) ${afterWidth}%)`;
      }
    }

    // Update button states
    function updateButtons() {
      if (elements.prevBtn) {
        elements.prevBtn.disabled = state.carousel.currentPosition >= 0;
      }
      if (elements.nextBtn) {
        elements.nextBtn.disabled = Math.abs(state.carousel.currentPosition) >= maxScroll;
      }
    }

    // Slide to position
    function slideTo(position) {
      const clampedPosition = Math.max(-maxScroll, Math.min(0, position));
      state.carousel.currentPosition = clampedPosition;
      elements.carouselTrack.style.transform = `translateX(${clampedPosition}px)`;
      updateProgress();
      updateButtons();
    }

    // Button controls
    if (elements.prevBtn) {
      elements.prevBtn.addEventListener('click', () => {
        slideTo(state.carousel.currentPosition + slideWidth * 2);
      });
    }

    if (elements.nextBtn) {
      elements.nextBtn.addEventListener('click', () => {
        slideTo(state.carousel.currentPosition - slideWidth * 2);
      });
    }

    // Touch/Mouse drag
    let startX = 0;
    let currentX = 0;
    let startPosition = 0;

    function handleDragStart(e) {
      state.carousel.isDragging = true;
      startX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
      startPosition = state.carousel.currentPosition;
      elements.carouselTrack.style.transition = 'none';
      elements.carouselContainer.style.cursor = 'grabbing';
    }

    function handleDragMove(e) {
      if (!state.carousel.isDragging) return;
      e.preventDefault();
      currentX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
      const diff = currentX - startX;
      const newPosition = startPosition + diff;
      slideTo(newPosition);
    }

    function handleDragEnd() {
      if (!state.carousel.isDragging) return;
      state.carousel.isDragging = false;
      elements.carouselTrack.style.transition = '';
      elements.carouselContainer.style.cursor = '';

      // Snap to nearest card
      const nearestCard = Math.round(Math.abs(state.carousel.currentPosition) / slideWidth);
      const snapPosition = -(nearestCard * slideWidth);
      slideTo(snapPosition);
    }

    // Event listeners
    elements.carouselContainer.addEventListener('mousedown', handleDragStart);
    elements.carouselContainer.addEventListener('touchstart', handleDragStart, { passive: true });

    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('touchmove', handleDragMove, { passive: false });

    window.addEventListener('mouseup', handleDragEnd);
    window.addEventListener('touchend', handleDragEnd);

    // Prevent link clicks during drag
    elements.carouselTrack.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        if (Math.abs(currentX - startX) > 5) {
          e.preventDefault();
        }
      });
    });

    // Keyboard navigation
    elements.carouselContainer.setAttribute('tabindex', '0');
    elements.carouselContainer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        slideTo(state.carousel.currentPosition + slideWidth);
      } else if (e.key === 'ArrowRight') {
        slideTo(state.carousel.currentPosition - slideWidth);
      }
    });

    // Initialize
    updateButtons();
    updateProgress();

    // Handle resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        slideTo(0);
      }, 250);
    });
  }

  // ============================================
  // Scroll Reveal Animation
  // ============================================

  function initScrollReveal() {
    if (!elements.revealElements.length) return;

    // Add reveal class to elements
    elements.revealElements.forEach(el => {
      el.classList.add('reveal');
    });

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -100px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    elements.revealElements.forEach(el => {
      observer.observe(el);
    });
  }

  // ============================================
  // Newsletter Form
  // ============================================

  function initNewsletter() {
    if (!elements.newsletterForm) return;

    elements.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = elements.newsletterForm.querySelector('input[type="email"]');
      const submitBtn = elements.newsletterForm.querySelector('button[type="submit"]');

      if (!emailInput.value) return;

      // Simulate submission
      submitBtn.textContent = 'Subscribing...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = 'Subscribed';
        submitBtn.style.backgroundColor = '#6B705C';
        emailInput.value = '';

        setTimeout(() => {
          submitBtn.textContent = 'Subscribe';
          submitBtn.style.backgroundColor = '';
          submitBtn.disabled = false;
        }, 3000);
      }, 1000);
    });
  }

  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;

        e.preventDefault();
        const headerHeight = elements.header?.offsetHeight || 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      });
    });
  }

  // ============================================
  // Image Lazy Loading
  // ============================================

  function initLazyLoading() {
    const images = document.querySelectorAll('img[src*="unsplash"]');

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';

            if (img.complete) {
              img.style.opacity = '1';
            } else {
              img.addEventListener('load', () => {
                img.style.opacity = '1';
              });
            }

            imageObserver.unobserve(img);
          }
        });
      }, {
        rootMargin: '100px 0px'
      });

      images.forEach(img => {
        imageObserver.observe(img);
      });
    }
  }

  // ============================================
  // Parallax Effect for Hero
  // ============================================

  function initParallax() {
    const heroImage = document.querySelector('.hero-image');
    if (!heroImage) return;

    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      const heroHeight = document.querySelector('.hero')?.offsetHeight || 0;

      if (scrollY < heroHeight) {
        const parallaxValue = scrollY * 0.3;
        heroImage.style.transform = `scale(1) translateY(${parallaxValue}px)`;
      }

      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // ============================================
  // Cursor Effect (Desktop only)
  // ============================================

  function initCursorEffect() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const interactiveElements = document.querySelectorAll('a, button, .collection-card, .product-card');

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        document.body.style.cursor = 'pointer';
      });

      el.addEventListener('mouseleave', () => {
        document.body.style.cursor = '';
      });
    });
  }

  // ============================================
  // Stagger Animation for Collections Grid
  // ============================================

  function initStaggerAnimation() {
    const collectionCards = document.querySelectorAll('.collection-card');

    collectionCards.forEach((card, index) => {
      card.style.transitionDelay = `${index * 100}ms`;
    });
  }

  // ============================================
  // Initialize All
  // ============================================

  function init() {
    // Wait for DOM to be fully ready
    initMobileNav();
    initHeaderScroll();
    initCarousel();
    initScrollReveal();
    initNewsletter();
    initSmoothScroll();
    initLazyLoading();
    initParallax();
    initCursorEffect();
    initStaggerAnimation();

    // Log successful initialization
    console.log('TERRE Storefront initialized');
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
