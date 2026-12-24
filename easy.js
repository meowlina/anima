/* простые слова для «Карьеры», «Кармы» и «Периодов» */
const EASY = {
ru:{
 car:'Приложение сравнило 18 направлений с твоей картой и поставило вперёд то, что ближе всего. Отмечай «Моё» и «Не моё», и порядок изменится.',
 orb:'Карта профессий', orbp:'Ты в центре. Чем ближе кружок, тем больше направление подходит тебе по карте. Нажми на любой.', place:(n,a)=>`Место ${n} из ${a}`, roles:'Кем можно быть: ',
 kar:'Здесь не про наказание и не про вину. Это рассказ о том, что у тебя получается само, какая привычка мешает и куда полезно расти. «Прошлая жизнь» здесь просто образ.',
 path:'Твой путь за четыре шага', steps:['Умеешь','Мешает','Где видно','Куда расти'], stept:['Это даётся тебе само','Старая привычка мешает','Вот где это повторяется','Сюда полезно расти'], prev:'Назад', next:'Дальше',
 retro:'В день твоего рождения эти планеты на небе будто шли назад. Традиция говорит: такие темы человек проходит не с первого раза и возвращается к ним, чтобы доделать.', no:'В день твоего рождения ни одна планета не шла назад. По традиции это значит, что старых незаконченных тем мало.',
 twelve:'Одна часть карты отвечает за то, что мы прячем даже от себя. Вот что в ней у тебя.', no12:'У тебя она пустая: спрятанного немного.',
 zones:'Где легко, а где трудно', zonesp:'Чем длиннее полоса, тем больше усилий просит эта сторона жизни. Нажми на любую, чтобы увидеть советы.', lev:['спокойно','заметно','много усилий'],
 year:(h,d)=>`С каждым днём рождения у человека начинается новая тема года. Сейчас твоя тема: ${h}. Она с тобой до ${d}.`, three:['Прошлый год','Сейчас','Следующий год'],
 calm:'Сейчас спокойно, больших тем нет', weather:'Погода года', weatherp:'Светлый столбик вверх: поддержка. Алый вниз: время усилий. Нажми на месяц.', best:'Больше всего поддержки: ', hard:'Больше всего усилий: ', nomon:'В этом месяце больших тем нет. Можно жить в своём ритме.',
 kind:{help:'Поддержка',change:'Перемена',effort:'Усилие'}, area:{sun:'Ты и твои цели',moon:'Чувства и дом',mercury:'Мысли и разговоры',venus:'Любовь и деньги',mars:'Силы и действия',asc:'Внешность, новое, отношения',mc:'Работа и имя'},
 force:{jupiter:['Больше возможностей и людей, которые готовы помочь.','Хочется всего сразу, легко взять лишнее.'],saturn:['Труд начинает приносить прочный результат.','Жизнь проверяет, что здесь держится по-настоящему. Может быть тяжелее обычного.'],uranus:['Приходят свежие идеи и приятные неожиданности.','Возможны резкие повороты и желание всё поменять.'],neptune:['Больше чуткости, вдохновения и тонких совпадений.','Всё как в тумане: легко обмануться или устать.'],pluto:['Появляется сила изменить что-то всерьёз.','Старое уходит, и отпускать его бывает трудно.']},
 span:(now,a,b,end)=>`${now ? 'Идёт сейчас' : 'С '+a}${end ? ', продлится больше года' : now ? ', до '+b : ' до '+b}.`, peak:d=>` Сильнее всего около ${d}.`,
 why:'Почему так?', ang:{conj:'прямо через точку',sq:'под прямым углом к точке',opp:'напротив точки',tri:'под мягким углом к точке'}, sky:(p,a,k,ar,now)=>`${now ? 'Сейчас на небе' : 'В это время на небе'} ${p} проходит ${a} «${k}» твоей карты. Эта точка в карте отвечает за тему: ${ar}.`, trad:'Движение планет посчитано по астрономии, а его значение это традиция.'},
ro:{
 car:'Aplicația a comparat 18 direcții cu harta ta și a pus în față ce ți se potrivește cel mai mult. Marchează „E al meu” sau „Nu e al meu”, iar ordinea se va schimba.',
 orb:'Harta profesiilor', orbp:'Tu ești în centru. Cu cât cercul e mai aproape, cu atât direcția ți se potrivește mai mult după hartă. Apasă pe oricare.', place:(n,a)=>`Locul ${n} din ${a}`, roles:'Ce ai putea fi: ',
 kar:'Aici nu e vorba despre pedeapsă sau vină. E o poveste despre ce îți iese de la sine, ce obicei te încurcă și încotro merită să crești. „Viața trecută” este doar o imagine.',
 path:'Drumul tău în patru pași', steps:['Știi deja','Te încurcă','Unde se vede','Încotro'], stept:['Asta îți iese de la sine','Vechiul obicei te încurcă','Aici se repetă','Încotro merită să crești'], prev:'Înapoi', next:'Înainte',
 retro:'În ziua nașterii tale, aceste planete păreau că merg înapoi pe cer. Tradiția spune că astfel de teme nu se rezolvă din prima și omul revine la ele ca să le încheie.', no:'În ziua nașterii tale nicio planetă nu părea că merge înapoi. După tradiție, ai puține teme vechi neterminate.',
 twelve:'O parte a hărții vorbește despre ce ascundem chiar și de noi înșine. Iată ce ai tu acolo.', no12:'La tine e goală: ai puține lucruri ascunse.',
 zones:'Unde e ușor și unde e greu', zonesp:'Cu cât banda e mai lungă, cu atât această parte a vieții cere mai mult efort. Apasă pe oricare ca să vezi sfaturi.', lev:['liniștit','se simte','mult efort'],
 year:(h,d)=>`Cu fiecare zi de naștere începe o nouă temă a anului. Acum tema ta este: ${h}. Te însoțește până pe ${d}.`, three:['Anul trecut','Acum','Anul viitor'],
 calm:'Acum e liniște, nu sunt teme mari', weather:'Vremea anului', weatherp:'Coloana deschisă în sus: sprijin. Coloana roșie în jos: timp de efort. Apasă pe o lună.', best:'Cel mai mult sprijin: ', hard:'Cel mai mult efort: ', nomon:'În această lună nu sunt teme mari. Poți trăi în ritmul tău.',
 kind:{help:'Sprijin',change:'Schimbare',effort:'Efort'}, area:{sun:'Tu și scopurile tale',moon:'Emoțiile și casa',mercury:'Gândurile și discuțiile',venus:'Iubirea și banii',mars:'Puterea și acțiunea',asc:'Imaginea, începuturile, relațiile',mc:'Munca și numele tău'},
 force:{jupiter:['Mai multe ocazii și oameni gata să ajute.','Vrei totul deodată și e ușor să iei prea mult asupra ta.'],saturn:['Munca începe să dea un rezultat solid.','Viața verifică ce se ține cu adevărat aici. Poate fi mai greu ca de obicei.'],uranus:['Vin idei proaspete și surprize plăcute.','Sunt posibile schimbări bruște și dorința de a schimba totul.'],neptune:['Mai multă sensibilitate, inspirație și coincidențe fine.','Totul e ca în ceață: e ușor să te înșeli sau să obosești.'],pluto:['Apare puterea de a schimba ceva cu adevărat.','Ce e vechi pleacă și uneori e greu să-i dai drumul.']},
 span:(now,a,b,end)=>`${now ? 'Are loc acum' : 'Din '+a}${end ? ', durează mai mult de un an' : now ? ', până pe '+b : ' până pe '+b}.`, peak:d=>` Cel mai puternic în jur de ${d}.`,
 why:'De ce așa?', ang:{conj:'chiar prin punctul',sq:'în unghi drept față de punctul',opp:'vizavi de punctul',tri:'într-un unghi blând față de punctul'}, sky:(p,a,k,ar,now)=>`${now ? 'Acum pe cer' : 'În acel timp pe cer'} ${p} trece ${a} „${k}” din harta ta. Acest punct ține de tema: ${ar}.`, trad:'Mișcarea planetelor este calculată astronomic, iar sensul ei ține de tradiție.'},
en:{
 car:'The app compared 18 directions with your chart and put the closest ones first. Mark what is yours and what is not, and the order will change.',
 orb:'Map of professions', orbp:'You are in the centre. The closer the circle, the better the direction fits you by your chart. Tap any of them.', place:(n,a)=>`Place ${n} of ${a}`, roles:'Who you could be: ',
 kar:'This is not about punishment or guilt. It is a story about what comes naturally to you, which habit gets in the way and where it helps to grow. “Past life” here is only an image.',
 path:'Your path in four steps', steps:['You can','In the way','Where it shows','Where to grow'], stept:['This comes to you naturally','An old habit gets in the way','This is where it repeats','This is where it helps to grow'], prev:'Back', next:'Next',
 retro:'On the day you were born these planets seemed to move backwards in the sky. Tradition says such themes are not solved the first time, and a person comes back to finish them.', no:'On the day you were born no planet seemed to move backwards. By tradition this means few old unfinished themes.',
 twelve:'One part of the chart is about what we hide even from ourselves. Here is what you have in it.', no12:'Yours is empty: little is hidden.',
 zones:'Where it is easy and where it is hard', zonesp:'The longer the bar, the more effort this side of life asks for. Tap any of them to see advice.', lev:['calm','noticeable','a lot of effort'],
 year:(h,d)=>`With every birthday a new theme of the year begins. Your theme now: ${h}. It stays with you until ${d}.`, three:['Last year','Now','Next year'],
 calm:'It is calm now, no big themes', weather:'Weather of the year', weatherp:'A light bar up: support. A scarlet bar down: a time of effort. Tap a month.', best:'Most support: ', hard:'Most effort: ', nomon:'There are no big themes this month. You can live at your own pace.',
 kind:{help:'Support',change:'Change',effort:'Effort'}, area:{sun:'You and your goals',moon:'Feelings and home',mercury:'Thoughts and talks',venus:'Love and money',mars:'Strength and action',asc:'Your image, new starts, relationships',mc:'Work and your name'},
 force:{jupiter:['More chances and people who are ready to help.','You want everything at once, and it is easy to take on too much.'],saturn:['Work begins to bring a lasting result.','Life tests what really holds here. It may be harder than usual.'],uranus:['Fresh ideas and pleasant surprises arrive.','Sharp turns are possible, and a wish to change everything.'],neptune:['More sensitivity, inspiration and subtle coincidences.','Everything is in a fog: it is easy to be mistaken or get tired.'],pluto:['You gain the strength to change something for real.','The old is leaving, and letting go can be hard.']},
 span:(now,a,b,end)=>`${now ? 'Happening now' : 'From '+a}${end ? ', lasts more than a year' : now ? ', until '+b : ' until '+b}.`, peak:d=>` Strongest around ${d}.`,
 why:'Why is that?', ang:{conj:'right through the point',sq:'at a right angle to the point',opp:'opposite the point',tri:'at a gentle angle to the point'}, sky:(p,a,k,ar,now)=>`${now ? 'Now in the sky' : 'At that time in the sky'} ${p} passes ${a} “${k}” of your chart. This point is about: ${ar}.`, trad:'The movement of planets is calculated by astronomy, its meaning is tradition.'}};
