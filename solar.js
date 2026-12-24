/* соляр: карта на момент, когда Солнце возвращается в натальный градус. Действует от дня рождения до дня рождения */
const SOLAR = {
ru:{nav:'Соляр', h:'Твой соляр', p:'Соляр это карта твоего личного года. Она строится на минуту, когда Солнце возвращается туда, где было при твоём рождении, и действует до следующего дня рождения.',
at:(d,c)=>`Солнце вернулось ${d}, ${c}`, about:'Точное время неизвестно: без часа рождения момент может сдвинуться на полдня.', left:n=>`До следующего соляра дней: ${n}`, future:'Соляр появится после рождения: эта дата ещё впереди.', age:'лет исполнилось в начале этого года',
city:'Где ты встречаешь день рождения', cityp:'От города зависят дома соляра. Сейчас взят город рождения; если последний день рождения прошёл далеко от него, выбери другой.', cityon:c=>`Соляр построен для города: ${c}`, reset:'Вернуть город рождения', none:'Такой город не нашёлся.', wait:'Ищу город…',
main:'Главное в этом году', mood:'Настроение года', theme:'Главная тема', heart:'Чувства и дом', arena:(h,t)=>`Асцендент соляра попадает в твой ${h} натальный дом. Поэтому год сильнее всего касается темы: ${t}.`, rul:(p,h,t)=>`Хозяин года: ${p}. Стоит в доме ${h}, поэтому ключ ко многому: ${t}.`,
where:'Что в каких сферах', luck:'Где легче и везёт', love:'Что принесёт радость', rel:'Любовь и близкие отношения', relp:(t,l)=>`Отношения в этом году связаны с темой: ${t}.${l ? ` В доме партнёра стоят: ${l}, поэтому вопросов и событий здесь больше обычного.` : ''}`, effort:'Где придётся постараться', drive:'Куда уйдёт энергия', turn:'Где возможны перемены', turnp:{uranus:'Уран стоит на углу карты: год любит неожиданные повороты. Не планируй всё впритык.', neptune:'Нептун стоит на углу карты: много мечты и мало ясности. Важные договорённости записывай.', pluto:'Плутон стоит на углу карты: что-то отжившее уходит, и место освобождается для сильного решения.'},
busy:'Самые насыщенные темы', busyp:(n,l)=>`планет: ${n} (${l})`, months:'Твой год по месяцам', monthsp:'Солнце за год проходит все двенадцать домов соляра. Так видно, когда какая тема выходит вперёд.', now:'сейчас',
notime:'Без времени рождения дома соляра посчитать нельзя, поэтому здесь только настроение Луны. Добавь время, и откроются темы года и план по месяцам.', note:'Соляр показывает темы и настроение года, а не готовые события.', ai:'Разобрать мой год глубже', sun:'Солнце', q:'На что мне опереться в этом году?|Какой месяц лучший для важного решения?|Что в этом году лучше отложить?',
asc:`
Год начала. Хочется действовать, спорить, делать первый шаг. Хорошо открывать новое и плохо долго ждать.
Год укрепления. Важны деньги, тело, спокойный ритм. Всё, что сделано без спешки, останется надолго.
Год разговоров и движения. Много людей, поездок, учёбы. Следи, чтобы внимание не рассыпалось.
Год дома и чувств. Тянет к своим, к корням, к уюту. Береги себя и не держи обиды внутри.
Год, когда тебя видно. Хорошо показывать себя, творить, праздновать. Просить признания тоже можно.
Год порядка. Навыки, здоровые привычки и ясные дела дают больше, чем громкие планы.
Год отношений. Многое решается в паре и через договорённости. Учись говорить о своём желании сразу.
Глубокий год. Поверхностное отпадает, а важное становится честнее. Дай себе время и доверенного человека.
Год дороги и смысла. Поездки, учёба, новые взгляды. Обещай чуть меньше, чем хочется.
Год серьёзных целей. Ответственности больше, и результат заметен. Поставь в план отдых.
Год свободы. Новые друзья, необычные решения, желание жить по-своему. Предупреждай близких о переменах.
Год тишины и чутья. Меньше борьбы, больше творчества и отдыха. Границы нужны как никогда.`,
moon:`
Чувства горячие и быстрые. Злость лучше выводить через движение.
Успокаивают дом, еда, природа. Нужна стабильность.
Настроение меняется часто, помогает разговор.
Сильная чуткость и тяга к семье. Можно просить о заботе.
Хочется тепла, внимания, праздника.
Тревога уходит, когда есть порядок и режим.
Важны согласие и красота. Не соглашайся только ради мира.
Чувства глубокие, полумеры не устраивают. Не копи молча.
Сердцу нужен простор: дорога, учёба, надежда.
Эмоции под контролем, но усталость накапливается. Говори о ней.
Нужно больше воздуха, друзей и свободы.
Повышенная чувствительность. Сон и тишина лечат.`,
hs:`
Ты меняешь себя: образ, характер, направление|Всё переживаешь лично и сильно|Тебя легко замечают, и двери открываются быстрее|Больше ответственности за себя и меньше поблажек|Много личной силы, важно не рубить с плеча|Начинай своё и показывайся людям.
Деньги, вещи и чувство собственной ценности|Спокойствие зависит от запаса и стабильности|Можно укрепить доход и купить нужное с удовольствием|Бюджет требует порядка, зато учит ценить своё|Активный заработок и соблазн быстро потратить|Разберись с деньгами и покупками.
Учёба, общение, документы, поездки рядом|Нужно с кем-то говорить, иначе мысли шумят|Удачны курсы, тексты, переговоры и новые знакомства|Учиться и договариваться придётся терпеливо|Острый язык и быстрые решения|Пиши, звони, учись, решай бумажные дела.
Дом, семья, переезд или ремонт, корни|Душа просит уюта и своих людей|Дом радует, семья поддерживает|Семейные дела требуют зрелости и терпения|Энергия уходит в дом, возможны споры с близкими|Займись домом и побудь со своими.
Радость, творчество, влюблённость, дети|Хочется играть, любить и создавать|Удачное время для творчества, праздников и любви|Радости нужно выделять место, сама она не придёт|Азарт, страсть, желание победить|Отдыхай с удовольствием и твори.
Режим, работа, привычки, забота о теле|Настроение сразу отражается на самочувствии|Работа ладится, полезные привычки приживаются|Нагрузка растёт, без режима будет тяжело|Рабочий напор, следи за перегрузкой|Наведи порядок в делах и режиме.
Отношения, партнёрство, договоры|Очень нужен близкий человек рядом|Легче знакомиться, мириться и договариваться|Отношения проверяются на серьёзность|Искры в общении, учись спорить честно|Встречайся, обсуждай и договаривайся.
Близость, общие деньги, внутренние перемены|Чувства идут на глубину, старое всплывает и отпускает|Поддержка может прийти через других и общие ресурсы|Разберись с долгами, доверием и страхами|Сильные желания, избегай борьбы за контроль|Закрой старые вопросы, прежде всего денежные.
Поездки, учёба, другая культура, смысл|Сердце просит дороги и новых взглядов|Удачны путешествия, обучение, контакты за границей|Знания даются трудом, зато остаются с тобой|Хочется сорваться в путь и отстоять свои взгляды|Поезжай, учись, смотри шире.
Карьера, цель, репутация|Работа и признание сильно влияют на настроение|Тебя могут заметить и предложить больше|Большая ответственность, результат по заслугам|Рывок к цели, осторожнее в спорах с начальством|Делай важное для карьеры, показывай результат.
Друзья, сообщество, планы на будущее|Душу греет круг своих|Помощь приходит через друзей и общие проекты|Круг общения становится меньше и надёжнее|Энергия в команде, возможны споры с друзьями|Встречайся с друзьями и строй планы.
Отдых, завершение, внутренняя работа|Нужны тишина и время без людей|Незаметная поддержка, удача в уединении и творчестве|Старое просит завершения, не тяни всё в одиночку|Силы лучше тратить тихо и не распылять|Отдыхай, заверши начатое и готовься к новому.`},
ro:{nav:'Solar', h:'Revoluția ta solară', p:'Revoluția solară este harta anului tău personal. Se calculează pentru minutul în care Soarele revine unde era la nașterea ta și e valabilă până la următoarea zi de naștere.',
at:(d,c)=>`Soarele a revenit pe ${d}, ${c}`, about:'Momentul exact nu e cunoscut: fără ora nașterii se poate deplasa cu o jumătate de zi.', left:n=>`Zile până la următoarea revoluție solară: ${n}`, future:'Revoluția solară va apărea după naștere: această dată e încă în viitor.', age:'ani împliniți la începutul acestui an',
city:'Unde îți petreci ziua de naștere', cityp:'De oraș depind casele acestei hărți. Acum e luat orașul nașterii; dacă la ultima zi de naștere erai departe de el, alege altul.', cityon:c=>`Harta e calculată pentru orașul: ${c}`, reset:'Revino la orașul nașterii', none:'Nu am găsit acest oraș.', wait:'Caut orașul…',
main:'Esențialul acestui an', mood:'Atmosfera anului', theme:'Tema principală', heart:'Emoții și casă', arena:(h,t)=>`Ascendentul anului cade în casa ta natală ${h}. De aceea anul atinge cel mai mult tema: ${t}.`, rul:(p,h,t)=>`Guvernatorul anului: ${p}. Se află în casa ${h}, deci cheia multor lucruri: ${t}.`,
where:'Ce se întâmplă în fiecare domeniu', luck:'Unde e mai ușor și ai noroc', love:'Ce îți aduce bucurie', rel:'Iubire și relații apropiate', relp:(t,l)=>`Relațiile din acest an sunt legate de tema: ${t}.${l ? ` În casa partenerului se află: ${l}, așa că aici se întâmplă mai multe decât de obicei.` : ''}`, effort:'Unde e nevoie de efort', drive:'Unde se duce energia', turn:'Unde sunt posibile schimbări', turnp:{uranus:'Uranus stă pe un unghi al hărții: anul iubește întorsăturile neașteptate. Nu planifica totul la limită.', neptune:'Neptun stă pe un unghi al hărții: multă visare și puțină claritate. Notează înțelegerile importante.', pluto:'Pluto stă pe un unghi al hărții: ceva învechit pleacă și face loc unei decizii puternice.'},
busy:'Cele mai pline teme', busyp:(n,l)=>`planete: ${n} (${l})`, months:'Anul tău pe luni', monthsp:'Într-un an Soarele trece prin toate cele douăsprezece case ale acestei hărți. Așa se vede când iese în față fiecare temă.', now:'acum',
notime:'Fără ora nașterii casele nu se pot calcula, de aceea aici apare doar atmosfera Lunii. Adaugă ora și se vor deschide temele anului și planul pe luni.', note:'Revoluția solară arată temele și atmosfera anului, nu evenimente gata scrise.', ai:'Analizează-mi anul mai profund', sun:'Soare', q:'Pe ce mă pot sprijini anul acesta?|Care lună e cea mai bună pentru o decizie importantă?|Ce e mai bine să amân anul acesta?',
asc:`
Un an al începuturilor. Vrei să acționezi, să te confrunți, să faci primul pas. E bine să deschizi ceva nou și greu să aștepți mult.
Un an al consolidării. Contează banii, corpul, ritmul calm. Ce faci fără grabă rămâne mult timp.
Un an al discuțiilor și al mișcării. Mulți oameni, drumuri, învățare. Ai grijă să nu ți se risipească atenția.
Un an al casei și al emoțiilor. Te atrag ai tăi, rădăcinile, confortul. Ai grijă de tine și nu ține supărarea înăuntru.
Un an în care ești în lumină. E bine să te arăți, să creezi, să sărbătorești. Poți cere și recunoaștere.
Un an al ordinii. Priceperea, obiceiurile sănătoase și treburile clare aduc mai mult decât planurile zgomotoase.
Un an al relațiilor. Multe se decid în doi și prin înțelegeri. Învață să-ți spui dorința de la început.
Un an profund. Ce e superficial cade, iar ce e important devine mai sincer. Dă-ți timp și caută pe cineva de încredere.
Un an al drumului și al sensului. Călătorii, studii, vederi noi. Promite puțin mai puțin decât ai vrea.
Un an al scopurilor serioase. Ai mai multă răspundere, iar rezultatul se vede. Pune odihna în plan.
Un an al libertății. Prieteni noi, decizii neobișnuite, dorința de a trăi în felul tău. Anunță-i pe cei dragi despre schimbări.
Un an al liniștii și al intuiției. Mai puțină luptă, mai multă creație și odihnă. Limitele sunt mai necesare ca oricând.`,
moon:`
Emoții fierbinți și rapide. Furia se consumă cel mai bine prin mișcare.
Te liniștesc casa, mâncarea, natura. Ai nevoie de stabilitate.
Starea se schimbă des, te ajută discuția.
Sensibilitate mare și dor de familie. Poți cere grijă.
Vrei căldură, atenție, sărbătoare.
Neliniștea trece când există ordine și program.
Contează armonia și frumusețea. Nu accepta ceva doar de dragul păcii.
Emoții adânci, jumătățile de măsură nu îți ajung. Nu aduna în tăcere.
Inima are nevoie de spațiu: drum, învățare, speranță.
Emoțiile sunt sub control, dar oboseala se adună. Vorbește despre ea.
Ai nevoie de mai mult aer, prieteni și libertate.
Sensibilitate crescută. Somnul și liniștea vindecă.`,
hs:`
Te schimbi pe tine: imaginea, caracterul, direcția|Trăiești totul personal și intens|Lumea te observă ușor, iar ușile se deschid mai repede|Mai multă răspundere pentru tine și mai puține scuze|Multă forță personală, important e să nu te pripești|Începe ceva al tău și arată-te oamenilor.
Banii, lucrurile și simțul propriei valori|Liniștea depinde de rezerve și stabilitate|Poți întări venitul și cumpăra cu plăcere ce îți trebuie|Bugetul cere ordine, dar te învață să prețuiești ce ai|Câștig activ și tentația de a cheltui repede|Pune ordine în bani și cumpărături.
Învățare, comunicare, acte, drumuri scurte|Ai nevoie să vorbești cu cineva, altfel gândurile fac zgomot|Merg bine cursurile, textele, negocierile și cunoștințele noi|Învățarea și înțelegerile cer răbdare|Limbă ascuțită și decizii rapide|Scrie, sună, învață, rezolvă actele.
Casa, familia, mutarea sau reparațiile, rădăcinile|Sufletul cere confort și oameni apropiați|Casa te bucură, familia te susține|Treburile de familie cer maturitate și răbdare|Energia se duce în casă, sunt posibile certuri cu cei dragi|Ocupă-te de casă și stai cu ai tăi.
Bucurie, creație, îndrăgostire, copii|Vrei să te joci, să iubești și să creezi|Timp bun pentru creație, sărbători și iubire|Bucuriei trebuie să-i faci loc, singură nu vine|Pasiune, joc, dorința de a câștiga|Odihnește-te cu plăcere și creează.
Program, muncă, obiceiuri, grija de corp|Starea se reflectă imediat în corp|Munca merge, obiceiurile bune prind|Sarcinile cresc, fără program va fi greu|Avânt la muncă, atenție la suprasolicitare|Fă ordine în treburi și în program.
Relații, parteneriat, contracte|Ai mare nevoie de cineva apropiat|E mai ușor să cunoști oameni, să te împaci și să negociezi|Relațiile sunt puse la încercare|Scântei în comunicare, învață să te cerți cinstit|Întâlnește-te, discută și înțelege-te.
Apropiere, bani comuni, schimbări interioare|Emoțiile merg în adânc, ce e vechi iese și te eliberează|Sprijinul poate veni de la alții și din resurse comune|Clarifică datoriile, încrederea și temerile|Dorințe puternice, evită lupta pentru control|Închide chestiunile vechi, mai ales cele de bani.
Călătorii, studii, altă cultură, sens|Inima cere drum și vederi noi|Merg bine călătoriile, studiile, contactele din străinătate|Cunoașterea vine prin muncă, dar îți rămâne|Vrei să pleci la drum și să-ți aperi ideile|Pleacă, învață, privește mai larg.
Carieră, scop, reputație|Munca și recunoașterea îți influențează mult starea|Poți primi atenție și o ofertă mai mare|Răspundere mare, rezultat pe merit|Avânt spre scop, atenție la certurile cu șefii|Fă ce contează pentru carieră și arată rezultatul.
Prieteni, comunitate, planuri de viitor|Te încălzește cercul alor tăi|Ajutorul vine prin prieteni și proiecte comune|Cercul de prieteni devine mai mic și mai sigur|Energie în echipă, sunt posibile certuri cu prietenii|Vezi-ți prietenii și fă planuri.
Odihnă, încheiere, lucru interior|Ai nevoie de liniște și de timp fără oameni|Sprijin discret, noroc în retragere și creație|Ce e vechi cere încheiere, nu duce totul fără ajutor|Puterile se folosesc mai bine în tăcere, fără risipă|Odihnește-te, termină ce ai început și pregătește-te de nou.`},
en:{nav:'Solar', h:'Your solar return', p:'A solar return is the chart of your personal year. It is cast for the minute when the Sun comes back to where it was at your birth, and it works until your next birthday.',
at:(d,c)=>`The Sun returned on ${d}, ${c}`, about:'The exact moment is unknown: without a birth time it may shift by half a day.', left:n=>`Days until the next solar return: ${n}`, future:'The solar return appears after birth: this date is still ahead.', age:'years old at the start of this year',
city:'Where you spend your birthday', cityp:'The houses of this chart depend on the city. The birth city is used now; if you were far from it on your last birthday, choose another.', cityon:c=>`The chart is cast for: ${c}`, reset:'Back to the birth city', none:'No such city found.', wait:'Looking for the city…',
main:'The main thing this year', mood:'The mood of the year', theme:'The main theme', heart:'Feelings and home', arena:(h,t)=>`The Ascendant of the year falls in your natal house ${h}. So the year touches this theme most: ${t}.`, rul:(p,h,t)=>`Ruler of the year: ${p}. It stands in house ${h}, so the key to much is: ${t}.`,
where:'What happens in which area', luck:'Where it is easier and lucky', love:'What brings joy', rel:'Love and close relationships', relp:(t,l)=>`Relationships this year are tied to the theme: ${t}.${l ? ` In the house of the partner: ${l}, so more than usual happens here.` : ''}`, effort:'Where effort is needed', drive:'Where the energy goes', turn:'Where change is possible', turnp:{uranus:'Uranus stands on an angle of the chart: the year likes sudden turns. Do not plan everything too tightly.', neptune:'Neptune stands on an angle of the chart: many dreams and little clarity. Write important agreements down.', pluto:'Pluto stands on an angle of the chart: something outdated leaves and makes room for a strong decision.'},
busy:'The busiest themes', busyp:(n,l)=>`planets: ${n} (${l})`, months:'Your year by months', monthsp:'Within a year the Sun passes all twelve houses of this chart. This shows when each theme comes forward.', now:'now',
notime:'Without a birth time the houses cannot be calculated, so only the mood of the Moon is shown. Add the time to open the themes of the year and the monthly plan.', note:'A solar return shows the themes and mood of a year, not ready-made events.', ai:'Look deeper into my year', sun:'Sun', q:'What can I lean on this year?|Which month is best for an important decision?|What is better to postpone this year?',
asc:`
A year of beginnings. You want to act, argue, take the first step. Good for opening something new, bad for long waiting.
A year of strengthening. Money, the body and a calm rhythm matter. What is done without haste will last.
A year of talks and movement. Many people, trips, learning. Watch that your attention does not scatter.
A year of home and feelings. You are drawn to your own people, roots and comfort. Take care of yourself and do not store hurt.
A year when you are seen. Good for showing yourself, creating, celebrating. You may ask for recognition too.
A year of order. Skills, healthy habits and clear tasks give more than loud plans.
A year of relationships. Much is decided in a pair and by agreement. Learn to name your wish at once.
A deep year. The superficial falls away, and what matters becomes more honest. Give yourself time and find someone you trust.
A year of the road and meaning. Travel, study, new views. Promise a little less than you want to.
A year of serious goals. There is more responsibility, and the result shows. Put rest in the plan.
A year of freedom. New friends, unusual decisions, a wish to live your own way. Warn loved ones about changes.
A year of quiet and intuition. Less struggle, more creativity and rest. Boundaries are needed more than ever.`,
moon:`
Feelings are hot and quick. Anger is best let out through movement.
Home, food and nature calm you. You need stability.
The mood changes often, and talking helps.
Strong sensitivity and a pull towards family. You may ask for care.
You want warmth, attention and celebration.
Worry leaves when there is order and routine.
Harmony and beauty matter. Do not agree only to keep the peace.
Feelings are deep, half measures do not satisfy. Do not store things in silence.
The heart needs space: the road, study, hope.
Emotions are under control, but tiredness builds up. Speak about it.
You need more air, friends and freedom.
Heightened sensitivity. Sleep and quiet heal.`,
hs:`
You change yourself: image, character, direction|You take everything personally and strongly|You are easily noticed, and doors open faster|More responsibility for yourself and fewer excuses|Much personal force, the point is not to rush|Start something of your own and show yourself.
Money, possessions and a sense of your own worth|Calm depends on reserves and stability|You can strengthen income and enjoy buying what you need|The budget needs order and teaches you to value what is yours|Active earning and a temptation to spend fast|Sort out money and purchases.
Study, communication, documents, short trips|You need someone to talk to, or thoughts get noisy|Courses, texts, talks and new contacts go well|Learning and agreements take patience|A sharp tongue and quick decisions|Write, call, study, do the paperwork.
Home, family, moving or repairs, roots|The soul asks for comfort and your own people|Home brings joy, family supports|Family matters need maturity and patience|Energy goes into the home, arguments with family are possible|Take care of the home and be with your people.
Joy, creativity, falling in love, children|You want to play, love and create|A good time for creativity, celebrations and love|Joy needs a place in the schedule, it will not come by itself|Passion, play, a wish to win|Rest with pleasure and create.
Routine, work, habits, care of the body|Mood shows at once in how your body feels|Work goes well, good habits take root|The load grows, and without routine it will be hard|Drive at work, watch for overload|Put tasks and routine in order.
Relationships, partnership, contracts|You really need someone close|It is easier to meet people, make up and agree|Relationships are tested for seriousness|Sparks in communication, learn to argue honestly|Meet, discuss and agree.
Closeness, shared money, inner change|Feelings go deep, the old surfaces and lets go|Support may come through others and shared resources|Sort out debts, trust and fears|Strong desires, avoid a struggle for control|Close old matters, money first.
Travel, study, another culture, meaning|The heart asks for the road and new views|Travel, learning and contacts abroad go well|Knowledge takes work and stays with you|You want to set off and defend your views|Go, learn, look wider.
Career, goal, reputation|Work and recognition strongly affect your mood|You may be noticed and offered more|Great responsibility, a result you have earned|A push towards the goal, careful in disputes with bosses|Do what matters for your career and show results.
Friends, community, plans for the future|Your own circle warms you|Help comes through friends and joint projects|The circle becomes smaller and more reliable|Energy in a team, arguments with friends are possible|See friends and make plans.
Rest, completion, inner work|You need quiet and time without people|Unseen support, luck in solitude and creativity|The old asks for completion, do not carry it all alone|Strength is best spent quietly, without scattering|Rest, finish what you started and prepare for the new.`}};
for (const l in SOLAR) { const S = SOLAR[l]; S.asc = lines(S.asc).map(x => x[0]); S.moon = lines(S.moon).map(x => x[0]); S.hs = lines(S.hs); PACKS[l].U.nav.solar = S.nav; CHAT[l].q.solar = S.q; }

