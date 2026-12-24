/* сегодня: Луна, день по личной карте, лунный календарь, Меркурий */
const TODAY = {
ru:{nav:'Сегодня', h:'Сегодня', lit:n=>`Освещено ${n}%`, moonIn:(s,t)=>`Луна ${s}${t ? ` до ${t}` : ''}`, then:(s,t)=>`С ${t} Луна ${s}`, prev:'День назад', next:'День вперёд', back:'Вернуться к сегодня',
 ph:`Новолуние|Луны не видно. Время тихо начать новое и загадать, к чему идти.
Растущий серп|Появляется тонкий серп. Делай первые маленькие шаги.
Первая четверть|Видна половина Луны. Время решать и действовать, даже если есть помехи.
Растущая Луна|Луна почти полная. Доделывай и улучшай начатое.
Полнолуние|Луна видна целиком. Чувства ярче, многое становится ясно. Не спорь на усталую голову.
Убывающая Луна|Свет убывает. Делись, благодари, раздавай долги.
Последняя четверть|Снова видна половина. Хорошо отпускать лишнее и наводить порядок.
Убывающий серп|Луна почти исчезла. Отдыхай и ничего не форсируй.`,
 sg:`Люди быстрые и прямые, хочется всего сразу.|начать, позвонить, подвигаться|долгие переговоры
Хочется покоя, вкусной еды и уюта.|покупки, деньги, забота о теле|резкие перемены
Много разговоров, новостей и мелких дел.|встречи, тексты, учёба|дела, где нужна тишина
Чувства ближе к поверхности, тянет домой.|семья, дом, душевный разговор|споры с близкими
Хочется радости, внимания и праздника.|свидание, творчество, отдых|критика и отчёты
Замечаются мелочи и беспорядок.|уборка, здоровье, списки дел|мечты без плана
Хочется согласия и красоты.|свидание, договор, внешний вид|решения в одиночку
Чувства глубокие, всё принимается всерьёз.|важный разговор, расставание с лишним|шутки на больную тему
Хочется простора, движения и смысла.|поездка, учёба, большие планы|скучная бумажная работа
Люди собранны и сдержанны.|работа, цели, обязательства|ждать нежных слов
Хочется свободы и нового.|друзья, необычные идеи, техника|жёсткие рамки
Восприятие тонкое, сил меньше обычного.|отдых, музыка, помощь другим|важные подписи`,
 good:'Хорошо для', later:'Лучше отложить', me:'Как этот день касается тебя', area:'Тема дня', areap:h=>`Луна сейчас проходит твою сферу «${h}». Внимание и настроение будут вокруг неё.`, acts:'По часам', actsp:'Луна по очереди задевает точки твоей карты. Время примерное, действует пару часов до и после.', none:'Точных касаний сегодня нет. День ровный, живи по своему плану.', need:'Введи дату рождения, и здесь появится, как этот день касается именно тебя.', nohour:'Без времени рождения сфера дня не считается.',
 a:{sun:['Больше сил и уверенности. Покажи, что умеешь.','Желания спорят с настроением. Не требуй от себя лишнего.'],moon:['На душе спокойно, легко с близкими.','Настроение скачет. Сначала поешь и отдохни, потом решай.'],mercury:['Слова находятся сами. Пиши и звони.','Легко понять не так. Переспроси, прежде чем отвечать.'],venus:['Приятные часы для любви и красоты.','Хочется больше внимания, чем дают. Скажи об этом прямо.'],mars:['Прилив энергии. Берись за трудное.','Легко вспылить. Выдохни и подвигайся.'],jupiter:['Везёт и хочется щедрости. Проси и предлагай.','Хочется обещать слишком много. Проверь силы.'],saturn:['Хорошо идут серьёзные дела.','Может быть грустно или тяжело. Это пройдёт за несколько часов.'],asc:['Люди тянутся к тебе, легко знакомиться.','Чужие слова задевают сильнее. Не принимай всё на свой счёт.']},
 cal:'Лунный календарь', calp:'Нажми на день, и вкладка покажет его.', pm:'Предыдущий месяц', nm:'Следующий месяц', nw:'Новолуние', fl:'Полнолуние', nwp:h=>`Начни новое в сфере: ${h}.`, flp:h=>`Подведи итог в сфере: ${h}.`,
 merc:'Меркурий', on:(a,b)=>`Сейчас он ретроградный: с ${a} до ${b}. Перепроверяй письма, билеты и договоры, заканчивай старое. Большие покупки и подписи лучше обдумать дважды.`, off:(a,b)=>`Сейчас он идёт прямо, разговоры и бумаги движутся обычным ходом. Следующий ретроградный период: с ${a} до ${b}.`, mercp:'Ретроградный значит, что с Земли кажется, будто планета идёт назад. На самом деле она не разворачивается. По традиции в это время чаще бывают путаница и опоздания.',
 more:'Большие темы года', card:'Карта Таро на сегодня', ai:'Что мне важно сегодня?', honest:'Фаза и положение Луны посчитаны по астрономии. Советы идут от астрологической традиции.', q:'На что мне сегодня обратить внимание?|Подходит ли этот день для важного разговора?|Как лучше провести этот вечер?'},
ro:{nav:'Astăzi', h:'Astăzi', lit:n=>`Luminată ${n}%`, moonIn:(s,t)=>`Luna ${s}${t ? ` până la ${t}` : ''}`, then:(s,t)=>`De la ${t} Luna ${s}`, prev:'O zi înapoi', next:'O zi înainte', back:'Înapoi la astăzi',
 ph:`Lună nouă|Luna nu se vede. E timpul să începi ceva nou în liniște și să alegi o direcție.
Semilună în creștere|Apare o seceră subțire. Fă primii pași mici.
Primul pătrar|Se vede jumătate din Lună. E timpul să decizi și să acționezi, chiar dacă apar piedici.
Lună în creștere|Luna e aproape plină. Termină și îmbunătățește ce ai început.
Lună plină|Luna se vede întreagă. Emoțiile sunt mai vii, multe devin clare. Nu te certa când ești fără putere.
Lună în descreștere|Lumina scade. Împarte, mulțumește, achită datoriile.
Ultimul pătrar|Se vede din nou jumătate. E bine să lași ce e de prisos și să faci ordine.
Semilună în descreștere|Luna aproape a dispărut. Odihnește-te și nu forța nimic.`,
 sg:`Oamenii sunt rapizi și direcți, vor totul imediat.|începuturi, telefoane, mișcare|negocieri lungi
E nevoie de liniște, mâncare bună și confort.|cumpărături, bani, grija pentru corp|schimbări bruște
Multe discuții, noutăți și treburi mici.|întâlniri, texte, învățare|lucruri care cer liniște
Emoțiile sunt mai aproape, casa te cheamă.|familie, casă, o discuție sinceră|certuri cu cei apropiați
E nevoie de bucurie, atenție și sărbătoare.|întâlnire romantică, creație, distracție|critici și rapoarte
Se observă detaliile și dezordinea.|curățenie, sănătate, liste|visuri fără plan
E nevoie de înțelegere și frumusețe.|întâlnire romantică, acorduri, aspect|decizii luate de unul singur
Emoțiile sunt adânci, totul pare serios.|o discuție importantă, renunțarea la ce e de prisos|glume pe teme dureroase
E nevoie de spațiu, mișcare și sens.|călătorie, învățare, planuri mari|hârtii plictisitoare
Oamenii sunt concentrați și reținuți.|muncă, obiective, angajamente|așteptarea vorbelor tandre
E nevoie de libertate și noutate.|prieteni, idei neobișnuite, tehnică|reguli rigide
Percepția e fină, puterea e mai mică.|odihnă, muzică, ajutor pentru alții|semnături importante`,
 good:'Bun pentru', later:'Mai bine amâni', me:'Cum te atinge această zi', area:'Tema zilei', areap:h=>`Luna trece acum prin domeniul tău „${h}”. Atenția și starea ta se vor învârti în jurul lui.`, acts:'Pe ore', actsp:'Luna atinge pe rând punctele hărții tale. Ora e aproximativă, efectul ține câteva ore înainte și după.', none:'Astăzi nu sunt atingeri exacte. E o zi liniștită, urmează-ți planul.', need:'Introdu data nașterii și aici va apărea cum te atinge această zi.', nohour:'Fără ora nașterii nu se poate calcula domeniul zilei.',
 a:{sun:['Mai multă putere și încredere. Arată ce știi.','Dorințele se ceartă cu starea ta. Nu îți cere prea mult.'],moon:['E liniște în suflet, e ușor cu cei apropiați.','Starea se schimbă des. Mai întâi mănâncă și odihnește-te, apoi decide.'],mercury:['Cuvintele vin singure. Scrie și sună.','E ușor să înțelegi greșit. Întreabă înainte să răspunzi.'],venus:['Ore plăcute pentru iubire și frumusețe.','Vrei mai multă atenție decât primești. Spune-o direct.'],mars:['Un val de energie. Apucă-te de ce e greu.','E ușor să te aprinzi. Respiră și mișcă-te.'],jupiter:['Ai noroc și generozitate. Cere și oferă.','Vrei să promiți prea mult. Verifică-ți puterile.'],saturn:['Lucrurile serioase merg bine.','Poate fi trist sau greu. Trece în câteva ore.'],asc:['Oamenii vin spre tine, e ușor să cunoști pe cineva.','Vorbele altora te ating mai tare. Nu lua totul personal.']},
 cal:'Calendar lunar', calp:'Apasă pe o zi și pagina ți-o arată.', pm:'Luna precedentă', nm:'Luna următoare', nw:'Lună nouă', fl:'Lună plină', nwp:h=>`Începe ceva nou în domeniul: ${h}.`, flp:h=>`Trage concluzii în domeniul: ${h}.`,
 merc:'Mercur', on:(a,b)=>`Acum este retrograd: de la ${a} până la ${b}. Verifică de două ori mesajele, biletele și contractele, termină ce e vechi. Gândește-te bine înainte de cumpărături mari și semnături.`, off:(a,b)=>`Acum merge direct, discuțiile și hârtiile au ritmul obișnuit. Următoarea perioadă retrogradă: de la ${a} până la ${b}.`, mercp:'Retrograd înseamnă că, văzută de pe Pământ, planeta pare că merge înapoi. De fapt nu se întoarce. Tradiția spune că atunci apar mai des confuzii și întârzieri.',
 more:'Temele mari ale anului', card:'Cartea de Tarot a zilei', ai:'Ce e important pentru mine astăzi?', honest:'Faza și poziția Lunii sunt calculate astronomic. Sfaturile vin din tradiția astrologică.', q:'Ce merită atenția mea astăzi?|E bună ziua aceasta pentru o discuție importantă?|Cum e mai bine să petrec seara?'},
en:{nav:'Today', h:'Today', lit:n=>`${n}% lit`, moonIn:(s,t)=>`The Moon is ${s}${t ? ` until ${t}` : ''}`, then:(s,t)=>`From ${t} the Moon is ${s}`, prev:'A day back', next:'A day forward', back:'Back to today',
 ph:`New Moon|The Moon cannot be seen. A quiet time to begin something and choose where to go.
Waxing crescent|A thin crescent appears. Take the first small steps.
First quarter|Half of the Moon is visible. Time to decide and act, even with obstacles.
Waxing Moon|The Moon is almost full. Finish and improve what you began.
Full Moon|The whole Moon is visible. Feelings are brighter and much becomes clear. Do not argue when tired.
Waning Moon|The light is fading. Share, give thanks, settle debts.
Last quarter|Half is visible again. Good for letting go and putting things in order.
Waning crescent|The Moon has almost gone. Rest and force nothing.`,
 sg:`People are quick and direct and want everything now.|starting, calling, moving|long negotiations
There is a wish for calm, good food and comfort.|shopping, money, body care|sudden changes
Lots of talk, news and small tasks.|meetings, writing, learning|work that needs silence
Feelings are close to the surface, home calls.|family, home, a heartfelt talk|arguments with loved ones
There is a wish for joy, attention and celebration.|a date, creativity, fun|criticism and reports
Details and mess stand out.|cleaning, health, to-do lists|dreams without a plan
There is a wish for agreement and beauty.|a date, an agreement, your looks|deciding alone
Feelings run deep, everything is taken seriously.|an important talk, letting go|jokes about sore subjects
There is a wish for space, movement and meaning.|a trip, learning, big plans|dull paperwork
People are focused and reserved.|work, goals, commitments|waiting for tender words
There is a wish for freedom and something new.|friends, unusual ideas, technology|rigid limits
Perception is subtle, energy is lower than usual.|rest, music, helping others|important signatures`,
 good:'Good for', later:'Better to postpone', me:'How this day touches you', area:'Theme of the day', areap:h=>`The Moon is now passing through your area “${h}”. Your attention and mood will circle around it.`, acts:'Hour by hour', actsp:'The Moon touches the points of your chart one by one. Times are approximate and work for a couple of hours before and after.', none:'No exact touches today. An even day, follow your own plan.', need:'Enter a birth date and this place will show how the day touches you.', nohour:'Without a birth time the area of the day cannot be calculated.',
 a:{sun:['More strength and confidence. Show what you can do.','Wishes argue with mood. Do not demand too much of yourself.'],moon:['Calm inside, easy with loved ones.','Your mood jumps. Eat and rest first, then decide.'],mercury:['Words come by themselves. Write and call.','Easy to misunderstand. Ask again before you answer.'],venus:['Pleasant hours for love and beauty.','You want more attention than you get. Say so directly.'],mars:['A rush of energy. Take on something hard.','Easy to flare up. Breathe out and move.'],jupiter:['Luck and generosity. Ask and offer.','You want to promise too much. Check your strength.'],saturn:['Serious work goes well.','It may feel sad or heavy. It passes in a few hours.'],asc:['People are drawn to you, meeting someone is easy.','Other people’s words sting more. Do not take it all personally.']},
 cal:'Moon calendar', calp:'Tap a day and this page will show it.', pm:'Previous month', nm:'Next month', nw:'New Moon', fl:'Full Moon', nwp:h=>`Begin something new in: ${h}.`, flp:h=>`Sum things up in: ${h}.`,
 merc:'Mercury', on:(a,b)=>`It is retrograde now: from ${a} to ${b}. Double-check messages, tickets and contracts, finish old things. Think twice about big purchases and signatures.`, off:(a,b)=>`It is moving forward now, talks and paperwork go at their usual pace. The next retrograde period: from ${a} to ${b}.`, mercp:'Retrograde means that from Earth the planet seems to go backwards. It does not really turn around. By tradition there are more mix-ups and delays at this time.',
 more:'Big themes of the year', card:'Tarot card for today', ai:'What matters for me today?', honest:'The phase and position of the Moon are calculated by astronomy. The advice comes from astrological tradition.', q:'What should I pay attention to today?|Is this a good day for an important talk?|How is this evening best spent?'}};
