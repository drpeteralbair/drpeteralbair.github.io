/* Keep the reader in the same place when they switch language. */
(function () {
  var hash = window.location.hash;
  if (hash) {
    document.querySelectorAll('a.lang').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + hash);
    });
  }
})();

/* Phone menu: close it after a jump, and on Escape. */
(function () {
  var menu = document.querySelector('details.menu');
  if (!menu) return;
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { menu.removeAttribute('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.hasAttribute('open')) menu.removeAttribute('open');
  });
  document.addEventListener('click', function (e) {
    if (menu.hasAttribute('open') && !menu.contains(e.target)) menu.removeAttribute('open');
  });
})();
