(async () => {
  if (!SUPABASE_URL || !SUPABASE_KEY) return; // без настройки видны примеры
  const main = document.querySelector('main'), nav = document.querySelector('nav'), footer = document.querySelector('footer');
  const NAME_ART = [[/ролл|суши|sushi|roll|maki|маки/i, 'sushi']];
  const nameArt = d => { const n = [d.name, d.name_en, d.name_ky].join(' '); const m = NAME_ART.find(([re]) => re.test(n)); return m && m[1]; };
  const ART = { 'Кофе': 'coffee', 'Чай': 'tea', 'Холодные напитки': 'cold', 'Напитки': 'cold', 'Милкшейки': 'shake', 'Пицца': 'pizza', 'Десерты': 'dessert', 'Бургеры': 'burger' };
  const ICONS = {"coffee": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"60\" cy=\"90\" rx=\"42\" ry=\"9\"/><ellipse cx=\"60\" cy=\"88\" rx=\"28\" ry=\"5\" opacity=\".5\"/><path d=\"M30 54H90V64Q90 86 60 86Q30 86 30 64Z\"/><ellipse cx=\"60\" cy=\"54\" rx=\"30\" ry=\"7\"/><ellipse cx=\"60\" cy=\"54\" rx=\"25\" ry=\"5\" opacity=\".6\"/><path d=\"M60 58C53 54 54 50 57 50Q60 50 60 52Q60 50 63 50C66 50 67 54 60 58Z\" opacity=\".8\"/><path d=\"M90 58H97Q107 58 107 67Q107 76 94 76\"/><path d=\"M47 40Q41 32 47 25Q53 18 47 11M61 41Q55 33 61 26Q67 19 61 12M75 40Q69 32 75 25Q81 18 75 11\" opacity=\".75\"/><g transform=\"translate(14 100) rotate(35)\"><ellipse rx=\"5\" ry=\"8\"/><path d=\"M0-7C-3-2 3 2 0 7\"/></g><g transform=\"translate(108 102) rotate(-30)\"><ellipse rx=\"5\" ry=\"8\"/><path d=\"M0-7C-3-2 3 2 0 7\"/></g></svg>", "tea": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 66Q32 44 62 44Q92 44 92 66Q92 90 62 90Q32 90 32 66Z\"/><path d=\"M50 44Q62 30 74 44\"/><circle cx=\"62\" cy=\"30\" r=\"3.5\"/><path d=\"M92 58Q108 56 110 40Q103 47 92 52\"/><path d=\"M33 58Q14 56 17 72Q20 84 35 80\"/><path d=\"M42 94H82\" /><path d=\"M46 70Q62 60 78 70\" opacity=\".5\"/><path d=\"M52 24Q47 17 52 11M66 22Q61 15 66 9\" opacity=\".7\"/><g transform=\"translate(94 96) rotate(-35)\"><path d=\"M0 0C8-10 22-10 30 0C22 10 8 10 0 0ZM2 0H27\" /></g></svg>", "cold": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M36 28L42 100Q43 106 50 106H70Q77 106 78 100L84 28Z\"/><path d=\"M39 50H81\" opacity=\".6\"/><g opacity=\".9\"><rect x=\"48\" y=\"58\" width=\"15\" height=\"15\" rx=\"4\" transform=\"rotate(14 55 65)\"/><rect x=\"62\" y=\"74\" width=\"15\" height=\"15\" rx=\"4\" transform=\"rotate(-18 69 81)\"/><rect x=\"47\" y=\"82\" width=\"13\" height=\"13\" rx=\"4\" transform=\"rotate(24 53 88)\"/></g><path d=\"M66 8L58 70\"/><path d=\"M68 14L65 28M64 34L61 48\" stroke-width=\"3\" opacity=\".6\"/><ellipse cx=\"60\" cy=\"28\" rx=\"24\" ry=\"5\"/><circle cx=\"90\" cy=\"30\" r=\"12\"/><path d=\"M90 30V19M90 30L99 25M90 30L99 35M90 30L90 41M90 30L81 35M90 30L81 25\" opacity=\".7\"/></svg>", "pizza": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"60\" cy=\"60\" r=\"44\"/><circle cx=\"60\" cy=\"60\" r=\"37\" opacity=\".6\"/><circle cx=\"46\" cy=\"46\" r=\"6.5\"/><circle cx=\"72\" cy=\"48\" r=\"6.5\"/><circle cx=\"60\" cy=\"70\" r=\"6.5\"/><circle cx=\"42\" cy=\"72\" r=\"6.5\"/><circle cx=\"78\" cy=\"74\" r=\"6.5\"/><path d=\"M60 16V104M22 38L98 82M98 38L22 82\" opacity=\".35\"/><path d=\"M58 58C64 50 74 50 80 56C74 64 64 64 58 58Z\" transform=\"translate(-6 -22)\"/><path d=\"M52 54Q60 44 68 54Q60 64 52 54Z\" transform=\"translate(22 14)\" opacity=\"0\"/></svg>", "dessert": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 62L52 44L104 54L68 74Z\"/><path d=\"M16 62V90L68 102V74\"/><path d=\"M68 74V102L104 84V54\"/><path d=\"M16 76L68 88M68 88L104 70\" opacity=\".6\"/><path d=\"M28 56Q40 60 52 56T76 60\" opacity=\".6\"/><circle cx=\"62\" cy=\"54\" r=\"7\"/><path d=\"M62 47Q64 38 72 34M60 51A3 3 0 0 1 63 50\" /><path d=\"M96 98L108 112M100 94L112 108\" opacity=\"0\"/></svg>", "burger": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 58Q20 24 60 24Q100 24 100 58Z\"/><path d=\"M40 38l3 -2\" /><path d=\"M52 32l3 -2\" /><path d=\"M64 36l3 -2\" /><path d=\"M76 32l3 -2\" /><path d=\"M86 42l3 -2\" /><path d=\"M50 46l3 -2\" /><path d=\"M70 46l3 -2\" /><path d=\"M32 48l3 -2\" /><path d=\"M60 28l3 -2\" /><path d=\"M16 66Q25 58 34 66T52 66T70 66T88 66T104 66\"/><path d=\"M20 74H100V82Q100 86 96 86H24Q20 86 20 82Z\"/><path d=\"M22 70H98\" opacity=\".5\"/><path d=\"M20 92H100V96Q100 106 88 106H32Q20 106 20 96Z\"/></svg>", "plate": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"60\" cy=\"60\" r=\"38\"/><circle cx=\"60\" cy=\"60\" r=\"28\" opacity=\".6\"/><path d=\"M52 62C52 50 64 44 74 46C74 56 66 66 52 62ZM52 62L66 50\"/><path d=\"M10 30V54M15 30V54M20 30V54M10 54Q10 62 15 62Q20 62 20 54M15 62V104\"/><path d=\"M108 30Q118 52 108 70V104\"/></svg>", "shake": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M34 52H86L81 100Q80 106 74 106H46Q40 106 39 100Z\"/><path d=\"M36 62Q60 70 84 62\" opacity=\".6\"/><path d=\"M38 80Q60 88 82 80\" opacity=\".6\"/><ellipse cx=\"60\" cy=\"52\" rx=\"28\" ry=\"6\"/><path d=\"M34 48Q34 36 60 36Q86 36 86 48\"/><path d=\"M42 36Q42 26 60 26Q78 26 78 36\"/><path d=\"M50 26Q50 19 60 19Q70 19 70 26\"/><circle cx=\"60\" cy=\"13\" r=\"5\"/><path d=\"M62 9Q66 4 72 3\"/><path d=\"M72 44L88 8M77 46L93 10\" /><path d=\"M46 66L44 96\" opacity=\".35\"/></svg>"};
  const iconFor = cat => { const i = el('img', 'ic'); i.alt = ''; i.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(ICONS[ART[cat] || 'plate']); return i; };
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
  const PROMO_CATEGORY = '__promotions';
  const defaultPromo = {name:'Вафли за 50 сом',name_en:'Waffles for 50 KGS',name_ky:'Вафли 50 сом',
    description:'При покупке кофе',description_en:'With any coffee purchase',description_ky:'Кофе сатып алганда',
    size:'coffee-waffle',available:true};
  window.setBarMenuData(data.find(d => d.category === '__bar_menu')?.description);
  const promos = data.filter(d => d.category === PROMO_CATEGORY);
  if (!promos.some(d => d.size === 'coffee-waffle')) promos.unshift(defaultPromo);
  data = data.filter(d => d.category !== PROMO_CATEGORY && d.category !== '__bar_menu' && !/кап[п]?уч[ч]?ино|capp?uccino/i.test([d.name,d.name_en,d.name_ky].join(' ')));
  const tr = (d, k, l) => l === 'ru' ? d[k] : (d[k + '_' + l]?.trim() || translateMenuText(d[k], l));
  const UNIT = { cm: { ru: 'см', en: 'cm', ky: 'см' }, ml: { ru: 'мл', en: 'ml', ky: 'мл' } };
  const sizeLabel = (v, l) => { const s = String(v || '').trim(); if (/^\d+([.,]\d+)?$/.test(s)) return s + ' ' + UNIT[parseFloat(s.replace(',', '.')) <= 70 ? 'cm' : 'ml'][l]; return translateMenuSize(s, l); };
  let openDish = null;
  function renderPromos(l) {
    const host = document.querySelector('#promotions');
    host.replaceChildren();
    promos.filter(p => p.available).forEach(p => {
      const banner = el('aside','coffee-promo');
      const photos = p.photo_url ? [p.photo_url] : p.size === 'coffee-waffle' ? ['promo-coffee.jpg','promo-waffle.jpg'] : [];
      if (photos.length) {
        const strip = el('div','promo-photos');
        if (photos.length === 1) strip.style.gridTemplateColumns = '1fr';
        photos.forEach(src => { const img = el('img'); img.alt = ''; img.src = src; img.decoding = 'async'; strip.append(img); });
        banner.append(strip);
      }
      const copy = el('div','promo-copy'), title = el('h2','',tr(p,'name',l)), desc = el('p','',tr(p,'description',l));
      copy.append(el('span','promo-tag',T[l].promoTag),title,desc); banner.append(copy); host.append(banner);
    });
  }
  function render(l) {
    renderPromos(l);
    const dialog = document.querySelector('dialog');
    if (dialog.open && openDish) {
      const d = openDish, label = !d.available ? T[l].out : d.price2 != null ?
        `${sizeLabel(d.size, l)} ${d.price} / ${sizeLabel(d.size2, l)} ${d.price2} ${T[l].som}` : `${d.price} ${T[l].som}`;
      dialog.querySelector('#t').textContent = tr(d, 'name', l);
      dialog.querySelector('#d').textContent = tr(d, 'description', l);
      dialog.querySelector('#p').textContent = label;
    }
    nav.textContent = '';
    document.querySelectorAll('main section, main .empty').forEach(s => s.remove());
    if (!data.length) { const e = el('h2', 'empty', T[l].soon); footer.before(e); window.renderBarMenu(l); return; }
    const m = document.querySelector('dialog'), q = s => m.querySelector(s);
    [...new Set(data.map(d => d.category))].forEach((cat, i) => {
      const look = looks[cat] || { pic: PLATE };
      const first = data.find(d => d.category === cat), catName = tr(first, 'category', l);
      const link = el('a', '', catName); link.href = '#c' + i; nav.append(link);
      const sec = el('section'); sec.id = 'c' + i;
      const h = el('h2'); h.append(iconFor(cat), catName);
      const grid = el('div', 'grid');
      data.filter(d => d.category === cat).forEach(d => {
        const card = el('button', 'card'), pic = el('span', 'pic');
        const img = el('img'); img.alt = ''; img.loading = 'lazy'; img.style.cssText = 'width:100%;height:100%;object-fit:cover';
        img.src = d.photo_url || 'img/' + (nameArt(d) || ART[cat] || 'plate') + '.jpg?v=4'; // нет фото: наша картинка категории
        pic.append(img);
        const som = T[l].som;
        const label = !d.available ? T[l].out : d.price2 != null ? `${sizeLabel(d.size, l)} ${d.price} / ${sizeLabel(d.size2, l)} ${d.price2} ${som}` : d.size ? `${sizeLabel(d.size, l)} · ${d.price} ${som}` : `${d.price} ${som}`;
        const name = tr(d, 'name', l);
        const body = el('span', 'body'), two = d.available && d.price2 != null;
        const badge = el('span', 'badge', d.available ? `${d.price} ${som}` : T[l].out); if (!two) pic.append(badge);
        body.append(el('span', 'n', name), el('span', 'orn'));
        const waffleOffer = promos.some(p => p.available && p.size === 'coffee-waffle') && d.available && /вафл|вафел|waffle/i.test([d.name,d.name_en,d.name_ky].join(' '));
        if (waffleOffer) body.append(el('span', 'promo-note', T[l].promoNote));
        const desc = tr(d, 'description', l); if (desc) body.append(el('span', 'ds', desc));
        if (!two && d.available && d.size) { const chips = el('span', 'chips'), c = el('span', 'chip'); c.append(el('i', '', sizeLabel(d.size, l))); chips.append(c); body.append(chips); }
        if (two) { const chips = el('span', 'chips'); [[d.size, d.price], [d.size2, d.price2]].forEach(([s, p]) => { const c = el('span', 'chip'); if (s) c.append(el('i', '', sizeLabel(s, l))); c.append(el('b', '', `${p} ${som}`)); chips.append(c); }); body.append(chips); }
        card.append(pic, body);
        if (!d.available) card.classList.add('off');
        card.onclick = () => {
          openDish = d;
          q('.pic').replaceChildren(img.cloneNode());
          q('#t').textContent = name; q('#d').textContent = tr(d, 'description', l); q('#p').textContent = waffleOffer ? label + ' · ' + T[l].promoNote : label; m.showModal();
        };
        grid.append(card);
      });
      sec.append(h, grid); footer.before(sec);
    });
    window.renderBarMenu(l);
  }
  window.onLang = render; render(LANG);
})();