/* вид периода: помогает, меняет или требует усилий */
const trKind = t => t.asp === 'tri' || (t.asp === 'conj' && t.tr === 'jupiter') ? 'help' : t.asp === 'conj' ? 'change' : 'effort';
/* двенадцать месяцев начиная с текущего: сколько в каждом поддержки и усилий, в днях */
function yearMonths(tr, now) {
  return Array.from({length:12}, (_, i) => { const a = new Date(now.getFullYear(), now.getMonth()+i, 1), b = new Date(now.getFullYear(), now.getMonth()+i+1, 1), m = {d:a, help:0, change:0, effort:0, list:[]};
    for (const t of tr) { const x = Math.max(a, new Date(+t.d0-432e5)), y = Math.min(b, new Date(+t.d1+432e5)); if (y > x) { m[trKind(t)] += (y-x)/864e5; m.list.push(t); } }
    m.list.sort((x, y) => x.start-y.start); return m; });
}
/* места профессий вокруг центра: ближе те, что подходят больше */
function orbPlaces(R) {
  const lo = Math.min(...R.map(r => r.sort)), hi = Math.max(...R.map(r => r.sort)), put = [];
  return R.map(r => { const f = hi > lo ? (r.sort-lo)/(hi-lo) : 1, d = 112+(1-f)*188; let best = null;
    for (let i = 0; i < 90; i++) for (const e of [0, 14, -14, 30]) { const a = (i*4-90)*D2R, q = Math.max(104, Math.min(308, d+e)), x = 350+q*Math.cos(a), y = 350+q*Math.sin(a), m = Math.min(150, ...put.map(p => Math.hypot(p.x-x, p.y-y)))-Math.abs(e)*.5; if (!best || m > best.m+.01) best = {x, y, m}; }
    put.push(best); return {r, x:best.x, y:best.y, s:27+f*12}; });
}
