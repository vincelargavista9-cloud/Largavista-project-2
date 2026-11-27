/* Kabankalan Catholic College Inc. — Landing Page Scripts */
(function () {
  "use strict";

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Navbar: shrink on scroll + active link highlighting */
  var nav = document.getElementById("mainNav");
  var sections = document.querySelectorAll("section[id], header[id]");

  function onScroll() {
    if (window.scrollY > 40) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }

    var current = "home";
    sections.forEach(function (sec) {
      var top = sec.offsetTop - 140;
      if (window.scrollY >= top) {
        current = sec.getAttribute("id");
      }
    });

    document.querySelectorAll(".kcc-navbar .nav-link").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Close mobile menu after clicking a link */
  var navMenu = document.getElementById("navMenu");
  if (navMenu) {
    navMenu.querySelectorAll(".nav-link, .btn").forEach(function (link) {
      link.addEventListener("click", function () {
        var collapse = window.bootstrap
          ? bootstrap.Collapse.getInstance(navMenu)
          : null;
        if (collapse) {
          collapse.hide();
        } else if (navMenu.classList.contains("show")) {
          navMenu.classList.remove("show");
        }
      });
    });
  }

  /* Scroll reveal animations */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();
