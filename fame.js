/* когда придёт признание: разные способы счёта рядом, по возрастам. s: сигнал [название, что значит, откуда берётся] */
const FAME = {
ru:{h:'Когда придёт признание', p:'Сроки в астрологии считают несколькими способами, и каждый может назвать свой год. Поэтому в одном месте тебе скажут «в 23», а в другом «в следующем году». Здесь все способы собраны рядом.',
 now:'Сейчас', was:'Уже было', soon:'Впереди', age:n=>`${n} ${n%10===1&&n%100!==11?'год':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'года':'лет'}`,
 best:(l,n)=>`Сильнее всего выделяется возраст: ${l}. Здесь совпало способов: ${n}.`, flat:'Ни один год не выделяется сразу по нескольким способам. Признание, скорее, приходит постепенно.', notime:'Без времени рождения видна только часть сигналов. Добавь время, и список станет полнее.',
 s:{ten:['Год карьеры и имени','Тема года: работа, репутация и то, как тебя видят люди. Это хорошее время показать, что ты умеешь.','Счёт по возрасту: каждый день рождения открывает новую тему, круг длится 12 лет.'],
  ret:['Новый круг удачи','Больше возможностей, полезных людей и смелости просить о большем.','Юпитер возвращается туда, где стоял в день рождения, примерно раз в 12 лет.'],
  mc:['Тебя замечают','Легче получить предложение, повышение, похвалу или аудиторию.','Юпитер проходит через самую высокую точку твоей карты, она отвечает за карьеру.'],
  sun:['Уверенность в себе','Проще заявить о себе и поверить, что у тебя получится.','Юпитер проходит через место, где стояло твоё Солнце.'],
  sat:['Заслуженный результат','Признание за долгий труд, вместе с большей ответственностью.','Сатурн проходит через самую высокую точку твоей карты, это бывает примерно раз в 29 лет.']},
 fromh:'Откуда это берётся', from:['Положения планет посчитаны по астрономическим формулам для твоей даты, времени и города. Это точная часть.','Смысл («карьера», «удача», «признание») взят из астрологической традиции. Научных доказательств, что такие сроки сбываются, нет.','Если изменить время рождения хотя бы на час, самая высокая точка карты сдвинется, и часть сроков станет другой.','Поэтому смотри на годы как на подсказку, когда стоит действовать смелее. Признание приходит от того, что ты делаешь, и может прийти в любой год.']},
ro:{h:'Când vine recunoașterea', p:'În astrologie termenele se calculează în mai multe feluri și fiecare poate indica alt an. De aceea într-un loc ți se spune „la 23 de ani”, iar în altul „anul viitor”. Aici toate felurile de calcul sunt puse alături.',
 now:'Acum', was:'A trecut deja', soon:'Urmează', age:n=>`${n} ${n===1?'an':n%100>=20||(n%100===0&&n)?'de ani':'ani'}`,
 best:(l,n)=>`Cel mai mult iese în evidență vârsta: ${l}. Aici coincid mai multe feluri de calcul: ${n}.`, flat:'Niciun an nu iese în evidență după mai multe feluri de calcul deodată. Recunoașterea vine mai degrabă treptat.', notime:'Fără ora nașterii se vede doar o parte din semnale. Adaugă ora și lista va fi mai completă.',
 s:{ten:['Anul carierei și al numelui','Tema anului: munca, reputația și felul în care te văd oamenii. E un timp bun să arăți ce știi.','Calcul după vârstă: fiecare zi de naștere deschide o temă nouă, cercul durează 12 ani.'],
  ret:['Un nou cerc de noroc','Mai multe ocazii, oameni de ajutor și curaj să ceri mai mult.','Jupiter se întoarce unde era în ziua nașterii, cam o dată la 12 ani.'],
  mc:['Lumea te observă','E mai ușor să primești o ofertă, o promovare, o laudă sau un public.','Jupiter trece prin cel mai înalt punct al hărții tale, legat de carieră.'],
  sun:['Încredere în tine','E mai ușor să te faci auzit și să crezi că vei reuși.','Jupiter trece prin locul unde era Soarele tău.'],
  sat:['Un rezultat meritat','Recunoaștere pentru o muncă lungă, împreună cu mai multă răspundere.','Saturn trece prin cel mai înalt punct al hărții tale, cam o dată la 29 de ani.']},
 fromh:'De unde vin aceste date', from:['Pozițiile planetelor sunt calculate cu formule astronomice pentru data, ora și orașul tău. Aceasta e partea exactă.','Sensul („carieră”, „noroc”, „recunoaștere”) vine din tradiția astrologică. Nu există dovezi științifice că astfel de termene se împlinesc.','Dacă ora nașterii se schimbă chiar și cu o oră, cel mai înalt punct al hărții se mută și o parte din termene se schimbă.','De aceea privește anii ca pe un indiciu când merită să acționezi mai curajos. Recunoașterea vine din ceea ce faci și poate veni în orice an.']},
en:{h:'When recognition comes', p:'Astrology counts timing in several ways, and each may name its own year. That is why one place says “at 23” and another says “next year”. Here all the ways are side by side.',
 now:'Now', was:'Already passed', soon:'Ahead', age:n=>`${n} ${n===1?'year':'years'} old`,
 best:(l,n)=>`One age stands out most: ${l}. Ways of counting that agree here: ${n}.`, flat:'No year stands out by several ways at once. Recognition is more likely to come gradually.', notime:'Without a birth time only some signals are visible. Add the time and the list will become fuller.',
 s:{ten:['A year of career and name','The theme of the year: work, reputation and how people see you. A good time to show what you can do.','Counting by age: every birthday opens a new theme, and the circle lasts 12 years.'],
  ret:['A new circle of luck','More chances, helpful people and courage to ask for more.','Jupiter returns to where it was on the day of birth, about every 12 years.'],
  mc:['You get noticed','It is easier to get an offer, a promotion, praise or an audience.','Jupiter crosses the highest point of your chart, the one linked to career.'],
  sun:['Belief in yourself','It is easier to speak up and trust that you can do it.','Jupiter crosses the place where your Sun stood.'],
  sat:['A result you earned','Recognition for long work, together with more responsibility.','Saturn crosses the highest point of your chart, about every 29 years.']},
 fromh:'Where this comes from', from:['The planet positions are calculated with astronomical formulas for your date, time and city. This is the exact part.','The meaning (“career”, “luck”, “recognition”) comes from astrological tradition. There is no scientific evidence that such timing comes true.','If the birth time changes even by an hour, the highest point of the chart moves and some of the dates change.','So treat the years as a hint about when to act more boldly. Recognition comes from what you do and can come in any year.']}};
