(function () {
  'use strict';

  // Sticky header elevation & scroll-to-top visibility
  const header = document.querySelector('.site-header');
  const scrollTopBtn = document.querySelector('.scroll-top');

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 16);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('is-visible', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile navigation drawer
  const menuToggle = document.querySelector('[data-menu-open]');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const closeBtn = document.querySelector('[data-menu-close]');

  function setDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeBtn) closeBtn.focus();
    if (!open && menuToggle) menuToggle.focus();
  }

  if (menuToggle) menuToggle.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawer(false);
    }
  });
  if (drawer) {
    drawer.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawer(false);
      });
    });
  }

  // Scroll reveal (progressive enhancement)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const panel = item && item.querySelector('.faq-panel');
      if (!item || !panel) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0px';
    });
  });

  // Click-to-load interactive Google Maps facade (keeps initial load super fast)
  document.querySelectorAll('[data-load-map]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const facade = btn.closest('.map-facade');
      const src = btn.getAttribute('data-map-src');
      if (!facade || !src) return;
      const iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = 'Silicon Computers Location — Sector 47/C, Chandigarh';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      facade.innerHTML = '';
      facade.appendChild(iframe);
    });
  });

  // Contact form validation + WhatsApp handoff (ready to connect to any backend/Formspree)
  const form = document.querySelector('#contact-form');
  if (form) {
    const status = document.querySelector('#form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (form.querySelector('#cf-name').value || '').trim();
      const phone = (form.querySelector('#cf-phone').value || '').trim();
      const service = (form.querySelector('#cf-service').value || '').trim();
      const message = (form.querySelector('#cf-message').value || '').trim();

      if (!name || !phone || phone.replace(/\D/g, '').length < 10) {
        status.className = 'form-status is-visible is-error';
        status.textContent = 'Please enter your name and a valid 10-digit phone number.';
        return;
      }

      const text = [
        'Hello Silicon Computers,',
        'Name: ' + name,
        'Phone: ' + phone,
        'Service: ' + (service || 'General Inquiry'),
        message ? 'Issue / Details: ' + message : ''
      ].filter(Boolean).join('\n');

      const waUrl = 'https://wa.me/919914975666?text=' + encodeURIComponent(text);
      status.className = 'form-status is-visible is-success';
      status.innerHTML = 'Request prepared! Opening WhatsApp to send directly to Silicon Computers. If it doesn\'t open automatically, <a href="' + waUrl + '" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">click here</a>.';
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
