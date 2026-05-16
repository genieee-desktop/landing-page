(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var header     = document.getElementById('site-header');
    var hamburger  = document.getElementById('nav-hamburger');
    var navLinks   = document.getElementById('nav-links');
    var allLinks   = document.querySelectorAll('.nav__link');
    var sections   = document.querySelectorAll('main section[id]');

    // ── Sticky header ──────────────────────────────────────────
    function onScroll() {
      if (window.scrollY > 80) {
        header.classList.add('site-header--scrolled');
      } else {
        header.classList.remove('site-header--scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ── Mobile nav ─────────────────────────────────────────────
    function openNav() {
      navLinks.classList.add('nav--open');
      hamburger.classList.add('is-open');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', '메뉴 닫기');
    }

    function closeNav() {
      navLinks.classList.remove('nav--open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', '메뉴 열기');
    }

    hamburger.addEventListener('click', function () {
      if (navLinks.classList.contains('nav--open')) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close nav when a link is clicked
    allLinks.forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    // Close nav on outside click
    document.addEventListener('click', function (e) {
      if (navLinks.classList.contains('nav--open') &&
          !navLinks.contains(e.target) &&
          !hamburger.contains(e.target)) {
        closeNav();
      }
    });

    // ── Active nav link on scroll ──────────────────────────────
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('id');
            allLinks.forEach(function (link) {
              link.classList.remove('nav__link--active');
              link.removeAttribute('aria-current');
            });
            var activeLink = document.querySelector('.nav__link[href="#' + id + '"]');
            if (activeLink) {
              activeLink.classList.add('nav__link--active');
              activeLink.setAttribute('aria-current', 'page');
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  });
})();
