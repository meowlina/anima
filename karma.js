// Карма, прошлая жизнь и практика. Южный узел: опыт, с которым приходят; традиция, а не факт.
const kRows = s => s.trim().split('\n').map(l => l.split('|')), kMap = s => Object.fromEntries(kRows(s).map(([k, ...a]) => [k, a.length > 1 ? a : a[0]]));
const KARMA = {
ru:{nav:'Карма',h:'Карма и прошлая жизнь',p:'В астрологии прошлый опыт читают по Южному узлу: это то, что душа будто бы уже умеет и к чему скатывается по привычке. Северный узел показывает, куда расти.',
 past:'Образ прошлой жизни',gift:'Дар оттуда',habit:'Старая привычка',where:'Где это повторяется',to:'Куда расти теперь',lesson:'Главный урок',retro:'Незаконченные дела',retroP:'Ретроградная планета в традиции значит тему, которую уже проходили и возвращаются доделать.',noretro:'Ретроградных планет нет: старых хвостов в карте мало, темы открываются с чистого листа.',twelve:'Тайная комната',twelveP:'12 дом хранит то, что спрятано даже от себя.',no12:'12 дом пуст: тайного груза немного.',shadow:'Тень',
 work:'Над чем работать',workP:'Здесь зоны, где в карте больше всего напряжения. Это не поломка, а место, где усилие заметнее всего.',how:'Как это бывает',tips:'Что помогает',why:'Почему это в твоей карте',calmT:'В карте нет зоны с сильным напряжением. Вот тема, которую полезно держать в тонусе.',x:['ретроградное движение','слабый для планеты знак','12 дом'],
 week:'Практика недели',weekP:'Выбери тему, делай одно маленькое задание и отмечай дни.',note:'Мои заметки',notePh:'Пара слов для себя',old:'Прошлые недели',days:n=>`Отмечено дней: ${n} из 7`,saved:'Записи хранятся только в этом браузере.',ai:'Разобрать мою карму',
 care:'Прошлую жизнь проверить нельзя: это образ, через который удобно думать о себе. Советы здесь бытовые. Если трудно говорить, спать, есть или справляться с чувствами и это длится долго, поможет специалист: логопед, психолог или врач.',
 south:kRows(`
Воин, первопроходец, тот, кто решал сам|Смелость и быстрая реакция|Действовать в одиночку и не просить помощи
Земледелец, мастер, хранитель имущества|Терпение и чувство ценности вещей|Держаться за привычное, даже когда оно тянет вниз
Писарь, торговец, посредник, ученик|Лёгкий язык и любопытство|Собирать мнения вместо своего решения
Тот, кто хранил дом и семью, опора рода|Забота и память сердца|Прятаться в семье и прошлом, жить чужими чувствами
Артист, правитель, любимец публики|Обаяние и щедрость|Ждать аплодисментов и обижаться без них
Лекарь, служитель, помощник, ремесленник|Точность и умение лечить порядком|Критиковать себя и работать вместо жизни
Дипломат, судья, чья-то вторая половина|Такт и чувство красоты|Угождать и терять себя в паре
Знахарь, тайный советник, тот, кто пережил потери|Сила в кризисе и чутьё на правду|Держать всё под контролем и ждать удара
Странник, учитель, проповедник|Вера и широкий взгляд|Поучать и убегать, когда становится скучно
Управляющий, старейшина, человек долга|Выдержка и ответственность|Закрываться делом от чувств
Бунтарь, учёный, член тайного круга|Свободный ум и свежие идеи|Отстраняться и быть со всеми и ни с кем
Монах, целитель, художник, отшельник|Сострадание и воображение|Растворяться в других и уходить в мечты`),
 house:kRows(`
В привычке ставить себя на первое место и всё решать без других.
В деньгах и вещах: страшно отпустить нажитое.
В словах и спорах, в связи с братьями, сёстрами, соседями.
В семье: тянет вернуться в старую роль ребёнка или няни.
В романах и творчестве: хочется быть в центре.
В работе и здоровье: берёшь на себя лишнее.
В отношениях: привычка жить через партнёра.
В чужих деньгах, тайнах и сильных страстях.
В учёбе и убеждениях: кажется, что ответ уже найден.
В карьере и статусе: ценишь себя по достижениям.
В кругу друзей: растворяешься в группе.
В одиночестве: привычка прятаться, когда трудно.`).map(x=>x[0]),
 rx:kMap(`
mercury|Когда-то пришлось молчать или слова обернулись против тебя. Теперь учишься говорить своё.
venus|Незакрытая история любви. Учишься выбирать тех, с кем спокойно, и ценить себя без доказательств.
mars|Сила когда-то причинила боль. Учишься злиться прямо и действовать без вины.
jupiter|Вера была навязана или потеряна. Ищешь свой смысл, а не готовый.
saturn|Долг, который был слишком тяжёлым. Учишься строгости без наказания себя.
uranus|Свобода стоила дорого. Учишься быть собой без побега.
neptune|Обман или слепая вера. Учишься мечтать с открытыми глазами.
pluto|Тема власти и потери. Учишься отпускать контроль.`),
 xii:kMap(`
sun|Привычка прятать свой свет и помогать из-за кулис.
moon|Чужие чувства ощущаются как свои, слёзы приходят без причины.
mercury|Мысли глубокие, но наружу выходят не сразу. Помогают запись и тишина.
venus|Тайные чувства, любовь через жертву. Учишься брать, а не только давать.
mars|Злость уходит внутрь. Ей нужен безопасный выход: спорт, движение, прямое слово.
jupiter|Невидимая защита: помощь приходит в последний момент.
saturn|Старый страх и вина без причины. Уходят, когда о них сказать вслух.
uranus|Внезапные озарения и тревога перед переменами.
neptune|Сильная интуиция и сны, но нужны границы.
pluto|Глубокая скрытая сила. Проявляется в кризисе.
chiron|Рана, о которой не говорят. Из неё вырастает умение лечить других.
lilith|Запретные желания, о которых стыдно даже думать.`),
 zone:kMap(`
mercury|Мысли и речь|Мысль есть, а слова не складываются. Перескакиваешь, замолкаешь, а нужные слова приходят уже потом.|Перед важным разговором запиши три пункта и держи их перед глазами.|Начинай с вывода, потом объясняй: «Хочу вот что. Потому что…».|Говори медленнее, чем кажется нужным, и делай паузу вместо «э-э».|Можно сказать: «Дай мне минуту, я соберу мысль». Это нормально.|Каждый день пересказывай вслух за одну минуту что-то прочитанное или увиденное.|Записывай голосовое себе, слушай и пробуй сказать то же вдвое короче.|Каждое утро пиши от руки полстраницы мыслей без правки.
moon|Чувства|Накатывает волной, а назвать, что случилось, трудно. Потом стыдно за реакцию или усталость.|Назови чувство одним словом и оцени силу от 1 до 10.|Сначала тело: вода, еда, сон, медленный выдох. Потом разговор.|Не решай важное на пике, отложи до утра.|Скажи близкому прямо: «Просто побудь со мной рядом».|Каждый вечер записывай одно чувство дня и что его вызвало.|Каждый день делай одну вещь только ради своего покоя, 10 минут.|Раз в день спрашивай себя: «Чего я сейчас хочу?» и отвечай честно.
venus|Любовь и ценность себя|Соглашаешься на меньшее, ждёшь, что полюбят за старания, или тянет к недоступным.|Перед «да» бери паузу до завтра.|Составь список: что в отношениях обязательно, а что терпеть не будешь.|Смотри на поступки человека, а не на обещания.|Принимай комплимент одним «спасибо», без оправданий.|Каждый день записывай, что в тебе хорошего, не про внешность и не про пользу.|Каждый день говори одно маленькое «нет» или «мне так не подходит».|Каждый день делай себе одну приятную мелочь без повода.
mars|Злость и действие|Терпишь, а потом взрываешься. Или начинаешь резко и бросаешь.|Скажи о недовольстве на первом звоночке, пока оно маленькое.|Формула: «Когда ты делаешь это, я злюсь. Мне нужно вот так».|Сбрасывай напряжение телом: быстрый шаг, танец, спорт.|Дели дело на шаг, который займёт десять минут.|Каждый день двигайся 15 минут так, чтобы сбилось дыхание.|Каждый день доводи до конца одно маленькое дело.|Каждый день прямо говори об одном, что тебе не нравится, спокойным голосом.
sun|Уверенность|Кажется, что нужно заслужить право быть на виду. Сравниваешь себя и гаснешь от критики.|Веди список сделанного, а не только планов.|Показывай работу, когда она готова на 80 процентов.|Критику дели на две части: что полезно и что просто чужое настроение.|Проси о том, чего хочешь, без извинений в начале.|Каждый вечер записывай три вещи, которые у тебя получились.|Каждый день один раз прояви себя: выскажись, покажи, предложи.|Каждый день 20 минут занимайся тем, что любишь, без пользы для других.
saturn|Страх и давление|Внутренний судья говорит, что мало и поздно. Откладываешь из страха сделать неидеально.|Ставь минимум, который выполнишь даже в плохой день.|Спроси себя: «Можно ли сказать так близкому человеку?» Если нет, перефразируй.|Отдых вноси в календарь так же, как работу.|Проси помощи до того, как стало невыносимо.|Каждый день 10 минут делай то, что откладываешь, и останавливайся по таймеру.|Каждый день замечай одну фразу внутреннего судьи и отвечай на неё спокойно.|Каждый день отдыхай полчаса без телефона и без вины.`)},
ro:{nav:'Karma',h:'Karma și viața trecută',p:'În astrologie, experiența trecută se citește după Nodul Sud: ceea ce sufletul pare să știe deja și unde alunecă din obișnuință. Nodul Nord arată încotro să crești.',
 past:'Cine ai putut fi',gift:'Ce ai adus cu tine',habit:'Vechiul obicei',where:'Unde se repetă',to:'Încotro să crești acum',lesson:'Lecția principală',retro:'Lucruri neterminate',retroP:'În tradiție, o planetă retrogradă înseamnă o temă deja trăită, la care te întorci ca s-o închei.',noretro:'Nu ai planete retrograde: sunt puține lucruri vechi, temele se deschid pe o pagină curată.',twelve:'Camera secretă',twelveP:'Casa a 12-a păstrează ce e ascuns chiar și de tine.',no12:'Casa a 12-a e goală: povara ascunsă e mică.',shadow:'Umbra',
 work:'La ce să lucrezi',workP:'Aici sunt zonele cu cea mai mare tensiune din hartă. Nu e un defect, ci locul unde efortul se vede cel mai bine.',how:'Cum se simte',tips:'Ce ajută',why:'De ce apare în harta ta',calmT:'Harta nu are o zonă cu tensiune puternică. Iată o temă pe care merită s-o ții în formă.',x:['mișcare retrogradă','semn slab pentru planetă','casa a 12-a'],
 week:'Practica săptămânii',weekP:'Alege o temă, fă o sarcină mică și bifează zilele.',note:'Ce am observat',notePh:'Câteva cuvinte pentru tine',old:'Săptămânile trecute',days:n=>`Zile bifate: ${n} din 7`,saved:'Notițele se păstrează doar în acest browser.',ai:'Analizează karma mea',
 care:'Viața trecută nu poate fi verificată: e o imagine prin care e comod să te gândești la tine. Sfaturile de aici sunt pentru viața de zi cu zi. Dacă îți e greu să vorbești, să dormi, să mănânci sau să faci față emoțiilor de mult timp, te poate ajuta un specialist: logoped, psiholog sau medic.',
 south:kRows(`
Războinic, deschizător de drumuri, cineva care hotăra singur|Curaj și reacție rapidă|Să acționezi de unul singur și să nu ceri ajutor
Agricultor, meșter, păstrător al averii|Răbdare și simțul valorii lucrurilor|Să te ții de ce e cunoscut, chiar când te trage în jos
Scrib, negustor, mijlocitor, ucenic|Limbă ușoară și curiozitate|Să aduni păreri în loc să decizi
Cineva care păstra casa și familia, sprijinul neamului|Grijă și memoria inimii|Să te ascunzi în familie și trecut, trăind sentimentele altora
Artist, conducător, favoritul publicului|Farmec și generozitate|Să aștepți aplauze și să te superi fără ele
Vindecător, slujitor, ajutor, meșteșugar|Precizie și darul de a pune ordine|Să te critici și să muncești în loc să trăiești
Diplomat, judecător, jumătatea cuiva|Tact și simțul frumosului|Să faci pe plac și să te pierzi în cuplu
Vraci, sfetnic de taină, om trecut prin pierderi|Putere în criză și fler pentru adevăr|Să ții totul sub control și să aștepți lovitura
Călător, învățător, predicator|Credință și privire largă|Să dai lecții și să fugi când devine plictisitor
Administrator, bătrân al satului, om al datoriei|Rezistență și responsabilitate|Să te ascunzi de sentimente în muncă
Rebel, savant, membru al unui cerc secret|Minte liberă și idei proaspete|Să te distanțezi, cu toți și cu nimeni
Călugăr, tămăduitor, pictor, pustnic|Compasiune și imaginație|Să te dizolvi în alții și să pleci în visuri`),
 house:kRows(`
În felul în care te pui pe primul loc și hotărăști totul fără ajutor.
În bani și lucruri: e greu să dai drumul la ce ai adunat.
În cuvinte și certuri, în legătura cu frații și vecinii.
În familie: te întorci la vechiul rol de copil sau de dădacă.
În iubiri și creație: vrei să fii în centru.
În muncă și sănătate: iei asupra ta prea mult.
În relații: obiceiul de a trăi prin partener.
În banii altora, secrete și pasiuni puternice.
În studii și convingeri: pare că răspunsul e deja găsit.
În carieră și statut: te prețuiești după realizări.
În cercul de prieteni: te dizolvi în grup.
În singurătate: obiceiul de a te ascunde când e greu.`).map(x=>x[0]),
 rx:kMap(`
mercury|Cândva a trebuit să taci sau cuvintele s-au întors împotriva ta. Acum înveți să spui ce ai de spus.
venus|O poveste de iubire neîncheiată. Înveți să alegi oameni lângă care ai liniște și să te prețuiești fără dovezi.
mars|Puterea a rănit cândva. Înveți să te superi direct și să acționezi fără vină.
jupiter|Credința a fost impusă sau pierdută. Cauți sensul tău, nu unul gata făcut.
saturn|O datorie prea grea. Înveți disciplina fără să te pedepsești.
uranus|Libertatea a costat mult. Înveți să fii tu fără să fugi.
neptune|Înșelare sau credință oarbă. Înveți să visezi cu ochii deschiși.
pluto|Tema puterii și a pierderii. Înveți să lași controlul.`),
 xii:kMap(`
sun|Obiceiul de a-ți ascunde lumina și de a ajuta din culise.
moon|Sentimentele altora se simt ca ale tale, lacrimile vin fără motiv.
mercury|Gânduri adânci, care ies greu la suprafață. Ajută scrisul și liniștea.
venus|Sentimente secrete, iubire prin sacrificiu. Înveți să și primești.
mars|Furia intră înăuntru. Are nevoie de o ieșire sigură: sport, mișcare, vorbă directă.
jupiter|Protecție nevăzută: ajutorul vine în ultima clipă.
saturn|Teamă veche și vină fără motiv. Pleacă atunci când le spui cu voce tare.
uranus|Revelații bruște și neliniște înaintea schimbărilor.
neptune|Intuiție puternică și vise, dar ai nevoie de limite.
pluto|O forță adâncă și ascunsă. Se arată în criză.
chiron|O rană despre care nu se vorbește. Din ea crește darul de a-i vindeca pe alții.
lilith|Dorințe interzise, la care e rușine și să te gândești.`),
 zone:kMap(`
mercury|Gânduri și vorbire|Gândul există, dar cuvintele nu se leagă. Sari de la una la alta, taci sau îți dai seama abia după ce voiai să spui.|Înaintea unei discuții importante scrie trei puncte și ține-le la vedere.|Începe cu concluzia, apoi explică: „Vreau asta. Pentru că…”.|Vorbește mai rar decât pare necesar și fă o pauză în loc de „ăăă”.|Poți spune: „Dă-mi un minut să-mi adun gândul”. E normal.|În fiecare zi povestește cu voce tare, într-un minut, ceva citit sau văzut.|Înregistrează-ți un mesaj vocal, ascultă-l și spune același lucru de două ori mai scurt.|În fiecare dimineață scrie de mână o jumătate de pagină, fără corecturi.
moon|Emoții|Vine ca un val și e greu să numești ce s-a întâmplat. Apoi apare rușinea pentru reacție sau oboseala.|Numește emoția într-un cuvânt și dă-i o notă de la 1 la 10.|Întâi corpul: apă, mâncare, somn, expirație lentă. Apoi discuția.|Nu decide lucruri importante la vârf, lasă până dimineața.|Spune-i direct cuiva apropiat: „Am nevoie doar să stai lângă mine”.|În fiecare seară notează o emoție a zilei și ce a provocat-o.|În fiecare zi fă un lucru doar pentru liniștea ta, 10 minute.|O dată pe zi întreabă-te: „Ce vreau acum?” și răspunde sincer.
venus|Iubire și valoarea ta|Accepți mai puțin, aștepți iubire pentru efort sau te atrag oameni indisponibili.|Înainte de „da” ia o pauză până mâine.|Fă o listă: ce e obligatoriu într-o relație și ce nu vei suporta.|Uită-te la fapte, nu la promisiuni.|Primește un compliment cu un simplu „mulțumesc”.|În fiecare zi scrie ceva bun despre tine, nu despre aspect și nu despre utilitate.|În fiecare zi spune un mic „nu” sau „așa nu mi se potrivește”.|În fiecare zi oferă-ți un lucru mic și plăcut, fără motiv.
mars|Furie și acțiune|Rabzi, apoi explodezi. Sau începi brusc și renunți.|Spune ce te deranjează la primul semn, cât e mic.|Formula: „Când faci asta, mă supăr. Am nevoie de altceva: …”.|Descarcă tensiunea prin corp: mers rapid, dans, sport.|Împarte treaba într-un pas de zece minute.|În fiecare zi mișcă-te 15 minute până ți se accelerează respirația.|În fiecare zi du la capăt un lucru mic.|În fiecare zi spune direct și calm un lucru care nu-ți place.
sun|Încredere|Pare că trebuie să meriți dreptul de a fi văzut. Te compari și te stingi la critică.|Ține o listă cu ce ai făcut, nu doar cu planuri.|Arată munca atunci când e gata în proporție de 80 la sută.|Împarte critica în două: ce e util și ce e doar starea altcuiva.|Cere ce vrei fără să începi cu scuze.|În fiecare seară scrie trei lucruri care ți-au reușit.|În fiecare zi arată-te o dată: spune, prezintă, propune.|În fiecare zi fă 20 de minute ceva ce iubești, fără folos pentru alții.
saturn|Teamă și presiune|Judecătorul interior spune că e puțin și târziu. Amâni de teamă că nu va fi perfect.|Stabilește un minim pe care îl faci și într-o zi proastă.|Întreabă-te: „I-aș spune asta unui prieten?” Dacă nu, reformulează.|Pune odihna în calendar la fel ca munca.|Cere ajutor înainte să devină insuportabil.|În fiecare zi lucrează 10 minute la ce amâni și oprește-te la cronometru.|În fiecare zi observă o frază a judecătorului interior și răspunde-i calm.|În fiecare zi odihnește-te jumătate de oră, fără telefon și fără vină.`)},
en:{nav:'Karma',h:'Karma and past life',p:'Astrology reads past experience from the South Node: what the soul seems to know already and slips back into by habit. The North Node shows where to grow.',
 past:'Who you may have been',gift:'What you brought with you',habit:'The old habit',where:'Where it repeats',to:'Where to grow now',lesson:'The main lesson',retro:'Unfinished business',retroP:'In the tradition, a retrograde planet is a theme lived before that you come back to finish.',noretro:'You have no retrograde planets: few old loose ends, themes open on a clean page.',twelve:'The secret room',twelveP:'The 12th house keeps what is hidden even from yourself.',no12:'The 12th house is empty: there is little hidden weight.',shadow:'Shadow',
 work:'What to work on',workP:'These are the areas with the most tension in the chart. It is not a flaw but the place where effort shows most.',how:'How it feels',tips:'What helps',why:'Why it is in your chart',calmT:'The chart has no area of strong tension. Here is a theme worth keeping in shape.',x:['retrograde motion','a weak sign for the planet','12th house'],
 week:'Practice of the week',weekP:'Choose a theme, do one small task and tick off the days.',note:'What I noticed',notePh:'A few words for yourself',old:'Past weeks',days:n=>`Days ticked: ${n} of 7`,saved:'Your notes are kept only in this browser.',ai:'Read my karma',
 care:'A past life cannot be checked: it is an image that helps you think about yourself. The tips here are everyday ones. If speaking, sleeping, eating or coping with feelings has been hard for a long time, a specialist can help: a speech therapist, a psychologist or a doctor.',
 south:kRows(`
A warrior, a pioneer, someone who decided alone|Courage and quick reactions|Acting alone and not asking for help
A farmer, a craftsman, a keeper of property|Patience and a sense of what things are worth|Holding on to the familiar even when it drags you down
A scribe, a trader, a go-between, an apprentice|An easy tongue and curiosity|Collecting opinions instead of deciding
A keeper of the home, the family's support|Care and a heart that remembers|Hiding in family and the past, living other people's feelings
A performer, a ruler, a favourite of the crowd|Charm and generosity|Waiting for applause and taking offence without it
A healer, a servant, a helper, an artisan|Precision and the gift of putting things in order|Criticising yourself and working instead of living
A spouse, a diplomat, a judge, someone at another's side|Tact and a sense of beauty|Pleasing others and losing yourself in a couple
A folk healer, a secret adviser, someone who lived through loss|Strength in a crisis and a nose for the truth|Keeping everything under control and waiting for the blow
A wanderer, a teacher, a preacher|Faith and a wide view|Lecturing, and running away when it gets dull
A steward, an elder, a person of duty|Stamina and responsibility|Hiding from feelings behind work
A rebel, a scholar, a member of a secret circle|A free mind and fresh ideas|Keeping your distance, with everyone and with no one
A monk, a healer, an artist, a hermit|Compassion and imagination|Dissolving into others and escaping into dreams`),
 house:kRows(`
In the way you put yourself first and decide everything alone.
In money and things: it is scary to let go of what you gathered.
In words and arguments, in ties with siblings and neighbours.
In the family: you slip back into the role of the child or the carer.
In romance and creativity: you want to be at the centre.
In work and health: you take on too much.
In relationships: the habit of living through a partner.
In other people's money, secrets and strong passions.
In studies and beliefs: the answer seems already found.
In career and status: you value yourself by achievements.
Among friends: you dissolve into the group.
In solitude: the habit of hiding when things are hard.`).map(x=>x[0]),
 rx:kMap(`
mercury|Once you had to stay silent, or words turned against you. Now you learn to say what is yours.
venus|An unfinished love story. You learn to choose people who bring peace and to value yourself without proof.
mars|Strength once caused pain. You learn to be angry openly and to act without guilt.
jupiter|Faith was imposed or lost. You look for your own meaning, not a ready one.
saturn|A duty that was too heavy. You learn discipline without punishing yourself.
uranus|Freedom cost a lot. You learn to be yourself without running away.
neptune|Deception or blind faith. You learn to dream with open eyes.
pluto|The theme of power and loss. You learn to let go of control.`),
 xii:kMap(`
sun|The habit of hiding your light and helping from backstage.
moon|Other people's feelings feel like your own; tears come without a reason.
mercury|Deep thoughts that take time to come out. Writing and silence help.
venus|Secret feelings, love through sacrifice. You learn to take as well as give.
mars|Anger goes inward. It needs a safe outlet: sport, movement, a direct word.
jupiter|Unseen protection: help arrives at the last moment.
saturn|An old fear and guilt without a cause. They fade when said out loud.
uranus|Sudden insights and unease before change.
neptune|Strong intuition and dreams, but boundaries are needed.
pluto|A deep hidden strength. It shows in a crisis.
chiron|A wound no one speaks of. From it grows the gift of healing others.
lilith|Forbidden wishes that feel shameful even to think about.`),
 zone:kMap(`
mercury|Thoughts and speech|The thought is there, but the words do not come together. You jump around, go silent, or realise later what you meant to say.|Before an important talk, write down three points and keep them in sight.|Start with the conclusion, then explain: "I want this. Because…".|Speak slower than feels necessary, and pause instead of saying "um".|You can say: "Give me a minute to gather my thought." That is fine.|Every day retell aloud, in one minute, something you read or saw.|Record a voice note to yourself, listen, and say the same in half the time.|Every morning write half a page of thoughts by hand, without editing.
moon|Feelings|It comes in a wave, and it is hard to name what happened. Then comes shame about the reaction, or tiredness.|Name the feeling in one word and rate it from 1 to 10.|Body first: water, food, sleep, a slow breath out. Then the talk.|Do not decide important things at the peak; leave it until morning.|Tell someone close directly: "I just need you to be here with me."|Every evening write down one feeling of the day and what caused it.|Every day do one thing only for your own peace, 10 minutes.|Once a day ask yourself "What do I want right now?" and answer honestly.
venus|Love and self-worth|You settle for less, expect to be loved for effort, or are drawn to unavailable people.|Before a "yes", take a pause until tomorrow.|Make a list: what a relationship must have and what you will not put up with.|Look at what people do, not at what they promise.|Take a compliment with a simple "thank you".|Every day write one good thing about yourself, not about looks and not about usefulness.|Every day say one small "no" or "that does not suit me".|Every day give yourself one small pleasure for no reason.
mars|Anger and action|You put up with things and then explode. Or you start sharply and drop it.|Speak up at the first small sign of annoyance.|The formula: "When you do this, I get angry. I need this instead: …".|Release tension through the body: a brisk walk, dancing, sport.|Break the job down to a ten-minute step.|Every day move for 15 minutes until you are out of breath.|Every day finish one small thing.|Every day say directly and calmly one thing you do not like.
sun|Confidence|It seems you must earn the right to be seen. You compare yourself and fade at criticism.|Keep a list of what you have done, not only of plans.|Show your work when it is 80 percent ready.|Split criticism in two: what is useful and what is just someone's mood.|Ask for what you want without an apology first.|Every evening write down three things that went well.|Every day show yourself once: speak up, share, suggest.|Every day spend 20 minutes on something you love, of no use to others.
saturn|Fear and pressure|The inner judge says it is too little and too late. You put things off for fear they will not be perfect.|Set a minimum you can do even on a bad day.|Ask: "Would I say this to a friend?" If not, rephrase it.|Put rest in the calendar just like work.|Ask for help before it becomes unbearable.|Every day do 10 minutes of what you are putting off, and stop at the timer.|Every day notice one phrase of the inner judge and answer it calmly.|Every day rest for half an hour without the phone and without guilt.`)}};
for (const l in KARMA) PACKS[l].U.nav.karma = KARMA[l].nav;
/* зоны напряжения: чем выше сумма, тем раньше в списке */
const K_WEAK = {sun:[10,6],moon:[9,7],mercury:[8,11],venus:[0,7,5],mars:[6,1,3],saturn:[0,3,4]}, K_HARD = ['mars','saturn','uranus','neptune','pluto'];
function karmaZones(c) {
  return Object.keys(K_WEAK).map(k => { const p = c.pts[k], f = []; let s = 0;
    for (const a of c.asp) { const o = a.a === k ? a.b : a.b === k ? a.a : null; if (!o || o === k) continue; const partner = k === 'saturn' ? ['sun','moon','mercury','venus','mars'].includes(o) : K_HARD.includes(o); if (!partner) continue;
      const w = a.k === 'sq' || a.k === 'opp' ? 2 : a.k === 'conj' && (K_HARD.includes(o) || k === 'saturn') ? 1.3 : 0; if (w) { s += w*(.4+.6*a.w)*(k === 'saturn' ? .6 : 1); f.push(a); } }
    const rx = p.retro && !['sun','moon'].includes(k), sx = K_WEAK[k].includes(p.sign), hx = p.house === 12; s += rx*1+sx*.8+hx*1; return {k, s, f, rx, sx, hx}; }).sort((a, b) => b.s-a.s);
}
