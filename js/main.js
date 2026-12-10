/* ==========================================================================
   Maytime Framing: main.js
   Small, dependency-free enhancements. The site works fully without JS;
   these just improve the experience (progressive enhancement).
   Loaded with `defer`, so it never blocks page rendering.
   ========================================================================== */
(function () {
  'use strict';

  // Lets CSS know JS is available (used to collapse the mobile menu).
  document.documentElement.classList.add('js');

  /* 1. Mobile navigation toggle ------------------------------------------ */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    // Escape closes the menu and returns focus to the button.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* 2. Gallery category filter ------------------------------------------- */
  var filters = document.querySelector('.filters');
  var list = document.getElementById('gallery-list');
  if (filters && list) {
    var status = document.getElementById('gallery-status');
    var buttons = filters.querySelectorAll('[data-filter]');
    var items = list.querySelectorAll('[data-category]');
    filters.hidden = false; // only shown when JS can make it work

    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      var cat = btn.getAttribute('data-filter');
      var shown = 0;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      items.forEach(function (item) {
        var match = cat === 'all' || item.getAttribute('data-category') === cat;
        item.hidden = !match;
        if (match) shown++;
      });
      // Announce the result to screen-reader users.
      if (status) status.textContent = shown + ' items shown';
    });
  }

  /* 3. Click-to-load Google Map (saves ~500 KB on first load) ------------- */
  document.querySelectorAll('.map-facade').forEach(function (facade) {
    var btn = facade.querySelector('.map-facade__btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = facade.getAttribute('data-src');
      iframe.title = 'Map showing Maytime Framing at the Maytime Centre, Kloof';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      facade.innerHTML = '';
      facade.appendChild(iframe);
      facade.classList.add('is-loaded');
    });
  });
})();
