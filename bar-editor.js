// Bar editor for the admin panel
(() => {
  const host = document.querySelector('#bar-fields'), status = document.querySelector('#bar-status');
  const save = document.querySelector('#bar-save');
  const defaults = window.LONA_BAR_DEFAULTS;
  const clone = value => JSON.parse(JSON.stringify(value));
  let groups = clone(defaults.groups), recordId = null, dirty = false;
  function el(tag,text) {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    return n;
  }
  function field(label,value,change,placeholder) {
    const wrap = el('label',label), input = el('input');
    input.value = value || ''; input.placeholder = placeholder || '';
    input.oninput = () => { change(input.value); dirty = true; status.textContent = 'Есть несохранённые изменения'; };
    wrap.append(input); return wrap;
  }
  function draw() {
    host.replaceChildren();
    groups.forEach(([key,units,rows],gi) => {
      const group = el('fieldset'), legend = el('legend',defaults.words[key]?.[0] || key);
      group.append(legend);
      const unitText = Array.isArray(units) ? units[0] : units === 'sizes' ? defaults.words.sizes[0] : units;
      group.append(field('Объёмы или размеры группы',unitText,v => { groups[gi][1] = v.trim(); },'Например, 0,5 л / 1 л'));
      rows.forEach(([names,price],ri) => {
        const item = el('div'); item.className = 'bar-edit-item';
        item.append(field('Название',names[0],v => names[0] = v));
        item.append(field('Цена, сом',price,v => rows[ri][1] = v,'250 / 280'));
        const translations = el('details'); translations.append(el('summary','Переводы'));
        translations.append(field('English',names[1],v => names[1] = v));
        translations.append(field('Кыргызча',names[2],v => names[2] = v));
        const remove = el('button','Убрать напиток'); remove.type = 'button';
        remove.onclick = () => { rows.splice(ri,1); dirty = true; status.textContent = 'Есть несохранённые изменения'; draw(); };
        item.append(translations,remove); group.append(item);
      });
      const add = el('button','Добавить напиток'); add.type = 'button';
      add.onclick = () => { rows.push([['','',''],'']); dirty = true; status.textContent = 'Есть несохранённые изменения'; draw(); };
      group.append(add); host.append(group);
    });
  }
  window.renderBarEditor = function(record) {
    recordId = record?.id ?? null;
    groups = clone(defaults.groups);
    if (record?.description) {
      try {
        const parsed = JSON.parse(record.description);
        if (Array.isArray(parsed.groups) && parsed.groups.every(g => Array.isArray(g) && defaults.words[g[0]] && Array.isArray(g[2]))) groups = parsed.groups;
      } catch (e) { status.textContent = 'Не удалось прочитать сохранённый список'; }
    }
    dirty = false; draw();
  };
  save.onclick = async () => {
    for (const [, , rows] of groups) for (const [names,price] of rows) {
      if (!names[0]?.trim() || !/^\d+(?:\s*\/\s*\d+)*$/.test(String(price).trim())) {
        status.textContent = 'Укажите название и цену числами, например 250 / 280'; return;
      }
    }
    save.disabled = true; status.textContent = 'Сохраняем…';
    try {
      const row = {category:'__bar_menu',name:'Бар',description:JSON.stringify({groups}),price:0,available:true};
      const q = recordId ? db.from('dishes').update(row).eq('id',recordId) : db.from('dishes').insert(row);
      const {data,error} = await q.select();
      if (error || !data?.length) throw error || new Error('Не сохранено');
      recordId = data[0].id; dirty = false; status.textContent = 'Бар сохранён';
      load();
    } catch (e) { status.textContent = 'Ошибка: ' + e.message; }
    finally { save.disabled = false; }
  };
})();
