(() => {
  const input = document.querySelector('#zoekterm');
  const list = document.querySelector('#term-list');
  const status = document.querySelector('#zoekstatus');
  const empty = document.querySelector('#no-results');
  if (!input || !list || !status || !empty) return;
  const items = [...list.querySelectorAll('.term-item')];
  const normalize = (value) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLocaleLowerCase('nl').trim();
  const render = () => {
    const query = normalize(input.value);
    let matches = 0;
    for (const item of items) {
      const match = normalize(item.dataset.search || '').includes(query);
      item.hidden = !match;
      matches += Number(match);
    }
    status.textContent = query ? `${matches} ${matches === 1 ? 'term gevonden' : 'termen gevonden'}` : '';
    empty.hidden = matches !== 0;
  };
  input.addEventListener('input', render);
  document.addEventListener('keydown', (event) => {
    const focused = document.activeElement;
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && focused !== input && !['INPUT', 'TEXTAREA'].includes(focused?.tagName)) {
      event.preventDefault();
      input.focus();
    }
  });
})();
