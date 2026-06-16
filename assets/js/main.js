(function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('#nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const header = document.querySelector('.site-header');
  const setHeaderShadow = function () {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 8 ? '0 12px 32px rgba(0, 0, 0, 0.22)' : 'none';
  };
  setHeaderShadow();
  window.addEventListener('scroll', setHeaderShadow, { passive: true });
})();
