// Engraved line drawings for the beige card backgrounds.
function dishBackground(name = '', category = '', id = '', miniature = false) {
  const title = String(name).toLowerCase().replace(/ё/g, 'е');
  const group = String(category).toLowerCase().replace(/ё/g, 'е');
  let seed = 2166136261;
  for (const ch of title + '|' + id) seed = Math.imul(seed ^ ch.codePointAt(0), 16777619) >>> 0;
  const next = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const leaf = '<path d="M0 0Q-18-4-20-21Q-5-20 0 0ZM0 0L-16-17M0 0Q13-17 29-15Q24 0 0 0ZM2-1L24-12"/>';
  const bean = '<ellipse rx="8" ry="12"/><path d="M1-11Q-7-4 0 1T-1 11"/>';
  const branch = '<path d="M9 94Q38 66 76 12M29 73Q17 52 9 42M46 54Q66 54 91 38"/><g transform="translate(27 73) rotate(-35)">'+leaf+'</g><g transform="translate(46 53) rotate(-10)">'+leaf+'</g><g transform="translate(63 34) rotate(10)">'+leaf+'</g><g transform="translate(69 49) rotate(55)">'+leaf+'</g><circle cx="34" cy="71" r="4"/><circle cx="40" cy="65" r="4"/><circle cx="45" cy="71" r="4"/>';
  const cup = '<path d="M16 51H69L65 70Q61 82 43 82Q25 82 21 70ZM69 55Q91 49 88 63Q86 75 67 74M12 86Q43 97 80 85"/><ellipse cx="43" cy="51" rx="27" ry="7"/><path d="M30 42Q21 34 31 24Q37 17 30 8M45 42Q36 33 46 23Q52 16 45 7M58 41Q51 34 59 27"/>';
  const tomato = '<path d="M17 52Q12 36 29 31Q40 26 49 34Q60 27 72 35Q88 45 79 63Q70 79 49 79Q24 78 17 62Z"/><path d="M48 35L38 25L47 29L53 21L55 31L67 28L56 37L46 40L40 35ZM25 49Q26 40 34 38"/>';
  const wheat = '<path d="M14 95Q40 53 70 9M36 59Q19 58 20 44Q32 44 36 59ZM42 50Q43 35 56 31Q56 45 42 50ZM50 38Q34 35 36 22Q48 25 50 38ZM58 26Q60 13 73 9Q70 22 58 26ZM67 14Q68 3 79 2Q78 11 67 14Z"/>';
  const berries = '<path d="M25 78Q45 52 62 23M39 59Q58 55 75 45"/><g transform="translate(47 47) rotate(-20)">'+leaf+'</g><g transform="translate(60 33) rotate(25)">'+leaf+'</g><circle cx="32" cy="70" r="7"/><circle cx="43" cy="76" r="7"/><circle cx="47" cy="63" r="7"/><circle cx="62" cy="54" r="6"/><circle cx="72" cy="47" r="6"/>';
  const citrus = '<circle cx="49" cy="51" r="28"/><circle cx="49" cy="51" r="23"/><path d="M49 28V74M26 51H72M33 35L65 67M65 35L33 67"/>';
  const whisk = '<path d="M20 89L45 62M25 94L50 67M45 62Q36 49 53 27Q70 6 81 13Q91 23 70 44Q58 59 50 67ZM47 62Q54 34 81 13M50 65Q70 49 84 20"/>';
  const egg = '<path d="M24 55Q31 38 44 41Q53 30 66 39Q82 36 88 51Q96 65 79 72Q67 82 49 73Q29 79 21 67Z"/><circle cx="49" cy="55" r="10"/><circle cx="70" cy="57" r="8"/>';
  const bowl = '<path d="M13 46Q18 83 52 86Q86 82 91 46"/><ellipse cx="52" cy="46" rx="39" ry="15"/><path d="M24 46Q42 34 65 44T81 47M31 51Q48 41 66 52M39 30Q30 23 39 15M56 30Q47 22 56 13"/>';
  const pizza = '<path d="M16 76L76 18Q90 33 91 47Z"/><path d="M16 76L91 47L88 55L20 82ZM70 24Q80 36 84 50"/><circle cx="54" cy="49" r="6"/><circle cx="70" cy="39" r="5"/><circle cx="42" cy="62" r="5"/>';
  let main, accents;
  if (/яичниц|омлет|яйц|завтрак|сырник|панкейк/.test(title)) { main=egg; accents=[wheat,leaf]; }
  else if (/пицц|пеп+ерон|маргарит/.test(title+' '+group)) { main=pizza; accents=[tomato,branch,wheat]; }
  else if (/латте|капучино|американо|эспрессо|кофе|раф|мокка/.test(title+' '+group)) { main=cup; accents=[branch,bean,wheat]; }
  else if (/чай|облепих|жасмин/.test(title+' '+group)) { main=cup; accents=[leaf,citrus,berries]; }
  else if (/десерт|чизкейк|круассан|торт|маффин|пирож/.test(title+' '+group)) { main=berries; accents=[whisk,wheat,citrus]; }
  else if (/сок|лимонад|холодн|смузи|коктейль/.test(title+' '+group)) { main=citrus; accents=[berries,leaf]; }
  else if (/салат|зелень/.test(title+' '+group)) { main=branch; accents=[tomato,leaf]; }
  else if (/суп|рамен|борщ|паста|спагетти/.test(title+' '+group)) { main=bowl; accents=[leaf,tomato,wheat]; }
  else if (/бургер|шаурм|сэндвич|тост|закуск/.test(title+' '+group)) { main=wheat; accents=[tomato,leaf,bean]; }
  else { main=branch; accents=[wheat,bean,berries]; }
  const angle = Math.round(next()*18-9);
  const accent = accents[Math.floor(next()*accents.length)];
  let drawing;
  if (miniature) {
    drawing = '<g transform="translate(-9 -14) rotate(-30 40 40) scale(.55)">'+accent+'</g><g transform="translate(75 76) rotate(135 40 40) scale(.52)">'+main+'</g>';
  } else {
    drawing = '<g transform="translate(82 16) rotate('+angle+' 45 45) scale(1.08)">'+main+'</g>'+
      '<g transform="translate(157 88) rotate('+Math.round(next()*40-25)+' 40 40) scale(.55)">'+accent+'</g>'+
      '<g transform="translate(41 87) rotate('+Math.round(next()*30-20)+' 40 40) scale(.34)">'+accents[Math.floor(next()*accents.length)]+'</g>';
  }
  const box = miniature ? '0 0 120 120' : '0 0 220 150';
  const opacity = miniature ? '.25' : '.32';
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'"><g fill="none" stroke="#80643c" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="'+opacity+'">'+drawing+'</g></svg>';
  return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}

