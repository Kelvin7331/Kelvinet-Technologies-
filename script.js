(function() {
  // ========== MOBILE NAVIGATION ==========
  const toggleBtn = document.getElementById('toggleBtn');
  const navMenu = document.getElementById('navMenu');
  
  if (toggleBtn && navMenu) {
    // Toggle menu on button click
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('show');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('show') && 
          !navMenu.contains(e.target) && 
          !toggleBtn.contains(e.target)) {
        navMenu.classList.remove('show');
      }
    });
    
    // Close menu when a nav link is clicked (on mobile)
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navMenu.classList.remove('show');
        }
      });
    });
  }
  
  // ========== BACK TO TOP BUTTON ==========
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 1000) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  
  // ========== FOOTER YEAR ==========
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
  
  // ========== SERVICE DETAIL PAGES LOGIC ==========
  const mainContent = document.getElementById('mainContent');
  const serviceDetails = document.querySelectorAll('.service-detail');
  const learnMoreBtns = document.querySelectorAll('.learn-more-btn, .service-footer-link');
  const backLinks = document.querySelectorAll('[data-back]');
  const navLinks = document.querySelectorAll('.nav-link');
  const requestBtns = document.querySelectorAll('[data-request]');
  
  function showMainContent() {
    if (mainContent) mainContent.classList.remove('hidden');
    serviceDetails.forEach(detail => detail.classList.remove('active'));
    history.pushState(null, null, ' ');
  }
  
  function showServiceDetail(detailId) {
    if (mainContent) mainContent.classList.add('hidden');
    serviceDetails.forEach(detail => detail.classList.remove('active'));
    const target = document.getElementById(`detail-${detailId}`);
    if (target) {
      target.classList.add('active');
      window.scrollTo(0, 0);
      history.pushState(null, null, `#service-${detailId}`);
    }
  }
  
  function checkHash() {
    const hash = window.location.hash.substring(1);
    if (hash.startsWith('service-')) {
      const detailId = hash.replace('service-', '');
      showServiceDetail(detailId);
    } else if (mainContent) {
      showMainContent();
    }
  }
  
  if (learnMoreBtns.length) {
    learnMoreBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const detail = btn.getAttribute('data-detail');
        if (detail) showServiceDetail(detail);
      });
    });
  }
  
  if (backLinks.length) {
    backLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showMainContent();
      });
    });
  }
  
  if (navLinks.length) {
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showMainContent();
        const section = link.getAttribute('data-section');
        if (section) {
          setTimeout(() => {
            const targetSection = document.getElementById(section);
            if (targetSection) targetSection.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        }
        if (window.innerWidth <= 768 && navMenu) navMenu.classList.remove('show');
      });
    });
  }
  
  if (requestBtns.length) {
    requestBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        showMainContent();
        setTimeout(() => {
          const contactSection = document.getElementById('contact');
          if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      });
    });
  }
  
  // Initial hash check
  checkHash();
  window.addEventListener('popstate', checkHash);
  
  // ========== CONTACT FORM SUCCESS MESSAGE ==========
  window.showSuccessMessage = function() {
    const successDiv = document.getElementById('form-success');
    if (successDiv) {
      successDiv.style.display = 'block';
      setTimeout(() => {
        successDiv.style.display = 'none';
      }, 4000);
    }
    const contactForm = document.getElementById('contactForm');
    if (contactForm) contactForm.reset();
  };
})();

