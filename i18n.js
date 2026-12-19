const T = {
  ru: { menu:'МЕНЮ', addr:'Улица 7 Апреля, 9 (блок), Бишкек', map:'Показать на карте', reviews:'Оставить отзыв', admin:'Вход для администратора', close:'Закрыть', out:'Нет в наличии', som:'сом', soon:'Меню скоро появится', loading:'Загружаем меню…', fail:'Не удалось загрузить меню. Обновите страницу.' },
  en: { menu:'MENU', addr:'9, 7 Aprelya St (block), Bishkek', map:'View on map', reviews:'Leave a review', admin:'Admin login', close:'Close', out:'Out of stock', som:'KGS', soon:'The menu is coming soon', loading:'Loading the menu…', fail:'Could not load the menu. Please refresh.' },
  ky: { menu:'МЕНЮ', addr:'7-Апрель көчөсү, 9 (блок), Бишкек', map:'Картадан көрүү', reviews:'Пикир калтыруу', admin:'Администратор кирүү', close:'Жабуу', out:'Азыр жок', som:'сом', soon:'Меню жакында чыгат', loading:'Меню жүктөлүүдө…', fail:'Меню жүктөлгөн жок. Баракты жаңыртыңыз.' }
};
let LANG = 'ru';
try { const s = localStorage.getItem('lang'); if (T[s]) LANG = s; } catch (e) {}
function setLang(l) {
  LANG = l;
  try { localStorage.setItem('lang', l); } catch (e) {}
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = T[l][e.dataset.i18n]);
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  if (window.onLang) window.onLang(l);
}
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
setLang(LANG);
