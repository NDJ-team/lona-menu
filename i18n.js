const T = {
  ru: { menu:'МЕНЮ', addr:'Курманжан Датка 156/9', map:'Показать на карте', reviews:'Оставить отзыв', admin:'Вход для администратора', close:'Закрыть', out:'Нет в наличии', som:'сом', soon:'Меню скоро появится', loading:'Загружаем меню…', fail:'Не удалось загрузить меню. Обновите страницу.' },
  en: { menu:'MENU', addr:'Kurmanzhan Datka 156/9', map:'View on map', reviews:'Leave a review', admin:'Admin login', close:'Close', out:'Out of stock', som:'KGS', soon:'The menu is coming soon', loading:'Loading the menu…', fail:'Could not load the menu. Please refresh.' },
  ky: { menu:'МЕНЮ', addr:'Курманжан Датка 156/9', map:'Картадан көрүү', reviews:'Пикир калтыруу', admin:'Администратор кирүү', close:'Жабуу', out:'Азыр жок', som:'сом', soon:'Меню жакында чыгат', loading:'Меню жүктөлүүдө…', fail:'Меню жүктөлгөн жок. Баракты жаңыртыңыз.' }
};
Object.assign(T.ru,{promoTag:'Акция',promoTitle:'Вафли за 50 сом',promoText:'При покупке кофе',promoNote:'За 50 сом при покупке кофе'});
Object.assign(T.en,{promoTag:'Special offer',promoTitle:'Waffles for 50 KGS',promoText:'With any coffee purchase',promoNote:'50 KGS with a coffee purchase'});
Object.assign(T.ky,{promoTag:'Акция',promoTitle:'Вафли 50 сом',promoText:'Кофе сатып алганда',promoNote:'Кофе менен 50 сом'});
let LANG = 'ru';
try { const s = localStorage.getItem('lang'); if (T[s]) LANG = s; } catch (e) {}
function setLang(l) {
  if (!T[l]) return;
  LANG = l;
  document.title = {ru:'Лона: меню кофейни', en:'Lona: Coffeehouse Menu', ky:'Лона: кофекананын менюсу'}[l];
  const logo = document.querySelector('header img');
  if (logo) logo.alt = {ru:'Кофейня и пиццерия «Лона»', en:'Lona coffeehouse and pizzeria', ky:'«Лона» кофеканасы жана пиццериясы'}[l];
  try { localStorage.setItem('lang', l); } catch (e) {}
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = T[l][e.dataset.i18n]);
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  translateSamples(l);
  if (window.onLang) window.onLang(l);
}
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));


