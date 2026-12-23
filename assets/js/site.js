/* Keep the reader in the same place when they switch language. */
(function () {
  var hash = window.location.hash;
  if (hash) {
    document.querySelectorAll('a.lang').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + hash);
    });
  }
})();
