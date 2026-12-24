// Город|латиницей|широта|долгота|часовой пояс
const CITIES = Object.fromEntries(`Кишинёв|Chisinau|47.01|28.86|Europe/Chisinau
Бельцы|Balti|47.76|27.93|Europe/Chisinau
Тирасполь|Tiraspol|46.84|29.63|Europe/Chisinau
Бендеры|Bender|46.83|29.48|Europe/Chisinau
Кагул|Cahul|45.90|28.19|Europe/Chisinau
Комрат|Comrat|46.30|28.66|Europe/Chisinau
Унгены|Ungheni|47.21|27.80|Europe/Chisinau
Сороки|Soroca|48.16|28.30|Europe/Chisinau
Оргеев|Orhei|47.38|28.82|Europe/Chisinau
Москва|Moscow|55.76|37.62|Europe/Moscow
Санкт-Петербург|Saint Petersburg|59.94|30.31|Europe/Moscow
Казань|Kazan|55.79|49.11|Europe/Moscow
Нижний Новгород|Nizhny Novgorod|56.33|44.00|Europe/Moscow
Воронеж|Voronezh|51.67|39.18|Europe/Moscow
Ростов-на-Дону|Rostov-on-Don|47.24|39.71|Europe/Moscow
Краснодар|Krasnodar|45.04|38.98|Europe/Moscow
Сочи|Sochi|43.60|39.73|Europe/Moscow
Мурманск|Murmansk|68.97|33.08|Europe/Moscow
Волгоград|Volgograd|48.71|44.51|Europe/Volgograd
Саратов|Saratov|51.53|46.03|Europe/Saratov
Самара|Samara|53.20|50.15|Europe/Samara
Ижевск|Izhevsk|56.85|53.21|Europe/Samara
Калининград|Kaliningrad|54.71|20.51|Europe/Kaliningrad
Уфа|Ufa|54.74|55.97|Asia/Yekaterinburg
Пермь|Perm|58.01|56.25|Asia/Yekaterinburg
Екатеринбург|Yekaterinburg|56.84|60.61|Asia/Yekaterinburg
Челябинск|Chelyabinsk|55.16|61.40|Asia/Yekaterinburg
Тюмень|Tyumen|57.15|65.53|Asia/Yekaterinburg
Омск|Omsk|54.99|73.37|Asia/Omsk
Новосибирск|Novosibirsk|55.03|82.92|Asia/Novosibirsk
Томск|Tomsk|56.49|84.95|Asia/Tomsk
Красноярск|Krasnoyarsk|56.01|92.87|Asia/Krasnoyarsk
Иркутск|Irkutsk|52.29|104.28|Asia/Irkutsk
Якутск|Yakutsk|62.03|129.73|Asia/Yakutsk
Хабаровск|Khabarovsk|48.48|135.08|Asia/Vladivostok
Владивосток|Vladivostok|43.12|131.89|Asia/Vladivostok
Киев|Kyiv|50.45|30.52|Europe/Kyiv
Харьков|Kharkiv|49.99|36.23|Europe/Kyiv
Одесса|Odesa|46.48|30.73|Europe/Kyiv
Днепр|Dnipro|48.46|35.05|Europe/Kyiv
Львов|Lviv|49.84|24.03|Europe/Kyiv
Запорожье|Zaporizhzhia|47.84|35.14|Europe/Kyiv
Черновцы|Chernivtsi|48.29|25.94|Europe/Kyiv
Донецк|Donetsk|48.02|37.80|Europe/Kyiv
Симферополь|Simferopol|44.95|34.10|Europe/Simferopol
Минск|Minsk|53.90|27.57|Europe/Minsk
Гомель|Gomel|52.44|30.98|Europe/Minsk
Брест|Brest|52.10|23.69|Europe/Minsk
Алматы|Almaty|43.24|76.89|Asia/Almaty
Астана|Astana|51.17|71.43|Asia/Almaty
Шымкент|Shymkent|42.32|69.59|Asia/Almaty
Караганда|Karaganda|49.80|73.10|Asia/Almaty
Актобе|Aktobe|50.28|57.17|Asia/Aqtobe
Актау|Aktau|43.65|51.16|Asia/Aqtau
Ташкент|Tashkent|41.30|69.24|Asia/Tashkent
Самарканд|Samarkand|39.65|66.96|Asia/Samarkand
Бишкек|Bishkek|42.87|74.59|Asia/Bishkek
Душанбе|Dushanbe|38.56|68.79|Asia/Dushanbe
Ашхабад|Ashgabat|37.95|58.38|Asia/Ashgabat
Баку|Baku|40.41|49.87|Asia/Baku
Ереван|Yerevan|40.18|44.51|Asia/Yerevan
Тбилиси|Tbilisi|41.72|44.79|Asia/Tbilisi
Батуми|Batumi|41.65|41.64|Asia/Tbilisi
Рига|Riga|56.95|24.11|Europe/Riga
Вильнюс|Vilnius|54.69|25.28|Europe/Vilnius
Таллин|Tallinn|59.44|24.75|Europe/Tallinn
Бухарест|Bucuresti|44.43|26.10|Europe/Bucharest
Яссы|Iasi|47.16|27.59|Europe/Bucharest
Клуж-Напока|Cluj-Napoca|46.77|23.59|Europe/Bucharest
Тимишоара|Timisoara|45.75|21.23|Europe/Bucharest
Галац|Galati|45.44|28.05|Europe/Bucharest
Рим|Roma|41.90|12.50|Europe/Rome
Милан|Milano|45.46|9.19|Europe/Rome
Венеция|Venezia|45.44|12.33|Europe/Rome
Падуя|Padova|45.41|11.88|Europe/Rome
Тревизо|Treviso|45.67|12.24|Europe/Rome
Верона|Verona|45.44|10.99|Europe/Rome
Болонья|Bologna|44.49|11.34|Europe/Rome
Флоренция|Firenze|43.77|11.26|Europe/Rome
Турин|Torino|45.07|7.69|Europe/Rome
Генуя|Genova|44.41|8.93|Europe/Rome
Триест|Trieste|45.65|13.78|Europe/Rome
Неаполь|Napoli|40.85|14.27|Europe/Rome
Бари|Bari|41.12|16.87|Europe/Rome
Палермо|Palermo|38.12|13.36|Europe/Rome
Катания|Catania|37.50|15.09|Europe/Rome
Кальяри|Cagliari|39.22|9.12|Europe/Rome
Варшава|Warsaw|52.23|21.01|Europe/Warsaw
Краков|Krakow|50.06|19.94|Europe/Warsaw
Вроцлав|Wroclaw|51.11|17.04|Europe/Warsaw
Прага|Prague|50.08|14.44|Europe/Prague
Братислава|Bratislava|48.15|17.11|Europe/Bratislava
Вена|Vienna|48.21|16.37|Europe/Vienna
Будапешт|Budapest|47.50|19.04|Europe/Budapest
София|Sofia|42.70|23.32|Europe/Sofia
Белград|Belgrade|44.79|20.45|Europe/Belgrade
Загреб|Zagreb|45.81|15.98|Europe/Zagreb
Любляна|Ljubljana|46.06|14.51|Europe/Ljubljana
Афины|Athens|37.98|23.73|Europe/Athens
Берлин|Berlin|52.52|13.40|Europe/Berlin
Мюнхен|Munich|48.14|11.58|Europe/Berlin
Гамбург|Hamburg|53.55|9.99|Europe/Berlin
Франкфурт|Frankfurt|50.11|8.68|Europe/Berlin
Дрезден|Dresden|51.05|13.74|Europe/Berlin
Цюрих|Zurich|47.38|8.54|Europe/Zurich
Женева|Geneva|46.20|6.14|Europe/Zurich
Париж|Paris|48.86|2.35|Europe/Paris
Лион|Lyon|45.76|4.84|Europe/Paris
Марсель|Marseille|43.30|5.37|Europe/Paris
Брюссель|Brussels|50.85|4.35|Europe/Brussels
Амстердам|Amsterdam|52.37|4.90|Europe/Amsterdam
Лондон|London|51.51|-0.13|Europe/London
Манчестер|Manchester|53.48|-2.24|Europe/London
Дублин|Dublin|53.35|-6.26|Europe/Dublin
Мадрид|Madrid|40.42|-3.70|Europe/Madrid
Барселона|Barcelona|41.39|2.17|Europe/Madrid
Валенсия|Valencia|39.47|-0.38|Europe/Madrid
Лиссабон|Lisbon|38.72|-9.14|Europe/Lisbon
Стокгольм|Stockholm|59.33|18.07|Europe/Stockholm
Осло|Oslo|59.91|10.75|Europe/Oslo
Копенгаген|Copenhagen|55.68|12.57|Europe/Copenhagen
Хельсинки|Helsinki|60.17|24.94|Europe/Helsinki
Стамбул|Istanbul|41.01|28.98|Europe/Istanbul
Анкара|Ankara|39.93|32.86|Europe/Istanbul
Анталья|Antalya|36.90|30.71|Europe/Istanbul
Тель-Авив|Tel Aviv|32.08|34.78|Asia/Jerusalem
Иерусалим|Jerusalem|31.77|35.21|Asia/Jerusalem
Каир|Cairo|30.04|31.24|Africa/Cairo
Касабланка|Casablanca|33.57|-7.59|Africa/Casablanca
Дубай|Dubai|25.20|55.27|Asia/Dubai
Тегеран|Tehran|35.69|51.39|Asia/Tehran
Карачи|Karachi|24.86|67.01|Asia/Karachi
Дели|Delhi|28.61|77.21|Asia/Kolkata
Мумбаи|Mumbai|19.08|72.88|Asia/Kolkata
Бангкок|Bangkok|13.76|100.50|Asia/Bangkok
Пекин|Beijing|39.90|116.41|Asia/Shanghai
Шанхай|Shanghai|31.23|121.47|Asia/Shanghai
Сеул|Seoul|37.57|126.98|Asia/Seoul
Токио|Tokyo|35.68|139.69|Asia/Tokyo
Сидней|Sydney|-33.87|151.21|Australia/Sydney
Нью-Йорк|New York|40.71|-74.01|America/New_York
Майами|Miami|25.76|-80.19|America/New_York
Торонто|Toronto|43.65|-79.38|America/Toronto
Чикаго|Chicago|41.88|-87.63|America/Chicago
Лос-Анджелес|Los Angeles|34.05|-118.24|America/Los_Angeles
Сан-Франциско|San Francisco|37.77|-122.42|America/Los_Angeles
Мехико|Mexico City|19.43|-99.13|America/Mexico_City
Сан-Паулу|Sao Paulo|-23.55|-46.63|America/Sao_Paulo
Буэнос-Айрес|Buenos Aires|-34.60|-58.38|America/Argentina/Buenos_Aires
Кривой Рог|Kryvyy Rih|47.91|33.39|Europe/Kyiv
Севастополь|Sevastopol|44.61|33.52|Europe/Simferopol
Николаев|Mykolayiv|46.98|31.99|Europe/Kyiv
Винница|Vinnytsya|49.23|28.47|Europe/Kyiv
Луганск|Luhansk|48.57|39.31|Europe/Kyiv
Тараз|Taraz|42.9|71.37|Asia/Almaty
Кызылорда|Qyzylorda|44.85|65.51|Asia/Qyzylorda
Макеевка|Makiyivka|48.05|37.93|Europe/Kyiv
Уральск|Oral|51.25|51.43|Asia/Oral
Павлодар|Pavlodar|52.28|76.97|Asia/Almaty
Усть-Каменогорск|Öskemen|49.97|82.61|Asia/Almaty
Констанца|Constanţa|44.18|28.63|Europe/Bucharest
Семей|Semey|50.42|80.25|Asia/Almaty
Атырау|Atyrau|47.1|51.88|Asia/Atyrau
Чернигов|Chernihiv|51.51|31.29|Europe/Kyiv
Брашов|Braşov|45.65|25.61|Europe/Bucharest
Крайова|Craiova|44.32|23.8|Europe/Bucharest
Туркестан|Turkistan|43.29|68.26|Asia/Almaty
Мессина|Messina|38.19|15.55|Europe/Rome
Тыргу-Муреш|Târgu Mureş|46.54|24.56|Europe/Bucharest
Костанай|Kostanay|53.21|63.62|Asia/Qostanay
Петропавловск|Petropavl|54.87|69.15|Asia/Almaty
Брешиа|Brescia|45.54|10.21|Europe/Rome
Таранто|Taranto|40.46|17.25|Europe/Rome
Парма|Parma|44.8|10.33|Europe/Rome
Прато|Prato|43.88|11.1|Europe/Rome
Модена|Modena|44.65|10.93|Europe/Rome
Орадя|Oradea|47.05|21.92|Europe/Bucharest
Реджо-ди-Калабрия|Reggio Calabria|38.11|15.66|Europe/Rome
Плоешти|Ploieşti|44.95|26.02|Europe/Bucharest
Реджо-Эмилия|Reggio nell'Emilia|44.7|10.63|Europe/Rome
Темиртау|Temirtau|50.05|72.95|Asia/Almaty
Арад|Arad|46.18|21.32|Europe/Bucharest
Ливорно|Livorno|43.54|10.33|Europe/Rome
Брэила|Brăila|45.27|27.97|Europe/Bucharest
Кокшетау|Kokshetau|53.28|69.39|Asia/Almaty
Римини|Rimini|44.06|12.57|Europe/Rome
Местре|Mestre|45.49|12.25|Europe/Rome
Питешты|Piteşti|44.85|24.87|Europe/Bucharest
Фоджа|Foggia|41.46|15.55|Europe/Rome
Бакэу|Bacău|46.57|26.91|Europe/Bucharest
Сибиу|Sibiu|45.8|24.15|Europe/Bucharest
Феррара|Ferrara|44.84|11.62|Europe/Rome
Ачилиа-Кастел Фусано-Остиа Антика|Acilia-Castel Fusano-Ostia Antica|41.76|12.33|Europe/Rome
Салерно|Salerno|40.68|14.79|Europe/Rome
Монца|Monza|45.58|9.27|Europe/Rome
Рудный|Rudnyy|52.97|63.11|Asia/Qostanay
Сиракуза|Siracusa|37.08|15.29|Europe/Rome
Экибастуз|Ekibastuz|51.72|75.32|Asia/Almaty
Бергамо|Bergamo|45.7|9.67|Europe/Rome
Тренто|Trento|46.07|11.12|Europe/Rome
Перуджа|Perugia|43.11|12.39|Europe/Rome
Пескара|Pescara|42.46|14.2|Europe/Rome
Форли|Forlì|44.22|12.04|Europe/Rome
Талдыкорган|Taldykorgan|45.02|78.37|Asia/Almaty
Сату-Маре|Satu Mare|47.8|22.86|Europe/Bucharest
Виченца|Vicenza|45.55|11.55|Europe/Rome
Терни|Terni|42.56|12.64|Europe/Rome
Пиза|Pisa|43.71|10.4|Europe/Rome
Бая-Маре|Baia Mare|47.66|23.57|Europe/Bucharest
Больцано|Bolzano|46.49|11.34|Europe/Rome
Жезказган|Zhezqazghan|47.79|67.71|Asia/Almaty
Жанаозен|Zhanaozen|43.34|52.86|Asia/Aqtau
Бузэу|Buzău|45.15|26.83|Europe/Bucharest
Пятра-Нямц|Piatra Neamţ|46.92|26.33|Europe/Bucharest
Рымнику-Вылча|Râmnicu Vâlcea|45.1|24.37|Europe/Bucharest
Ботошани|Botoşani|47.75|26.67|Europe/Bucharest
Сучава|Suceava|47.63|26.25|Europe/Bucharest
Балхаш|Balqash|46.85|74.98|Asia/Almaty
Ресица|Reşiţa|45.3|21.89|Europe/Bucharest
Дробета-Турну-Северин|Drobeta-Turnu Severin|44.63|22.65|Europe/Bucharest
Бистрица|Bistriţa|47.13|24.5|Europe/Bucharest
Сарканд|Sarqant|45.41|79.92|Asia/Almaty
Тыргу-Жиу|Târgu Jiu|45.05|23.28|Europe/Bucharest
Хунедоара|Hunedoara|45.75|22.9|Europe/Bucharest
Роман|Roman|46.92|26.93|Europe/Bucharest
Бырлад|Bârlad|46.23|27.67|Europe/Bucharest
Дева|Deva|45.88|22.9|Europe/Bucharest
Тырговиште|Târgovişte|44.93|25.46|Europe/Bucharest
Фокшани|Focșani|45.7|27.18|Europe/Bucharest
Тулча|Tulcea|45.18|28.81|Europe/Bucharest
Алба-Юлия|Alba Iulia|46.07|23.58|Europe/Bucharest
Рыбница|Rîbniţa|47.77|29.01|Europe/Chisinau
Дурлешты|Durleşti|47.02|28.76|Europe/Chisinau
Дубоссары|Dubăsari|47.27|29.17|Europe/Chisinau
Единцы|Edineţ|48.17|27.3|Europe/Chisinau
Чадыр-Лунга|Ceadîr-Lunga|46.06|28.83|Europe/Chisinau
Каушаны|Căuşeni|46.64|29.41|Europe/Chisinau
Страшены|Strășeni|47.14|28.61|Europe/Chisinau
Кодру|Codru|46.98|28.82|Europe/Chisinau
Хынчешты|Hînceşti|46.83|28.59|Europe/Chisinau
Флорешты|Floreşti|47.89|28.29|Europe/Chisinau
Дрокия|Drochia|48.04|27.81|Europe/Chisinau
Старые Биличены|Bilicenii Vechi|47.66|28.05|Europe/Chisinau
Слободзея|Slobozia|46.73|29.7|Europe/Chisinau`.split('\n').map(l => { const [n,e,a,b,z] = l.split('|'); return [n,{lat_name:e,lat:+a,lon:+b,tz:z}]; }));
