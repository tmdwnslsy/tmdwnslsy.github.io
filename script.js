(function () {
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('#cardGrid .card');
  var empty = document.getElementById('emptyState');

  function apply(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === 'all' || card.dataset.cat === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) {
        c.classList.remove('is-active');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('is-active');
      chip.setAttribute('aria-pressed', 'true');
      apply(chip.dataset.filter);
    });
  });
})();
