(function () {
  const SELECTOR = '.reveal, .reveal-delay-1, .reveal-delay-2, .reveal-delay-3, .reveal-delay-4';

  function revealElement(el) {
    el.classList.add('is-revealed');
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll(SELECTOR);

    elements.forEach(function (el) {
      const section = el.closest('section');
      // Hero elements reveal immediately without waiting for scroll
      if (section && section.id === 'hero') {
        setTimeout(function () {
          revealElement(el);
        }, 100);
      } else {
        observer.observe(el);
      }
    });
  });
})();