// ========== TESTIMONIALS SLIDER ==========
(function() {
  const slider = document.getElementById('testiSlider');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  const dotsContainer = document.getElementById('testiDots');
  if (!slider) return;

  const cards = Array.from(slider.querySelectorAll('.testi-card'));
  let currentIndex = 0;
  let visibleCount = 3;
  let autoplayTimer = null;

  function getVisible() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function totalSlides() {
    return Math.max(0, cards.length - visibleCount);
  }

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const count = totalSlides() + 1;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.className = 'testi-dot' + (i === currentIndex ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  function updateButtons() {
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= totalSlides();
  }

  function goTo(index) {
    const max = totalSlides();
    currentIndex = Math.max(0, Math.min(index, max));
    const cardWidth = cards[0].offsetWidth + 24; // gap = 1.5rem = 24px
    slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    updateDots();
    updateButtons();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      const next = currentIndex >= totalSlides() ? 0 : currentIndex + 1;
      goTo(next);
    }, 5000);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  function init() {
    visibleCount = getVisible();
    buildDots();
    goTo(currentIndex);
    startAutoplay();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoplay(); goTo(currentIndex - 1); startAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoplay(); goTo(currentIndex + 1); startAutoplay(); });

  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  // Touch/swipe support
  let touchStartX = 0;
  slider.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      stopAutoplay();
      diff > 0 ? goTo(currentIndex + 1) : goTo(currentIndex - 1);
      startAutoplay();
    }
  });

  window.addEventListener('resize', () => {
    visibleCount = getVisible();
    if (currentIndex > totalSlides()) currentIndex = totalSlides();
    buildDots();
    goTo(currentIndex);
  });

  init();
})();

// ========== SCROLL REVEAL ==========
(function() {
  const revealEls = document.querySelectorAll('.service-card, .feature-item, .testi-card, .detail-service-item, .process-step');
  if (!revealEls.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${(i % 4) * 0.1}s, transform 0.5s ease ${(i % 4) * 0.1}s`;
    observer.observe(el);
  });
})();

// ========== BACK-TO-TOP THRESHOLD ==========
(function() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  // Override the scroll threshold to 300px instead of 1000px
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 300);
  }, { passive: true });
})();

// ========== FOOTER NEWSLETTER ===========
document.getElementById('footerNewsletterForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const success = document.getElementById('footer-nl-success');
  if (success) {
    success.style.display = 'block';
    setTimeout(() => success.style.display = 'none', 4000);
  }
  this.reset();
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// ========= FOOTER NEWSLETTER =========
/* 
(function () {
  const form = document.getElementById('footerForm');
  const footerEmail = document.getElementById('footerEmail');
  const submitBtn = document.getElementById('footerBtn');
  const btnText = submitBtn?.querySelector('btn-text');
  const spinner = submitBtn?.querySelector('btn-text');
  const errorDiv = document.getElementById('footerError');
  const errorText = document.getElementById('footerErrorText');
  const success = document.getElementById('footerSuccess');
  if (!form) return;

  // Show error message
  function showError(message) {
    if (errorText) errorText.textContent = message;
    if (errorDiv) errorDiv.hidden = false;
    if (success) success.hidden = true;
    // Auto hide error after 5s
    setTimeout(() => {
      if (errorDiv) errorDiv.hidden = true;
    }, 5000);
  }

  // Show success message
  function showSuccess() {
    if (success) success.hidden = false;
    if (errorDiv) errorDiv.hidden = true;
    // Auto hide success after 5s
    setTimeout(() => {
      if (success) success.hidden = true;
    }, 5000);
  }

  // Set loading state
  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    if (btnText) btnText.hidden = isLoading;
    if (spinner) spinner.hidden = !isLoading;
  }
  
  // Submit to Formspree
  async function submitToFormspree(email) {
    const endpoint = 'https://formspree.io/f/xnjwnbdg';
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    if (!response.ok) {
      throw new Error('Formspree error');
    }
    return response;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset hidden state
    errorDiv.hidden = true;
    success.hidden = true;

    const email = footerEmail.value.trim()
    if (!validateEmail(email)) {
      showError('Please enter a valid email address.');
      footerEmail.focus();
      return;
    }
    setLoading(true);

    try {
      await submitToFormspree(email);
      showSuccess();
      form.reset();
    } catch (error) {
      console.error('Newsletter submission error:', error);
      showError('Something went wrong. Please try again later');
    } finally {
      setLoading(false);
    }
  });
})(); */