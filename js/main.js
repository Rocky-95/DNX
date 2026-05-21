(function () {
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.nav__link');
  const contactForm = document.getElementById('contactForm');

  function setNavOpen(isOpen) {
    nav.classList.toggle('open', isOpen);
    navToggle.classList.toggle('active', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
    if (navBackdrop) {
      navBackdrop.classList.toggle('visible', isOpen);
      navBackdrop.setAttribute('aria-hidden', String(!isOpen));
    }
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  function closeNav() {
    setNavOpen(false);
  }

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    setNavOpen(!nav.classList.contains('open'));
  });

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeNav);
  }

  // Close mobile nav on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.querySelector('.nav__cta-mobile')?.addEventListener('click', closeNav);

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  // Close nav on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeNav();
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');

  function setActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      const id = section.getAttribute('id');
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNav);
  setActiveNav();

  // Contact form
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.disabled = true;
      contactForm.reset();

      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 3000);
    });
  }

  // Fade-in on scroll
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll(
    '.program-card, .trainer-card, .price-card, .feature, .gallery__item, .about__image, .about__content'
  ).forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
})();
