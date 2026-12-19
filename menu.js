(async () => {
  if (!SUPABASE_URL || !SUPABASE_KEY) return; // без настройки видны примеры
  const main = document.querySelector('main'), nav = document.querySelector('nav'), footer = document.querySelector('footer');
  const ART = { 'Кофе': 'coffee', 'Чай': 'tea', 'Холодные напитки': 'cold', 'Пицца': 'pizza', 'Десерты': 'dessert', 'Бургеры': 'burger' };
  const PLATE = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#e7ddc0"/><circle cx="50" cy="50" r="38" fill="#fffdf6" stroke="#cfc6b4"/><circle cx="50" cy="50" r="27" fill="none" stroke="#d8cfb8"/><path d="M40 58C40 44 52 38 64 38C64 50 54 60 40 58ZM40 58L56 44" fill="#8fa070" stroke="#5b6a4e" stroke-width="1.5" stroke-linecap="round"/></svg>';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const looks = {}; // рисунки из примеров: запасные картинки
  document.querySelectorAll('main section').forEach(s => {
    looks[s.querySelector('h2').textContent.trim()] = { icon: s.querySelector('h2 img'), pic: s.querySelector('.pic').innerHTML };
    s.remove();
  });
  footer.querySelector('small')?.remove();
  const note = el('h2', '', T[LANG].loading); footer.before(note);
  let data;
  try {
    const res = await supabase.createClient(SUPABASE_URL, SUPABASE_KEY).from('dishes').select('*').order('id');
    if (res.error) throw res.error;
    data = res.data;
  } catch (e) { note.textContent = T[LANG].fail; nav.textContent = ''; return; }
  note.remove();
  const tr = (d, k, l) => (l !== 'ru' && d[k + '_' + l]) || d[k];
  function render(l) {
    nav.textContent = '';
    document.querySelectorAll('main section, main .empty').forEach(s => s.remove());
    if (!data.length) { const e = el('h2', 'empty', T[l].soon); footer.before(e); return; }
    const m = document.querySelector('dialog'), q = s => m.querySelector(s);
    [...new Set(data.map(d => d.category))].forEach((cat, i) => {
      const look = looks[cat] || { pic: PLATE };
      const first = data.find(d => d.category === cat), catName = tr(first, 'category', l);
      const link = el('a', '', catName); link.href = '#c' + i; nav.append(link);
      const sec = el('section'); sec.id = 'c' + i;
      const h = el('h2'); if (looks[cat]?.icon) h.append(looks[cat].icon.cloneNode(true)); h.append(catName);
      const grid = el('div', 'grid');
      data.filter(d => d.category === cat).forEach(d => {
        const card = el('button', 'card'), pic = el('span', 'pic');
        const img = el('img'); img.alt = ''; img.loading = 'lazy'; img.style.cssText = 'width:100%;height:100%;object-fit:cover';
        img.src = d.photo_url || 'img/' + (ART[cat] || 'plate') + '.jpg?v=3'; // нет фото: наша картинка категории
        pic.append(img);
        const som = T[l].som;
        const label = !d.available ? T[l].out : d.price2 != null ? `${d.size} ${d.price} / ${d.size2} ${d.price2} ${som}` : `${d.price} ${som}`;
        const name = tr(d, 'name', l);
        card.append(pic, el('span', 'n', name), el('span', 'ds', tr(d, 'description', l)), el('span', 'pr', label));
        if (!d.available) card.style.opacity = .6;
        card.onclick = () => { q('.pic').innerHTML = pic.innerHTML; q('#t').textContent = name; q('#d').textContent = tr(d, 'description', l); q('#p').textContent = label; m.showModal(); };
        grid.append(card);
      });
      sec.append(h, grid); footer.before(sec);
    });
  }
  window.onLang = render; render(LANG);
})();