/* сигналы по возрастам: от прошлого года на 13 лет вперёд. [{age, s:[[ключ, [даты]]]}] */
const fameCache = new Map();
function fameYears(c, now) {
  const key = +c.utc+'|'+(c.pts.mc?.lon ?? '')+'|'+now.toDateString(); if (fameCache.has(key)) return fameCache.get(key);
  const [y, m, d] = c.person.date.split('-').map(Number), age0 = profection(c, now).age, a0 = Math.max(0, age0-1), born = a => new Date(y+a, m-1, d), rows = {}, put = (a, k, t) => { const r = rows[a] = rows[a] || {}; (r[k] = r[k] || []).push(t); };
  for (let a = a0; a < a0+15; a++) if (a%12 === 9) put(a, 'ten', null);
  const end = +born(a0+15), scan = (pl, goals) => { let p = {}, pt = 0; for (let t = +born(a0); t < end; t += 10*864e5) { const l = lonOf(pl, A.MakeTime(new Date(t))); for (const [k, g] of goals) { const v = ((l-g+540)%360+360)%360-180, q = p[k]; if (q != null && Math.abs(v) < 40 && Math.abs(q) < 40 && q*v <= 0 && q !== 0) { const h = new Date(pt+(t-pt)*Math.abs(q)/(Math.abs(q)+Math.abs(v))); let a = h.getFullYear()-y; if (h < born(a)) a--; if (a > 0) put(a, k, h); } p[k] = v; } pt = t; } };
  const T = c.pts; scan('jupiter', [['ret', T.jupiter.lon], ['sun', T.sun.lon], ...(T.mc ? [['mc', T.mc.lon]] : [])]); if (T.mc) scan('saturn', [['sat', T.mc.lon]]);
  /* сильные отрезки глав: если занимают больше половины года */
  const Z = lifeChapters(c); if (Z) for (let a = a0; a < a0+15; a++) { const x = +born(a), y1 = +born(a+1), P = Z.list.flatMap(q => q.parts).filter(q => q.lv === 'top' && q.to > x && q.from < y1); if (P.reduce((n, q) => n+Math.min(q.to, y1)-Math.max(q.from, x), 0) > (y1-x)/2) put(a, 'zr', null); }
  const out = Object.keys(rows).map(Number).sort((a, b) => a-b).map(a => ({age:a, from:born(a), to:born(a+1), s:['ten','mc','ret','sun','sat','zr'].filter(k => rows[a][k]).map(k => [k, rows[a][k].filter(Boolean)])}));
  if (fameCache.size > 20) fameCache.clear(); const res = {now:age0, rows:out}; fameCache.set(key, res); return res;
}