function decorateDishCard(card, name, category, id = '') {
  card.dataset.dishArt = '';
  card.style.setProperty('--dish-bg', dishBackground(name, category, id));
  card.style.setProperty('--dish-mini', dishBackground(name, category, id, true));
}
// Illustrations used when a dish has no photo.
const baseDishIllustration = (name = '', category = '') => {
  const title = name.toLocaleLowerCase('ru');
  const group = category.toLocaleLowerCase('ru');
  const leaf = '<path d="M0 0Q8-12 20-8Q17 2 0 0Z" fill="#718355"/><path d="M1 0L16-7" fill="none" stroke="#4d633d" stroke-width="1"/>';
  const saucer = '<ellipse cx="59" cy="83" rx="41" ry="12" fill="#76533d" opacity=".18"/><ellipse cx="57" cy="79" rx="42" ry="12" fill="#d5b98e"/><ellipse cx="57" cy="76" rx="42" ry="12" fill="#f7e9ce"/><ellipse cx="57" cy="76" rx="32" ry="8" fill="none" stroke="#c6aa81" stroke-width="1"/>';
  const cup = (coffee, art) => saucer +
    '<path d="M82 48C108 42 107 68 82 68L79 61C96 64 98 50 83 55Z" fill="#ead6b1"/>' +
    '<path d="M25 48L29 67Q33 81 56 81Q79 81 84 65L88 48Z" fill="#e7cda5"/>' +
    '<path d="M30 57Q34 73 45 76" fill="none" stroke="#fff1d6" stroke-width="3"/>' +
    '<ellipse cx="56" cy="48" rx="32" ry="16" fill="#faedcf"/>' +
    '<ellipse cx="56" cy="48" rx="27" ry="12" fill="' + coffee + '" stroke="#a86a36" stroke-width="1"/>' + art;
  const heart = '<path d="M56 55C46 52 42 48 47 45Q51 42 56 47Q61 41 66 45C70 49 64 53 56 55Z" fill="#f9e7be" stroke="none"/>';
  const rosetta = '<g fill="none" stroke="#f7e2b6" stroke-width="2"><path d="M55 56Q58 49 60 41M56 52Q48 53 45 48Q51 48 57 51M58 48Q51 48 49 44Q55 44 59 47M57 51Q65 52 69 47Q64 46 59 49M60 46Q66 45 67 42Q63 41 60 44"/></g>';
  const teaCup = (orange) => saucer +
    '<path d="M82 50C106 46 105 68 83 69L81 63C96 64 98 53 84 56Z" fill="#e5ca9d"/>' +
    '<path d="M25 50L30 67Q34 80 56 80Q79 80 84 66L88 50Z" fill="' + (orange ? '#e8b16d' : '#c2cb9a') + '"/>' +
    '<ellipse cx="56" cy="50" rx="32" ry="15" fill="#f7e7c7"/><ellipse cx="56" cy="50" rx="27" ry="11" fill="' + (orange ? '#c77a2c' : '#a7a355') + '"/>' +
    '<path d="M36 57Q39 72 48 74" fill="none" stroke="#fff0ce" stroke-width="2"/>' +
    (orange ? '<g fill="#ed9a28" stroke="#a85c22" stroke-width="1"><circle cx="47" cy="48" r="3"/><circle cx="55" cy="53" r="3"/><circle cx="62" cy="47" r="3"/><circle cx="68" cy="51" r="2.5"/></g>' : '<g transform="translate(65 47) rotate(-15) scale(.55)">' + leaf + '</g><g fill="#fff1cf" stroke="#b8a47d" stroke-width=".7"><circle cx="47" cy="48" r="3"/><circle cx="43" cy="51" r="3"/><circle cx="49" cy="53" r="3"/><circle cx="51" cy="49" r="3"/></g>');
  const pizza = (pepperoni) =>
    '<ellipse cx="60" cy="67" rx="43" ry="34" fill="#795238" opacity=".18" stroke="none"/>' +
    '<ellipse cx="60" cy="61" rx="44" ry="35" fill="#be7939"/><ellipse cx="60" cy="57" rx="44" ry="35" fill="#e3a85c"/>' +
    '<ellipse cx="60" cy="57" rx="37" ry="28" fill="#b64e32"/><ellipse cx="60" cy="56" rx="33" ry="25" fill="#edc575" stroke="#d69a47"/>' +
    (pepperoni ? [[42,44],[66,39],[78,54],[54,58],[38,64],[68,72]].map(([x,y]) => '<ellipse cx="'+x+'" cy="'+y+'" rx="7" ry="5.5" fill="#b84d36" stroke="#8d3928"/><path d="M'+(x-3)+' '+y+'l3-2m2 4 2-1" stroke="#e39562" fill="none"/>').join('') :
      [[42,46],[68,42],[77,60],[51,66],[34,59],[65,73]].map(([x,y]) => '<ellipse cx="'+x+'" cy="'+y+'" rx="7" ry="5" fill="#f6e4ac" stroke="#d7ae68"/><g transform="translate('+(x-2)+' '+(y+2)+') rotate(-30) scale(.48)">'+leaf+'</g>').join('')) +
    '<path d="M24 48l4-5m5-9 6-3m15-5 7-1m18 7 6 4m8 12 3 5m-10 24 5-4m-38 14 7 1m-27-9 5 4" stroke="#ae7135" fill="none"/>';
  const cheesecake =
    '<ellipse cx="59" cy="87" rx="43" ry="10" fill="#795238" opacity=".2" stroke="none"/>' +
    '<ellipse cx="59" cy="83" rx="43" ry="10" fill="#f6e8c9" stroke="#c7ab81"/>' +
    '<path d="M22 58L78 35L98 49L98 76L40 87L22 73Z" fill="#bb8146"/>' +
    '<path d="M22 53L78 30L98 44L98 68L40 80L22 66Z" fill="#efd49a"/>' +
    '<path d="M22 53L40 67L98 44L78 30Z" fill="#f7e3ad"/>' +
    '<path d="M40 67L98 44L98 68L40 80Z" fill="#f3d99d"/>' +
    '<path d="M22 53L40 67L40 80L22 66Z" fill="#d9b47b"/>' +
    '<path d="M23 52L77 29L98 43L40 64Z" fill="#c46a45"/>' +
    '<path d="M32 51L75 33" stroke="#e69a65" fill="none"/>' +
    '<g fill="#a83f35" stroke="#84382d"><circle cx="64" cy="35" r="6"/><circle cx="73" cy="38" r="5"/><circle cx="69" cy="30" r="5"/></g><g transform="translate(70 29) rotate(-20) scale(.65)">'+leaf+'</g>';
  const croissant =
    '<ellipse cx="60" cy="84" rx="42" ry="9" fill="#795238" opacity=".2" stroke="none"/>' +
    '<path d="M19 72Q12 48 32 37Q43 29 60 34Q78 27 94 39Q109 53 99 75L87 82L82 67Q66 76 49 70L37 83Q24 82 19 72Z" fill="#c77a30"/>' +
    '<path d="M19 68Q15 49 33 39Q44 35 54 39L47 68L36 80Q23 77 19 68Z" fill="#e4a54e"/>' +
    '<path d="M90 39Q106 47 100 67L91 78L81 67L74 39Z" fill="#d68d38"/>' +
    '<path d="M39 37Q57 29 75 36L86 64Q70 76 48 67Z" fill="#efb65d"/>' +
    '<path d="M46 38Q51 53 55 68M58 34Q64 49 68 70M72 37Q77 49 80 64M27 44Q32 59 41 70M91 44Q88 57 85 64" fill="none" stroke="#b46b29" stroke-width="2"/>' +
    '<path d="M46 40Q57 36 65 39M23 53Q26 47 31 45M80 40Q89 41 94 48" fill="none" stroke="#ffda87" stroke-width="2.5"/>';
  const burger =
    '<ellipse cx="60" cy="90" rx="42" ry="8" fill="#795238" opacity=".2" stroke="none"/>' +
    '<path d="M22 72H98L94 82Q88 91 60 91Q30 91 25 82Z" fill="#d58d40"/>' +
    '<path d="M23 68Q36 62 48 68T73 68T97 67L97 77Q84 81 69 77T43 78T23 75Z" fill="#765035"/>' +
    '<path d="M25 64L51 64L67 76L85 65L96 65L93 71L27 72Z" fill="#efbb48"/>' +
    '<path d="M20 60Q29 53 39 59T59 58T79 59T100 57L96 66Q87 72 76 65T56 68T36 65T20 65Z" fill="#7c954e"/>' +
    '<path d="M23 57Q22 29 60 25Q97 27 98 57Q61 66 23 57Z" fill="#e7a84d"/>' +
    '<path d="M29 48Q35 32 54 30" fill="none" stroke="#ffdb88" stroke-width="3"/>' +
    '<path d="M39 42l4-2m8-5 4 2m10-4 4 2m10 5 4-2m-28 8 4-2m12 2 4 1" stroke="#f7dc98" stroke-width="2.5"/>';
  const cold = '<ellipse cx="60" cy="92" rx="26" ry="6" fill="#795238" opacity=".2" stroke="none"/>' +
    '<path d="M37 29L43 85Q45 91 60 92Q75 91 77 85L83 29Z" fill="#f4e4bf"/>' +
    '<path d="M40 43L45 83Q59 91 75 83L80 43Z" fill="#d99443"/>' +
    '<ellipse cx="60" cy="43" rx="20" ry="5" fill="#edb765"/>' +
    '<g fill="#f8e6bb" stroke="#cda978"><rect x="46" y="46" width="12" height="12" rx="3" transform="rotate(15 52 52)"/><rect x="61" y="58" width="12" height="12" rx="3" transform="rotate(-15 67 64)"/></g>' +
    '<path d="M67 12L59 58" stroke="#718355" stroke-width="3" fill="none"/><circle cx="80" cy="29" r="11" fill="#e7ac4e"/><circle cx="80" cy="29" r="8" fill="#f6ce70"/><path d="M80 21V37M72 29H88M74 23L86 35M86 23L74 35" fill="none" stroke="#d5903f"/>' +
    '<ellipse cx="60" cy="29" rx="23" ry="5" fill="none"/><path d="M44 39L49 78" stroke="#fff0d0" stroke-width="2.5"/>';
  const eggs = saucer +
    '<path d="M28 53Q30 43 43 43Q52 35 63 42Q76 38 83 49Q93 58 82 67Q70 75 56 70Q42 76 30 65Q23 59 28 53Z" fill="#fff0cd"/>' +
    '<circle cx="48" cy="54" r="9" fill="#e7a23d" stroke="#c67e29"/><circle cx="69" cy="56" r="8" fill="#e7a23d" stroke="#c67e29"/>' +
    '<path d="M43 50q3-4 7-2m15 5q3-3 6-2" fill="none" stroke="#ffdc79" stroke-width="2"/>' +
    '<g transform="translate(37 68) rotate(-22) scale(.5)">'+leaf+'</g>';
  let drawing;
  if (/яичниц|омлет|яйц|eggs|omelet/.test(title)) drawing = eggs;
  else if (/бургер|burger/.test(title)) drawing = burger;
  else if (/коктейль|лимонад|смузи|фреш|сок|айс|lemonade|smoothie/.test(title)) drawing = cold;
  else if (/круассан|croissant/.test(title)) drawing = croissant;
  else if (/чизкейк|cheesecake|торт|пирож|десерт/.test(title)) drawing = cheesecake;
  else if (/пеп+ерон|pepperoni/.test(title)) drawing = pizza(true);
  else if (/маргарита|margherita/.test(title)) drawing = pizza(false);
  else if (/облепих/.test(title)) drawing = teaCup(true);
  else if (/жасмин|зел[её]ный чай/.test(title)) drawing = teaCup(false);
  else if (/латте|раф|мокка/.test(title)) drawing = cup('#c18b54', rosetta);
  else if (/капучино/.test(title)) drawing = cup('#ae703a', heart);
  else if (/американо|эспрессо/.test(title)) drawing = cup('#754222', '<path d="M39 45Q46 39 57 40" fill="none" stroke="#c08b50" stroke-width="2"/>');
  else if (/бургер/.test(group)) drawing = burger;
  else if (/холодн/.test(group)) drawing = cold;
  else if (/пицц/.test(group + title)) drawing = pizza(false);
  else if (/чай/.test(group + title)) drawing = teaCup(false);
  else if (/кофе/.test(group + title)) drawing = cup('#a96b39', heart);
  else if (/десерт/.test(group)) drawing = cheesecake;
  else drawing = '<g transform="translate(0 2)">' + saucer + '<ellipse cx="57" cy="64" rx="25" ry="12" fill="#e4bd76"/><g transform="translate(43 62) rotate(-20)">' + leaf + '</g><g transform="translate(59 59) rotate(20)">' + leaf + '</g></g>';
  return '<svg class="dish-art" viewBox="0 0 120 104" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
    '<g stroke="#755137" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">' + drawing + '</g></svg>';
};

