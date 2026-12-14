/* Scroll reveals.
   -----------------------------------------------------------------
   This file runs in the document head, before the body is parsed, so the
   reveal styles are in place before anything paints. Nothing is hidden
   unless this script runs, which means the whole page is readable with
   JavaScript switched off.

   The entry sequence for the hero is pure CSS, in styles.css. It needs no
   JavaScript at all. */

(function () {
  'use strict';

  var root = document.documentElement;

  /* Someone who asks for reduced motion gets no reveals and nothing hidden.
     This is a branch, not a shorter duration. */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce && reduce.matches) {
    return;
  }

  /* No IntersectionObserver, no reveals. Safari has had it since 12.1,
     but an old browser should still get a readable page. */
  if (!('IntersectionObserver' in window)) {
    return;
  }

  /* Only now is it safe to hide anything: the class below is what the
     reveal styles in styles.css hang off. */
  root.classList.add('has-reveals');

  function start() {
    var targets = document.querySelectorAll('[data-reveal]');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add('is-revealed');
        /* Once only. A reveal that replays on every scroll is a nuisance. */
        observer.unobserve(entry.target);
      });
    }, {
      /* Fires a little before the element reaches the bottom edge, so the
         movement is finished by the time it is properly in view. */
      rootMargin: '0px 0px -12% 0px',
      threshold: 0
    });

    for (var i = 0; i < targets.length; i++) {
      observer.observe(targets[i]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
}());
