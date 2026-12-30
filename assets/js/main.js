/* ============================================================
   Kartik Buttan — portfolio interactions
   ============================================================ */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');

  /* ---------- Sticky header shadow on scroll ---------- */
  var onScroll = function () {
    if (window.scrollY > 10) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    // close after choosing a link
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var linkMap = {};
  if (navLinks) {
    navLinks.querySelectorAll('a[href^="#"]').forEach(function (a) {
      linkMap[a.getAttribute('href').slice(1)] = a;
    });
  }
  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          Object.keys(linkMap).forEach(function (k) {
            linkMap[k].classList.toggle('active', k === id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Feedback carousel ---------- */
  var carousel = document.getElementById('carousel');
  var prev = document.getElementById('carousel-prev');
  var next = document.getElementById('carousel-next');
  if (carousel && prev && next) {
    var step = function () {
      var card = carousel.querySelector('.feedback-card');
      var gap = 20;
      return card ? card.getBoundingClientRect().width + gap : 340;
    };
    next.addEventListener('click', function () {
      var atEnd = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 4;
      if (atEnd) carousel.scrollTo({ left: 0, behavior: 'smooth' });
      else carousel.scrollBy({ left: step(), behavior: 'smooth' });
    });
    prev.addEventListener('click', function () {
      if (carousel.scrollLeft <= 4) carousel.scrollTo({ left: carousel.scrollWidth, behavior: 'smooth' });
      else carousel.scrollBy({ left: -step(), behavior: 'smooth' });
    });
  }
})();
