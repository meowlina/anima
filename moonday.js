/* Луна дня: сцена, фраза, задание. Строка: название|текст|фраза Луны|задание 1|задание 2|задание 3
   Порядок: 16 обычных дней, потом полнолуние и новолуние. you: 12 строк, сколько знаков от твоей Луны до сегодняшней */
const MOOND = {
ru:{h:'Луна дня', tap:'Нажми на Луну, она что-то скажет', you:'Как день отзывается в тебе', why:(a,b)=>`Луна сегодня ${a}, а при твоём рождении была ${b}.`, task:'Маленькое задание', done:'Сделано', undo:'Отменить', ok:'Готово, Луна это запомнила. Завтра здесь будет новая сцена.', later:'Задание откроется в этот день.', week:n=>`За последние семь дней сделано: ${n}`, weekp:'Каждый день новое задание. Пропустить можно, ничего не сгорит.', was:'сделано', need:'Введи дату рождения, и Луна будет говорить именно с тобой.',
s:`Чай с Луной|Сегодня лучше медленно. Половина спешки придумана нами, и чашка чая это быстро показывает.|«Пять минут тишины тоже дело»|Выпей чай или кофе без телефона.|Сделай одно дело вдвое медленнее обычного.|Посиди пять минут у окна и ничего не решай.
Под зонтом|Чувства похожи на дождь: они приходят и проходят. Их не нужно чинить, достаточно переждать под зонтом.|«Мокро не значит плохо»|Назови своё чувство одним словом и запиши его.|Скажи кому-то честно, как у тебя дела.|Отложи на завтра решение, которое хочется принять сгоряча.
Ночная книга|Хороший день для любопытства. Одна новая мысль меняет больше, чем десять старых тревог.|«Сначала прочитай, потом переживай»|Прочитай пять страниц любой книги.|Узнай одну вещь, о которой давно хочется спросить.|Выпиши фразу, которая тебе сейчас подходит.
Письмо|Кто-то думает о тебе и тоже не пишет первым. Сегодня слова доходят легче.|«Пиши, пока хочется»|Напиши человеку, о котором часто вспоминаешь.|Скажи спасибо за то, что давно принимаешь как должное.|Ответь на сообщение, которое откладываешь.
Росток|То, что растёт, сначала почти не видно. Не выкапывай семечко, чтобы проверить, как оно там.|«Поливай и жди»|Сделай один шаг к цели, на десять минут.|Полей цветок или купи себе живую ветку.|Запиши, что получилось за последний месяц.
Музыка|Тело понимает раньше головы. Одна правильная песня меняет вечер.|«Громче, соседи поймут»|Включи песню, которую любишь с юности.|Потанцуй одну песню дома.|Отправь кому-то песню без объяснений.
Лодка|Не всё нужно грести руками. Иногда хватает поднять голову и посмотреть, куда несёт.|«Плывём, а не тонем»|Отпусти одно дело, которым не управляешь.|Прогуляйся без маршрута.|Попей воды и умойся холодной водой.
Свеча|День для тихого и главного. Уменьши свет и шум, и станет слышно, чего тебе хочется.|«Меньше света, больше ясности»|Проведи полчаса вечером без экрана.|Запиши одно желание, которое никому не говоришь.|Зажги свечу или приглуши лампу и подыши спокойно.
Зеркало|Ты смотришь на себя строже, чем на других. Попробуй посмотреть глазами того, кто тебя любит.|«Мне нравится то, что я вижу»|Скажи себе перед зеркалом одну добрую фразу.|Надень вещь, в которой тебе хорошо.|Запиши три своих качества, на которые можно опереться.
Метла|Лишнее в комнате занимает место и в голове. Маленький порядок даёт большое облегчение.|«Выкидываем без суда»|Разбери одну полку или сумку.|Удали двадцать ненужных фотографий.|Отдай вещь, которая тебе больше не служит.
Лестница к звезде|Большое желание пугает, пока у него нет первой ступеньки. Сегодня нужна только она.|«Одна ступенька считается»|Раздели большую цель на три шага.|Сделай самый маленький из шагов прямо сейчас.|Расскажи о своей мечте тому, кто не засмеётся.
Ванна с пеной|Силы возвращаются через тело. Забота о себе не награда за труд, а его условие.|«Я сегодня булькаю»|Прими тёплую ванну или долгий душ.|Ляг спать на полчаса раньше.|Разомни плечи и шею три минуты.
Воздушный шар|Издалека проблема выглядит меньше. Поднимись над ней и посмотри, что вокруг.|«Сверху всё красивее»|Представь, что скажешь об этом через год, и запиши.|Пройди другой дорогой.|Спроси совета у человека, который думает иначе.
Подарок|Отдавать приятно, если это не долг. Маленькая щедрость возвращается с неожиданной стороны.|«Бант обязателен»|Сделай кому-то маленький подарок без повода.|Подари себе то, что стоит меньше чашки кофе.|Похвали человека, которого редко хвалят.
Фотоаппарат|Красота рядом, но на неё нужно навести резкость. Сегодня побудь охотником за хорошим.|«Не шевелись, ты прекрасно»|Сфотографируй одну красивую мелочь.|Найди на улице что-то своего любимого цвета.|Пересмотри старое фото и вспомни тот день.
Кастрюля|Забота начинается с тёплой еды. Голодное сердце спорит, сытое договаривается.|«Сначала суп, потом драмы»|Приготовь себе что-то тёплое и вкусное.|Поешь за столом, без экрана.|Вспомни блюдо из детства и узнай рецепт.
Праздник полной Луны|Всё освещено, и чувства тоже. Порадуйся тому, что выросло, и не требуй от себя большего сегодня.|«Сегодня я в полном блеске»|Запиши три вещи, за которые благодаришь этот месяц.|Выйди вечером и найди Луну на небе.|Отметь одну свою победу, даже маленькую.
Луна спит|Луны не видно, она отдыхает. Самое время загадать тихое желание и ничего не доказывать.|«Тсс, загадывай шёпотом»|Запиши одно желание на этот месяц.|Выбери, что ты больше не несёшь дальше.|Закончи день раньше обычного.`,
y:`Чувства сильнее обычного, и ты лучше слышишь себя. Хороший момент начать заново.
Хочется надёжности. Займись тем, что даёт опору: едой, деньгами, домом.
Мысли бегут быстро, тянет поговорить. Позвони тому, с кем легко.
День может задевать сильнее. Не спеши с ответом и побудь в тепле.
Легко радоваться и нравиться. Покажи то, что тебе дорого.
Видны все мелочи сразу. Поправь одну, остальные подождут.
Чужие чувства ощущаются как свои. Спроси прямо, а не угадывай.
Всё кажется серьёзнее, чем есть. Дай себе время до утра.
На душе свободно, хочется дальше и больше. Доверься этому желанию.
Чувства хочется убрать подальше и заняться делом. Дела пойдут, но скажи близким доброе слово.
Хочется побыть с теми, кто принимает тебя как есть. Позови друзей или разреши себе чудить.
Сил меньше, зато интуиция тоньше. Отдохни и прислушайся к первому ощущению.`},
ro:{h:'Luna zilei', tap:'Apasă pe Lună, are ceva de spus', you:'Ce înseamnă pentru tine', why:(a,b)=>`Astăzi Luna e ${a}, iar la nașterea ta era ${b}.`, task:'Provocarea zilei', done:'Gata', undo:'Anulează', ok:'Gata, Luna a ținut minte. Mâine va fi aici o scenă nouă.', later:'Sarcina se deschide în ziua aceea.', week:n=>`Făcute în ultimele șapte zile: ${n}`, weekp:'În fiecare zi, o sarcină nouă. Poți sări peste, nu se pierde nimic.', was:'făcut', need:'Introdu data nașterii și Luna va vorbi chiar cu tine.',
s:`Ceai cu Luna|Astăzi e mai bine încet. Jumătate din grabă e inventată de noi, iar o ceașcă de ceai arată asta repede.|„Și cinci minute de liniște sunt o treabă”|Bea un ceai sau o cafea fără telefon.|Fă un lucru de două ori mai încet decât de obicei.|Stai cinci minute la fereastră și nu hotărî nimic.
Sub umbrelă|Emoțiile sunt ca ploaia: vin și trec. Nu trebuie reparate, e destul să aștepți sub umbrelă.|„Ud nu înseamnă rău”|Numește ce simți într-un cuvânt și notează-l.|Spune-i cuiva sincer cum îți merge.|Lasă pe mâine o hotărâre pe care o iei la nervi.
Cartea de noapte|O zi bună pentru curiozitate. Un gând nou schimbă mai mult decât zece griji vechi.|„Întâi citește, apoi fă-ți griji”|Citește cinci pagini din orice carte.|Află un lucru despre care vrei de mult să întrebi.|Notează o frază care ți se potrivește acum.
Scrisoarea|Cineva se gândește la tine și nici el nu scrie primul. Astăzi cuvintele ajung mai ușor.|„Scrie cât ai chef”|Scrie-i unui om la care te gândești des.|Mulțumește pentru ceva ce ți se pare de mult firesc.|Răspunde la mesajul pe care îl tot amâni.
Mugurele|Ce crește aproape nu se vede la început. Nu dezgropa sămânța ca să verifici ce face.|„Udă și așteaptă”|Fă un pas spre un scop, timp de zece minute.|Udă o plantă sau cumpără-ți o ramură vie.|Notează ce ți-a reușit în ultima lună.
Muzica|Corpul înțelege înaintea capului. O melodie potrivită schimbă seara.|„Mai tare, vecinii vor înțelege”|Pune o melodie pe care o iubești din tinerețe.|Dansează acasă o melodie întreagă.|Trimite cuiva o melodie fără explicații.
Barca|Nu totul se vâslește cu mâinile. Uneori ajunge să ridici capul și să vezi unde te duce apa.|„Plutim, nu ne scufundăm”|Lasă un lucru pe care nu îl poți controla.|Plimbă-te fără traseu.|Bea apă și spală-te pe față cu apă rece.
Lumânarea|O zi pentru ce e liniștit și important. Micșorează lumina și zgomotul și vei auzi ce vrei.|„Mai puțină lumină, mai multă claritate”|Petrece seara o jumătate de oră fără ecran.|Notează o dorință pe care nu o spui nimănui.|Aprinde o lumânare sau micșorează lampa și respiră calm.
Oglinda|Te privești mai aspru decât îi privești pe alții. Încearcă să te vezi cu ochii cuiva care te iubește.|„Îmi place ce văd”|Spune-ți în oglindă o vorbă bună.|Poartă o haină în care te simți bine.|Notează trei calități pe care te poți baza.
Mătura|Ce e de prisos în cameră ocupă loc și în cap. O ordine mică aduce o ușurare mare.|„Aruncăm fără judecată”|Fă ordine pe un raft sau într-o geantă.|Șterge douăzeci de poze inutile.|Dă mai departe un lucru care nu îți mai folosește.
Scara spre stea|O dorință mare sperie cât timp nu are prima treaptă. Astăzi ai nevoie doar de ea.|„O treaptă se pune”|Împarte un scop mare în trei pași.|Fă chiar acum cel mai mic dintre pași.|Povestește visul tău cuiva care nu va râde.
Baia cu spumă|Puterea se întoarce prin corp. Grija de tine nu e o răsplată pentru muncă, ci condiția ei.|„Astăzi fac bule”|Fă o baie caldă sau un duș lung.|Culcă-te cu o jumătate de oră mai devreme.|Masează-ți umerii și gâtul trei minute.
Balonul|De departe problema pare mai mică. Ridică-te deasupra ei și vezi ce e în jur.|„De sus totul e mai frumos”|Imaginează-ți ce vei spune despre asta peste un an și notează.|Mergi pe alt drum.|Cere sfatul cuiva care gândește altfel.
Cadoul|E plăcut să dai când nu e o datorie. O mică generozitate se întoarce de unde nu te aștepți.|„Funda e obligatorie”|Fă cuiva un mic cadou fără motiv.|Dăruiește-ți ceva mai ieftin decât o cafea.|Laudă un om care e lăudat rar.
Aparatul foto|Frumusețea e aproape, dar trebuie potrivită claritatea. Astăzi vânează lucruri bune.|„Nu te mișca, e perfect”|Fotografiază un detaliu frumos.|Găsește pe stradă ceva în culoarea ta preferată.|Privește o poză veche și amintește-ți ziua aceea.
Oala|Grija începe cu o mâncare caldă. O inimă flămândă se ceartă, una sătulă se înțelege.|„Întâi supa, apoi dramele”|Gătește-ți ceva cald și bun.|Mănâncă la masă, fără ecran.|Amintește-ți un fel din copilărie și află rețeta.
Sărbătoarea Lunii pline|Totul e luminat, și emoțiile la fel. Bucură-te de ce a crescut și nu-ți cere mai mult astăzi.|„Azi strălucesc cu totul”|Notează trei lucruri pentru care mulțumești lunii acesteia.|Ieși seara și găsește Luna pe cer.|Sărbătorește o reușită a ta, chiar mică.
Luna doarme|Luna nu se vede, se odihnește. E momentul pentru o dorință în liniște, fără nimic de dovedit.|„Sst, dorește în șoaptă”|Notează o dorință pentru luna aceasta.|Alege ce nu mai duci mai departe.|Încheie ziua mai devreme decât de obicei.`,
y:`Emoțiile sunt mai puternice și te auzi mai bine. Un moment bun să începi din nou.
Ai nevoie de siguranță. Ocupă-te de ce îți dă sprijin: mâncare, bani, casă.
Gândurile aleargă, ai chef de vorbă. Sună pe cineva cu care e ușor.
Ziua te poate atinge mai tare. Nu te grăbi cu răspunsul și stai la căldură.
E ușor să te bucuri și să placi. Arată ce îți e drag.
Vezi toate detaliile deodată. Corectează unul, restul așteaptă.
Simți emoțiile altora ca pe ale tale. Întreabă direct, nu ghici.
Totul pare mai serios decât este. Dă-ți timp până dimineață.
E spațiu în suflet, vrei mai departe și mai mult. Ai încredere în dorința asta.
Vrei să pui emoțiile deoparte și să lucrezi. Treaba va merge, dar spune-le celor dragi o vorbă bună.
Vrei să fii cu cei care te acceptă așa cum ești. Cheamă prietenii sau dă-ți voie la trăsnăi.
Ai mai puțină putere, dar o intuiție mai fină. Odihnește-te și ascultă prima senzație.`},
en:{h:'Moon of the day', tap:'Tap the Moon, she has something to say', you:'What it means for you', why:(a,b)=>`The Moon is ${a} today, and at your birth she was ${b}.`, task:'Today’s little task', done:'Done', undo:'Undo', ok:'Done, the Moon will remember. Tomorrow there will be a new scene here.', later:'The task opens on that day.', week:n=>`Done in the last seven days: ${n}`, weekp:'A new task every day. You can skip one, nothing is lost.', was:'done', need:'Enter your date of birth and the Moon will speak to you personally.',
s:`Tea with the Moon|Slowly is better today. Half of the hurry is invented by us, and a cup of tea shows it quickly.|“Five minutes of quiet is also work”|Drink a tea or coffee without your phone.|Do one thing twice as slowly as usual.|Sit by the window for five minutes and decide nothing.
Under an umbrella|Feelings are like rain: they come and they pass. They need no repair, just wait under an umbrella.|“Wet does not mean bad”|Name your feeling in one word and write it down.|Tell someone honestly how you are.|Leave a heated decision until tomorrow.
Night book|A good day for curiosity. One new thought changes more than ten old worries.|“Read first, worry later”|Read five pages of any book.|Find out one thing you have long wanted to ask about.|Write down a phrase that suits you now.
The letter|Someone is thinking of you and not writing first either. Words arrive more easily today.|“Write while you feel like it”|Write to a person you often think about.|Say thank you for something you take for granted.|Answer the message you keep putting off.
The sprout|What grows is almost invisible at first. Do not dig up the seed to check on it.|“Water it and wait”|Take one step towards a goal, for ten minutes.|Water a plant or buy yourself a fresh branch.|Write down what worked out over the last month.
Music|The body understands before the head. One right song changes the evening.|“Louder, the neighbours will understand”|Play a song you have loved since your youth.|Dance to one song at home.|Send someone a song with no explanation.
The boat|Not everything needs rowing. Sometimes it is enough to raise your head and see where the water goes.|“Floating, not sinking”|Let go of one thing you do not control.|Take a walk with no route.|Drink some water and wash your face with cold water.
The candle|A day for what is quiet and important. Turn down light and noise, and you will hear what you want.|“Less light, more clarity”|Spend half an hour in the evening without a screen.|Write down one wish you tell no one.|Light a candle or dim the lamp and breathe calmly.
The mirror|You look at yourself more harshly than at others. Try the eyes of someone who loves you.|“I like what I see”|Tell yourself one kind thing in the mirror.|Wear something you feel good in.|Write down three qualities of yours to lean on.
The broom|Clutter in a room takes up space in the head too. A little order brings great relief.|“Throwing out without trial”|Tidy one shelf or one bag.|Delete twenty photos you do not need.|Give away a thing that no longer serves you.
Ladder to a star|A big wish is frightening until it has a first step. Today you need only that one.|“One step counts”|Split a big goal into three steps.|Take the smallest of the steps right now.|Tell your dream to someone who will not laugh.
Bubble bath|Strength returns through the body. Caring for yourself is not a reward for work but its condition.|“I am bubbling today”|Take a warm bath or a long shower.|Go to bed half an hour earlier.|Massage your shoulders and neck for three minutes.
The balloon|From afar a problem looks smaller. Rise above it and see what is around.|“Everything is prettier from above”|Imagine what you will say about this in a year and write it down.|Take a different road.|Ask advice from someone who thinks differently.
The gift|Giving is a pleasure when it is not a duty. Small generosity returns from an unexpected side.|“The bow is compulsory”|Give someone a small present for no reason.|Give yourself something cheaper than a coffee.|Praise a person who is rarely praised.
The camera|Beauty is close, but it needs focus. Be a hunter of good things today.|“Hold still, this is perfect”|Photograph one beautiful detail.|Find something in your favourite colour outside.|Look at an old photo and remember that day.
The pot|Care begins with warm food. A hungry heart argues, a fed one agrees.|“Soup first, drama later”|Cook yourself something warm and tasty.|Eat at a table, without a screen.|Remember a dish from childhood and find the recipe.
Full Moon party|Everything is lit, and so are feelings. Enjoy what has grown and ask no more of yourself today.|“I am in full shine today”|Write down three things you thank this month for.|Go out in the evening and find the Moon in the sky.|Celebrate one win of yours, even a small one.
The Moon sleeps|The Moon cannot be seen, she is resting. Time to make a quiet wish and prove nothing.|“Hush, wish in a whisper”|Write down one wish for this month.|Choose what you will carry no further.|End the day earlier than usual.`,
y:`Feelings are stronger than usual and you hear yourself better. A good moment to begin again.
You want something solid. Take care of what supports you: food, money, home.
Thoughts run fast and you feel like talking. Call someone you are at ease with.
The day may touch you more deeply. Do not hurry to answer, and stay warm.
It is easy to enjoy and to be liked. Show what is dear to you.
You see every detail at once. Fix one, the rest can wait.
Other people’s feelings seem like your own. Ask directly instead of guessing.
Everything seems more serious than it is. Give yourself until morning.
There is space inside and you want further and more. Trust that wish.
You would rather put feelings away and work. Work will go well, but say a kind word to those close to you.
You want to be with those who accept you as you are. Call friends or allow yourself to be odd.
There is less strength but a finer intuition. Rest and listen to your first impression.`}};
const MD_Z = {
ru:{q:'Где прошёл твой последний день рождения?', p:'Выбери город, где тебя застало начало личного года, время указано под датами. От него зависит, в каких сферах всё происходит.', home:'В городе рождения', edit:'Изменить город', now:c=>`Год посчитан для города: ${c}`, def:c=>`Пока посчитано для города рождения: ${c}`},
ro:{q:'Unde ai petrecut ultima zi de naștere?', p:'Alege orașul în care te-a prins începutul anului personal, ora e scrisă sub date. De el depinde în ce domenii se petrec toate.', home:'În orașul nașterii', edit:'Schimbă orașul', now:c=>`Anul e calculat pentru orașul: ${c}`, def:c=>`Deocamdată e calculat pentru orașul nașterii: ${c}`},
en:{q:'Where did you spend your last birthday?', p:'Choose the city you were in when your personal year began; the time is given under the dates. It decides which areas of life are involved.', home:'In the birth city', edit:'Change the city', now:c=>`The year is cast for: ${c}`, def:c=>`For now it is cast for the birth city: ${c}`}};
