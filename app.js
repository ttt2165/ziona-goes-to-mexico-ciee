/* Ziona Goes to Mexico CIEE
   Small script, no libraries:
   1. swaps the photo as each block of text reaches the reading line
   2. fills the progress line and marks the current section in the top bar
   3. draws the expenses bar when it scrolls into view
   The page reads fine with this file removed. */

(function () {
  'use strict';

  var topbar = document.getElementById('topbar');
  var progress = document.getElementById('progress');
  var scrollies = Array.prototype.slice.call(document.querySelectorAll('[data-scrolly]'));
  var sections = ['statement', 'expenses', 'ciee', 'outreach'].map(function (id) {
    return { id: id, el: document.getElementById(id), link: document.querySelector('[data-nav="' + id + '"]') };
  });
  var wide = window.matchMedia('(min-width: 900px)');
  var ticking = false;

  function setActive(scrolly, index) {
    if (scrolly.dataset.active === String(index)) return;
    scrolly.dataset.active = String(index);
    scrolly.querySelectorAll('.step').forEach(function (s) {
      s.classList.toggle('is-active', s.dataset.step === String(index));
    });
    scrolly.querySelectorAll('.shot').forEach(function (s) {
      s.classList.toggle('is-active', s.dataset.shot === String(index));
    });
  }

  function update() {
    ticking = false;
    var vh = window.innerHeight;
    var y = window.scrollY;

    // top bar and progress line
    topbar.classList.toggle('is-solid', y > vh * 0.6);
    var max = document.documentElement.scrollHeight - vh;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';

    // current section in the top bar
    var current = null;
    sections.forEach(function (s) {
      if (s.el.getBoundingClientRect().top <= vh * 0.4) current = s.id;
    });
    sections.forEach(function (s) {
      if (s.id === current) s.link.setAttribute('aria-current', 'true');
      else s.link.removeAttribute('aria-current');
    });

    // photo swaps: the reading line sits mid-screen on wide screens, and in
    // the middle of the space below the pinned photo on phones
    var line = wide.matches ? vh * 0.5 : vh * 0.72;
    scrollies.forEach(function (scrolly) {
      var steps = scrolly.querySelectorAll('.step');
      var best = 0, bestDist = Infinity;
      steps.forEach(function (step, i) {
        var r = step.getBoundingClientRect();
        var d = r.top > line ? r.top - line : (r.bottom < line ? line - r.bottom : 0);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setActive(scrolly, best);
    });
  }

  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();

  // expenses bar
  var bar = document.querySelector('.bar');
  if (bar && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { bar.classList.add('is-in'); io.disconnect(); }
      });
    }, { threshold: 0.6 });
    io.observe(bar);
  } else if (bar) {
    bar.classList.add('is-in');
  }
})();