// Stable variations keep each dish recognizable across languages and visits.
function dishIllustration(name = '', category = '', id = '') {
  const title = String(name).toLowerCase().replace(/ё/g, 'е');
  const group = String(category).toLowerCase().replace(/ё/g, 'е');
  let seed = 2166136261;
  for (const ch of String(name) + '|' + String(id)) seed = Math.imul(seed ^ ch.codePointAt(0), 16777619) >>> 0;
  const initial = seed;
  const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const pick = a => a[Math.floor(rand() * a.length)];
  const wrap = drawing => '<svg class="dish-art" viewBox="0 0 120 104" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g stroke="#755137" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">' + drawing + '</g></svg>';
  const plate = '<ellipse cx="60" cy="81" rx="43" ry="10" fill="#795238" opacity=".2" stroke="none"/><ellipse cx="59" cy="76" rx="44" ry="13" fill="#d5b98e"/><ellipse cx="59" cy="72" rx="44" ry="13" fill="#f7e9ce"/><ellipse cx="59" cy="72" rx="34" ry="9" fill="none" stroke="#c6aa81"/>';
  const leaf = '<path d="M0 0Q8-12 20-8Q17 2 0 0Z" fill="#718355"/><path d="M1 0L16-7" fill="none" stroke="#4d633d" stroke-width="1"/>';
  const garnish = (x, y) => '<g transform="translate('+x+' '+y+') rotate('+Math.round(rand()*100-50)+') scale(.55)">'+leaf+'</g>';
  let art;
  if (/пицц|пеп+ерон|маргарит|pizza/.test(group + ' ' + title)) {
    art = '<ellipse cx="60" cy="66" rx="44" ry="34" fill="#795238" opacity=".2" stroke="none"/><ellipse cx="60" cy="60" rx="44" ry="35" fill="#be7939"/><ellipse cx="60" cy="56" rx="44" ry="35" fill="#e3a85c"/><ellipse cx="60" cy="56" rx="37" ry="28" fill="#b64e32"/><ellipse cx="60" cy="55" rx="33" ry="25" fill="#edc575"/>';
    const meat = /пеп+ерон|салями|мяс|ветчин|pepperoni/.test(title);
    const mushroom = /гриб|шампинь/.test(title);
    const veg = /овощ|овощн|вегет|зелень/.test(title);
    for (let j = 0; j < 9; j++) {
      const angle = j * Math.PI * 2 / 9 + rand() * .22;
      const radius = 8 + rand() * 23;
      const x = Math.round(60 + Math.cos(angle)*radius), y = Math.round(55 + Math.sin(angle)*radius*.7);
      if (meat) art += '<ellipse cx="'+x+'" cy="'+y+'" rx="6.5" ry="5" fill="#b84d36" stroke="#8d3928"/><path d="M'+(x-3)+' '+y+'l3-2" stroke="#e39562"/>';
      else if (mushroom && j%2 === 0) art += '<g transform="translate('+x+' '+y+')"><path d="M-6 0Q-5-7 0-7T6 0Z" fill="#bd9c79"/><path d="M-2 0L-3 5H3L2 0" fill="#e6cba5"/></g>';
      else if (veg && j%2 === 0) art += '<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="3" fill="#a65a36"/>';
      else art += '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(4+Math.round(rand()*3))+'" ry="4" fill="#f6e4ac" stroke="#d7ae68"/>';
      if (j%3 === 0) art += garnish(x-3,y+3);
    }
  } else if (/паста|спагетти|фетучини|пенне|pasta/.test(group + ' ' + title)) {
    art = plate + '<ellipse cx="59" cy="56" rx="31" ry="15" fill="#d99c45"/>';
    for (let j=0;j<12;j++) {
      const x=35+Math.round(rand()*40), y=47+Math.round(rand()*15);
      art += '<path d="M'+x+' '+y+'q-8 8 2 10t12-5" fill="none" stroke="'+pick(['#f3cf78','#efbd62','#c98b37'])+'" stroke-width="2.5"/>';
    }
    art += garnish(61,48);
  } else if (/блин|панкейк|сырник|pancake/.test(title)) {
    art = plate;
    for (let j=0;j<3;j++) {
      const y=66-j*8;
      art += '<ellipse cx="58" cy="'+(y+3)+'" rx="29" ry="10" fill="#b87832"/><ellipse cx="58" cy="'+y+'" rx="29" ry="10" fill="#e5a94f"/>';
    }
    art += '<path d="M48 47l12-4 9 5-12 5Z" fill="#f6d783"/>';
    for (let j=0;j<4;j++) art += '<circle cx="'+(42+Math.round(rand()*31))+'" cy="'+(46+Math.round(rand()*9))+'" r="3.5" fill="#a64f43"/>';
  } else if (/маффин|капкейк|muffin|cupcake/.test(title)) {
    art = '<path d="M34 54L40 82Q59 92 80 82L86 54Z" fill="#bf8244"/><path d="M43 61l4 21m10-20 2 23m13-24-3 22" stroke="#e2ad6d" fill="none"/><path d="M31 55Q25 44 39 39Q35 26 51 26Q60 13 71 27Q91 27 88 42Q98 52 84 58Z" fill="#e9c38c"/><circle cx="63" cy="25" r="6" fill="#b65340"/>';
  } else if (/салат|салаты|salad|боул|bowl|суп|борщ|рамен|ролл|суши|шаурм|закуск/.test(group + ' ' + title)) {
    if (/ролл|суши/.test(group + title)) {
      art = plate;
      for (let j=0;j<5;j++) {
        const x=31+(j%3)*24+Math.round(rand()*4), y=48+Math.floor(j/3)*18+Math.round(rand()*4);
        art += '<path d="M'+(x-9)+' '+y+'v8q9 8 18 0v-8Z" fill="#61754a"/><ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="6" fill="#f7e5bc"/><ellipse cx="'+x+'" cy="'+y+'" rx="4" ry="3" fill="'+pick(['#d47a49','#92a45b','#b85d42'])+'"/>';
      }
    } else if (/шаурм/.test(group + title)) {
      art = '<g transform="rotate(-22 60 55)"><path d="M38 25Q60 18 81 28L74 84Q58 95 43 84Z" fill="#e4b779"/><path d="M38 28Q60 12 81 28L76 40Q57 46 41 37Z" fill="#72864a"/><path d="M43 27l12 8 8-12 13 10" stroke="#b95d3b" stroke-width="5" fill="none"/><path d="M40 48Q56 59 77 48M43 66Q60 74 75 64" fill="none" stroke="#b7864b"/></g>';
    } else {
      const soup = /суп|борщ|рамен/.test(group + title);
      art = '<ellipse cx="60" cy="84" rx="40" ry="9" fill="#795238" opacity=".2" stroke="none"/><path d="M20 49Q23 82 60 87Q97 82 100 49Z" fill="#d9b789"/><ellipse cx="60" cy="49" rx="40" ry="19" fill="#f5e3bf"/><ellipse cx="60" cy="49" rx="34" ry="14" fill="'+(soup ? '#c97939' : '#8c9a50')+'"/>';
      for (let j=0;j<12;j++) {
        const a=rand()*Math.PI*2, r=Math.sqrt(rand())*29, x=Math.round(60+Math.cos(a)*r), y=Math.round(49+Math.sin(a)*r*.37);
        art += '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(2+Math.round(rand()*3))+'" ry="2.5" fill="'+pick(['#df9b45','#b85d3d','#e7ce83','#68804b'])+'" stroke-width=".7"/>';
      }
      art += garnish(60,49);
    }
  } else {
    art = baseDishIllustration(name, category).replace(/^<svg[^>]*><g[^>]*>/, '').replace(/<\/g><\/svg>$/, '');
    // Vary the plate, cup glaze and garnish using the dish's stable seed.
    const glaze = pick(['#e7cda5','#d8c6a2','#c4c99c','#dfbd91','#d5c1a6']);
    art = art.replaceAll('#e7cda5', glaze);
    if (/кофе|чай|десерт|холодн|напит/.test(group + title)) {
      const x = 25 + Math.round(rand()*7), y = 87 + Math.round(rand()*4);
      art += '<g transform="translate('+x+' '+y+') rotate('+Math.round(rand()*70-35)+')"><ellipse rx="4" ry="2.7" fill="#94623c"/><path d="M-3 0Q0-2 3 0" fill="none" stroke="#e4b982" stroke-width=".8"/></g>';
    }
  }
  const tilt = (initial % 5) - 2;
  return wrap('<g transform="rotate('+tilt+' 60 55)">'+art+'</g>');
}

