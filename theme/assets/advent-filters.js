/* Advent: search inside long filter lists (publisher, category, mechanic...).
   Listens in the capture phase so typing never reaches Enterprise's filter form handler (which would reload results). */
(() => {
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

  document.addEventListener('input', (evt) => {
    const input = evt.target.closest && evt.target.closest('.js-advent-fsearch');
    if (!input) return;
    evt.stopPropagation();

    const content = input.closest('.filter__content');
    if (!content) return;
    const query = norm(input.value);
    let shown = 0;

    content.querySelectorAll('.advent-fscroll li').forEach((li) => {
      const label = li.querySelector('.filter__label .flex-auto');
      const match = !query || norm(label && label.textContent).includes(query);
      li.hidden = !match;
      if (match) shown += 1;
    });

    const empty = content.querySelector('.advent-fsearch-empty');
    if (empty) empty.hidden = shown > 0;
  }, true);

  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Enter' && evt.target.closest && evt.target.closest('.js-advent-fsearch')) evt.preventDefault();
  }, true);
})();
