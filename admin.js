const $ = s => document.querySelector(s);
const say = t => { $('#msg').textContent = t; if (t) scrollTo(0, 0); };
if (!SUPABASE_URL || !SUPABASE_KEY) { say('Сначала заполните config.js'); throw new Error('no config'); }
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const TR = ['category_en', 'name_en', 'description_en', 'category_ky', 'name_ky', 'description_ky'];
const login = $('#login'), form = $('#dish'), f = form.elements;

async function show() {
  const { data: { session } } = await db.auth.getSession();
  login.hidden = !!session; $('#panel').hidden = !session;
  if (session) load();
}
login.onsubmit = async e => {
  e.preventDefault();
  const { error } = await db.auth.signInWithPassword({ email: login.elements.email.value, password: login.elements.password.value });
  say(error ? 'Не получилось войти: проверьте email и пароль' : ''); show();
};
$('#out').onclick = async () => { await db.auth.signOut(); show(); };

async function load() {
  const { data, error } = await db.from('dishes').select('*').order('category').order('id');
  if (error) return say('Ошибка загрузки: ' + error.message);
  window.renderBarEditor(data.find(d => d.category === '__bar_menu'));
  renderPromoAdmin(data.filter(d => d.category === PROMO_CATEGORY));
  $('#list').textContent = '';
  data.filter(d => d.category !== PROMO_CATEGORY && d.category !== '__bar_menu').forEach(d => {
    const row = document.createElement('div'); row.className = 'row';
    row.append(`${d.category}: ${d.name}, ${d.price} сом${d.available ? '' : ' (нет в наличии)'}`);
    const btn = (text, fn) => { const b = document.createElement('button'); b.textContent = text; b.onclick = fn; row.append(b); };
    btn('Изменить', () => {
      form.reset();
      for (const k of ['id', 'category', 'name', 'description', 'size', 'price', 'size2', 'price2', ...TR]) f[k].value = d[k] ?? '';
      f.available.checked = d.available; $('#mode').textContent = 'Изменить: ' + d.name; form.scrollIntoView();
    });
    btn('Удалить', async () => {
      if (!confirm(`Удалить «${d.name}»?`)) return;
      const { data: gone, error } = await db.from('dishes').delete().eq('id', d.id).select();
      say(error || !gone.length ? 'Не удалено: нет прав или ошибка' : 'Удалено'); load();
    });
    $('#list').append(row);
  });
}

// уменьшаем фото перед загрузкой
async function shrink(file) {
  const img = await createImageBitmap(file), k = Math.min(1, 900 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(r, 'image/jpeg', .85));
}
form.onreset = () => { f.id.value = ''; $('#mode').textContent = 'Новое блюдо'; };
form.onsubmit = async e => {
  e.preventDefault(); say('Сохраняем…');
  try {
    const row = { category: f.category.value.trim(), name: f.name.value.trim(), description: f.description.value.trim(),
      size: f.size.value.trim(), price: +f.price.value, size2: f.size2.value.trim(),
      price2: f.price2.value === '' ? null : +f.price2.value, available: f.available.checked };
    TR.forEach(k => row[k] = f[k].value.trim());
    if (f.photo.files[0]) {
      const path = Date.now() + '.jpg';
      const up = await db.storage.from('photos').upload(path, await shrink(f.photo.files[0]), { contentType: 'image/jpeg' });
      if (up.error) throw up.error;
      row.photo_url = db.storage.from('photos').getPublicUrl(path).data.publicUrl;
    }
    const q = f.id.value ? db.from('dishes').update(row).eq('id', f.id.value) : db.from('dishes').insert(row);
    const { data, error } = await q.select();
    if (error) throw error;
    if (!data.length) throw new Error('нет прав администратора');
    form.reset(); say('Сохранено'); load();
  } catch (err) { say('Не сохранено: ' + err.message); }
};
// смена email и пароля самим администратором
$('#acct').onsubmit = async e => {
  e.preventDefault();
  const a = e.target.elements, em = a.newemail.value.trim(), p1 = a.p1.value, p2 = a.p2.value;
  if (!em && !p1) return say('Введите новый email или новый пароль');
  if (p1) {
    if (p1 !== p2) return say('Пароли не совпадают');
    if (p1.length < 10 || !/\d/.test(p1) || !/[A-Za-zА-Яа-я]/.test(p1) || /lona|1234|qwerty|password/i.test(p1)) return say('Пароль слишком простой: минимум 10 символов, буквы и цифры, без слова «lona» и цепочек вроде 1234');
  }
  const upd = {}; if (em) upd.email = em; if (p1) upd.password = p1;
  const { error } = await db.auth.updateUser(upd);
  if (error) return say('Не получилось: ' + error.message);
  e.target.reset();
  say((em ? 'Письмо для подтверждения отправлено на новый email: перейдите по ссылке в нём. ' : '') + (p1 ? 'Пароль изменён.' : ''));
};
const PROMO_CATEGORY = '__promotions';
const defaultPromo = {name:'Вафли за 50 сом',name_en:'Waffles for 50 KGS',name_ky:'Вафли 50 сом',
  description:'При покупке кофе',description_en:'With any coffee purchase',description_ky:'Кофе сатып алганда',
  size:'coffee-waffle',available:true};
