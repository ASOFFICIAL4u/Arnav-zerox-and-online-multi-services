/**
 * =============================================
 * ARNAV MULTISERVICES — script.js
 * Features:
 *   - Sticky navbar with scroll effect
 *   - Mobile hamburger menu toggle
 *   - Active nav link on scroll (spy)
 *   - Service tab switching
 *   - FAQ accordion
 *   - Smooth scroll for all anchor links
 *   - Scroll-reveal animations (fade-up)
 *   - Button ripple effect
 *   - Animated counters in hero stats
 * =============================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────
     1. STICKY NAVBAR
  ───────────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load


  /* ─────────────────────────────────────────
     2. MOBILE HAMBURGER MENU
  ───────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
    // Toggle aria for accessibility
    const isOpen = navMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked
  navMenu.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navMenu.classList.contains('open')) {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });


  /* ─────────────────────────────────────────
     3. SMOOTH SCROLL FOR ANCHOR LINKS
  ───────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navH = navbar.offsetHeight;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 12;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ─────────────────────────────────────────
     4. ACTIVE NAV LINK (SCROLL SPY)
  ───────────────────────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const activateLink = () => {
    const scrollY  = window.scrollY;
    const navH     = navbar.offsetHeight + 20;

    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - navH;
      if (scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', activateLink, { passive: true });
  activateLink();


  /* ─────────────────────────────────────────
     5. SERVICE TABS
  ───────────────────────────────────────── */
  const tabBtns    = document.querySelectorAll('.tab-btn');
  const tabPanels  = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      // Toggle button states
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Toggle panel visibility
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `tab-${target}`) {
          panel.classList.add('active');
        }
      });
    });
  });


  /* ─────────────────────────────────────────
     6. FAQ ACCORDION
  ───────────────────────────────────────── */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer   = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });


  /* ─────────────────────────────────────────
     7. SCROLL-REVEAL ANIMATIONS (fade-up)
  ───────────────────────────────────────── */
  const revealEls = document.querySelectorAll(
    '.service-card, .why-card, .testi-card, .about-feature, ' +
    '.aaple-item, .contact-item, .stat, .why-card'
  );

  // Add fade-up class to all reveal targets
  revealEls.forEach(el => el.classList.add('fade-up'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger delay based on sibling index
          const siblings = [...entry.target.parentElement.children];
          const idx = siblings.indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, Math.min(idx * 80, 500));
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));


  /* ─────────────────────────────────────────
     8. ANIMATED COUNTERS (Hero Stats)
  ───────────────────────────────────────── */
  const counters = document.querySelectorAll('.stat-number');

  const animateCounter = (el) => {
    const text   = el.textContent.trim();
    const numStr = text.replace(/[^0-9]/g, '');
    const suffix = text.replace(numStr, '');
    const target = parseInt(numStr, 10);

    if (!target) return;

    let current  = 0;
    const step   = Math.ceil(target / 50);
    const timer  = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + suffix;
    }, 30);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(c => counterObserver.observe(c));


  /* ─────────────────────────────────────────
     9. BUTTON RIPPLE EFFECT
  ───────────────────────────────────────── */
  const addRipple = (e) => {
    const btn  = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x    = e.clientX - rect.left - size / 2;
    const y    = e.clientY - rect.top  - size / 2;

    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; width:${size}px; height:${size}px;
      left:${x}px; top:${y}px;
      background: rgba(255,255,255,0.3);
      border-radius:50%; transform:scale(0);
      animation: rippleAnim 0.6s linear;
      pointer-events:none;
    `;

    // Ensure btn has relative positioning
    if (getComputedStyle(btn).position === 'static') {
      btn.style.position = 'relative';
    }
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  };

  // Inject ripple keyframes once
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: scale(4); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  document.querySelectorAll('.btn, .nav-cta, .service-wa, .float-whatsapp').forEach(btn => {
    btn.addEventListener('click', addRipple);
  });


  /* ─────────────────────────────────────────
     10. HERO SECTION PARALLAX (subtle)
  ───────────────────────────────────────── */
  const heroShapes = document.querySelectorAll('.hero-bg-shapes .shape');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    heroShapes.forEach((shape, i) => {
      const speed = (i + 1) * 0.08;
      shape.style.transform = `translateY(${sy * speed}px)`;
    });
  }, { passive: true });


  /* ─────────────────────────────────────────
     11. TRUST STRIP AUTO-SCROLL (mobile)
  ───────────────────────────────────────── */
  const trustContainer = document.querySelector('.trust-container');
  if (trustContainer && window.innerWidth < 600) {
    let scrollX = 0;
    const autoScroll = setInterval(() => {
      scrollX += 1;
      trustContainer.scrollLeft = scrollX;
      if (scrollX >= trustContainer.scrollWidth - trustContainer.clientWidth) {
        scrollX = 0;
      }
    }, 30);
    // Stop auto-scroll on user interaction
    trustContainer.addEventListener('touchstart', () => clearInterval(autoScroll), { once: true });
  }


  /* ─────────────────────────────────────────
     12. STICKY CTA — show after scroll
  ───────────────────────────────────────── */
  // Already handled by float-whatsapp button.
  // Optionally add a "back to top" indicator
  const backToTop = document.createElement('button');
  backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.style.cssText = `
    position:fixed; bottom:100px; right:28px; z-index:998;
    width:44px; height:44px; border-radius:50%;
    background: var(--blue); color:#fff;
    border:none; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    font-size:1rem; box-shadow:0 4px 16px rgba(26,60,143,0.3);
    opacity:0; transform:translateY(10px);
    transition: opacity 0.3s ease, transform 0.3s ease;
    font-family: inherit;
  `;
  document.body.appendChild(backToTop);

  const toggleBackToTop = () => {
    if (window.scrollY > 400) {
      backToTop.style.opacity = '1';
      backToTop.style.transform = 'translateY(0)';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.transform = 'translateY(10px)';
    }
  };

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  // Hover effect for back-to-top
  backToTop.addEventListener('mouseenter', () => {
    backToTop.style.background = 'var(--blue-light)';
    backToTop.style.transform  = 'translateY(-2px)';
  });
  backToTop.addEventListener('mouseleave', () => {
    backToTop.style.background = 'var(--blue)';
    backToTop.style.transform  = 'translateY(0)';
  });


  /* ─────────────────────────────────────────
     13. WHATSAPP PREFILL — Service cards
         (already set per-card in HTML, but
          fallback for generic service-wa)
  ───────────────────────────────────────── */
  document.querySelectorAll('.service-wa').forEach(link => {
    if (!link.href.includes('text=')) {
      const serviceName = link.closest('.service-card')?.querySelector('h4')?.textContent.trim() || 'a service';
      link.href = `https://wa.me/918180076674?text=Hello! I need help with: ${encodeURIComponent(serviceName)}`;
    }
  });


  /* ─────────────────────────────────────────
     14. PAGE LOAD — remove initial flicker
  ───────────────────────────────────────── */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
  // Fallback in case 'load' already fired
  if (document.readyState === 'complete') {
    document.body.style.opacity = '1';
  }

}); // end DOMContentLoaded
