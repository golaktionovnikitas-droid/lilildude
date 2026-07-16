document.addEventListener('DOMContentLoaded', () => {

  /* ===== Feather icons ===== */
  if (window.feather) feather.replace({ 'stroke-width': 1.75 });

  /* ===== Header scroll state ===== */
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ===== Mobile menu ===== */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  const openMenu = () => {
    mobileMenu.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  burger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  });

  mobileMenuClose.addEventListener('click', closeMenu);

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* ===== Scroll reveal ===== */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ===== FAQ accordion ===== */
  document.querySelectorAll('.faq-item__q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-item__a');
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      document.querySelectorAll('.faq-item__q').forEach(otherBtn => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherBtn.closest('.faq-item').querySelector('.faq-item__a').style.maxHeight = null;
        }
      });

      if (isOpen) {
        btn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ===== Marquee (JS-driven, pixel-accurate loop) ===== */
  const marqueeTrack = document.querySelector('.marquee__track');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (marqueeTrack && !prefersReducedMotion) {
    const firstGroup = marqueeTrack.querySelector('.marquee__group');
    let groupWidth = firstGroup.getBoundingClientRect().width;
    let pos = 0;
    const speed = 40;
    let lastTime = null;

    const recalcWidth = () => {
      groupWidth = firstGroup.getBoundingClientRect().width;
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(recalcWidth);
    }
    window.addEventListener('load', recalcWidth);

    const step = (time) => {
      if (lastTime === null) lastTime = time;
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      pos -= speed * delta;
      if (-pos >= groupWidth) pos += groupWidth;
      marqueeTrack.style.transform = `translateX(${pos}px)`;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);

    window.addEventListener('resize', recalcWidth);
  }

});
