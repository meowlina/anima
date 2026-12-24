// Совместимость: связи между двумя картами и тексты на трёх языках. {a}: владелец первой планеты, {b}: второй.
const SYN_CAT = {'sun-sun':'S','sun-moon':'AES','sun-mercury':'T','sun-venus':'AE','sun-mars':'A','sun-jupiter':'S','sun-saturn':'S','sun-uranus':'A','sun-neptune':'E','sun-pluto':'A','moon-moon':'E','moon-mercury':'ET','moon-venus':'AE','moon-mars':'A','moon-jupiter':'E','moon-saturn':'ES','moon-uranus':'E','moon-neptune':'E','moon-pluto':'AE','mercury-mercury':'T','mercury-venus':'T','mercury-mars':'T','mercury-jupiter':'T','mercury-saturn':'TS','mercury-uranus':'T','mercury-neptune':'T','mercury-pluto':'T','venus-venus':'AE','venus-mars':'A','venus-jupiter':'ES','venus-saturn':'S','venus-uranus':'A','venus-neptune':'AE','venus-pluto':'A','mars-mars':'A','mars-jupiter':'S','mars-saturn':'S','mars-uranus':'A','mars-neptune':'A','mars-pluto':'A','sun-asc':'AS','moon-asc':'E','mercury-asc':'T','venus-asc':'A','mars-asc':'A','saturn-asc':'S'};
const SYN_HARD = {mars:1.2, saturn:1.2, pluto:1.2, uranus:1, neptune:.8};
function synastry(A1, B1) {
  const ks = [...PL,'asc'], out = [];
  for (const a of ks) for (const b of ks) {
    if (!A1.pts[a] || !B1.pts[b]) continue; const fwd = ks.indexOf(a) <= ks.indexOf(b), key = fwd ? a+'-'+b : b+'-'+a; if (!SYN_CAT[key]) continue;
    const d0 = Math.abs(A1.pts[a].lon-B1.pts[b].lon), d = d0 > 180 ? 360-d0 : d0;
    for (const x of ASPECTS) { const max = orbFor(a, b, x.k)*(x.k === 'sext' ? 1 : .85), orb = Math.abs(d-x.a); if (orb > max) continue;
      const tense = x.k === 'sq' || x.k === 'opp' || (x.k === 'conj' && [a,b].some(k => ['saturn','pluto','neptune'].includes(k)));
      out.push({a, b, k:x.k, orb, key, fwd, tense, w:(1-orb/max)*(x.k === 'sext' ? .7 : 1)*(['sun','moon','venus','mars','asc'].filter(k => k === a || k === b).length*.25+.75)}); }
  }
  return out.sort((x, y) => y.w-x.w);
}
const SYN_KEYS = ['A','E','T','S','F'];
const synRaw = asp => SYN_KEYS.map(c => asp.reduce((s, x) => s + (c === 'F' ? (x.tense ? x.w*Math.max(.6, SYN_HARD[x.a]||0, SYN_HARD[x.b]||0) : 0) : SYN_CAT[x.key].includes(c) ? x.w*(x.tense ? (c === 'A' ? .8 : -.6) : 1) : 0), 0));
// SYN_Q: границы 5, 10 … 95% по случайным парам, отдельно со временем рождения и без него
const SYN_Q = [[[1.97,2.46,2.81,3.09,3.32,3.52,3.73,3.93,4.13,4.32,4.52,4.71,4.93,5.14,5.39,5.68,6.02,6.44,7.15],[-1.28,-0.82,-0.51,-0.27,-0.07,0.11,0.29,0.46,0.64,0.8,0.96,1.12,1.31,1.49,1.7,1.92,2.2,2.55,3.16],[-0.84,-0.56,-0.37,-0.22,-0.09,0.02,0.12,0.24,0.35,0.47,0.58,0.69,0.83,0.96,1.12,1.27,1.46,1.72,2.12],[-1.16,-0.83,-0.59,-0.39,-0.23,-0.09,0.04,0.18,0.31,0.44,0.58,0.74,0.91,1.06,1.24,1.44,1.67,2,2.44],[1.94,2.41,2.78,3.05,3.34,3.56,3.79,4.02,4.23,4.4,4.6,4.82,5.06,5.32,5.59,5.9,6.32,6.8,7.51]],[[1.48,1.89,2.19,2.43,2.66,2.85,3.03,3.2,3.38,3.55,3.74,3.91,4.1,4.29,4.53,4.81,5.12,5.49,6.07],[-1.24,-0.84,-0.58,-0.34,-0.14,0.03,0.2,0.36,0.51,0.66,0.82,0.98,1.16,1.34,1.55,1.78,2.04,2.37,2.93],[-0.81,-0.54,-0.37,-0.23,-0.11,-0.01,0.07,0.17,0.28,0.38,0.49,0.59,0.7,0.82,0.95,1.1,1.29,1.51,1.88],[-1.05,-0.76,-0.54,-0.38,-0.23,-0.1,0,0.12,0.26,0.37,0.49,0.61,0.74,0.89,1.06,1.25,1.47,1.71,2.1],[1.55,1.98,2.32,2.61,2.85,3.09,3.3,3.5,3.69,3.9,4.1,4.32,4.54,4.78,5.04,5.3,5.67,6.09,6.78]]];
const synScale = (asp, timed) => synRaw(asp).map((v, i) => { const q = SYN_Q[timed?0:1][i]; let n = 0; while (n < q.length && v > q[n]) n++; return Math.min(97, Math.max(3, n*5)); });
const synMap = s => Object.fromEntries(s.trim().split('\n').map(l => { const [k,h,t] = l.split('|'); return [k,{h,t}]; }));
const SYN = {
ru:{nav:'Вместе', h:'Вместе', p:'Выбери двух людей. Карта покажет, что вас тянет друг к другу, где трение и как разговаривать.', one:'Первый человек', two:'Второй человек', add:'Добавить человека', need:'Нужны двое', needp:'Добавь ещё одного человека с датой рождения, и здесь появится ваша совместимость.',
 love:'Пара', kin:'Друзья или родные', minor:'Кому-то из вас нет 18, поэтому раздел показывает дружбу и родство, без романтики.', scales:['Притяжение','Душевная близость','Разговор','Прочность','Трение'], than:n=>`сильнее, чем у ${n}% случайных пар`, sc:'Шкалы сравнивают вас с тысячами случайных пар. Это не оценка отношений: много трения бывает и у счастливых пар, а решают поступки.',
 good:'Что соединяет', bad:'Где трение', none:'Точных связей такого рода здесь мало.', tips:'Как вам лучше общаться', man:n=>`Инструкция: ${n}`, calm:'Чтобы успокоиться, помогает', talk:'Как говорить', fight:'Как проходит ссора', warm:'Как чувствует любовь', notime:'Без времени рождения Луна может отличаться до 7°, а Асцендента нет, поэтому вывод мягче.', ai:'Разобрать нас глубже', wheel:'Кремовые планеты: {a}. Розовые: {b}.', p1:'Первый', p2:'Второй',
 txt: synMap(`
sun-sun|Вы легко узнаёте себя друг в друге и хотите похожего.|Два солнца в одной комнате: у каждого свой способ быть главным.
sun-moon|{a} даёт направление, {b} даёт тепло. Одна из самых родных связей.|{a} идёт к цели, а {b} в это время ждёт внимания к чувствам.
sun-mercury|{b} находит слова для того, чем живёт {a}.|{b} объясняет и поправляет, а {a} слышит в этом критику.
sun-venus|{b} искренне любуется тем, какой человек {a}.|Симпатия есть, но вкусы и привычки спорят.
sun-mars|{b} заводит и подталкивает, рядом {a} действует смелее.|Соревнование вспыхивает из-за мелочей: {b} давит, {a} не уступает.
sun-jupiter|{b} верит в то, что делает {a}, и от этого всё растёт.|Вместе легко пообещать больше, чем получится.
sun-saturn|{b} даёт опору и порядок, {a} приносит в это жизнь.|{a} чувствует экзамен, {b} чувствует груз ответственности.
sun-uranus|{b} будит в другом смелость быть собой.|{b} то рядом, то исчезает, и {a} теряет почву.
sun-neptune|{b} тонко чувствует, о чём мечтает {a}.|Кто-то из вас видит образ, а не человека.
sun-pluto|{b} видит глубину и помогает измениться.|Борьба за влияние: {b} хочет знать всё, {a} защищается.
moon-moon|Настроение совпадает без слов, быт складывается сам.|Одному нужно поговорить, другому помолчать, и именно в одно время.
moon-mercury|{b} умеет назвать то, что чувствует {a}.|{b} разбирает по полочкам, когда {a} просто хочет сочувствия.
moon-venus|Нежность, забота и уют даются без усилий.|Нежность есть, но показываете вы её по-разному.
moon-mars|{b} защищает, и рядом с этой силой {a} оживает.|Резкость {b} не замечает, а {a} помнит неделями.
moon-jupiter|{b} поднимает настроение, рядом {a} легче дышит.|Чувства раздуваются: и радость, и обида больше причины.
moon-saturn|{b} даёт надёжность, на которую {a} может опереться.|{a} ждёт тепла, а {b} даёт совет или молчит.
moon-uranus|Рядом свежо: {b} освобождает от старых привычек.|{b} меняет планы, а {a} от этого тревожится.
moon-neptune|Почти телепатия: {b} чувствует, когда {a} грустит.|Недосказанность: {a} додумывает, {b} уходит от ответа.
moon-pluto|Доверие, при котором можно рассказать самое трудное.|Чувства захватывают: ревность, проверки, страх потери.
mercury-mercury|Вы думаете на одном языке, разговор не кончается.|Одни и те же слова вы понимаете по-разному.
mercury-venus|{b} сглаживает углы, говорить друг с другом приятно.|{b} обходит неприятную тему, а {a} хочет ясности.
mercury-mars|Идеи сразу превращаются в дело.|Спор разгорается за минуту: {b} отвечает раньше, чем {a} закончит.
mercury-jupiter|Вместе интересно учиться и строить планы.|Планы огромные, детали теряются.
mercury-saturn|{b} помогает довести мысль до результата.|{a} делится идеей, {b} сразу находит, что не так.
mercury-uranus|Разговоры искрят, вы удивляете друг друга.|Темы скачут, договорённости забываются.
mercury-neptune|Вы понимаете намёки, музыку, образы.|Важное остаётся неясным, лучше записывать договорённости.
mercury-pluto|Разговоры доходят до самой сути.|{b} допрашивает, {a} закрывается.
venus-venus|Похожий вкус и похожее представление о любви.|Подарки, деньги и отдых каждый понимает по-своему.
venus-mars|Сильное взаимное притяжение: {b} делает шаг, {a} отвечает.|Тянет и злит одновременно: темп у вас разный.
venus-jupiter|Щедрость и праздник, вам хорошо вместе.|Легко перебрать с тратами и ожиданиями.
venus-saturn|Верность, которая крепнет с годами.|{a} ждёт ласки, {b} боится показать чувства.
venus-uranus|Искра с первого взгляда, вместе не скучно.|То вспышка, то пауза: {b} бережёт свободу.
venus-neptune|Романтика, музыка, ощущение сказки.|Розовые очки: разочарование приходит, когда виден настоящий человек.
venus-pluto|Чувство глубокое и меняет обоих.|Магнит и ревность в одном флаконе.
mars-mars|Вы действуете в одном ритме, вместе легко сдвинуть гору.|Оба давят на газ, и никто не хочет уступать дорогу.
mars-jupiter|{b} верит в успех, {a} делает. Отличная команда.|Азарт сильнее расчёта, риск удваивается.
mars-saturn|{a} даёт силу, {b} даёт план.|{a} жмёт на газ, {b} на тормоз.
mars-uranus|Рядом хочется пробовать новое.|Вспышки и резкие решения, хлопанье дверью.
mars-neptune|{b} вдохновляет, {a} воплощает.|{a} действует прямо, {b} уклоняется, и злость копится.
mars-pluto|Огромная общая сила, если цель одна.|Борьба до победы. Правила ссоры нужны заранее.
sun-asc|{a} сразу располагает к себе, рядом хочется быть.|Первое впечатление спорит с тем, что внутри.
moon-asc|{a} по-домашнему заботится, с первых дней уютно.|{a} принимает поведение другого слишком близко к сердцу.
mercury-asc|Знакомство началось с разговора, он и держит вас.|{a} комментирует то, о чём не просили.
venus-asc|{a} видит красоту в другом и говорит об этом.|Комплименты есть, а совпадения в стиле жизни меньше.
mars-asc|{a} действует на другого как искра.|{a} невольно торопит и задевает.
saturn-asc|{a} надёжно стоит рядом.|Под взглядом, который кажется строгим, трудно расслабиться.`),
 tip:{sun:'Хвалите друг друга вслух. Спор «кто главный» решайте по областям: у каждого своя.',moon:'Спроси: «Тебе нужен совет или просто побыть рядом и выслушать?» Это снимает половину обид.',mercury:'Повторяйте своими словами, что услышали, прежде чем отвечать.',venus:'Расскажите друг другу, какие три поступка вы считаете любовью. Списки будут разными.',mars:'Договоритесь о стоп-слове: пауза двадцать минут, потом обязательно вернуться к разговору.',saturn:'Критику замените просьбой: что сделать, когда и зачем.',uranus:'Планируйте свободное время каждого так же, как общее.',neptune:'Не додумывайте. Важные договорённости записывайте.',pluto:'Никаких проверок и чтения чужих переписок. Страх назовите прямо.',jupiter:'Перед большим обещанием берите ночь на раздумье.',asc:'Говорите о поступке, а не о характере.'},
 moon:['движение и честное «я злюсь»','еда, тишина и объятие','разговор, даже ни о чём','дом и ощущение «ты мне важен»','внимание и искренняя похвала','порядок и помощь в конкретном деле','мягкий тон и красивое место','уединение и доверие без расспросов','смех, дорога и новая перспектива','ясный план и время в тишине','пространство и разговор без давления','сон, музыка и мягкость'],
 merc:['Коротко и сразу к сути. Долгие вступления раздражают.','С примерами, цифрами и временем подумать.','Обсуждать варианты вслух, шутить, не требовать решения сразу.','Сначала тон, потом слова. Мягкость слышна раньше смысла.'],
 mars:['Вспыхивает быстро и быстро остывает. Дай выдохнуть и не добивай аргументами.','Долго терпит, потом стоит на своём. Поднимай тему раньше, чем накопится.','Спорит словами и ловит на неточностях. Держись одной темы.','Уходит в обиду или молчание. Спроси прямо, что ранило.'],
 ven:['Через восхищение, инициативу и яркие жесты.','Через надёжность, прикосновение и дела.','Через разговоры, внимание и свободу.','Через нежность, заботу и эмоциональную честность.']},
en:{nav:'Together', h:'Together', p:'Choose two people. The charts show what draws you to each other, where the friction is and how to talk.', one:'First person', two:'Second person', add:'Add a person', need:'It takes two', needp:'Add one more person with a date of birth and your compatibility will appear here.',
 love:'Couple', kin:'Friends or family', minor:'One of you is under 18, so this section shows friendship and family, without romance.', scales:['Attraction','Emotional closeness','Conversation','Staying power','Friction'], than:n=>`stronger than in ${n}% of random pairs`, sc:'The scales compare you with thousands of random pairs. They do not grade the relationship: happy couples can have a lot of friction, and actions decide.',
 good:'What connects you', bad:'Where the friction is', none:'There are few exact links of this kind here.', tips:'How to talk to each other', man:n=>`Manual: ${n}`, calm:'What helps to calm down', talk:'How to talk', fight:'How a quarrel goes', warm:'How love is felt', notime:'Without a birth time the Moon may be off by up to 7° and there is no Ascendant, so read this more loosely.', ai:'Read us more deeply', wheel:'Cream planets: {a}. Pink planets: {b}.', p1:'First', p2:'Second',
 txt: synMap(`
sun-sun|You easily recognise yourselves in each other and want similar things.|Two suns in one room: each has their own way of being in charge.
sun-moon|{a} gives direction, {b} gives warmth. One of the closest links there is.|{a} heads for the goal while {b} waits for feelings to be noticed.
sun-mercury|{b} finds words for what {a} lives by.|{b} explains and corrects, and {a} hears criticism.
sun-venus|{b} sincerely admires who {a} is.|There is affection, but tastes and habits argue.
sun-mars|{b} sparks and pushes, and {a} acts more boldly.|Competition flares over small things: {b} pushes, {a} won't yield.
sun-jupiter|{b} believes in what {a} does, and everything grows from that.|Together it is easy to promise more than you can do.
sun-saturn|{b} gives support and order, {a} brings life into it.|{a} feels examined, {b} feels the weight of responsibility.
sun-uranus|{b} wakes the courage to be yourself.|{b} is here, then gone, and {a} loses footing.
sun-neptune|{b} finely senses what {a} dreams about.|One of you sees an image rather than a person.
sun-pluto|{b} sees the depth and helps change happen.|A struggle for influence: {b} wants to know everything, {a} defends.
moon-moon|Moods match without words, and daily life falls into place.|One needs to talk and the other needs silence, at exactly the same time.
moon-mercury|{b} can name what {a} feels.|{b} analyses when {a} just wants sympathy.
moon-venus|Tenderness, care and comfort come without effort.|The tenderness is there, but you show it differently.
moon-mars|{b} protects, and {a} comes alive next to that strength.|{b} doesn't notice being sharp, and {a} remembers for weeks.
moon-jupiter|{b} lifts the mood, and {a} breathes more easily.|Feelings swell: joy and hurt both outgrow their cause.
moon-saturn|{b} gives a reliability {a} can lean on.|{a} waits for warmth, and {b} gives advice or silence.
moon-uranus|It feels fresh: {b} frees the other from old habits.|{b} changes plans, and that makes {a} anxious.
moon-neptune|Almost telepathy: {b} senses when {a} is sad.|Things left unsaid: {a} imagines, {b} avoids the answer.
moon-pluto|The kind of trust where the hardest things can be told.|Feelings take over: jealousy, tests, fear of loss.
mercury-mercury|You think in the same language, and the talk never ends.|You understand the same words differently.
mercury-venus|{b} smooths the edges, and talking is a pleasure.|{b} avoids the unpleasant topic, and {a} wants clarity.
mercury-mars|Ideas turn into action at once.|An argument flares in a minute: {b} answers before {a} finishes.
mercury-jupiter|It is interesting to learn and plan together.|The plans are huge and the details get lost.
mercury-saturn|{b} helps bring a thought to a result.|{a} shares an idea, {b} finds what is wrong with it at once.
mercury-uranus|Conversations sparkle, and you surprise each other.|Topics jump and agreements are forgotten.
mercury-neptune|You understand hints, music and images.|Important things stay unclear. Better to write agreements down.
mercury-pluto|Conversations reach the very core.|{b} interrogates, {a} shuts down.
venus-venus|Similar taste and a similar idea of love.|Gifts, money and rest mean different things to each of you.
venus-mars|Strong mutual attraction: {b} makes a move, {a} responds.|It attracts and irritates at once: your pace differs.
venus-jupiter|Generosity and celebration; you feel good together.|Easy to overdo spending and expectations.
venus-saturn|Loyalty that grows stronger over the years.|{a} waits for affection, {b} is afraid to show feelings.
venus-uranus|A spark at first sight, never boring.|Now a flash, now a pause: {b} guards freedom.
venus-neptune|Romance, music, the feeling of a fairy tale.|Rose-tinted glasses: disappointment comes when the real person appears.
venus-pluto|The feeling is deep and changes both of you.|A magnet and jealousy in one.
mars-mars|You move in one rhythm and can shift a mountain together.|Both hit the gas and neither wants to give way.
mars-jupiter|{b} believes in success, {a} does it. A great team.|Excitement beats calculation, and the risk doubles.
mars-saturn|{a} gives strength, {b} gives a plan.|{a} hits the gas, {b} hits the brake.
mars-uranus|Being together makes you want to try new things.|Outbursts, abrupt decisions, slammed doors.
mars-neptune|{b} inspires, {a} makes it real.|{a} acts directly, {b} evades, and anger builds up.
mars-pluto|Huge shared power if the goal is the same.|A fight until victory. Agree on rules for quarrels in advance.
sun-asc|{a} is likeable at once; it feels good to be near.|The first impression argues with what is inside.
moon-asc|{a} cares in a homely way; it felt cosy from the first days.|{a} takes the other's behaviour too much to heart.
mercury-asc|It began with a conversation, and conversation holds you together.|{a} comments on things nobody asked about.
venus-asc|{a} sees the beauty in the other and says so.|There are compliments, but lifestyles match less.
mars-asc|{a} acts on the other like a spark.|{a} rushes and touches nerves without meaning to.
saturn-asc|{a} stands by the other reliably.|It is hard to relax under a gaze that seems strict.`),
 tip:{sun:'Praise each other aloud. Settle "who is in charge" by areas: each has their own.',moon:'Ask: "Do you need advice, or do you want me to just listen?" It removes half of the hurt.',mercury:'Repeat in your own words what you heard before you answer.',venus:'Tell each other which three actions you count as love. The lists will differ.',mars:'Agree on a stop word: a twenty-minute pause, and then always come back to the talk.',saturn:'Replace criticism with a request: what to do, when and why.',uranus:'Plan free time for each of you as carefully as shared time.',neptune:'Don\'t guess. Write important agreements down.',pluto:'No tests and no reading each other\'s messages. Name the fear directly.',jupiter:'Sleep on it before a big promise.',asc:'Talk about the action, not about character.'},
 moon:['movement and an honest "I am angry"','food, quiet and a hug','a conversation, even about nothing','home and the feeling "you matter to me"','attention and sincere praise','order and help with something specific','a soft tone and a beautiful place','privacy and trust without questioning','laughter, the road and a new perspective','a clear plan and quiet time','space and a talk without pressure','sleep, music and gentleness'],
 merc:['Briefly and straight to the point. Long introductions irritate.','With examples, numbers and time to think.','Discuss options aloud, joke, don\'t demand a decision at once.','Tone first, words second. Gentleness is heard before meaning.'],
 mars:['Flares up fast and cools down fast. Allow time to breathe out and don\'t pile on arguments.','Puts up with a lot, then stands firm. Raise the topic before it builds up.','Fights with words and catches inaccuracies. Stick to one topic.','Withdraws into hurt or silence. Ask directly what hurt.'],
 ven:['Through admiration, initiative and bold gestures.','Through reliability, touch and deeds.','Through conversation, attention and freedom.','Through tenderness, care and emotional honesty.']},
ro:{nav:'Împreună', h:'Împreună', p:'Alege doi oameni. Hărțile arată ce vă atrage unul spre altul, unde apare fricțiunea și cum să vorbiți.', one:'Prima persoană', two:'A doua persoană', add:'Adaugă o persoană', need:'E nevoie de doi', needp:'Adaugă încă o persoană cu data nașterii, și aici va apărea compatibilitatea voastră.',
 love:'Cuplu', kin:'Prieteni sau rude', minor:'Unul dintre voi nu are 18 ani, așa că secțiunea arată prietenia și rudenia, fără romantism.', scales:['Atracție','Apropiere sufletească','Conversație','Trăinicie','Fricțiune'], than:n=>`mai puternic decât la ${n}% din perechile întâmplătoare`, sc:'Scalele vă compară cu mii de perechi întâmplătoare. Nu sunt o notă pentru relație: și cuplurile fericite pot avea multă fricțiune, iar faptele decid.',
 good:'Ce vă leagă', bad:'Unde apare fricțiunea', none:'Aici sunt puține legături exacte de acest fel.', tips:'Cum să vorbiți mai bine', man:n=>`Instrucțiuni: ${n}`, calm:'Ce ajută la liniștire', talk:'Cum se vorbește', fight:'Cum decurge o ceartă', warm:'Cum se simte iubirea', notime:'Fără ora nașterii Luna poate diferi cu până la 7°, iar Ascendentul lipsește, așa că rezultatul e mai puțin sigur.', ai:'Analizează-ne mai adânc', wheel:'Planetele crem: {a}. Cele roz: {b}.', p1:'Prima persoană', p2:'A doua persoană',
 txt: synMap(`
sun-sun|Vă recunoașteți ușor unul în altul și vreți lucruri asemănătoare.|Doi sori într-o cameră: fiecare are felul lui de a conduce.
sun-moon|{a} dă direcție, {b} dă căldură. Una dintre cele mai apropiate legături.|{a} merge spre țintă, iar {b} așteaptă atenție pentru sentimente.
sun-mercury|{b} găsește cuvinte pentru lucrurile cu care trăiește {a}.|{b} explică și corectează, iar {a} aude o critică.
sun-venus|{b} admiră sincer felul de a fi al celuilalt.|Există simpatie, dar gusturile și obiceiurile se ceartă.
sun-mars|{b} aprinde și împinge, iar {a} acționează cu mai mult curaj.|Competiția izbucnește din nimicuri: {b} apasă, {a} nu cedează.
sun-jupiter|{b} crede în ce face {a}, și de aici crește totul.|Împreună promiteți ușor mai mult decât puteți.
sun-saturn|{b} dă sprijin și ordine, {a} aduce viață.|{a} se simte ca la examen, {b} simte povara responsabilității.
sun-uranus|{b} trezește curajul de a fi tu.|{b} e aici, apoi dispare, iar {a} pierde terenul de sub picioare.
sun-neptune|{b} simte fin la ce visează {a}.|Unul dintre voi vede o imagine, nu un om.
sun-pluto|{b} vede profunzimea și ajută la schimbare.|Luptă pentru influență: {b} vrea să știe tot, {a} se apără.
moon-moon|Dispozițiile se potrivesc fără cuvinte, viața de zi cu zi se așază.|Unul vrea să vorbească, celălalt să tacă, exact în același timp.
moon-mercury|{b} știe să numească ce simte {a}.|{b} analizează când {a} vrea doar compasiune.
moon-venus|Tandrețea, grija și confortul vin fără efort.|Tandrețea există, dar o arătați diferit.
moon-mars|{b} protejează, iar {a} prinde viață lângă această forță.|{b} nu observă tăișul vorbelor, iar {a} îl ține minte săptămâni.
moon-jupiter|{b} ridică dispoziția, iar {a} respiră mai ușor.|Sentimentele se umflă: și bucuria, și supărarea întrec cauza.
moon-saturn|{b} dă o siguranță pe care {a} se poate sprijini.|{a} așteaptă căldură, iar {b} dă un sfat sau tace.
moon-uranus|E aer proaspăt: {b} eliberează de obiceiuri vechi.|{b} schimbă planurile, iar {a} se neliniștește.
moon-neptune|Aproape telepatie: {b} simte când {a} e la pământ.|Lucruri nespuse: {a} își imaginează, {b} evită răspunsul.
moon-pluto|O încredere în care se poate spune ce e mai greu.|Sentimentele copleșesc: gelozie, teste, teama de pierdere.
mercury-mercury|Gândiți în aceeași limbă, conversația nu se termină.|Înțelegeți diferit aceleași cuvinte.
mercury-venus|{b} netezește colțurile, vorbiți cu plăcere.|{b} ocolește subiectul neplăcut, iar {a} vrea claritate.
mercury-mars|Ideile devin imediat fapte.|Cearta se aprinde într-un minut: {b} răspunde înainte ca {a} să termine.
mercury-jupiter|E interesant să învățați și să planificați împreună.|Planurile sunt uriașe, detaliile se pierd.
mercury-saturn|{b} ajută ca gândul să ajungă la rezultat.|{a} spune o idee, {b} găsește imediat ce nu merge.
mercury-uranus|Discuțiile scânteiază, vă surprindeți unul pe altul.|Subiectele sar, înțelegerile se uită.
mercury-neptune|Înțelegeți aluzii, muzică, imagini.|Lucrurile importante rămân neclare. Mai bine notați înțelegerile.
mercury-pluto|Discuțiile ajung la esență.|{b} interoghează, {a} se închide.
venus-venus|Gust asemănător și aceeași idee despre iubire.|Cadourile, banii și odihna înseamnă altceva pentru fiecare.
venus-mars|Atracție reciprocă puternică: {b} face pasul, {a} răspunde.|Atrage și enervează deodată: aveți ritmuri diferite.
venus-jupiter|Generozitate și sărbătoare, vă e bine împreună.|E ușor să exagerați cu cheltuielile și așteptările.
venus-saturn|O loialitate care se întărește cu anii.|{a} așteaptă tandrețe, {b} se teme să arate ce simte.
venus-uranus|Scânteie de la prima vedere, fără plictiseală.|Când flacără, când pauză: {b} își apără libertatea.
venus-neptune|Romantism, muzică, senzația de poveste.|Ochelari roz: dezamăgirea vine când apare omul real.
venus-pluto|Sentimentul e adânc și vă schimbă pe amândoi.|Magnet și gelozie la un loc.
mars-mars|Acționați în același ritm, împreună mutați munții.|Amândoi apăsați accelerația și niciunul nu cedează.
mars-jupiter|{b} crede în succes, {a} face. O echipă excelentă.|Entuziasmul întrece calculul, riscul se dublează.
mars-saturn|{a} dă forță, {b} dă un plan.|{a} apasă accelerația, {b} frâna.
mars-uranus|Împreună vă vine să încercați lucruri noi.|Izbucniri, decizii bruște, uși trântite.
mars-neptune|{b} inspiră, {a} pune în practică.|{a} acționează direct, {b} se eschivează, iar furia se adună.
mars-pluto|O forță comună uriașă, dacă scopul e același.|Luptă până la victorie. Stabiliți din timp reguli pentru ceartă.
sun-asc|{a} atrage simpatia imediat, e bine să fiți aproape.|Prima impresie se ceartă cu ce e înăuntru.
moon-asc|{a} are grijă ca acasă, a fost plăcut din primele zile.|{a} pune prea mult la suflet purtarea celuilalt.
mercury-asc|A început cu o conversație, și ea vă ține împreună.|{a} comentează lucruri despre care nu a întrebat nimeni.
venus-asc|{a} vede frumusețea celuilalt și o spune.|Există complimente, dar stilul de viață se potrivește mai puțin.
mars-asc|{a} e ca o scânteie pentru celălalt.|{a} grăbește și atinge puncte sensibile fără să vrea.
saturn-asc|{a} e un sprijin de nădejde.|E greu să te relaxezi sub o privire care pare severă.`),
 tip:{sun:'Lăudați-vă cu voce tare. Întrebarea „cine conduce” se rezolvă pe domenii: fiecare îl are pe al lui.',moon:'Întreabă: „Vrei un sfat sau vrei doar să te ascult?” Dispare jumătate din supărări.',mercury:'Repetați cu propriile cuvinte ce ați auzit, înainte de a răspunde.',venus:'Spuneți-vă ce trei fapte considerați iubire. Listele vor fi diferite.',mars:'Alegeți un cuvânt de oprire: pauză de douăzeci de minute, apoi reveniți neapărat la discuție.',saturn:'Înlocuiți critica cu o rugăminte: ce, când și de ce.',uranus:'Planificați timpul liber al fiecăruia la fel ca pe cel comun.',neptune:'Nu ghiciți. Notați înțelegerile importante.',pluto:'Fără teste și fără citit mesajele celuilalt. Numiți teama direct.',jupiter:'Înainte de o promisiune mare, lăsați să treacă o noapte.',asc:'Vorbiți despre faptă, nu despre caracter.'},
 moon:['mișcarea și un sincer „sunt la capătul răbdării”','mâncarea, liniștea și o îmbrățișare','o conversație, chiar despre nimic','casa și sentimentul „contezi pentru mine”','atenția și lauda sinceră','ordinea și ajutorul concret','un ton blând și un loc frumos','intimitatea și încrederea fără întrebări','râsul, drumul și o perspectivă nouă','un plan clar și timp în liniște','spațiul și o discuție fără presiune','somnul, muzica și blândețea'],
 merc:['Scurt și la subiect. Introducerile lungi enervează.','Cu exemple, cifre și timp de gândire.','Discutați variante cu voce tare, glumiți, nu cereți o decizie imediat.','Întâi tonul, apoi cuvintele. Blândețea se aude înaintea sensului.'],
 mars:['Se aprinde repede și se răcește repede. Lasă timp de respirat și nu insista cu argumente.','Rabdă mult, apoi nu cedează. Deschide subiectul înainte să se adune.','Se ceartă în cuvinte și prinde inexactitățile. Rămâi la un singur subiect.','Se retrage în supărare sau tăcere. Întreabă direct ce a rănit.'],
 ven:['Prin admirație, inițiativă și gesturi vii.','Prin siguranță, atingere și fapte.','Prin conversații, atenție și libertate.','Prin tandrețe, grijă și sinceritate emoțională.']}};
for (const l in SYN) PACKS[l].U.nav.pair = SYN[l].nav;
