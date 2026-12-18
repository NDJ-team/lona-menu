(async () => {
  if (!SUPABASE_URL || !SUPABASE_KEY) return; // без настройки видны примеры
  const main = document.querySelector('main'), nav = document.querySelector('nav'), footer = document.querySelector('footer');
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const looks = {}; // рисунки из примеров: запасные картинки
  document.querySelectorAll('main section').forEach(s => {
    looks[s.querySelector('h2').textContent.trim()] = { icon: s.querySelector('h2 img'), pic: s.querySelector('.pic').innerHTML };
    s.remove();
  });
  nav.textContent = '';
  footer.querySelector('small')?.remove();
  const note = el('h2', '', 'Загружаем меню…'); footer.before(note);
  let data;
  try {
    const res = await supabase.createClient(SUPABASE_URL, SUPABASE_KEY).from('dishes').select('*').order('id');
    if (res.error) throw res.error;
    data = res.data;
  } catch (e) { note.textContent = 'Не удалось загрузить меню. Обновите страницу.'; return; }
  if (!data.length) { note.textContent = 'Меню скоро появится'; return; }
  note.remove();
  const price = d => d.price2 != null ? `${d.size} ${d.price} / ${d.size2} ${d.price2} сом` : `${d.price} сом`;
  [...new Set(data.map(d => d.category))].forEach((cat, i) => {
    const look = looks[cat] || Object.values(looks)[0];
    const link = el('a', '', cat); link.href = '#c' + i; nav.append(link);
    const sec = el('section'); sec.id = 'c' + i;
    const h = el('h2'); if (looks[cat]?.icon) h.append(looks[cat].icon); h.append(cat);
    const grid = el('div', 'grid');
    data.filter(d => d.category === cat).forEach(d => {
      const card = el('button', 'card'), pic = el('span', 'pic');
      if (d.photo_url) { const img = el('img'); img.src = d.photo_url; img.alt = ''; img.style.cssText = 'width:100%;height:100%;object-fit:cover'; pic.append(img); }
      else pic.innerHTML = look.pic; // только наш собственный рисунок
      const label = d.available ? price(d) : 'Нет в наличии';
      card.append(pic, el('span', 'n', d.name), el('span', 'pr', label));
      if (!d.available) card.style.opacity = .6;
      const m = document.querySelector('dialog'), q = s => m.querySelector(s);
      card.onclick = () => { q('.pic').innerHTML = pic.innerHTML; q('#t').textContent = d.name; q('#d').textContent = d.description; q('#p').textContent = label; m.showModal(); };
      grid.append(card);
    });
    sec.append(h, grid); footer.before(sec);
  });
})();