// Common menu terms work even when a dish has no manually entered translation.
const MENU_WORDS = [
  ['Кофе','Coffee','Кофе'], ['Чай','Tea','Чай'], ['Холодные напитки','Cold drinks','Муздак суусундуктар'], ['Напитки','Drinks','Суусундуктар'], ['Блюда','Dishes','Тамактар'], ['Милкшейки','Milkshakes','Милкшейктер'],
  ['Завтраки','Breakfasts','Эртең мененки тамактар'], ['Салаты','Salads','Салаттар'],
  ['Супы','Soups','Шорполор'], ['Паста','Pasta','Паста'], ['Пицца','Pizza','Пицца'],
  ['Бургеры','Burgers','Бургерлер'], ['Шаурма','Shawarma','Шаурма'], ['Роллы','Rolls','Роллдор'],
  ['Рамен','Ramen','Рамен'], ['Закуски','Appetizers','Жеңил тамактар'], ['Десерты','Desserts','Десерттер'], ['Сеты и комбо','Sets & combos','Сеттер жана комбо'], ['Сеты','Sets','Сеттер'], ['Комбо','Combos','Комбо'],
  ['Капучино','Cappuccino','Капучино'], ['Латте','Latte','Латте'], ['Американо','Americano','Американо'],
  ['Эспрессо','Espresso','Эспрессо'], ['Раф','Raf coffee','Раф'], ['Мокка','Mocha','Мокка'],
  ['Облепиховый','Sea buckthorn tea','Чычырканак чайы'], ['Зелёный с жасмином','Green jasmine tea','Жасмин кошулган көк чай'],
  ['Маргарита','Margherita','Маргарита'], ['Пепперони','Pepperoni','Пепперони'], ['Пеперони','Pepperoni','Пепперони'],
  ['Чизкейк','Cheesecake','Чизкейк'], ['Круассан','Croissant','Круассан'], ['Яичница','Fried eggs','Куурулган жумуртка'],
  ['Омлет','Omelette','Омлет'], ['Сырники','Syrniki','Сырниктер'], ['Лимонад','Lemonade','Лимонад'],
  ['Колбаска','Sausage','Колбаса'], ['Пеперонка','Pepperoni sausage','Пепперони колбасасы'],
  ['Латте с молоком и эсперссо','Latte with milk and espresso','Сүт жана эспрессо кошулган латте'],
  ['Латте с молоком и эспрессо','Latte with milk and espresso','Сүт жана эспрессо кошулган латте'],
  ['Двойной эспрессо и взбитое молоко с плотной бархатной пенкой.','Double espresso with steamed milk and a thick, velvety foam.','Кош эспрессо жана коюу, жумшак көбүктүү сүт.'],
  ['Нежный кофейный напиток, где молока больше, чем в капучино.','A mild coffee drink with more milk than a cappuccino.','Капучиного караганда сүтү көбүрөөк жумшак кофе.'],
  ['Эспрессо, разбавленный горячей водой: чистый и яркий вкус.','Espresso diluted with hot water for a clear, bright taste.','Ысык суу кошулган эспрессо, даамы таза жана даана.'],
  ['Тёплый напиток из облепихи с мёдом и дольками апельсина.','A warm sea buckthorn drink with honey and orange slices.','Бал жана апельсин кесимдери кошулган жылуу чычырканак суусундугу.'],
  ['Зелёный чай с лепестками жасмина, лёгкий и ароматный.','Light, fragrant green tea with jasmine petals.','Жасмин гүлүнүн желекчелери кошулган жеңил, жыпар жыттуу көк чай.'],
  ['Тонкое тесто, томатный соус, моцарелла и свежий базилик.','Thin crust, tomato sauce, mozzarella and fresh basil.','Жука камыр, томат соусу, моцарелла жана жаңы райхан.'],
  ['Томатный соус, моцарелла и пикантные колбаски пепперони.','Tomato sauce, mozzarella and spicy pepperoni.','Томат соусу, моцарелла жана ачуу пепперони колбасасы.'],
  ['Нежный сырный десерт на песочной основе с ягодным соусом.','A delicate cheesecake on a shortbread base with berry sauce.','Мөмө соусу кошулган күкүмдүү камырдын үстүндөгү назик сыр десерти.'],
  ['Слоёная выпечка на сливочном масле с хрустящей корочкой.','Buttery, flaky pastry with a crisp crust.','Кытырак кабыгы бар майлуу каттама токоч.'],
  ['маленькая','Small','Кичине'], ['маленький','Small','Кичине'], ['средняя','Medium','Орточо'],
  ['средний','Medium','Орточо'], ['большая','Large','Чоң'], ['большой','Large','Чоң'],
  ['порция','Serving','Порция'], ['шт','pcs','даана'], ['см','cm','см']
];
const normalizeMenuText = value => String(value ?? '').trim().toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').replace(/[.!]+$/,'');
const menuWords = new Map(MENU_WORDS.map(row => [normalizeMenuText(row[0]), row]));
function translateMenuText(value, lang) {
  if (lang === 'ru' || !value) return value || '';
  const row = menuWords.get(normalizeMenuText(value));
  return row ? row[lang === 'en' ? 1 : 2] : value;
}

// Translate the example menu too if the live menu is unavailable.
const sampleSections = [...document.querySelectorAll('main section')].map(section => {
  const heading = section.querySelector('h2');
  const text = [...heading.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
  const link = document.querySelector('nav a[href="#' + section.id + '"]');
  return { section, text, link, category: text?.textContent.trim(),
    cards: [...section.querySelectorAll('.card')].map(card => ({
      card, name: card.querySelector('.n')?.textContent, description: card.dataset.d, price: card.querySelector('.pr')?.textContent
    })) };
});
function translateSamples(lang) {
  sampleSections.forEach(({section,text,link,category,cards}) => {
    if (!section.isConnected) return;
    const cat = translateMenuText(category,lang);
    if (text) text.textContent = cat;
    if (link) link.textContent = cat;
    cards.forEach(({card,name,description,price}) => {
      card.querySelector('.n').textContent = translateMenuText(name,lang);
      card.dataset.d = translateMenuText(description,lang);
      if (price && card.querySelector('.pr')) card.querySelector('.pr').textContent = lang === 'en' ? price.replace(/сом/g,'KGS') : price;
    });
  });
}
translateSamples(LANG);

function translateMenuSize(value, lang) {
  if (!value || lang === 'ru') return value || '';
  return String(value).replace(/[\p{L}]+/gu, word => translateMenuText(word, lang));
}
setLang(LANG);
