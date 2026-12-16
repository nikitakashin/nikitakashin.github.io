// Every recipe and item is also readable without scripting.
(() => {
  const ru = document.documentElement.lang === 'ru';
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const chapters = all('.chapter');
  const variants = all('.variants');
  const target = () => document.getElementById(location.hash.slice(1));
  function choose(group, key) {
    all('.recipe', group).forEach(recipe => recipe.hidden = recipe.dataset.output !== key);
    all('[data-pick]', group).forEach(link => {
      if (link.dataset.pick === key) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  for (const group of variants) {
    choose(group, group.querySelector('.recipe').dataset.output);
    for (const link of all('[data-pick]', group)) {
      link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        choose(group, link.dataset.pick);
        history.replaceState(null, '', link.hash);
        updateLanguage();
      });
    }
  }
  const language = document.querySelector('.language a');
  function updateLanguage() {
    language.hash = target() ? location.hash : '';
  }
  function reveal() {
    const dest = target();
    if (dest && dest.matches('.variants .recipe')) {
      choose(dest.parentElement, dest.dataset.output);
      dest.scrollIntoView();
    }
    updateLanguage();
  }
  reveal();
  window.addEventListener('hashchange', reveal);

  for (const recipe of all('.recipe')) {
    const counter = recipe.querySelector('.counter');
    const parts = all('[data-n]', recipe);
    const slots = all('.slot[data-item]', recipe);
    const [minus, plus] = all('button', counter);
    let batches = 1;
    counter.hidden = false;
    for (const button of [minus, plus]) button.addEventListener('click', () => {
      batches = Math.min(999, Math.max(1, batches + Number(button.dataset.change)));
      counter.querySelector('output').value = batches;
      minus.disabled = batches === 1;
      plus.disabled = batches === 999;
      recipe.querySelector('.total').textContent = batches * Number(recipe.dataset.yield);
      parts.forEach(row => row.querySelector('.qty').textContent = row.dataset.n * batches + '×');
    });
    let pinned;
    function highlight(item) {
      [...slots,...parts].forEach(el => el.classList.toggle('highlight', el.dataset.item === item));
    }
    for (const el of [...slots,...parts]) {
      el.addEventListener('pointerenter', e => {
        if (e.pointerType === 'mouse') highlight(el.dataset.item);
      });
      el.addEventListener('pointerleave', () => highlight(pinned));
    }
    for (const slot of slots) slot.addEventListener('click', () => {
      pinned = pinned === slot.dataset.item ? undefined : slot.dataset.item;
      highlight(pinned);
      const name = recipe.querySelector('.inspect');
      name.textContent = pinned ? slot.title : '';
      name.hidden = !pinned;
    });
    for (const part of parts) {
      const check = part.querySelector('input');
      const paint = () => slots.filter(slot => slot.dataset.item === part.dataset.item)
        .forEach(slot => slot.classList.toggle('done', check.checked));
      paint();
      check.addEventListener('change', paint);
      check.addEventListener('focus', () => highlight(part.dataset.item));
      check.addEventListener('blur', () => highlight(pinned));
    }
  }

  const power = document.querySelector('.power');
  if (power) {
    power.hidden = false;
    function refresh() {
      let watts = 400;
      for (const slider of all('input', power)) {
        watts += slider.valueAsNumber * slider.dataset.watts;
        slider.nextElementSibling.value = slider.value;
      }
      power.querySelector('.power-head output').value = watts.toLocaleString(ru ? 'ru-RU' : 'en-US') + (ru ? ' Вт' : ' W');
    }
    power.addEventListener('input', refresh);
    refresh();
  }

  const field = document.querySelector('.lookup input');
  const matches = document.querySelector('#matches');
  const normal = str => str.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/g, ' ').trim();
  const index = [];
  for (const chapter of chapters) {
    const section = chapter.querySelector('h2').textContent;
    function add(dest, title, detail, image, words) {
      index.push({id:dest.id,title,detail,image,keywords:normal([title,words].join(' '))});
    }
    for (const recipe of all('.recipe', chapter)) {
      const name = recipe.querySelector('.product span:last-child').lastChild.textContent.replace(/^ × /,'');
      const words = all('.part-name',recipe).map(s => s.textContent+' '+s.parentNode.title);
      add(recipe, name, section, recipe.querySelector('.product img'), [recipe.dataset.output,recipe.dataset.alias || '',...words].join(' '));
    }
    for (const item of all('.rim-entry',chapter)) {
      add(item, item.querySelector('h3').textContent, item.querySelector('.stat').textContent, item.querySelector('img'), item.dataset.alias+' '+item.textContent);
    }
    add(chapter,section,'',chapter.querySelector('img'),chapter.id+' '+chapter.textContent);
  }
  field.parentElement.hidden = false;
  function search() {
    const query = normal(field.value);
    matches.hidden = !query;
    matches.replaceChildren();
    if (!query) return;
    const list = index.filter(row => query.split(' ').every(term => row.keywords.includes(term)));
    list.sort((a,b) => Number(normal(b.title).includes(query))-Number(normal(a.title).includes(query)));
    for (const row of list.slice(0,12)) {
      const link = document.createElement('a');
      link.href = '#' + row.id;
      const caption = document.createElement('span');
      caption.textContent = row.title;
      if (row.detail) {
        const sub = document.createElement('small');
        sub.textContent = row.detail;
        caption.append(sub);
      }
      if (row.image) {
        const icon = row.image.cloneNode();
        icon.alt = '';
        link.append(icon);
      }
      link.append(caption);
      link.addEventListener('click', () => {
        matches.hidden = true;
        const dest = document.getElementById(row.id);
        if (dest.hidden) choose(dest.parentElement, dest.dataset.output);
        dest.tabIndex = -1;
        dest.focus({preventScroll:true});
      });
      matches.append(link);
    }
    if (!list.length) {
      const p = document.createElement('p');
      p.textContent = ru ? 'Совпадений нет. Попробуй другое название.' : 'No results. Try a different name.';
      matches.append(p);
    }
  }
  field.addEventListener('input', search);
  field.addEventListener('focus', search);
  field.addEventListener('keydown', e => {
    if (e.key === 'Enter') matches.querySelector('a')?.click();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      matches.querySelector('a')?.focus();
    }
  });
  document.addEventListener('click',e => {
    if (!field.parentElement.contains(e.target)) matches.hidden = true;
  });
  field.parentElement.addEventListener('keydown',e => {
    if (e.key === 'Escape') {
      field.focus();
      matches.hidden = true;
    }
  });
  const nav = all('.contents a');
  function current() {
    const chapter = chapters.filter(el => el.getBoundingClientRect().top <= 110).pop();
    for (const link of nav) {
      if (chapter && link.hash === '#' + chapter.id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  current();
  document.addEventListener('scroll', current, {passive:true});
})();
