// Text-only bar menu
(() => {
  const words = {
    title:['Меню бара','Bar menu','Бар менюсу'],
    coffee:['Кофе','Coffee','Кофе'], tea:['Чай','Tea','Чай'],
    lemonade:['Лимонады','Lemonades','Лимонаддар'], soda:['Газированные напитки','Soft drinks','Газдалган суусундуктар'],
    mors:['Морс','Berry drink','Морс'], shakes:['Милкшейки','Milkshakes','Милкшейктер'],
    sizes:['Стандарт / большой','Regular / large','Стандарт / чоң']
  };
  const groups = [
    ['coffee','sizes',[
      [['Латте','Latte','Латте'],'250 / 280'],
      [['Американо','Americano','Американо'],'150 / 190'],
      [['Айс американо','Iced Americano','Муздак американо'],'200 / 220'],
      [['Айс латте','Iced latte','Муздак латте'],'280'],
      [['Флэт уайт','Flat white','Флэт уайт'],'250'],
      [['Эспрессо','Espresso','Эспрессо'],'140'],
      [['Эспрессо двойной','Double espresso','Кош эспрессо'],'190'],
      [['Раф','Raf coffee','Раф'],'290']
    ]],
    ['tea','',[
      [['Чёрный','Black tea','Кара чай'],'150'], [['Зелёный','Green tea','Көк чай'],'150'],
      [['Айс-ти чёрный (0,5 л)','Black iced tea (0.5 L)','Муздак кара чай (0,5 л)'],'300'],
      [['Айс-ти зелёный (0,5 л)','Green iced tea (0.5 L)','Муздак көк чай (0,5 л)'],'300'],
      [['Ташкентский','Tashkent tea','Ташкент чайы'],'350'], [['Ягодный','Berry tea','Мөмө чай'],'350'],
      [['Облепиховый','Sea buckthorn tea','Чычырканак чайы'],'350']
    ]],
    ['lemonade','0,5 л / 1 л',[
      [['Манго-маракуйя','Mango passion fruit','Манго-маракуйя'],'200 / 400'],
      [['Мохито','Mojito','Мохито'],'200 / 400'],
      [['Клубничный мохито','Strawberry mojito','Кулпунай мохитосу'],'200 / 400'],
      [['Ягодный','Berry lemonade','Мөмө лимонады'],'200 / 400']
    ]],
    ['soda','1 л / 1,5 л',[
      [['Coca-Cola','Coca-Cola','Coca-Cola'],'200 / 250'], [['Fanta','Fanta','Fanta'],'200 / 250']
    ]],
    ['mors','0,25 л / 0,5 л / 1 л',[[['Вишнёвый','Cherry','Алчалуу'],'120 / 200 / 300']]],
    ['shakes','',[[['Ванильный','Vanilla','Ванилдүү'],'350'],[['Клубничный','Strawberry','Кулпунай'],'350']]]
  ];
  const langs = {ru:0,en:1,ky:2};
  function node(tag,cls,text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  window.renderBarMenu = function(lang) {
    const i = langs[lang] ?? 0, footer = document.querySelector('footer'), nav = document.querySelector('nav');
    let bar = document.getElementById('bar-menu');
    if (!bar) { bar = node('div','bar-menu'); bar.id = 'bar-menu'; }
    bar.replaceChildren(node('p','bar-kicker','Лона'),node('h2','',words.title[i]));
    groups.forEach(([key,units,rows]) => {
      const group = node('div','bar-group');
      group.append(node('h3','',words[key][i]));
      if (units) group.append(node('p','bar-units',units === 'sizes' ? words.sizes[i] : i === 1 ? units.replaceAll(' л',' L').replaceAll(',','.') : units));
      rows.forEach(([name,price]) => {
        const line = node('div','bar-line');
        line.append(node('span','',name[i]),node('span','bar-dots'),node('span','bar-price',price + ' ' + ['сом','KGS','сом'][i]));
        group.append(line);
      });
      bar.append(group);
    });
    footer.before(bar);
    let link = nav.querySelector('a[href="#bar-menu"]');
    if (!link) { link = node('a'); link.href = '#bar-menu'; nav.append(link); }
    link.textContent = words.title[i];
  };
  window.renderBarMenu(LANG);
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click',() => window.renderBarMenu(b.dataset.l)));
})();
