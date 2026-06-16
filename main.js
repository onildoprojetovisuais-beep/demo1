document.addEventListener('DOMContentLoaded', () => {

  // 1. STICKY HEADER
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    header?.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 2. MOBILE MENU TOGGLE
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
    const isOpen = navLinks?.classList.contains('open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu on nav link click
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!menuToggle?.contains(e.target) && !navLinks?.contains(e.target)) {
      navLinks?.classList.remove('open');
    }
  });

  // 3. SMOOTH SCROLL with header offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerHeight = header?.offsetHeight || 68;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // 4. FAQ ACCORDION
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('button.faq-q');
    const toggle = item.querySelector('.faq-toggle');

    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        const t = openItem.querySelector('.faq-toggle');
        if (t) t.textContent = '+';
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        if (toggle) toggle.textContent = '+';
      }
    });
  });

  // 5. ACTIVE NAV LINK on scroll
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const activateNavLink = () => {
    let current = '';
    const headerH = header?.offsetHeight || 68;
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - headerH - 80) {
        current = '#' + section.id;
      }
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === current);
    });
  };
  window.addEventListener('scroll', activateNavLink, { passive: true });

  // 6. INTERSECTION OBSERVER for scroll animations
  const animateItems = document.querySelectorAll(
    '.card-especialidade, .card-diferencial, .queixa-item, .step, .testimonial-item, .faq-item, .sobre-content, .hero-content, .credencial-float'
  );

  animateItems.forEach((el, i) => {
    el.classList.add('animate-in');
    el.style.setProperty('--delay', String(i % 6));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  animateItems.forEach(el => observer.observe(el));

  // 7. FLOATING WHATSAPP — show after scroll or delay
  const floatBtn = document.querySelector('.btn-whatsapp-float');
  let floatShown = false;

  const showFloat = () => {
    if (!floatShown && floatBtn) {
      floatBtn.classList.add('pulse-ready');
      floatShown = true;
    }
  };

  setTimeout(showFloat, 3000);
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) showFloat();
  }, { passive: true, once: true });

});
