(() => {
  'use strict';

  /* ==================== STICKY HEADER SHADOW ==================== */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ==================== MOBILE MENU TOGGLE ==================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Menüyü aç');
    mobileMenu.hidden = true;
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Menüyü aç' : 'Menüyü kapat');
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (event) => {
      if (
        !mobileMenu.hidden &&
        !mobileMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  /* ==================== ACTIVE NAV HIGHLIGHT ==================== */
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', matches);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ==================== SCROLL REVEAL ==================== */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
    }
  });

  /* ==================== HERO AUTO-SLIDER ==================== */
  const heroTrack = document.getElementById('hero-slides-track');
  const heroTitleSlider = document.getElementById('hero-title-slider');
  const heroDotsWrap = document.getElementById('hero-slider-dots');
  const heroSection = document.getElementById('anasayfa');

  if (heroTrack && heroTitleSlider) {
    const heroTitles = Array.from(heroTitleSlider.querySelectorAll('.hero-title-slide'));
    const heroDots = heroDotsWrap ? Array.from(heroDotsWrap.querySelectorAll('.hero-dot')) : [];
    const totalSlides = heroTitles.length;
    let heroIndex = 0;
    let heroTimer = null;

    const goHeroSlide = (index) => {
      heroIndex = (index + totalSlides) % totalSlides;
      heroTrack.style.transform = `translateX(-${heroIndex * 100}%)`;

      heroTitles.forEach((el, i) => {
        const active = i === heroIndex;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-hidden', String(!active));
      });

      heroDots.forEach((dot, i) => {
        const active = i === heroIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    };

    const startHeroAuto = () => {
      stopHeroAuto();
      heroTimer = setInterval(() => goHeroSlide(heroIndex + 1), 4500);
    };

    const stopHeroAuto = () => {
      if (heroTimer) {
        clearInterval(heroTimer);
        heroTimer = null;
      }
    };

    heroDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goHeroSlide(i);
        startHeroAuto();
      });
    });

    const heroFrame = document.getElementById('hero-photo-frame');

    if (heroSection) {
      heroSection.addEventListener('mouseenter', stopHeroAuto);
      heroSection.addEventListener('mouseleave', startHeroAuto);
    }

    // Live mouse drag & touch swipe directly over the hero image
    const dragSurface = heroFrame || heroSection;
    if (dragSurface) {
      let isDragging = false;
      let startX = 0;
      let deltaX = 0;

      const onDragStart = (clientX) => {
        isDragging = true;
        startX = clientX;
        deltaX = 0;
        stopHeroAuto();
        if (heroFrame) heroFrame.classList.add('is-dragging');
      };

      const onDragMove = (clientX) => {
        if (!isDragging) return;
        deltaX = clientX - startX;
        const width = dragSurface.getBoundingClientRect().width || 1;
        const pctOffset = (deltaX / width) * 100;
        heroTrack.style.transform = `translateX(${-heroIndex * 100 + pctOffset}%)`;
      };

      const onDragEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        if (heroFrame) heroFrame.classList.remove('is-dragging');
        if (Math.abs(deltaX) > 45) {
          goHeroSlide(deltaX < 0 ? heroIndex + 1 : heroIndex - 1);
        } else {
          goHeroSlide(heroIndex);
        }
        startHeroAuto();
      };

      // Mouse events (desktop drag on image)
      dragSurface.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        onDragStart(e.clientX);
      });
      window.addEventListener('mousemove', (e) => onDragMove(e.clientX));
      window.addEventListener('mouseup', onDragEnd);

      // Touch events (mobile swipe on image)
      dragSurface.addEventListener(
        'touchstart',
        (e) => onDragStart(e.touches[0].clientX),
        { passive: true }
      );
      dragSurface.addEventListener(
        'touchmove',
        (e) => onDragMove(e.touches[0].clientX),
        { passive: true }
      );
      dragSurface.addEventListener('touchend', onDragEnd, { passive: true });
      dragSurface.addEventListener('touchcancel', onDragEnd, { passive: true });
    }

    startHeroAuto();
  }

  /* ==================== REVIEWS CAROUSEL ==================== */
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');
  const dotsWrap = document.getElementById('reviews-dots');
  const viewport = document.getElementById('reviews-viewport');

  if (track && prevBtn && nextBtn) {
    const cards = Array.from(track.querySelectorAll('.review-card'));
    let currentIndex = 0;

    const getVisibleCount = () => {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 960) return 2;
      return 3;
    };

    const getMaxIndex = () => Math.max(0, cards.length - getVisibleCount());

    const renderDots = () => {
      if (!dotsWrap) return;
      const totalStops = getMaxIndex() + 1;
      dotsWrap.innerHTML = '';
      for (let i = 0; i < totalStops; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `reviews-dot${i === currentIndex ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `${i + 1}. yoruma git`);
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      }
    };

    const updateCarousel = () => {
      const maxIndex = getMaxIndex();
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(window.getComputedStyle(track).gap) || 18;
      const offset = currentIndex * (cardWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;

      if (dotsWrap) {
        dotsWrap.querySelectorAll('.reviews-dot').forEach((dot, idx) => {
          dot.classList.toggle('is-active', idx === currentIndex);
        });
      }
    };

    const goTo = (index) => {
      const maxIndex = getMaxIndex();
      if (index > maxIndex) {
        currentIndex = 0;
      } else if (index < 0) {
        currentIndex = maxIndex;
      } else {
        currentIndex = index;
      }
      updateCarousel();
    };

    prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    // Live mouse drag & touch swipe directly on the review cards
    if (viewport) {
      let isDragging = false;
      let startX = 0;
      let deltaX = 0;
      let baseOffset = 0;

      const onDragStart = (clientX) => {
        isDragging = true;
        startX = clientX;
        deltaX = 0;
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(window.getComputedStyle(track).gap) || 18;
        baseOffset = currentIndex * (cardWidth + gap);
        viewport.classList.add('is-dragging');
      };

      const onDragMove = (clientX) => {
        if (!isDragging) return;
        deltaX = clientX - startX;
        track.style.transform = `translateX(${-baseOffset + deltaX}px)`;
      };

      const onDragEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        viewport.classList.remove('is-dragging');
        if (Math.abs(deltaX) > 45) {
          goTo(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
        } else {
          updateCarousel();
        }
      };

      // Desktop mouse drag
      viewport.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        onDragStart(e.clientX);
      });
      window.addEventListener('mousemove', (e) => onDragMove(e.clientX));
      window.addEventListener('mouseup', onDragEnd);

      // Mobile touch swipe
      viewport.addEventListener(
        'touchstart',
        (e) => onDragStart(e.touches[0].clientX),
        { passive: true }
      );
      viewport.addEventListener(
        'touchmove',
        (e) => onDragMove(e.touches[0].clientX),
        { passive: true }
      );
      viewport.addEventListener('touchend', onDragEnd, { passive: true });
      viewport.addEventListener('touchcancel', onDragEnd, { passive: true });
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderDots();
        updateCarousel();
      }, 120);
    });

    renderDots();
    updateCarousel();
  }

  /* ==================== FILTERABLE GRIDS (REVIEWS & BLOG PAGES) ==================== */
  document.querySelectorAll('[data-filter-group]').forEach((bar) => {
    const targetId = bar.getAttribute('data-filter-group');
    const container = document.getElementById(targetId);
    if (!container) return;

    const buttons = bar.querySelectorAll('[data-filter]');
    const items = container.querySelectorAll('[data-category]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

        items.forEach((item) => {
          const cat = item.getAttribute('data-category');
          const show = filter === 'all' || cat === filter;
          item.classList.toggle('is-hidden', !show);
        });
      });
    });
  });

  /* ==================== CONTACT FORM FEEDBACK ==================== */
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      contactFeedback.hidden = false;
      contactForm.reset();
    });
  }

  /* ==================== GALLERY CAROUSEL & LIGHTBOX (HAKKIMDA) ==================== */
  const galleryTrack = document.getElementById('clinic-gallery');
  const galleryPrev = document.getElementById('gallery-prev');
  const galleryNext = document.getElementById('gallery-next');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const galleryItems = Array.from(document.querySelectorAll('#clinic-gallery .gallery-item'));

  let galleryDragged = false;

  if (galleryTrack) {
    const scrollStep = () => Math.max(260, Math.round(galleryTrack.clientWidth * 0.65));

    if (galleryPrev) {
      galleryPrev.addEventListener('click', () => {
        galleryTrack.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
      });
    }
    if (galleryNext) {
      galleryNext.addEventListener('click', () => {
        galleryTrack.scrollBy({ left: scrollStep(), behavior: 'smooth' });
      });
    }

    // Mouse drag to scroll horizontally
    let isDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    galleryTrack.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isDown = true;
      galleryDragged = false;
      startX = e.pageX - galleryTrack.offsetLeft;
      startScrollLeft = galleryTrack.scrollLeft;
      galleryTrack.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - galleryTrack.offsetLeft;
      const walk = x - startX;
      if (Math.abs(walk) > 6) galleryDragged = true;
      galleryTrack.scrollLeft = startScrollLeft - walk;
    });

    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      galleryTrack.classList.remove('is-dragging');
      setTimeout(() => {
        galleryDragged = false;
      }, 60);
    });
  }

  if (lightbox && lightboxImg && galleryItems.length) {
    let lbIndex = 0;

    const showLightbox = (index) => {
      lbIndex = (index + galleryItems.length) % galleryItems.length;
      const btn = galleryItems[lbIndex];
      lightboxImg.src = btn.getAttribute('data-lightbox-src');
      lightboxImg.alt = btn.getAttribute('data-lightbox-alt') || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = '';
    };

    galleryItems.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (galleryDragged) return;
        showLightbox(idx);
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightbox(lbIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => showLightbox(lbIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(lbIndex + 1);
    });
  }
})();
