/* Educational content preview — flip a card on tap or on Enter/Space. */
(function () {
  var cards = document.querySelectorAll('.edu-card[role="button"]');
  function toggle(card) {
    var on = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  Array.prototype.forEach.call(cards, function (card) {
    card.addEventListener('click', function () { toggle(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        toggle(card);
      }
    });
  });
})();