/* момент возврата Солнца в градус lon возле дня рождения в году y */
function solarMoment(date, lon, y) { const [, m, d] = date.split('-').map(Number), t = A.SearchSunLongitude(lon, new Date(Date.UTC(y, m-1, d-3)), 8); return t && t.date; }
/* текущий личный год: {start, end, year, chart} или null, если человек ещё не родился */
function solarYear(c, place, system, now = new Date()) {
  const p = c.person, lon = c.pts.sun.lon, by = +p.date.slice(0, 4); let y = now.getUTCFullYear()+1, s = solarMoment(p.date, lon, y);
  while (s > now && y > by) s = solarMoment(p.date, lon, --y);
  if (c.utc > now) return null;
  if (y === by) s = c.utc;
  const iso = new Date(Math.round(s/6e4)*6e4).toISOString(), ch = natal({date:iso.slice(0, 10), time:iso.slice(11, 16), tz:'UTC', lat:place.lat, lon:place.lon, hide:!c.known}, system);
  return {start:s, end:solarMoment(p.date, lon, y+1), year:y, age:y-by, chart:ch};
}
/* когда Солнце входит в каждый дом соляра: [{h, from, to}] по порядку от начала года */
function solarMonths(sy) {
  const c = sy.chart, h0 = c.pts.sun.house, out = []; let from = sy.start;
  for (let i = 1; i <= 12; i++) { const h = (h0+i-1)%12, t = A.SearchSunLongitude(c.cusps[h], from, 200), to = t && t.date < sy.end ? t.date : sy.end; out.push({h:(h0+i-2)%12+1, from, to}); from = to; if (to >= sy.end) break; }
  if (from < sy.end) out.push({h:h0, from, to:sy.end});
  return out;
}