document.querySelectorAll('main section .card').forEach(card => {
  const pic = card.querySelector('.pic');
  const name = card.querySelector('.n')?.textContent || '';
  const category = card.closest('section')?.querySelector('h2')?.textContent || '';
  if (pic) pic.innerHTML = dishIllustration(name, category);
  decorateDishCard(card, name, category);
});

(async () => {
  if (!SUPABASE_URL || !SUPABASE_KEY) return; // без настройки видны примеры
  const main = document.querySelector('main'), nav = document.querySelector('nav'), footer = document.querySelector('footer');
  const ART = { 'Кофе': 'coffee', 'Чай': 'tea', 'Холодные напитки': 'cold', 'Пицца': 'pizza', 'Десерты': 'dessert', 'Бургеры': 'burger' };
  const ICONS = {"coffee": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"60\" cy=\"90\" rx=\"42\" ry=\"9\"/><ellipse cx=\"60\" cy=\"88\" rx=\"28\" ry=\"5\" opacity=\".5\"/><path d=\"M30 54H90V64Q90 86 60 86Q30 86 30 64Z\"/><ellipse cx=\"60\" cy=\"54\" rx=\"30\" ry=\"7\"/><ellipse cx=\"60\" cy=\"54\" rx=\"25\" ry=\"5\" opacity=\".6\"/><path d=\"M60 58C53 54 54 50 57 50Q60 50 60 52Q60 50 63 50C66 50 67 54 60 58Z\" opacity=\".8\"/><path d=\"M90 58H97Q107 58 107 67Q107 76 94 76\"/><path d=\"M47 40Q41 32 47 25Q53 18 47 11M61 41Q55 33 61 26Q67 19 61 12M75 40Q69 32 75 25Q81 18 75 11\" opacity=\".75\"/><g transform=\"translate(14 100) rotate(35)\"><ellipse rx=\"5\" ry=\"8\"/><path d=\"M0-7C-3-2 3 2 0 7\"/></g><g transform=\"translate(108 102) rotate(-30)\"><ellipse rx=\"5\" ry=\"8\"/><path d=\"M0-7C-3-2 3 2 0 7\"/></g></svg>", "tea": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 66Q32 44 62 44Q92 44 92 66Q92 90 62 90Q32 90 32 66Z\"/><path d=\"M50 44Q62 30 74 44\"/><circle cx=\"62\" cy=\"30\" r=\"3.5\"/><path d=\"M92 58Q108 56 110 40Q103 47 92 52\"/><path d=\"M33 58Q14 56 17 72Q20 84 35 80\"/><path d=\"M42 94H82\" /><path d=\"M46 70Q62 60 78 70\" opacity=\".5\"/><path d=\"M52 24Q47 17 52 11M66 22Q61 15 66 9\" opacity=\".7\"/><g transform=\"translate(94 96) rotate(-35)\"><path d=\"M0 0C8-10 22-10 30 0C22 10 8 10 0 0ZM2 0H27\" /></g></svg>", "cold": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M36 28L42 100Q43 106 50 106H70Q77 106 78 100L84 28Z\"/><path d=\"M39 50H81\" opacity=\".6\"/><g opacity=\".9\"><rect x=\"48\" y=\"58\" width=\"15\" height=\"15\" rx=\"4\" transform=\"rotate(14 55 65)\"/><rect x=\"62\" y=\"74\" width=\"15\" height=\"15\" rx=\"4\" transform=\"rotate(-18 69 81)\"/><rect x=\"47\" y=\"82\" width=\"13\" height=\"13\" rx=\"4\" transform=\"rotate(24 53 88)\"/></g><path d=\"M66 8L58 70\"/><path d=\"M68 14L65 28M64 34L61 48\" stroke-width=\"3\" opacity=\".6\"/><ellipse cx=\"60\" cy=\"28\" rx=\"24\" ry=\"5\"/><circle cx=\"90\" cy=\"30\" r=\"12\"/><path d=\"M90 30V19M90 30L99 25M90 30L99 35M90 30L90 41M90 30L81 35M90 30L81 25\" opacity=\".7\"/></svg>", "pizza": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"60\" cy=\"60\" r=\"44\"/><circle cx=\"60\" cy=\"60\" r=\"37\" opacity=\".6\"/><circle cx=\"46\" cy=\"46\" r=\"6.5\"/><circle cx=\"72\" cy=\"48\" r=\"6.5\"/><circle cx=\"60\" cy=\"70\" r=\"6.5\"/><circle cx=\"42\" cy=\"72\" r=\"6.5\"/><circle cx=\"78\" cy=\"74\" r=\"6.5\"/><path d=\"M60 16V104M22 38L98 82M98 38L22 82\" opacity=\".35\"/><path d=\"M58 58C64 50 74 50 80 56C74 64 64 64 58 58Z\" transform=\"translate(-6 -22)\"/><path d=\"M52 54Q60 44 68 54Q60 64 52 54Z\" transform=\"translate(22 14)\" opacity=\"0\"/></svg>", "dessert": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 62L52 44L104 54L68 74Z\"/><path d=\"M16 62V90L68 102V74\"/><path d=\"M68 74V102L104 84V54\"/><path d=\"M16 76L68 88M68 88L104 70\" opacity=\".6\"/><path d=\"M28 56Q40 60 52 56T76 60\" opacity=\".6\"/><circle cx=\"62\" cy=\"54\" r=\"7\"/><path d=\"M62 47Q64 38 72 34M60 51A3 3 0 0 1 63 50\" /><path d=\"M96 98L108 112M100 94L112 108\" opacity=\"0\"/></svg>", "burger": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 58Q20 24 60 24Q100 24 100 58Z\"/><path d=\"M40 38l3 -2\" /><path d=\"M52 32l3 -2\" /><path d=\"M64 36l3 -2\" /><path d=\"M76 32l3 -2\" /><path d=\"M86 42l3 -2\" /><path d=\"M50 46l3 -2\" /><path d=\"M70 46l3 -2\" /><path d=\"M32 48l3 -2\" /><path d=\"M60 28l3 -2\" /><path d=\"M16 66Q25 58 34 66T52 66T70 66T88 66T104 66\"/><path d=\"M20 74H100V82Q100 86 96 86H24Q20 86 20 82Z\"/><path d=\"M22 70H98\" opacity=\".5\"/><path d=\"M20 92H100V96Q100 106 88 106H32Q20 106 20 96Z\"/></svg>", "plate": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#f5eedc\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"60\" cy=\"60\" r=\"38\"/><circle cx=\"60\" cy=\"60\" r=\"28\" opacity=\".6\"/><path d=\"M52 62C52 50 64 44 74 46C74 56 66 66 52 62ZM52 62L66 50\"/><path d=\"M10 30V54M15 30V54M20 30V54M10 54Q10 62 15 62Q20 62 20 54M15 62V104\"/><path d=\"M108 30Q118 52 108 70V104\"/></svg>"};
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
  const tr = (d, k, l) => l === 'ru' ? d[k] : (d[k + '_' + l]?.trim() || translateMenuText(d[k], l));
  let openDish = null;
  function render(l) {
    const dialog = document.querySelector('dialog');
    if (dialog.open && openDish) {
      const d = openDish, label = !d.available ? T[l].out : d.price2 != null ?
        `${translateMenuSize(d.size, l)} ${d.price} / ${translateMenuSize(d.size2, l)} ${d.price2} ${T[l].som}` : `${d.price} ${T[l].som}`;
      dialog.querySelector('#t').textContent = tr(d, 'name', l);
      dialog.querySelector('#d').textContent = tr(d, 'description', l);
      dialog.querySelector('#p').textContent = label;
    }
    nav.textContent = '';
    document.querySelectorAll('main section, main .empty').forEach(s => s.remove());
    if (!data.length) { const e = el('h2', 'empty', T[l].soon); footer.before(e); return; }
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
        pic.innerHTML = dishIllustration(d.name, cat, d.id);
        decorateDishCard(card, d.name, cat, d.id);
        const som = T[l].som;
        const label = !d.available ? T[l].out : d.price2 != null ? `${translateMenuSize(d.size, l)} ${d.price} / ${translateMenuSize(d.size2, l)} ${d.price2} ${som}` : `${d.price} ${som}`;
        const name = tr(d, 'name', l);
        card.append(pic, el('span', 'n', name), el('span', 'ds', tr(d, 'description', l)), el('span', 'pr', label));
        if (!d.available) card.style.opacity = .6;
        card.onclick = () => {
          openDish = d;
          const detailPic = q('.pic');
          detailPic.innerHTML = pic.innerHTML;
          if (d.photo_url) {
            const img = el('img'); img.alt = name;
            img.style.cssText = 'width:100%;height:100%;object-fit:cover';
            img.onerror = () => { detailPic.innerHTML = pic.innerHTML; };
            img.src = d.photo_url;
            detailPic.replaceChildren(img);
          }
          q('#t').textContent = name; q('#d').textContent = tr(d, 'description', l); q('#p').textContent = label; m.showModal();
        };
        grid.append(card);
      });
      sec.append(h, grid); footer.before(sec);
    });
  }
  window.onLang = render; render(LANG);
})();
