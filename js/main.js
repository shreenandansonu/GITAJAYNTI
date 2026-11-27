/*
 * GEETA JAYANTI BOOK DISTRIBUTION
 * Shared page behaviour: responsive navigation and active link state.
 */
(function () {
  "use strict";

  function onReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    var toggle = document.getElementById("menu-toggle");
    var navWrap = document.getElementById("nav-wrap");

    if (toggle && navWrap) {
      toggle.addEventListener("click", function () {
        var open = !navWrap.classList.contains("is-open");
        navWrap.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      });

      var links = navWrap.querySelectorAll("a");
      for (var i = 0; i < links.length; i += 1) {
        links[i].addEventListener("click", function () {
          navWrap.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      }

      window.addEventListener("resize", function () {
        if (window.innerWidth > 820 && navWrap.classList.contains("is-open")) {
          navWrap.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    /* Highlight the section matching the current hash where possible. */
    function markActive() {
      var hash = window.location.hash.replace("#", "");
      if (!hash) { return; }
      var target = document.querySelector('[data-nav-section="' + hash + '"]');
      if (target) { target.setAttribute("aria-current", "page"); }
    }

    markActive();
    window.addEventListener("hashchange", markActive);

    var year = document.getElementById("footer-year");
    if (year) { year.textContent = String(new Date().getFullYear()); }
  });
})();
