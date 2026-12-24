/* города, куда люди чаще всего переезжают и ездят: часть света, страна, имена, широта, долгота. Координаты и имена: GeoNames.org, CC BY 4.0 */
const HUBS = `eu|PT|Lisbon|Лиссабон|Lisabona|38.73|-9.15
eu|PT|Porto|Порту|Porto|41.15|-8.61
eu|PT|Faro|Фару|Faro|37.02|-7.93
eu|PT|Funchal|Фуншал|Funchal|32.67|-16.93
eu|PT|Braga|Брага|Braga|41.55|-8.42
eu|ES|Madrid|Мадрид|Madrid|40.42|-3.70
eu|ES|Barcelona|Барселона|Barcelona|41.39|2.16
eu|ES|Valencia|Валенсия|Valencia|39.47|-0.38
eu|ES|Málaga|Малага|Málaga|36.72|-4.42
eu|ES|Sevilla|Севилья|Sevilia|37.38|-5.97
eu|ES|Alicante|Аликанте|Alicante|38.35|-0.48
eu|ES|Bilbao|Бильбао|Bilbao|43.26|-2.93
eu|ES|Palma|Пальма|Palma de Mallorca|39.57|2.65
eu|ES|Las Palmas|Лас-Пальмас|Las Palmas|28.10|-15.42
eu|ES|Santa Cruz de Tenerife|Тенерифе, Санта-Крус|Santa Cruz de Tenerife|28.47|-16.25
eu|MA|Casablanca|Касабланка|Casablanca|33.59|-7.61
eu|MA|Marrakesh|Марракеш|Marrakech|31.63|-8.00
eu|MA|Tangier|Танжер|Tangier|35.77|-5.80
eu|MA|Agadir|Агадир|Agadir|30.42|-9.60
eu|MA|Rabat|Рабат|Rabat|34.01|-6.83
eu|MA|Fes|Фес|Fes|34.03|-5.00
eu|TN|Tunis|Тунис|Tunis|36.82|10.17
eu|TN|Sousse|Сусс|Sousse|35.83|10.64
eu|EG|Cairo|Каир|Cairo|30.06|31.25
eu|EG|Alexandria|Александрия|Alexandria|31.20|29.92
eu|EG|Hurghada|Хургада|Hurghada|27.26|33.81
eu|FR|Paris|Париж|Paris|48.85|2.35
eu|FR|Nice|Ницца|Nisa|43.70|7.27
eu|FR|Lyon|Лион|Lyon|45.75|4.85
eu|FR|Marseille|Марсель|Marsilia|43.30|5.38
eu|FR|Bordeaux|Бордо|Bordeaux|44.84|-0.58
eu|FR|Toulouse|Тулуза|Toulouse|43.60|1.44
eu|FR|Nantes|Нант|Nantes|47.22|-1.55
eu|FR|Strasbourg|Страсбург|Strasbourg|48.58|7.75
eu|IT|Rome|Рим|Roma|41.89|12.51
eu|IT|Milan|Милан|Milano|45.46|9.19
eu|IT|Florence|Флоренция|Florența|43.78|11.25
eu|IT|Bologna|Болонья|Bologna|44.49|11.34
eu|IT|Naples|Неаполь|Napoli|40.85|14.27
eu|IT|Turin|Турин|Torino|45.07|7.69
eu|IT|Venice|Венеция|Veneția|45.44|12.33
eu|IT|Verona|Верона|Verona|45.44|10.99
eu|IT|Bari|Бари|Bari|41.12|16.87
eu|IT|Palermo|Палермо|Palermo|38.12|13.36
eu|IT|Catania|Катания|Catania|37.49|15.07
eu|IT|Cagliari|Кальяри|Cagliari|39.23|9.12
eu|IT|Genoa|Генуя|Genova|44.40|8.94
eu|IT|Treviso|Тревизо|Treviso|45.67|12.24
eu|MT|Valletta|Валлетта|Valletta|35.90|14.51
eu|GB|London|Лондон|Londra|51.51|-0.13
eu|GB|Manchester|Манчестер|Manchester|53.48|-2.24
eu|GB|Edinburgh|Эдинбург|Edinburgh|55.95|-3.20
eu|GB|Bristol|Бристоль|Bristol|51.46|-2.60
eu|GB|Birmingham|Бирмингем|Birmingham|52.48|-1.90
eu|GB|Glasgow|Глазго|Glasgow|55.87|-4.26
eu|GB|Belfast|Белфаст|Belfast|54.60|-5.93
eu|IE|Dublin|Дублин|Dublin|53.33|-6.25
eu|IE|Cork|Корк|Cork|51.90|-8.47
eu|IS|Reykjavík|Рейкьявик|Reykjavík|64.14|-21.90
eu|NL|Amsterdam|Амстердам|Amsterdam|52.37|4.89
eu|NL|Rotterdam|Роттердам|Rotterdam|51.92|4.48
eu|BE|Brussels|Брюссель|Bruxelles|50.85|4.35
eu|BE|Antwerp|Антверпен|Anvers|51.22|4.40
eu|LU|Luxembourg|Люксембург|Luxemburg|49.61|6.13
eu|DE|Berlin|Берлин|Berlin|52.52|13.41
eu|DE|Munich|Мюнхен|München|48.14|11.58
eu|DE|Hamburg|Гамбург|Hamburg|53.55|9.99
eu|DE|Cologne|Кёльн|Köln|50.93|6.95
eu|DE|Frankfurt am Main|Франкфурт-на-Майне|Frankfurt|50.12|8.68
eu|DE|Stuttgart|Штутгарт|Stuttgart|48.78|9.18
eu|DE|Leipzig|Лейпциг|Lipsca|51.34|12.37
eu|CH|Zürich|Цюрих|Zürich|47.37|8.55
eu|CH|Geneva|Женева|Geneva|46.20|6.15
eu|CH|Basel|Базель|Basel|47.56|7.57
eu|AT|Vienna|Вена|Viena|48.21|16.37
eu|AT|Salzburg|Зальцбург|Salzburg|47.80|13.04
eu|AT|Graz|Грац|Graz|47.07|15.44
eu|CZ|Prague|Прага|Praga|50.09|14.42
eu|CZ|Brno|Брно|Brno|49.20|16.61
eu|PL|Warsaw|Варшава|Varșovia|52.23|21.01
eu|PL|Kraków|Краков|Cracovia|50.06|19.94
eu|PL|Gdańsk|Гданьск|Gdańsk|54.35|18.65
eu|PL|Wrocław|Вроцлав|Wrocław|51.10|17.03
eu|SK|Bratislava|Братислава|Bratislava|48.15|17.11
eu|HU|Budapest|Будапешт|Budapesta|47.50|19.04
eu|SI|Ljubljana|Любляна|Ljubljana|46.05|14.51
eu|HR|Zagreb|Загреб|Zagreb|45.81|15.98
eu|HR|Split|Сплит|Split|43.51|16.44
eu|BA|Sarajevo|Сараево|Sarajevo|43.85|18.36
eu|ME|Podgorica|Подгорица|Podgorica|42.44|19.26
eu|RS|Belgrade|Белград|Belgrad|44.80|20.47
eu|RS|Novi Sad|Нови-Сад|Novi Sad|45.25|19.84
eu|AL|Tirana|Тирана|Tirana|41.33|19.82
eu|MK|Skopje|Скопье|Skopje|42.00|21.43
eu|GR|Athens|Афины|Atena|37.98|23.73
eu|GR|Thessaloníki|Салоники|Salonic|40.64|22.93
eu|GR|Heraklion|Ираклион|Heraklion|35.33|25.14
eu|CY|Limassol|Лимасол|Limassol|34.68|33.04
eu|CY|Nicosia|Никосия|Nicosia|35.17|33.35
eu|BG|Sofia|София|Sofia|42.70|23.32
eu|BG|Varna|Варна|Varna|43.22|27.91
eu|BG|Burgas|Бургас|Burgas|42.51|27.47
eu|BG|Plovdiv|Пловдив|Plovdiv|42.15|24.75
eu|RO|Bucharest|Бухарест|București|44.43|26.11
eu|RO|Cluj-Napoca|Клуж-Напока|Cluj-Napoca|46.77|23.60
eu|RO|Timişoara|Тимишоара|Timișoara|45.75|21.23
eu|RO|Braşov|Брашов|Brașov|45.65|25.61
eu|RO|Iaşi|Яссы|Iași|47.17|27.60
eu|RO|Constanţa|Констанца|Constanța|44.18|28.63
eu|MD|Chisinau|Кишинёв|Chișinău|47.01|28.86
eu|UA|Kyiv|Киев|Kyiv|50.45|30.52
eu|UA|Lviv|Львов|Lviv|49.84|24.02
eu|UA|Odesa|Одесса|Odesa|46.49|30.74
eu|BY|Minsk|Минск|Minsk|53.90|27.57
eu|LT|Vilnius|Вильнюс|Vilnius|54.69|25.28
eu|LV|Riga|Рига|Riga|56.95|24.11
eu|EE|Tallinn|Таллин|Talin|59.44|24.75
eu|FI|Helsinki|Хельсинки|Helsinki|60.17|24.94
eu|SE|Stockholm|Стокгольм|Stockholm|59.33|18.07
eu|SE|Gothenburg|Гётеборг|Gothenburg|57.71|11.97
eu|SE|Malmö|Мальмё|Malmö|55.61|13.00
eu|NO|Oslo|Осло|Oslo|59.91|10.75
eu|NO|Bergen|Берген|Bergen|60.39|5.32
eu|DK|Copenhagen|Копенгаген|Copenhaga|55.68|12.57
eu|TR|Istanbul|Стамбул|Istanbul|41.01|28.95
eu|TR|İzmir|Измир|İzmir|38.41|27.14
eu|TR|Antalya|Анталия|Antalya|36.91|30.70
eu|TR|Ankara|Анкара|Ankara|39.92|32.85
eu|RU|Moscow|Москва|Moscova|55.75|37.62
eu|RU|Saint Petersburg|Санкт-Петербург|Sankt Petersburg|59.94|30.31
eu|RU|Sochi|Сочи|Soci|43.60|39.72
eu|RU|Kazan|Казань|Kazan|55.79|49.12
eu|RU|Kaliningrad|Калининград|Kaliningrad|54.71|20.51
eu|RU|Yekaterinburg|Екатеринбург|Yekaterinburg|56.86|60.62
eu|GE|Tbilisi|Тбилиси|Tbilisi|41.69|44.83
eu|GE|Batumi|Батуми|Batumi|41.64|41.63
eu|AM|Yerevan|Ереван|Yerevan|40.18|44.51
eu|AZ|Baku|Баку|Baku|40.38|49.89
eu|IL|Tel Aviv|Тель-Авив|Tel Aviv|32.08|34.78
eu|IL|Haifa|Хайфа|Haifa|32.81|35.00
as|AE|Dubai|Дубай|Dubai|25.08|55.31
as|AE|Abu Dhabi|Абу-Даби|Abu Dhabi|24.45|54.40
as|QA|Doha|Доха|Doha|25.29|51.53
as|OM|Muscat|Маскат|Muscat|23.58|58.41
as|JO|Amman|Амман|Amman|31.96|35.95
as|KZ|Almaty|Алматы|Almatî|43.25|76.91
as|KZ|Astana|Астана|Astana|51.18|71.45
as|UZ|Tashkent|Ташкент|Tașkent|41.26|69.22
as|UZ|Samarkand|Самарканд|Samarkand|39.65|66.96
as|KG|Bishkek|Бишкек|Bișkek|42.87|74.59
as|IN|Mumbai|Мумбаи|Mumbai|19.07|72.88
as|IN|Delhi|Дели|Delhi|28.65|77.23
as|IN|Bengaluru|Бангалор|Bengaluru|12.97|77.59
as|IN|Jaipur|Джайпур|Jaipur|26.92|75.79
as|LK|Colombo|Коломбо|Colombo|6.94|79.85
as|NP|Kathmandu|Катманду|Kathmandu|27.70|85.32
as|TH|Bangkok|Бангкок|Bangkok|13.75|100.50
as|TH|Chiang Mai|Чианг-Май|Chiang Mai|18.79|98.98
as|TH|Phuket|Пхукет|Phuket|7.89|98.40
as|VN|Ho Chi Minh City|Хошимин|Ho Chi Minh City|10.82|106.63
as|VN|Hanoi|Ханой|Hanoi|21.02|105.84
as|VN|Da Nang|Дананг|Da Nang|16.07|108.22
as|KH|Phnom Penh|Пномпень|Phnom Penh|11.56|104.92
as|MY|Kuala Lumpur|Куала-Лумпур|Kuala Lumpur|3.14|101.69
as|MY|George Town|Джорджтаун|George Town|5.41|100.34
as|SG|Singapore|Сингапур|Singapore|1.29|103.85
as|ID|Denpasar|Денпасар|Denpasar|-8.65|115.22
as|ID|Jakarta|Джакарта|Jakarta|-6.21|106.85
as|ID|Yogyakarta|Джокьякарта|Yogyakarta|-7.80|110.36
as|PH|Manila|Манила|Manila|14.60|120.98
as|PH|Cebu City|Себу|Cebu City|10.32|123.89
as|HK|Hong Kong|Гонконг|Hong Kong|22.28|114.17
as|TW|Taipei|Тайбэй|Taipei|25.05|121.53
as|CN|Shanghai|Шанхай|Shanghai|31.22|121.46
as|CN|Beijing|Пекин|Beijing|39.91|116.40
as|CN|Guangzhou|Гуанчжоу|Guangzhou|23.12|113.25
as|CN|Chengdu|Чэнду|Chengdu|30.67|104.07
as|KR|Seoul|Сеул|Seul|37.57|126.98
as|KR|Busan|Пусан|Busan|35.10|129.03
as|JP|Tokyo|Токио|Tokio|35.69|139.69
as|JP|Osaka|Осака|Osaka|34.69|135.50
as|JP|Kyoto|Киото|Kyoto|35.02|135.75
as|JP|Fukuoka|Фукуока|Fukuoka|33.60|130.42
as|JP|Sapporo|Саппоро|Sapporo|43.07|141.35
as|RU|Novosibirsk|Новосибирск|Novosibirsk|55.02|82.93
as|RU|Vladivostok|Владивосток|Vladivostok|43.11|131.87
as|RU|Irkutsk|Иркутск|Irkutsk|52.30|104.29
am|US|New York|Нью-Йорк|New York|40.71|-74.01
am|US|Boston|Бостон|Boston|42.36|-71.06
am|US|Washington|Вашингтон|Washington|38.90|-77.04
am|US|Miami|Майами|Miami|25.77|-80.19
am|US|Orlando|Орландо|Orlando|28.54|-81.38
am|US|Atlanta|Атланта|Atlanta|33.75|-84.39
am|US|Chicago|Чикаго|Chicago|41.85|-87.65
am|US|Austin|Остин|Austin|30.27|-97.74
am|US|Dallas|Даллас|Dallas|32.78|-96.81
am|US|Denver|Денвер|Denver|39.74|-104.98
am|US|New Orleans|Новый Орлеан|New Orleans|29.95|-90.08
am|US|Nashville|Нашвилл|Nashville|36.17|-86.78
am|US|Los Angeles|Лос-Анджелес|Los Angeles|34.05|-118.24
am|US|San Francisco|Сан-Франциско|San Francisco|37.77|-122.42
am|US|San Diego|Сан-Диего|San Diego|32.72|-117.16
am|US|Seattle|Сиэтл|Seattle|47.61|-122.33
am|US|Portland|Портленд|Portland|45.52|-122.68
am|US|Las Vegas|Лас-Вегас|Las Vegas|36.17|-115.14
am|US|Phoenix|Финикс|Phoenix|33.45|-112.07
am|US|Honolulu|Гонолулу|Honolulu|21.31|-157.86
am|CA|Toronto|Торонто|Toronto|43.65|-79.38
am|CA|Montréal|Монреаль|Montreal|45.51|-73.59
am|CA|Vancouver|Ванкувер|Vancouver|49.25|-123.12
am|CA|Calgary|Калгари|Calgary|51.05|-114.09
am|CA|Halifax|Галифакс|Halifax|44.64|-63.58
am|MX|Mexico City|Мехико|Mexico|19.43|-99.13
am|MX|Guadalajara|Гвадалахара|Guadalajara|20.68|-103.35
am|MX|Mérida|Мерида|Mérida|20.97|-89.62
am|MX|Cancún|Канкун|Cancún|21.17|-86.85
am|MX|Playa del Carmen|Плая-дель-Кармен|Playa del Carmen|20.63|-87.08
am|CU|Havana|Гавана|Havana|23.13|-82.38
am|DO|Santo Domingo|Санто-Доминго|Santo Domingo|18.47|-69.89
am|DO|Punta Cana|Пунта-Кана|Punta Cana|18.58|-68.40
am|PR|San Juan|Сан-Хуан|San Juan|18.47|-66.11
am|CR|San José|Сан-Хосе|San José|9.93|-84.08
am|PA|Panama City|Панама|Panama City|8.99|-79.52
am|CO|Bogotá|Богота|Bogotá|4.61|-74.08
am|CO|Medellín|Медельин|Medellín|6.25|-75.57
am|CO|Cartagena|Картахена|Cartagena de Indias|10.40|-75.49
am|EC|Quito|Кито|Quito|-0.23|-78.52
am|PE|Lima|Лима|Lima|-12.04|-77.03
am|PE|Cusco|Куско|Cusco|-13.53|-71.97
am|BR|São Paulo|Сан-Паулу|São Paulo|-23.55|-46.64
am|BR|Rio de Janeiro|Рио-де-Жанейро|Rio de Janeiro|-22.91|-43.18
am|BR|Florianópolis|Флорианополис|Florianópolis|-27.60|-48.55
am|BR|Salvador|Салвадор|Salvador|-12.98|-38.49
am|BR|Fortaleza|Форталеза|Fortaleza|-3.72|-38.54
am|BR|Brasília|Бразилия|Brasilia|-15.78|-47.93
am|UY|Montevideo|Монтевидео|Montevideo|-34.90|-56.19
am|AR|Buenos Aires|Буэнос-Айрес|Buenos Aires|-34.61|-58.38
am|AR|Córdoba|Кордова|Córdoba|-31.41|-64.19
am|AR|Mendoza|Мендоса|Mendoza|-32.89|-68.85
am|CL|Santiago|Сантьяго|Santiago de Chile|-33.46|-70.65
am|CL|Valparaíso|Вальпараисо|Valparaíso|-33.04|-71.63
af|ZA|Cape Town|Кейптаун|Cape Town|-33.93|18.42
af|ZA|Johannesburg|Йоханнесбург|Johannesburg|-26.20|28.04
af|ZA|Durban|Дурбан|Durban|-29.86|31.03
af|NA|Windhoek|Виндхук|Windhoek|-22.56|17.08
af|KE|Nairobi|Найроби|Nairobi|-1.28|36.82
af|KE|Mombasa|Момбаса|Mombasa|-4.05|39.66
af|TZ|Zanzibar|Занзибар|Zanzibar|-6.16|39.20
af|TZ|Dar es Salaam|Дар-эс-Салам|Dar es Salaam|-6.82|39.27
af|MU|Port Louis|Порт-Луи|Port Louis|-20.16|57.50
af|RE|Saint-Denis|Сен-Дени|Saint-Denis|-20.88|55.45
af|SC|Victoria|Виктория|Victoria|-4.62|55.46
af|RW|Kigali|Кигали|Kigali|-1.95|30.06
af|GH|Accra|Аккра|Accra|5.56|-0.20
af|SN|Dakar|Дакар|Dakar|14.69|-17.44
af|CV|Praia|Прая|Praia|14.93|-23.51
af|NG|Lagos|Лагос|Lagos|6.45|3.39
af|ET|Addis Ababa|Аддис-Абеба|Addis Ababa|9.02|38.75
oc|AU|Sydney|Сидней|Sydney|-33.87|151.21
oc|AU|Melbourne|Мельбурн|Melbourne|-37.81|144.96
oc|AU|Brisbane|Брисбен|Brisbane|-27.47|153.03
oc|AU|Perth|Перт|Perth|-31.95|115.86
oc|AU|Adelaide|Аделаида|Adelaide|-34.93|138.60
oc|AU|Gold Coast|Голд Коуст|Gold Coast|-28.00|153.43
oc|AU|Cairns|Кернс|Cairns|-16.92|145.77
oc|AU|Hobart|Хобарт|Hobart|-42.88|147.33
oc|AU|Darwin|Дарвин|Darwin|-12.46|130.84
oc|NZ|Auckland|Окленд|Auckland|-36.85|174.76
oc|NZ|Wellington|Веллингтон|Wellington|-41.29|174.78
oc|NZ|Christchurch|Крайстчёрч|Christchurch|-43.53|172.63
oc|NZ|Queenstown|Квинстаун|Queenstown|-45.03|168.66
oc|FJ|Suva|Сува|Suva|-18.14|178.43
oc|PF|Papeete|Папеэте|Papeete|-17.53|-149.57
oc|NC|Nouméa|Нумеа|Nouméa|-22.27|166.45`.split('\n').map(l => { const [reg, cc, en, ru, ro, lat, lon] = l.split('|'); return {reg, cc, names:{en, ru, ro}, region:{en:'', ru:'', ro:''}, lat:+lat, lon:+lon, hub:true}; });
