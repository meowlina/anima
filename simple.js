/* понятный слой: карта по шагам, небо рождения, графики, конструктор, «Почему так?» */
const SIMP = {
ru:{mode:['Просто','Подробно'], modeL:'Как показывать', tour:'Показать по шагам', back:'Назад', next:'Дальше', of:(a,b)=>`Шаг ${a} из ${b}`,
 t:{sky:['Это снимок неба',k=>`${k ? 'В минуту' : 'В день'} твоего рождения планеты стояли именно так. Представь, что ты в центре, на Земле, и смотришь вокруг.`],
  sun:['Солнце: это ты','Показывает, кто ты по сути и что даёт тебе силы.'], moon:['Луна: твои чувства','Показывает, что ты чувствуешь внутри и что тебя успокаивает.'],
  asc:['Асцендент: первое впечатление','Это знак, который поднимался над горизонтом в минуту рождения. Так тебя видят незнакомые люди.'],
  signs:['Цветное кольцо: знаки','Их двенадцать. Знак говорит, как действует планета: быстро или медленно, мягко или резко.'],
  houses:['Двенадцать частей: дома','Дом говорит, где это происходит: в семье, на работе, в любви.',h=>`Больше всего планет у тебя здесь: ${h}.`],
  lines:['Линии: связи между планетами','Светлая линия помогает: две силы дружат. Красная спорит, зато заставляет расти.','Самая точная связь у тебя: '],
  end:['Теперь колесо читается','Планета говорит «что», знак говорит «как», дом говорит «где». Собери фразу из трёх колец или переходи к разбору.']},
 build:'Собрать фразу', read:'Читать разбор',
 ph:'Ты в картинках', pp:'Три простых рисунка по твоей карте. Нажимай на части, чтобы узнать больше.',
 elh:'Из чего ты состоишь', el:['смелость и действие','дело и надёжность','мысли и общение','чувства и чутьё'], here:'Сюда входят: ', noneEl:'Здесь пусто.',
 moh:'Как ты действуешь', mo:[['Начинаешь','Первый шаг даётся легко, довести до конца труднее.'],['Держишься','Начатое не бросаешь, менять планы труднее.'],['Подстраиваешься','Быстро меняешь курс, выбрать одно труднее.']],
 hsh:'Куда направлена твоя энергия', hsp:'Чем больше планет в сфере, тем больше в ней событий и мыслей.', hs0:l=>`Без планет: ${l}. Это нормально: такие сферы живут спокойнее.`,
 skh:'Небо в минуту твоего рождения', skh0:'Небо в день твоего рождения', skp:n=>`Так располагались планеты${n ? ', если стоять в городе '+n : ''} и смотреть на `, dirs:['север','северо-восток','восток','юго-восток','юг','юго-запад','запад','северо-запад'], look:['юг','север'],
 sk0:'Время рождения неизвестно, поэтому показан полдень.', ew:['Восток','Запад'], up:'Над горизонтом', down:'Под горизонтом', time:'Время в этот день', play:'Показать сутки', stop:'Стоп', reset:'Вернуться к рождению', noon:'Вернуться к полудню',
 where:(n,up,d,a)=>`${n}: ${up ? 'над горизонтом' : 'под горизонтом'}, сторона света: ${d}, ${up ? 'высота' : 'глубина'} ${a}°.`,
 vis:'Видно без телескопа, если нет облаков.', lit:'День: Солнце светит.', tele:'Видно только в телескоп.', day:'Небо слишком светлое, планету не разглядеть.', nearsun:'Слишком близко к Солнцу, чтобы разглядеть.', low:'С этого места не видно: мешает Земля.', skt:'Нажми на планету.',
 bh:'Собери фразу', bp:'Поверни кольца: нажимай на планету, знак и дом. Они встанут под стрелку и сложатся в предложение.', bl:['Что: планета','Как: знак','Где: дом'], most:'больше всего', mine:'Взять из моей карты:', yes:'Так в твоей карте.', rnd:'Наугад',
 who:{sun:'Ты проявляешь себя',moon:'Ты чувствуешь',mercury:'Ты думаешь и говоришь',venus:'Ты любишь',mars:'Ты действуешь',jupiter:'Ты растёшь',saturn:'Ты взрослеешь',uranus:'Ты меняешь правила',neptune:'Ты мечтаешь',pluto:'Ты преодолеваешь трудное'},
 how:['быстро и смело','спокойно и основательно','легко и с любопытством','бережно и глубоко','ярко и щедро','внимательно и точно','мягко, с оглядкой на других','сильно и до конца','широко, с верой в лучшее','сдержанно и упорно','свободно и по-своему','тонко, по наитию'],
 wh:['при первой встрече с людьми','там, где деньги и вещи','в разговорах и учёбе','дома, среди своих','в любви и творчестве','в ежедневной работе','рядом с партнёром','там, где нужны близость и доверие','в дороге и вдали от дома','в карьере, у всех на виду','среди друзей','наедине с собой'],
 why:'Почему так?', concl:'Вывод: ', wp:'На колесе подсвечено то, из чего он сделан.', conf:n=>n>2?`За этот вывод говорят несколько мест карты: ${n}. По меркам астрологии это сильное указание.`:n===2?'За этот вывод говорят два места карты.':'За этот вывод говорит одно место карты. Смотри, откликается ли это тебе.', link:'Эти точки связаны', raw:'Для знающих: ', honest:'Положения планет посчитаны по астрономии. Их значения это традиция, а не наука.'},
ro:{mode:['Simplu','Detaliat'], modeL:'Cum se afișează', tour:'Arată pas cu pas', back:'Înapoi', next:'Înainte', of:(a,b)=>`Pasul ${a} din ${b}`,
 t:{sky:['Este o fotografie a cerului',k=>`${k ? 'În minutul' : 'În ziua'} nașterii tale planetele stăteau exact așa. Imaginează-ți că ești în centru, pe Pământ, și privești în jur.`],
  sun:['Soarele: ești tu','Arată cine ești în esență și ce îți dă putere.'], moon:['Luna: emoțiile tale','Arată ce simți în interior și ce te liniștește.'],
  asc:['Ascendentul: prima impresie','Este semnul care răsărea la orizont în minutul nașterii. Așa te văd oamenii necunoscuți.'],
  signs:['Inelul colorat: semnele','Sunt douăsprezece. Semnul spune cum acționează planeta: repede sau încet, blând sau hotărât.'],
  houses:['Douăsprezece părți: casele','Casa spune unde se întâmplă: în familie, la muncă, în iubire.',h=>`Cele mai multe planete ale tale sunt aici: ${h}.`],
  lines:['Liniile: legături între planete','Linia deschisă ajută: două forțe se înțeleg. Linia roșie se ceartă, dar te face să crești.','Cea mai exactă legătură a ta: '],
  end:['Acum poți citi roata','Planeta spune „ce”, semnul spune „cum”, casa spune „unde”. Formează o propoziție din trei inele sau treci la analiză.']},
 build:'Formează o propoziție', read:'Citește analiza',
 ph:'Tu, în imagini', pp:'Trei desene simple după harta ta. Apasă pe părți ca să afli mai mult.',
 elh:'Din ce e alcătuită firea ta', el:['curaj și acțiune','fapte și stabilitate','gânduri și comunicare','emoții și intuiție'], here:'Aici intră: ', noneEl:'Aici e gol.',
 moh:'Cum acționezi', mo:[['Începi','Primul pas vine ușor, e mai greu să duci până la capăt.'],['Menții','Nu abandonezi ce ai început, e mai greu să schimbi planurile.'],['Te adaptezi','Schimbi repede direcția, e mai greu să alegi un singur lucru.']],
 hsh:'Încotro merge energia ta', hsp:'Cu cât sunt mai multe planete într-un domeniu, cu atât sunt mai multe evenimente și gânduri în el.', hs0:l=>`Fără planete: ${l}. E normal: aceste domenii sunt mai liniștite.`,
 skh:'Cerul în minutul nașterii tale', skh0:'Cerul în ziua nașterii tale', skp:n=>`Așa erau așezate planetele${n ? ' dacă stai în orașul '+n : ''} și privești spre `, dirs:['nord','nord-est','est','sud-est','sud','sud-vest','vest','nord-vest'], look:['sud','nord'],
 sk0:'Ora nașterii nu este cunoscută, de aceea se arată amiaza.', ew:['Est','Vest'], up:'Deasupra orizontului', down:'Sub orizont', time:'Ora în acea zi', play:'Arată 24 de ore', stop:'Stop', reset:'Înapoi la naștere', noon:'Înapoi la amiază',
 where:(n,up,d,a)=>`${n}: ${up ? 'deasupra orizontului' : 'sub orizont'}, direcția: ${d}, ${up ? 'înălțime' : 'adâncime'} ${a}°.`,
 vis:'Se vede fără telescop, dacă nu sunt nori.', lit:'Este zi: Soarele luminează.', tele:'Se vede doar cu telescopul.', day:'Cerul e prea luminos, planeta nu se vede.', nearsun:'E prea aproape de Soare ca să se vadă.', low:'Din acest loc nu se vede: o acoperă Pământul.', skt:'Apasă pe o planetă.',
 bh:'Formează o propoziție', bp:'Rotește inelele: apasă pe o planetă, un semn și o casă. Se așază sub săgeată și formează o propoziție.', bl:['Ce: planeta','Cum: semnul','Unde: casa'], most:'mai ales', mine:'Ia din harta mea:', yes:'Așa este în harta ta.', rnd:'La întâmplare',
 who:{sun:'Te exprimi',moon:'Simți',mercury:'Gândești și vorbești',venus:'Iubești',mars:'Acționezi',jupiter:'Crești',saturn:'Te maturizezi',uranus:'Schimbi regulile',neptune:'Visezi',pluto:'Treci prin greutăți'},
 how:['repede și curajos','calm și temeinic','ușor și cu curiozitate','cu grijă și profunzime','strălucitor și generos','atent și precis','blând, ținând cont de ceilalți','intens și până la capăt','larg, cu încredere în bine','reținut și perseverent','liber și în felul tău','subtil, după intuiție'],
 wh:['la prima întâlnire cu oamenii','acolo unde sunt bani și lucruri','în discuții și învățare','acasă, printre ai tăi','în iubire și creație','în munca de zi cu zi','alături de partener','acolo unde e nevoie de apropiere și încredere','pe drum și departe de casă','în carieră, în văzul tuturor','printre prieteni','în singurătate'],
 why:'De ce așa?', concl:'Concluzia: ', wp:'Pe roată e luminat locul din care vine.', conf:n=>n>2?`Pentru această concluzie vorbesc mai multe locuri din hartă: ${n}. În astrologie e un indiciu puternic.`:n===2?'Pentru această concluzie vorbesc două locuri din hartă.':'Pentru această concluzie vorbește un singur loc din hartă. Vezi dacă ți se potrivește.', link:'Aceste puncte sunt legate', raw:'Pentru cunoscători: ', honest:'Pozițiile planetelor sunt calculate astronomic. Semnificațiile lor sunt tradiție, nu știință.'},
en:{mode:['Simple','Detailed'], modeL:'How to show it', tour:'Show me step by step', back:'Back', next:'Next', of:(a,b)=>`Step ${a} of ${b}`,
 t:{sky:['This is a snapshot of the sky',k=>`${k ? 'At the minute' : 'On the day'} you were born the planets stood exactly like this. Imagine you are in the centre, on Earth, looking around.`],
  sun:['The Sun: this is you','It shows who you are at the core and what gives you strength.'], moon:['The Moon: your feelings','It shows what you feel inside and what soothes you.'],
  asc:['The Ascendant: first impression','This is the sign that was rising on the horizon at the minute of birth. It is how strangers see you.'],
  signs:['The coloured ring: signs','There are twelve. A sign says how a planet acts: fast or slow, gently or sharply.'],
  houses:['Twelve parts: houses','A house says where it happens: in the family, at work, in love.',h=>`Most of your planets are here: ${h}.`],
  lines:['Lines: links between planets','A light line helps: two forces get along. A red one argues, yet it makes you grow.','Your most exact link: '],
  end:['Now you can read the wheel','The planet says “what”, the sign says “how”, the house says “where”. Build a sentence from three rings or go on to the reading.']},
 build:'Build a sentence', read:'Read my chart',
 ph:'You in pictures', pp:'Three simple drawings from your chart. Tap the parts to learn more.',
 elh:'What you are made of', el:['courage and action','work and reliability','thoughts and talk','feelings and intuition'], here:'This includes: ', noneEl:'Nothing here.',
 moh:'How you act', mo:[['You start','The first step comes easily, finishing is harder.'],['You hold on','You do not drop what you began, changing plans is harder.'],['You adapt','You change course quickly, choosing one thing is harder.']],
 hsh:'Where your energy goes', hsp:'The more planets in an area, the more events and thoughts it holds.', hs0:l=>`No planets: ${l}. That is normal: these areas are calmer.`,
 skh:'The sky at the minute of your birth', skh0:'The sky on the day of your birth', skp:n=>`This is how the planets stood${n ? ' if you are in '+n : ''} and look `, dirs:['north','north-east','east','south-east','south','south-west','west','north-west'], look:['south','north'],
 sk0:'The birth time is unknown, so noon is shown.', ew:['East','West'], up:'Above the horizon', down:'Below the horizon', time:'Time on that day', play:'Play 24 hours', stop:'Stop', reset:'Back to birth', noon:'Back to noon',
 where:(n,up,d,a)=>`${n}: ${up ? 'above the horizon' : 'below the horizon'}, direction: ${d}, ${a}° ${up ? 'high' : 'deep'}.`,
 vis:'Visible without a telescope if there are no clouds.', lit:'It is day: the Sun is shining.', tele:'Visible only through a telescope.', day:'The sky is too bright to see the planet.', nearsun:'Too close to the Sun to be seen.', low:'Not visible from this place: the Earth is in the way.', skt:'Tap a planet.',
 bh:'Build a sentence', bp:'Turn the rings: tap a planet, a sign and a house. They move under the arrow and form a sentence.', bl:['What: planet','How: sign','Where: house'], most:'most of all', mine:'Take from my chart:', yes:'This is in your chart.', rnd:'Random',
 who:{sun:'You express yourself',moon:'You feel',mercury:'You think and speak',venus:'You love',mars:'You act',jupiter:'You grow',saturn:'You mature',uranus:'You change the rules',neptune:'You dream',pluto:'You get through hard things'},
 how:['quickly and boldly','calmly and thoroughly','lightly and with curiosity','with care and depth','brightly and generously','attentively and precisely','gently, with others in mind','intensely and to the end','broadly, trusting in the best','with restraint and persistence','freely and in your own way','subtly, by intuition'],
 wh:['when you first meet people','where money and things are','in conversations and learning','at home, among your own','in love and creativity','in everyday work','next to a partner','where closeness and trust are needed','on the road and far from home','in your career, in public view','among friends','alone with yourself'],
 why:'Why is that?', concl:'The conclusion: ', wp:'The wheel lights up what it is made of.', conf:n=>n>2?`Several places in the chart support this: ${n}. In astrology that is a strong sign.`:n===2?'Two places in the chart support this.':'One place in the chart supports this. See whether it rings true for you.', link:'These points are linked', raw:'For those who know: ', honest:'The planet positions are calculated by astronomy. Their meanings are tradition, not science.'}};