for (const l in TODAY) { const S = TODAY[l]; S.ph = lines(S.ph); S.sg = lines(S.sg); PACKS[l].U.nav.today = S.nav; CHAT[l].q.today = S.q; }

const HOUR = 36e5, moonLon = d => lonOf('moon', A.MakeTime(d)), moonAngle = d => A.MoonPhase(A.MakeTime(d));
/* когда Луна дойдёт до точки зодиака, начиная с d */
function moonReach(target, d) { let t = +d, left = norm(target-moonLon(d)); t += left/13.18*24*HOUR; for (let i = 0; i < 6; i++) t += (((target-moonLon(new Date(t))+540)%360)-180)/13.18*24*HOUR; return new Date(t); }
/* номер фазы: главные четыре попадают на свой день, остальное между ними */
function phaseOf(d0, d1) { const a = moonAngle(d0), w = norm(moonAngle(d1)-a); for (let q = 0; q < 4; q++) if (norm(q*90-a) < w) return q*2; return Math.floor(a/90)*2+1; }
function moonSvg(a, r, cls = '') { const wax = a <= 180, x = wax ? a : 360-a, k = Math.cos(x*D2R), rx = (r*Math.abs(k)).toFixed(2), d = `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${k > 0 ? 0 : 1} 0 ${-r}Z`, big = r > 50, seas = [[-34,-38,24],[8,-52,13],[34,-22,17],[-46,12,15],[-8,4,20],[30,28,23],[-22,50,14],[62,8,9],[6,74,8],[-66,-14,8]], spots = f => seas.map(([a, b, c]) => `<circle cx="${a}" cy="${b}" r="${c}" fill="${f}"/>`).join(''); return `<svg class="mn ${cls}" viewBox="${-r-1} ${-r-1} ${2*r+2} ${2*r+2}" aria-hidden="true"><circle r="${r}" fill="#5a0620"/>${big ? `<g opacity=".5">${spots('#4a0519')}</g><clipPath id="mlit"><path ${wax ? '' : 'transform="scale(-1 1)"'} d="${d}"/></clipPath>` : ''}<path ${wax ? '' : 'transform="scale(-1 1)"'} d="${d}" fill="#fff0e6"/>${big ? `<g clip-path="url(#mlit)">${spots('#f6cdc6')}</g>` : ''}</svg>`; }
/* касания Луны к точкам карты за сутки */
function moonTouches(c, d0, d1) {
  const a = moonLon(d0), w = norm(moonLon(d1)-a), out = [], keys = ['sun','mercury','venus','mars','jupiter','saturn',...(c.known ? ['moon','asc'] : [])];
  for (const k of keys) for (const [s, g] of [['conj',0],['sext',60],['sext',300],['sq',90],['sq',270],['tri',120],['tri',240],['opp',180]]) { const t = norm(c.pts[k].lon+g); if (norm(t-a) < w) out.push({k, asp:s, at:moonReach(t, d0), hard:s === 'sq' || s === 'opp' || (s === 'conj' && (k === 'mars' || k === 'saturn'))}); }
  return out.sort((x, y) => x.at-y.at);
}
/* ретроградный Меркурий: текущий или ближайший период */
function mercuryRetro(now) {
  const v = d => ((lonOf('mercury', A.MakeTime(new Date(d+6*HOUR)))-lonOf('mercury', A.MakeTime(new Date(d-6*HOUR)))+540)%360)-180, D = 24*HOUR;
  const edge = (a, b) => { const s = v(a) < 0; for (let i = 0; i < 12; i++) { const m = (a+b)/2; if (v(m) < 0 === s) a = m; else b = m; } return new Date(b); };
  let t = +now; if (v(t) < 0) { let a = t, b = t; while (v(a) < 0) a -= D; while (v(b) < 0) b += D; return {on:true, from:edge(a, a+D), to:edge(b-D, b)}; }
  while (v(t) >= 0) t += D; const from = edge(t-D, t); while (v(t) < 0) t += D; return {on:false, from, to:edge(t-D, t)};
}
/* новолуния и полнолуния между датами */
function moonEvents(d0, d1) { const out = []; for (const q of [0, 180]) { let t = A.SearchMoonPhase(q, A.MakeTime(d0), 40); while (t && t.date < d1) { out.push({q, at:t.date, lon:moonLon(t.date)}); t = A.SearchMoonPhase(q, t.AddDays(5), 40); } } return out.sort((a, b) => a.at-b.at); }
