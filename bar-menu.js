// Text-only bar menu
(() => {
  const {words} = window.LONA_BAR_DEFAULTS;
  let groups = window.LONA_BAR_DEFAULTS.groups;
  window.setBarMenuData = function(raw) {
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.groups) && parsed.groups.every(g => Array.isArray(g) && words[g[0]] && Array.isArray(g[2]))) groups = parsed.groups;
    } catch (e) {}
  };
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
      if (units) {
        const label = Array.isArray(units) ? (units[i] || units[0]) : units === 'sizes' ? words.sizes[i] : units;
        group.append(node('p','bar-units',i === 1 ? label.replaceAll(' л',' L').replaceAll(',','.') : label));
      }
      rows.forEach(([name,price]) => {
        const line = node('div','bar-line');
        line.append(node('span','',(name[i] || name[0])),node('span','bar-dots'),node('span','bar-price',price + ' ' + ['сом','KGS','сом'][i]));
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
