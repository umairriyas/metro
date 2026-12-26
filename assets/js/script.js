/* ==========================================================================
   METRO CONSTRUCTION & INTERIORS — GLOBAL SCRIPT
   Handles: Navbar, Mobile Menu, Scroll Reveal, Project Filter, Quote Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {



  /* =========================================================
     1. DYNAMIC FOOTER YEAR
     ========================================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* =========================================================
     2. NAVBAR — STICKY SHADOW ON SCROLL
     ========================================================= */
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run once on load

  /* =========================================================
     3. MOBILE HAMBURGER MENU
     ========================================================= */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close menu on window resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* =========================================================
     4. SCROLL REVEAL ANIMATIONS
     ========================================================= */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el, index) => {
      // Stagger animation slightly for grids
      el.style.transitionDelay = `${(index % 4) * 0.08}s`;
      revealObserver.observe(el);
    });
  } else {
    // Fallback for older browsers
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  /* =========================================================
     5. PORTFOLIO CATEGORY FILTER (projects.html)
     ========================================================= */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectsGrid .project-card');
  const noResults = document.getElementById('noResults');

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        // Active state
        filterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const filter = btn.dataset.filter;
        let visibleCount = 0;

        projectCards.forEach((card) => {
          const category = card.dataset.category;
          const matches = filter === 'all' || category === filter;

          if (matches) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';

            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });

            visibleCount++;
          } else {
            card.style.display = 'none';
          }
        });

        if (noResults) {
          noResults.hidden = visibleCount > 0;
        }
      });
    });
  }

  /* =========================================================
     6. QUOTE FORM — VALIDATION + WHATSAPP HANDOFF
     ========================================================= */
  const quoteForm = document.getElementById('quoteForm');

  if (quoteForm) {
    const formError = document.getElementById('formError');
    const WHATSAPP_NUMBER = '94779831348';

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = quoteForm.name.value.trim();
      const phone = quoteForm.phone.value.trim();
      const email = quoteForm.email.value.trim();
      const service = quoteForm.service.value;
      const message = quoteForm.message.value.trim();

      // Basic validation
      const phoneValid = /^[+\d][\d\s\-()]{7,16}$/.test(phone);
      const emailValid = email === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !phoneValid || !service || !message || !emailValid) {
        if (formError) formError.hidden = false;
        return;
      }

      if (formError) formError.hidden = true;

      // Build WhatsApp message
      const lines = [
        '*New Quote Request — Metro Construction & Interiors*',
        '',
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
      ];

      if (email) lines.push(`*Email:* ${email}`);

      lines.push(`*Service:* ${service}`);
      lines.push(`*Details:* ${message}`);
      lines.push('');
      lines.push('_Sent from metroconstruction.lk_');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

      // Open WhatsApp in new tab
      window.open(waUrl, '_blank', 'noopener');

      // Reset form
      quoteForm.reset();
    });

    // Hide error once user starts fixing
    quoteForm.addEventListener('input', () => {
      if (formError) formError.hidden = true;
    });
  }

  /* =========================================================
     7. SMOOTH SCROLL FOR IN-PAGE ANCHOR LINKS
     ========================================================= */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = document.getElementById('navbar')?.offsetHeight || 78;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* =========================================================
     8. COUNTER ANIMATION FOR TRUST / STATS BAR
     ========================================================= */
  const counters = document.querySelectorAll('.trust-item strong, .stat-item strong');

  const animateCounter = (el) => {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return; // skip non-numeric like "On-Time" or "Dehiwala"

    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    let current = 0;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => counterObserver.observe(c));
  }

    /* =========================================================
     9. HERO SLIDER (3 IMAGES + ANIMATED TEXT)
     ========================================================= */
  const slider = document.querySelector('.hero-slider');

  if (slider) {
    const slides = slider.querySelectorAll('.slide');
    const dots = slider.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');

    let currentSlide = 0;
    let autoPlayTimer = null;
    const AUTO_PLAY_DELAY = 3000; // 6 seconds per slide

    const goToSlide = (index) => {
      // Normalize index
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;

      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-selected', i === index);
      });

      currentSlide = index;
    };

    const nextSlide = () => goToSlide(currentSlide + 1);
    const prevSlide = () => goToSlide(currentSlide - 1);

    const startAutoPlay = () => {
      stopAutoPlay();
      autoPlayTimer = setInterval(nextSlide, AUTO_PLAY_DELAY);
    };

    const stopAutoPlay = () => {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    };

    // Arrow buttons
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoPlay(); // reset timer
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoPlay();
      });
    }

    // Dots
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
        startAutoPlay();
      });
    });

    // Pause on hover (desktop)
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);

    // Pause when tab is not visible (saves battery)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });

    // Touch swipe support (mobile)
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchStartX - touchEndX;

      if (Math.abs(swipeDistance) > 50) {
        if (swipeDistance > 0) {
          nextSlide(); // swipe left → next
        } else {
          prevSlide(); // swipe right → prev
        }
        startAutoPlay();
      }
    }, { passive: true });

    // Keyboard support (accessibility)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
        startAutoPlay();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
        startAutoPlay();
      }
    });

    // Start auto-play
    startAutoPlay();
  }

});