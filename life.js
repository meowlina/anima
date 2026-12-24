/* линия жизни: большие периоды по возрастам. Ключ: планета + номер угла */
const LIFE = {
ru:{h:'Линия жизни', p:'Это дорога от рождения до 90 лет. Кружки на ней: большие периоды, у каждого свой смысл. Даты посчитаны для твоей карты. Нажми на кружок.', here:'Ты здесь', prev:'Раньше', next:'Позже', now:'Идёт сейчас', past:'Уже было', in:n=>n < 1 ? 'Уже скоро' : `Примерно через ${n} ${n%10===1&&n%100!==11?'год':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'года':'лет'}`, age:(a,b)=>a===b?`Возраст: ${a}`:`Возраст: ${a}–${b}`, about:d=>`примерно ${d}`, range:(a,b)=>`${a} – ${b}`, tip:'Что поможет', back:'Вспомни', backp:'Что тогда менялось в твоей жизни? Так можно проверить, откликается ли тебе эта линия.', area:h=>`В твоей карте это сильнее всего касается сферы: ${h}.`, end:'Дорога у всех нарисована до 90 лет. Она не говорит, сколько человек проживёт, и не обещает событий.', ai:'Разобрать мою линию жизни', nxt:'Следующая остановка: ', none:'Впереди на этой дороге остановок больше нет.',
 t:{jup:['Волна удачи','Примерно раз в двенадцать лет открывается новый круг: больше возможностей, людей и желания расти.','Соглашайся на новое, учись, проси о том, чего хочешь.'],
 sat1:['Проверка на самостоятельность','Хочется спорить с правилами и понять, где заканчиваются родители и начинаешься ты.','Чёткие границы и уважение к своему мнению.'],
 ura1:['Первый прыжок к свободе','Хочется жить по-своему: переехать, сменить учёбу, работу или круг людей.','Пробуй новое, но оставь себе запасной план.'],
 sat2:['Взросление по-настоящему','Самый известный период: жизнь проверяет, на чём всё держится. Что выбрано не по-своему, начинает мешать. Что выбрано честно, становится крепче.','Реши, за что ты отвечаешь, а что пора отпустить.'],
 nep:['Время сомнений и мечты','Старые цели тускнеют, хочется смысла, а ответы приходят не сразу.','Не торопись с резкими решениями. Дай место творчеству и отдыху.'],
 plu:['Глубокая перемена','Уходит то, что давно отжило: роли, страхи, привычка всё держать под контролем.','Не цепляйся за прошлое и проси помощи, когда тяжело.'],
 ura2:['Середина пути: хочу по-другому','То, что люди зовут кризисом среднего возраста. Просыпается всё, что откладывалось на потом.','Меняй по одному делу за раз. Верни себе то, что давно хотелось.'],
 sat3:['Отчёт перед собой','Видно, что построено и какой ценой. Работа и отношения просят честного разговора.','Сними с себя лишнее и подправь курс.'],
 chi:['Старая рана становится опытом','Возвращаются темы, которые болели с юности, но теперь есть силы их понять.','Поговори о том, о чём молчишь давно. Твой опыт может помочь другим.'],
 sat4:['Второе взросление','Меняется роль: меньше доказывать, больше выбирать самое важное.','Реши, чему отдашь время и что передашь дальше.'],
 ura3:['Новая свобода','Снова хочется обновления, уже без оглядки на чужие ожидания.','Начни то, на что раньше не хватало времени.'],
 sat5:['Время мудрости','Важнее становятся спокойствие, близкие и бережное отношение к силам.','Держись за простой режим и людей, с которыми тепло.'],
 ura4:['Полный круг','Редкая точка: планета свободы обошла всё небо и вернулась на место.','Оглянись на свой путь и расскажи свою историю.'],
 sat6:['Третий круг','Жизнь собирается в целую картину.','Отмечай главное и делись им.']}},
ro:{h:'Linia vieții', p:'Este drumul de la naștere până la 90 de ani. Cercurile sunt perioade mari, fiecare cu sensul ei. Datele sunt calculate pentru harta ta. Apasă pe un cerc.', here:'Ești aici', prev:'Mai devreme', next:'Mai târziu', now:'Se întâmplă acum', past:'A trecut deja', in:n=>n < 1 ? 'În curând' : n === 1 ? 'Peste aproximativ un an' : `Peste aproximativ ${n} ${n%100>=20||(n%100===0)?'de ani':'ani'}`, age:(a,b)=>a===b?`Vârsta: ${a}`:`Vârsta: ${a}–${b}`, about:d=>`în jur de ${d}`, range:(a,b)=>`${a} – ${b}`, tip:'Ce ajută', back:'Amintește-ți', backp:'Ce se schimba atunci în viața ta? Așa poți verifica dacă această linie ți se potrivește.', area:h=>`În harta ta acest lucru atinge cel mai mult domeniul: ${h}.`, end:'Drumul este desenat până la 90 de ani pentru toți. Nu spune cât va trăi cineva și nu promite evenimente.', ai:'Analizează linia vieții mele', nxt:'Următoarea oprire: ', none:'Pe acest drum nu mai urmează alte opriri.',
 t:{jup:['Un val de noroc','Cam o dată la doisprezece ani începe un cerc nou: mai multe ocazii, oameni și dorință de creștere.','Acceptă lucruri noi, învață, cere ce îți dorești.'],
 sat1:['Proba independenței','La adolescență apar certuri cu regulile și întrebarea unde se termină părinții și unde începe propria persoană.','Limite clare și respect pentru părerea proprie.'],
 ura1:['Primul salt spre libertate','Vrei să trăiești în felul tău: să te muți, să schimbi studiile, munca sau oamenii din jur.','Încearcă lucruri noi, dar păstrează un plan de rezervă.'],
 sat2:['Maturizarea adevărată','Cea mai cunoscută perioadă: viața verifică pe ce se sprijină totul. Ce nu ai ales tu începe să te încurce. Ce ai ales sincer devine mai solid.','Hotărăște pentru ce răspunzi și ce e timpul să lași.'],
 nep:['Timpul îndoielilor și al visului','Scopurile vechi pălesc, cauți sens, iar răspunsurile nu vin imediat.','Nu te grăbi cu decizii bruște. Fă loc creației și odihnei.'],
 plu:['O schimbare profundă','Pleacă ce s-a încheiat de mult: roluri, temeri, obiceiul de a controla totul.','Nu te agăța de trecut și cere ajutor când e greu.'],
 ura2:['Mijlocul drumului: vreau altfel','Ceea ce oamenii numesc criza vârstei de mijloc. Se trezește tot ce a fost amânat.','Schimbă câte un lucru pe rând. Recuperează ce îți doreai demult.'],
 sat3:['Un bilanț sincer','Se vede ce ai construit și cu ce preț. Munca și relațiile cer o discuție sinceră.','Renunță la ce e de prisos și corectează direcția.'],
 chi:['Rana veche devine experiență','Revin temele care dureau din tinerețe, dar acum ai puterea să le înțelegi.','Vorbește despre ce taci demult. Experiența ta poate ajuta pe alții.'],
 sat4:['A doua maturizare','Se schimbă rolul: ai mai puțin de demonstrat și alegi mai des ce e important.','Hotărăște cui îi dai timpul și ce transmiți mai departe.'],
 ura3:['O libertate nouă','Vrei din nou schimbare, de data asta fără grija așteptărilor altora.','Începe ceva pentru care nu ai avut timp.'],
 sat5:['Timpul înțelepciunii','Devin mai importante liniștea, cei apropiați și grija pentru puterile tale.','Păstrează un ritm simplu și oamenii alături de care ți-e bine.'],
 ura4:['Cercul complet','Un moment rar: planeta libertății a înconjurat tot cerul și s-a întors la locul ei.','Privește drumul parcurs și spune-ți povestea.'],
 sat6:['Al treilea cerc','Viața se adună într-o imagine întreagă.','Notează ce e important și împărtășește.']}},
en:{h:'Life timeline', p:'This is the road from birth to 90. The circles are big periods, each with its own meaning. The dates are calculated for your chart. Tap a circle.', here:'You are here', prev:'Earlier', next:'Later', now:'Happening now', past:'Already passed', in:n=>n < 1 ? 'Coming soon' : `In about ${n} ${n===1?'year':'years'}`, age:(a,b)=>a===b?`Age: ${a}`:`Age: ${a}–${b}`, about:d=>`around ${d}`, range:(a,b)=>`${a} – ${b}`, tip:'What helps', back:'Think back', backp:'What was changing in your life then? This is how you can check whether the line rings true.', area:h=>`In your chart this touches one area most: ${h}.`, end:'The road is drawn to 90 for everyone. It does not say how long a person will live and does not promise events.', ai:'Explore my life line', nxt:'Next stop: ', none:'There are no more stops ahead on this road.',
 t:{jup:['A wave of luck','About every twelve years a new circle opens: more chances, people and a wish to grow.','Say yes to new things, learn, ask for what you want.'],
 sat1:['A test of independence','A teenager argues with rules and looks for where parents end and the self begins.','Clear limits and respect for one’s own opinion.'],
 ura1:['The first leap to freedom','You want to live your own way: move, change studies, work or the people around you.','Try new things but keep a backup plan.'],
 sat2:['Growing up for real','The best-known period: life tests what everything stands on. What was not truly your choice gets in the way. What was chosen honestly grows stronger.','Decide what you answer for and what it is time to let go.'],
 nep:['A time of doubt and dreams','Old goals fade, you want meaning, and answers do not come at once.','Do not rush into sharp decisions. Make room for creativity and rest.'],
 plu:['A deep change','What has long outlived itself leaves: roles, fears, the habit of controlling everything.','Do not cling to the past and ask for help when it is hard.'],
 ura2:['Halfway: I want it differently','What people call the midlife crisis. Everything put off for later wakes up.','Change one thing at a time. Take back what you have long wanted.'],
 sat3:['An honest review','You can see what has been built and at what price. Work and relationships ask for an honest talk.','Drop what is extra and adjust the course.'],
 chi:['An old wound becomes experience','Themes that have hurt since youth return, but now there is strength to understand them.','Talk about what you have kept quiet. Your experience can help others.'],
 sat4:['Growing up a second time','The role changes: less to prove, more choosing of what matters most.','Decide what gets your time and what you will pass on.'],
 ura3:['A new freedom','You want renewal again, now without minding other people’s expectations.','Start what you never had time for.'],
 sat5:['A time of wisdom','Calm, loved ones and care for your strength matter more.','Keep a simple routine and people who feel warm.'],
 ura4:['Full circle','A rare point: the planet of freedom has gone round the whole sky and come back.','Look back at your path and tell your story.'],
 sat6:['The third circle','Life gathers into a whole picture.','Note what matters most and share it.']}}};