/* небо над городом: высота и сторона света каждой планеты; min минут от полуночи по местному времени */
const hhmm = m => String(Math.floor(m/60)).padStart(2, '0')+':'+String(Math.floor(m%60)).padStart(2, '0');
function skyAt(p, min) {
  const t = A.MakeTime(localToUTC(p.date, hhmm(min), p.tz)), o = new A.Observer(p.lat, p.lon, 0), out = {};
  for (const k of PL) { const b = BODY[k] || 'Moon', q = A.Equator(b, t, o, true, true), h = A.Horizon(t, o, q.ra, q.dec, 'normal'); out[k] = {alt:h.altitude, az:h.azimuth, el:k === 'sun' ? 0 : A.AngleFromSun(b, t)}; }
  return out;
}
/* почему планету видно или не видно */
const skySeen = (k, S) => { const a = S[k].alt; return a <= 0 ? 'low' : k === 'sun' ? 'lit' : ['uranus','neptune','pluto'].includes(k) ? 'tele' : S[k].el < 12 ? 'nearsun' : k === 'moon' || S.sun.alt < -6 ? 'vis' : 'day'; };
/* точки карты, названные в подписи под выводом */
function whyParse(text, c) {
  const has = w => new RegExp(`(?<![\\p{L}\\p{N}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(text);
  const pts = Object.keys(NAMES).filter(k => c.pts[k] && has(NAMES[k])), hs = c.known ? [...Array(12).keys()].filter(i => has(U.hN(i+1)) || (i === 6 && has(U.desc))).map(i => i+1) : [];
  return {pts, hs, n:text.split(';').length};
}
