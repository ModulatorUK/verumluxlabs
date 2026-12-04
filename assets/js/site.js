(function () {
  'use strict';

  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Nav background once the page scrolls
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal on scroll
  if (reduce || !('IntersectionObserver' in window)) {
    doc.classList.remove('js');
  } else {
    var groups = new Map();
    document.querySelectorAll('.reveal').forEach(function (el) {
      // stagger siblings that share a parent
      var parent = el.parentElement;
      var i = groups.get(parent) || 0;
      el.style.setProperty('--d', (i * 90) + 'ms');
      groups.set(parent, i + 1);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  // Cursor-follow light on product cards and background
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.product').forEach(function (card) {
      card.addEventListener('pointermove', function (ev) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
        card.style.setProperty('--my', (ev.clientY - r.top) + 'px');
      });
    });

    var glow = document.querySelector('.bg-glow');
    var raf = 0;
    window.addEventListener('pointermove', function (ev) {
      if (raf || !glow) return;
      raf = requestAnimationFrame(function () {
        glow.style.setProperty('--mx', ev.clientX + 'px');
        glow.style.setProperty('--my', ev.clientY + 'px');
        raf = 0;
      });
    }, { passive: true });
  }
})();