/* [ключ, планета, угол к своему месту при рождении, возраст от и до, шаг в днях] */
const LIFE_AT = [...[1,2,3,4,5,6,7].map(n => ['jup','jupiter',0,n*11.86-1.3,n*11.86+1.3,20]), ['sat1','saturn',180,12.5,17,20],['sat2','saturn',0,27,31.8,20],['sat3','saturn',180,41.8,47,20],['sat4','saturn',0,56.4,61.2,20],['sat5','saturn',180,71,76.5,20],['sat6','saturn',0,86,90,20],['ura1','uranus',90,16.5,26,28],['ura2','uranus',180,36,47,28],['ura3','uranus',270,57,69,28],['ura4','uranus',0,81.5,86,28],['nep','neptune',90,36,46,28],['plu','pluto',90,30,90,60],['chi','chiron',0,47,53,20]];
const YR = 365.2422*864e5, lifeCache = new Map();
function lifeLine(c) {
  const key = +c.utc+'|'+c.pts.saturn.lon; if (lifeCache.has(key)) return lifeCache.get(key); const out = [], b = +c.utc;
  for (const [k, pl, g, a0, a1, st] of LIFE_AT) {
    if (!c.pts[pl]) continue; const goal = c.pts[pl].lon+g, off = t => { const l = lonOf(pl, A.MakeTime(new Date(t))); return l == null || isNaN(l) ? null : ((l-goal+540)%360+360)%360-180; }, hits = []; let p = null, pt = 0;
    for (let t = b+a0*YR; t <= b+a1*YR; t += st*864e5) { const v = off(t); if (p != null && v != null && Math.abs(v) < 40 && p*v <= 0 && v !== p) hits.push(pt+(t-pt)*Math.abs(p)/(Math.abs(p)+Math.abs(v))); p = v; pt = t; }
    /* таблица Хирона кончается в 2052 году: дальше берём средний возраст возвращения */
    if (!hits.length) { if (k === 'chi') out.push({k, pl, g, from:new Date(b+49.8*YR), to:new Date(b+50.8*YR), a0:49.8, a1:50.8, mid:b+50.3*YR, rough:true}); continue; } const run = [hits[0]]; for (const h of hits.slice(1)) if (h-run[run.length-1] < 1.6*YR) run.push(h);
    const x = run[0], y = run[run.length-1]; out.push({k, pl, g, from:new Date(x), to:new Date(y), a0:(x-b)/YR, a1:(y-b)/YR, mid:(x+y)/2});
  }
  out.sort((x, y) => x.mid-y.mid); if (lifeCache.size > 20) lifeCache.clear(); lifeCache.set(key, out); return out;
}
/* дорога змейкой: возраст → точка и направление в сторону от дороги */
const ROAD = {x0:70, x1:570, y:[80, 240, 400], r:80}, ROAD_L = 3*500+2*Math.PI*80;
function roadAt(age) {
  let s = Math.max(0, Math.min(90, age))/90*ROAD_L; const {x0, x1, y, r} = ROAD, w = x1-x0, c = Math.PI*r;
  if (s <= w) return {x:x0+s, y:y[0], nx:0, ny:-1}; s -= w; if (s <= c) { const a = s/r; return {x:x1+r*Math.sin(a), y:y[0]+r-r*Math.cos(a), nx:Math.sin(a), ny:-Math.cos(a)}; } s -= c;
  if (s <= w) return {x:x1-s, y:y[1], nx:0, ny:-1}; s -= w; if (s <= c) { const a = s/r; return {x:x0-r*Math.sin(a), y:y[1]+r-r*Math.cos(a), nx:-Math.sin(a), ny:-Math.cos(a)}; } s -= c;
  return {x:x0+s, y:y[2], nx:0, ny:-1};
}
const ROAD_D = `M70 80H570A80 80 0 0 1 570 240H70A80 80 0 0 0 70 400H570`;