const pf = $('#promo-form'), pe = pf.elements;
const promoFields = ['name','description','name_en','description_en','name_ky','description_ky'];
async function writePromo(id, row) {
  const q = id ? db.from('dishes').update(row).eq('id',id) : db.from('dishes').insert({...row,category:PROMO_CATEGORY,price:0});
  const {data,error} = await q.select();
  if (error || !data?.length) throw error || new Error('Не сохранено');
}
function renderPromoAdmin(records) {
  const list = $('#promo-list'); list.replaceChildren();
  if (!records.some(d => d.size === 'coffee-waffle')) records.unshift(defaultPromo);
  records.forEach(d => {
    const row = document.createElement('div'); row.className = 'row';
    const label = document.createElement('label'), toggle = document.createElement('input');
    toggle.type = 'checkbox'; toggle.style.width = 'auto'; toggle.checked = !!d.available;
    label.append(toggle, ' ' + d.name); row.append(label);
    toggle.onchange = async () => {
      toggle.disabled = true;
      try {
        const changes = d.id ? {available:toggle.checked} : {...defaultPromo,available:toggle.checked};
        await writePromo(d.id,changes); say('Состояние акции сохранено'); load();
      } catch (e) { toggle.checked = !!d.available; toggle.disabled = false; say('Ошибка: ' + e.message); }
    };
    const edit = document.createElement('button'); edit.type = 'button'; edit.textContent = 'Изменить';
    edit.onclick = () => {
      pf.reset(); pe.id.value = d.id ?? ''; pe.marker.value = d.size === 'coffee-waffle' ? d.size : '';
      promoFields.forEach(k => pe[k].value = d[k] ?? '');
      pe.available.checked = !!d.available; $('#promo-mode').textContent = 'Изменить акцию';
      pf.scrollIntoView();
    };
    row.append(edit); list.append(row);
  });
}
pf.onreset = () => { pe.id.value = ''; pe.marker.value = ''; $('#promo-mode').textContent = 'Новая акция'; };
pf.onsubmit = async e => {
  e.preventDefault();
  try {
    const row = {size:pe.marker.value,available:pe.available.checked};
    promoFields.forEach(k => row[k] = pe[k].value.trim());
    if (pe.photo.files[0]) {
      const path = Date.now() + '.jpg';
      const up = await db.storage.from('photos').upload(path,await shrink(pe.photo.files[0]),{contentType:'image/jpeg'});
      if (up.error) throw up.error;
      row.photo_url = db.storage.from('photos').getPublicUrl(path).data.publicUrl;
    }
    await writePromo(pe.id.value,row);
    pf.reset(); say('Акция сохранена'); load();
  } catch (e) { say('Ошибка: ' + e.message); }
};
show();
