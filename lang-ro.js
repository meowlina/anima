PACKS.ro = {
SIGNS:['Berbec','Taur','Gemeni','Rac','Leu','Fecioară','Balanță','Scorpion','Săgetător','Capricorn','Vărsător','Pești'],
SIGN_IN:['în Berbec','în Taur','în Gemeni','în Rac','în Leu','în Fecioară','în Balanță','în Scorpion','în Săgetător','în Capricorn','în Vărsător','în Pești'],
ELS:['Foc','Pământ','Aer','Apă'],
NAMES:{sun:'Soare',moon:'Luna',mercury:'Mercur',venus:'Venus',mars:'Marte',jupiter:'Jupiter',saturn:'Saturn',uranus:'Uranus',neptune:'Neptun',pluto:'Pluto',node:'Nodul Nord',chiron:'Chiron',lilith:'Lilith',asc:'Ascendent',mc:'MC'},
IN_SIGN:{
sun: split(`
Curajul de a începe fără garanții|Nerăbdare: interesul se stinge când trece noutatea|Simți „eu exist” când acționezi. Cât aștepți permisiunea, energia scade; începi, și ea revine.
Stabilitate și puterea de a duce lucrurile la un rezultat palpabil|Încăpățânare și teama de a pierde ce e cunoscut|Te recunoști prin ce se poate atinge, aduna și păstra. Ritmul e lent, dar ce construiești durează.
Minte vie, care leagă oameni și idei|Risipire: multe începute, puține trăite până la capăt|Exiști în schimb de idei. Fără discuții și informații noi pare că viața stă pe loc.
Memorie adâncă a sentimentelor și darul de a crea „ai tăi”|Supărările se păstrează în tăcere, mult timp|Eul tău se sprijină pe siguranța emoțională. În afară poate fi o carapace, și puțini știu cât simți sub ea.
Generozitate, căldură, puterea de a-i aprinde pe alții|Dependență dureroasă de recunoaștere|Ai nevoie să fii sursă de lumină, nu un detaliu în povestea altcuiva. Fără răspuns te stingi, deși rar recunoști.
Precizie, măiestrie, talentul de a îmbunătăți|Un critic interior care nu-și ia zi liberă|Te respecți pentru utilitate și calitate. Pericolul e că „destul de bine” s-ar putea să nu vină niciodată.
Simțul măsurii, diplomație, gust|Părerea ta se pierde încercând să mulțumești pe toată lumea|Te vezi în oglinda relațiilor. Maturizarea începe acolo unde alegi o parte, chiar dacă cineva se supără.
Forță psihologică, loialitate, puterea de a trece prin crize|Control și suspiciune în loc de a cere apropiere|Trăiești în adânc. Superficialul te obosește, iar autenticul te sperie și te atrage deodată.
Încredere în mai bine, privire largă, sinceritate|Mai multe promisiuni decât puteri|Ai nevoie de orizont: drum, studiu, sens. Fără un scop mare începi să te cerți cu mărunțișurile.
Rezistență, responsabilitate, calcul pe termen lung|Sentimente amânate pe un „mai târziu” care nu vine|Te construiești ca un munte: încet și serios. Cu anii devine mai ușor și mai tânăr înăuntru.
Privire independentă, simțul viitorului|Distanță rece când apropierea e prea mare|Rămâi tu prin a fi altfel. Paradoxul: ai nevoie și de libertate, și de haita ta.
Empatie, imaginație, simț pentru nespus|Dizolvare în alții și fugă de realitate|Granițele eului tău sunt subțiri. Absorbi atmosfera și adesea nu știi unde se termină starea altcuiva.`),
moon: split(`
Revenire emoțională rapidă, sentimente directe|Izbucniri pe care le regreți apoi|Sentimentul devine imediat acțiune. E mai ușor să te enervezi decât să recunoști că doare.
Calm, loialitate, alinare prin căldură și casă|Rămânerea în obișnuit, chiar când nu te mai hrănește|Siguranța e fizică: mâncare, somn, atingere, bani în cont. Schimbările bruște te lovesc mai tare decât se vede.
Ușurință, talentul de a pune orice sentiment în cuvinte|O minte neliniștită care nu tace noaptea|Trăiești sentimentele prin conversație. Dacă n-ai cu cine vorbi, emoția se învârte în cap.
Grijă profundă și intuiție puternică|Schimbări de dispoziție și agățare de trecut|Emoțiile vin ca mareele. Ții minte tonul cu care s-a spus ceva acum ani, ceea ce te ajută să înțelegi oamenii și te împiedică să lași.
Inimă caldă, talentul de a sărbători|Mândria ascunde rana: „totul e bine”|Ai nevoie să simți că ești pe primul loc. Ceri asta prin aluzii și te întristezi când nu sunt prinse.
Grijă prin fapte, atenție la detalii|Neliniștea se deghizează în control și critică|Ca să te calmezi, faci ordine. Cel mai greu e să primești grija fără s-o fi meritat.
Tact, nevoie de frumos și înțelegere|Conflictul se amână până e prea târziu|Simți nemulțumirea altora aproape fizic. Netezești colțurile și uiți să te întrebi ce vrei tu.
Puterea de a simți până la fund și de a nu te teme de durerea altuia|Gelozie, teste, evidența secretă a rănilor|Încrederea se dă o dată și pentru mult timp. Trădarea o ține minte corpul, nu doar memoria.
Optimism, speranță care revine repede|Fuga în planuri în loc de a trăi tristețea|Te vindecă mișcarea, drumul, râsul și sensul. Sentimentele grele se sar ușor, dar te așteaptă după colț.
Stăpânire de sine, sprijin la necaz|Senzația că te poți baza doar pe tine|Sentimentele au învățat devreme să fie „adulte”. A cere ajutor pare slăbiciune, deși cei apropiați așteaptă asta.
Cap limpede în emoții, prietenie fără presiune|Detașare exact când e nevoie de apropiere|Îți privești sentimentele din lateral. Te liniștesc înțelegerea și libertatea, iar cocoloșeala te sufocă.
Sensibilitate uriașă, imaginație creatoare|Emoțiile altora luate drept ale tale|Ești ca o ușă deschisă. Singurătatea, apa, muzica și somnul sunt igiena sentimentelor tale.`),
mercury: split(`
Decizii rapide, vorbire directă|Întreruperi și concluzii înainte de sfârșitul frazei|Gând ca o scânteie: cea mai bună idee vine prima.
Temeinicie, minte practică|Greu îți schimbi părerea, chiar văzând faptele|Gândești încet și ții minte pentru totdeauna, cel mai bine prin mâini și experiență.
Învățare instantanee, simțul limbii|Superficialitate, douăzeci de taburi deschise|Mintea joacă pe mai multe table deodată și se plictisește cu una.
Memorie, auzul printre rânduri|Subiectivitate: logica e colorată de supărare|Gândești în imagini și amintiri; faptele rămân dacă au un sentiment în spate.
Vorbire convingătoare, vie|Critica ideii se simte ca o critică a ta|Vorbești și lumea ascultă. Gândurile tale au nevoie de scenă.
Analiză, formulări exacte|Blocaj în detalii și îndoieli|Vezi greșeala înaintea întregului. Un instrument rar și un vecin obositor.
Vezi ambele părți|Cântărire fără sfârșit în loc de decizie|Gândul se naște în dialog: în doi mintea ta e mai ageră decât în singurătate.
Perspicacitate de detectiv|Suspiciune și cuvinte care lovesc unde doare|Auzi ce se tace. Pui întrebări mai adânci decât le e comod oamenilor.
Idei mari, talent de a preda și inspira|Exagerare și neglijarea detaliilor|Mintea caută direct sensul și adună dovezile după aceea.
Gândire strategică, structură clară|Pesimism sub masca realismului|Gândești în etape și termene. Cuvinte puține, dar pe ele se poate construi.
Originalitate, gândire înaintea timpului|Ceartă de dragul certei, încăpățânare în teorii|Ideile vin ca un fulger, apoi trebuie să explici cum ai ajuns acolo.
Cunoaștere intuitivă, minte poetică|Distragere, logică greu de explicat|Absorbi sensul întreg, ca pe muzică. Precizia se antrenează separat.`),
venus: split(`
Curaj în dragoste, puterea de a aprinde|Răcire după ce cucerirea s-a încheiat|Iubești fierbinte și imediat. Îți place când scânteia se vede și intențiile sunt clare.
Senzualitate, loialitate, gustul vieții|Posesivitate|Pentru tine iubirea trăiește în corp, în lucruri și în constanță.
Flirt, ușurință, interes pentru om|Sentimentele se discută în loc să se trăiască|Te îndrăgostești de o conversație. Plictiseala strică relația mai repede decât cearta.
Tandrețe, devotament, darul de a face un cămin|Legare prin grijă și vinovăție|Iubești așa cum învelești pe cineva cu pătura și aștepți la fel, fără cuvinte.
Iubire generoasă, de sărbătoare|Nevoie de dovezi și atenție|Iubirea trebuie să se vadă. Jumătățile de măsură și neclaritatea rănesc demnitatea.
Grijă în lucruri mici, selectivitate|Cicăleală și senzația că iubirea trebuie meritată|Îți arăți sentimentul ajutând. E mai greu să primești iubire decât s-o dai.
Farmec, parteneriat, estetică|Teama de singurătate și acord de dragul păcii|Ai nevoie de frumos și reciprocitate ca de aer.
Pasiune, devotament absolut|Totul sau nimic, gelozie, teste|Iubești întreg și simți falsul imediat. Legăturile ușoare rar te satură.
Libertate, umor, generozitate|Fugă când devine serios|Te atrag oamenii de departe, cu poveste și orizont.
Statornicie, intenții serioase|Reținere luată drept răceală|Verifici iubirea prin timp și fapte. Ce alegi, protejezi.
Prietenie în iubire, toleranță la ciudățenii|Distanță ca răspuns la pretenții|Ai nevoie de cineva cu care să fii și împreună, și separat.
Romantism, compasiune, iertare|Idealizare și rol de salvator|Iubești potențialul omului mai mult decât omul. De aici minunile și dezamăgirile.`),
mars: split(`
Voință puternică, reacție instantanee|Irascibilitate și lucru în salturi|Energie directă și curată: văd, vreau, merg. Îi trebuie sport și un scop, altfel caută ceartă.
Rezistență, perseverență|Răbdare lungă, apoi explozie|Pornești încet, dar e aproape imposibil să te oprească cineva.
Agilitate, lupta cu vorba|Energia se duce în discuții despre treabă|Acționezi repede în mai multe direcții și pierzi forță în monotonie.
Apărarea celor dragi, perseverență prin sentiment|Agresivitate pasivă în loc de „mă supără”|Acționezi în valuri, după dispoziție. Pentru ai tăi poți orice.
Elan, carismă, darul de a conduce|Mândria nu te lasă să te retragi la timp|Faci totul cu amploare, cel mai bine când se vede.
Acțiune precisă, de calitate|Supraîncărcare cu detalii, iritare la imperfect|Forța ta e metoda: pas cu pas până unde alții renunță.
Strategie, darul negocierii|Furia nu e recunoscută și iese ca răceală|Acționezi prin alianțe. E mai greu să decizi în singurătate decât să convingi doi oameni.
Concentrare de fier, curaj|Acumulare de supărări și răzbunare prin tăcere|Nu arăți cât de mult vrei. Lovești o dată și precis.
Entuziasm, încredere în succes|Pornire din entuziasm, fără calculul puterilor|Un scop dincolo de orizont îți dă energie. Rutina o mănâncă.
Disciplină, ambiție, sânge rece|Muncă în loc de viață|Forța se aprinde sub responsabilitate. Poți răbda pentru rezultat.
Mișcări neobișnuite, independență|Revoltă contra oricărui „trebuie”|Acționezi după planul tău. Sub constrângere îți pierzi toată puterea.
Flexibilitate, acțiune intuitivă|Scurgere de energie, evitarea conflictului|Ajungi la țintă pe un curent lateral. Te poate inspira cineva, nu te poate obliga.`),
asc: split(`
Franchețe, energie vie|Lași o impresie mai tăioasă decât ce simți înăuntru|Intri în nou din fugă. Oamenii văd un luptător și rar ghicesc îndoielile.
Prezență calmă, atrăgătoare|Intrare lentă în schimbări|Emani siguranță. E inutil să te grăbească cineva.
Sociabilitate, un aer mereu tânăr|Unii te pot lua în glumă|Întâmpini lumea cu o întrebare. Fața și mâinile vorbesc înaintea cuvintelor.
Blândețe, căldură care apropie|Te închizi la cea mai mică amenințare|Întâi pipăi atmosfera. Încrederea te deschide treptat.
Strălucire, demnitate, căldură|Siguranța vizibilă te împiedică să ceri sprijin|Te remarcă lumea chiar și când nu plănuiești.
Concentrare, atenție|Tensiune și autocontrol în public|Dai impresia că știi cum trebuie. Înăuntru se desfășoară o inspecție.
Farmec, tact, maniere frumoase|Masca amabilității|E ușor cu tine din primele minute. Altora le e greu să vadă ce nu-ți place.
Magnetism, privire puternică|Oamenii simt distanța și se tem puțin|Vezi mai mult decât arăți, și asta se simte fără cuvinte.
Deschidere, umor, energie care inspiră|Impresia că ție îți e mereu bine|Întâmpini lumea ca pe o călătorie. În spatele ușurinței, mulți nu observă miezul serios.
Seriozitate, autoritate|Dai impresia de răceală și de vârstă mai mare|Viața a început cu „trebuie”. Cu anii, fața și caracterul se luminează.
Neobișnuit, prietenie|Impresia de detașare|Stai de la început puțin la o parte, și tocmai asta atrage.
Imagine blândă, schimbătoare|Oamenii proiectează asupra ta așteptările lor|Ești ca apa: fiecare vede ce e al lui. E important să știi cine ești fără spectatori.`)},
J_SIGN:['când ai curajul să pornești înaintea altora','când nu te grăbești și aduni','prin contacte, texte și învățare','prin casă, familie și încredere','când urci pe scenă și împarți generos','prin măiestrie și utilitate','prin parteneri, alianțe și frumos','prin crize, psihologie și resurse comune','prin studii, călătorii și credința în ceva mai mare','prin strategie și răbdare','prin comunități și idei neobișnuite','prin creație, compasiune și intuiție'],
S_SIGN:['E înfricoșător să acționezi fără aprobare. Lecția: dreptul la inițiativă.','Teama de lipsuri. Lecția: valoarea ta nu e suma din cont.','Teama de a spune o prostie. Lecția: să vorbești fără să aștepți formularea perfectă.','Sentimentele par periculoase. Lecția: găsește casa din interiorul tău.','Teama de a ieși în lumină și de a nu primi recunoaștere. Lecția: dreptul de a străluci fără merite.','Teama de greșeală. Lecția: calitate fără autopedepsire.','Teama de dependență în cuplu. Lecția: o înțelegere sinceră în loc de a face pe plac.','Teama de a pierde controlul. Lecția: încredere care suportă adevărul.','Criza credinței. Lecția: propria filosofie în locul adevărurilor altora.','Teama de a nu corespunde. Lecția: autoritate din interior, nu din funcție.','Teama de a rămâne pe dinafară. Lecția: grupul tău fără să te pierzi.','Vină vagă și neliniște. Lecția: dă formă sentimentelor fine.'],
HOUSE:['înfățișarea și caracterul','banii și valoarea de sine','vorbirea, învățarea, cercul apropiat','casa, familia, rădăcinile','iubirea, creația, copiii','rutina, munca, corpul','parteneriatul și căsnicia','intimitatea, crizele, banii comuni','străinătatea, educația, viziunea despre lume','cariera și reputația','prietenii, comunitățile, planurile','solitudinea, secretele, inconștientul'],
IN_HOUSE:{
sun:['Te văd toți imediat; viața se construiește în jurul definirii de sine.','Respectul de sine e legat de banii tăi.','Menirea trece prin cuvânt, studiu și contacte.','Rădăcinile și casa te definesc mai mult decât pare.','Prinzi viață când creezi, te îndrăgostești și te joci.','Forța ta e în măiestria de zi cu zi.','Te cunoști prin partener; singurătatea pare incompletă.','Devii tu prin crize, încredere și renaștere.','Te formează străinătatea, studiul și căutarea sensului.','Viața cere un rol public și un nume.','Te deschizi în echipă și printre oameni cu aceleași idei.','O mare parte din tine e ascunsă; puterile vin în liniște.'],
moon:['Sentimentele ți se citesc pe față.','Liniștea depinde de economii.','Te liniștesc conversația și mișcarea.','Casa e un întreg univers emoțional.','Sentimentele caută joc și creație.','Dispoziția se vede imediat în corp și în rutină.','Climatul emoțional depinde de partener.','Simți secretele altora și te temi de pierderi bruște.','Sufletul e liniștit pe drum și departe de casă.','Oamenii se atașează ușor de imaginea ta publică.','Prietenii devin familie.','Sentimentele rămân adesea neclare chiar și pentru tine; visele contează.'],
mercury:['Vorbești înainte să te prezinți.','Câștigi prin cuvânt și idei.','Mintea e în elementul ei: limbi, texte, oameni.','Gândurile se întorc la casă și la trecut.','Gândire creativă și jucăușă.','Talent pentru sisteme, analiză și meșteșug.','Ai nevoie de un partener cu care e interesant să vorbești.','Minte de cercetător: psihologie, secrete, bani.','Înveți și îi înveți pe alții, intri ușor în alte culturi.','Carieră prin vorbire, text sau comerț.','Ideile se nasc în cercul alor tăi.','Gândești în tăcere; știi multe și nu spui.'],
venus:['Farmec natural și grijă pentru frumusețe.','Atragi lucruri și bani prin gust.','Farmeci prin cuvânt.','Ai nevoie de o casă frumoasă ca să fii bine.','Romantismul și talentul merg mână în mână.','Iubirea apare în muncă și grijă.','Nevoie puternică de uniune și priceperea de a o păstra.','Iubire adâncă, cu resurse comune și un secret.','Te atrag străinii, profesorii, călătoriile.','Farmecul ajută cariera.','Iubirea crește din prietenie.','Înclinație spre sentimente secrete sau de sacrificiu.'],
mars:['Forță, spirit sportiv, provocare în înfățișare.','Câștigi banii prin luptă și activitate.','Limbă ascuțită, dezbateri, viteză.','Independența s-a călit acasă; energia fierbe în spatele ușii închise.','Pasiune, adrenalină, competiție.','Muncești până la epuizare; corpul cere efort fizic.','Parteneri puternici, conflicte aprinse.','Intensitate în intimitate și în crize.','Lupți pentru convingeri.','Ambiție și rivalitate în carieră.','Lider în grup.','Furia se ascunde și se consumă în secret.'],
jupiter:['Optimismul și generozitatea deschid uși.','Banii vin ușor și pleacă ușor.','Noroc prin cunoștințe și cunoscuți.','Casă cu ușa deschisă; sprijinul neamului.','Noroc în creație și iubire.','Condiții și oameni buni la muncă.','Partenerul aduce creștere.','Ajutorul vine în criză; resursele comune te susțin.','Noroc în străinătate și la studii.','Reputația și protectorii lucrează pentru tine.','Prieteni influenți și buni.','Protecție invizibilă: totul se rezolvă în ultimul moment.'],
saturn:['Te maturizezi devreme, te privești cu asprime.','Bani prin disciplină, teama de lipsuri.','Prudență în cuvinte, putere în cunoașterea adâncă.','Simțul datoriei față de familie.','E greu să te joci și să ceri iubire.','Responsabilitate pentru tot, risc de suprasolicitare.','Uniuni serioase, mai bune la maturitate.','Încrederea vine încet, dar pentru mult timp.','Educația și credința vin cu efort și devin sprijin.','Urcuș lung spre o autoritate reală.','Prieteni puțini, dar pe ani.','Muncă interioară solitară, despre care nu știe nimeni.'],
uranus:['Unicitate și cotituri bruște.','Venit în salturi, câștig liber.','Gânduri ca fulgerul.','Mutări sau o familie neobișnuită.','Iubirea e bruscă.','Ai nevoie de program liber.','Partener neobișnuit, nevoie acută de libertate.','Schimbări bruște în intimitate și finanțe.','Educație neobișnuită, schimbarea bruscă a vederilor.','Carieră cu cotituri neașteptate.','Un cerc de originali.','Revelații din inconștient.'],
neptune:['Imagine misterioasă, piele subțire.','Banii se scurg fără evidență; talent de a câștiga prin creație.','Imaginație, confuzie în fapte.','Un secret de familie sau idealizarea casei.','Romantism și inspirație.','Corp sensibil, contează o rutină curată.','Idealizarea partenerului.','Adâncime mistică, granițe subțiri în intimitate.','Căutare spirituală.','Vocație creativă sau de ajutor.','Visuri, iluzii despre prieteni.','Intuiție puternică și vise.'],
pluto:['Magnetism și puterea de a renaște.','Tema puterii și a banilor.','Cuvântul ca armă și leac.','Scenarii de familie adânci, pe care le schimbi.','Pasiuni și creație puternică.','Obsesia muncii.','Relațiile te schimbă din temelii.','Forță psihologică, interes pentru interzis.','Schimbarea completă a viziunii despre lume.','Dorința de influență.','Grupuri puternice, luptă pentru rol.','Putere ascunsă și temeri adânci.'],
node:['Învață să te alegi pe tine.','Construiește-ți propriile sprijine.','Vorbește și întreabă.','Creează o casă, interioară și reală.','Riscă, creează, bucură-te.','Pune ordine pas cu pas.','Învață să fii în doi.','Ai încredere și împarte.','Mergi după sens, în lumea mare.','Ieși într-un loc vizibil.','Lucrează pentru un viitor comun.','Ai încredere în tăcere și dă drumul.'],
chiron:['Rana „ceva e în neregulă cu mine”; darul de a susține eul altora.','Rana valorii de sine; darul de a vedea valoarea altora.','Rana de a nu avea voce; darul de a găsi cuvinte.','Rana casei; darul de a crea siguranță.','Rana copilului neiubit; darul de a aprinde bucuria.','Rana imperfecțiunii; darul de a vindeca prin fapte.','Rana respingerii; darul de a înțelege cuplurile.','Rana trădării; darul de a însoți în crize.','Rana credinței; darul de mentor.','Rana nerecunoașterii; darul de a conduce.','Rana excluderii; darul de a-i aduna pe ai tăi.','Rana singurătății; darul compasiunii profunde.']},
LILITH:['Dorința ascunsă de a câștiga cu orice preț și o furie de care îți e rușine.','Atracția ascunsă spre lux și posesie, teama de a recunoaște „vreau”.','Ispita jocului de cuvinte și a jocului dublu, setea de a ști totul despre toți.','Nevoia secretă de a fi unicul copil, manipulare prin grijă.','Sete de adorație, ascunsă în spatele modestiei sau ironiei.','Dorința obsesivă de puritate și perfecțiune, rușine față de corp.','Putere prin farmec, teama de abandon.','Atracție spre interzis, putere și apropiere periculoasă.','Dorința de a avea mereu dreptate și de a nu te lega de nimic.','Foame secretă de statut și teama de slăbiciune.','Nevoia de a șoca, răceala ca armă.','Ispita de a dispărea, a te dizolva, a deveni victimă sau salvator.'],
NODE_SIGN:['de la a face pe plac la propriul „eu vreau”','de la dramă la liniște și valori simple','de la adevăruri gata făcute la curiozitate','de la control la tandrețe','de la mulțime la strălucirea personală','de la haos la ordine și utilitate','de la jocul solitar la parteneriat','de la confortul obișnuit la profunzime','de la mărunțișuri la un sens mare','de la dependența de familie la propriul vârf','de la setea de atenție la o cauză comună','de la controlul detaliilor la încredere'],
PARTNER:['Atragi oameni direcți, curajoși, uneori tăioși. Contează ca omul să aibă inițiativă.','Ai nevoie de cineva calm, senzual, de încredere. Preferi faptele promisiunilor.','Te atrag cei isteți, ușori, vorbăreți. Nestatornicia lor e parte din farmec și din neliniștea ta.','Atragi oameni grijulii și vulnerabili; relația devine repede familie.','Te atrag cei strălucitori și mândri. Uniunea se ține pe admirație reciprocă.','Îți plac cei ordonați și atenți; iubire prin ajutor și viața de zi cu zi.','Cauți egalitate, tact și frumos; devine greu când amândoi evitați cearta.','Atragi oameni puternici și închiși; relația îi schimbă pe amândoi.','Ai nevoie de un om cu orizont: străin, savant, călător.','Alegi oameni maturi și ambițioși, uneori mai în vârstă.','Te atrag cei neobișnuiți și liberi; prietenia contează mai mult decât ritualurile.','Te atrag cei blânzi, creativi, misterioși; ai grijă ca iubirea să nu devină salvare.'],
MONEY:['Banii vin din inițiativă și viteză. Punct slab: cheltuieli impulsive.','Știi să economisești și cunoști prețul lucrurilor. Venitul iubește stabilitatea.','Mai multe surse deodată: texte, vânzări, intermediere. E nevoie de evidență.','Venitul e legat de grijă, casă, familie și depinde de dispoziție.','Câștigi prin nume și creație, îți place să cheltui frumos.','Venitul crește cu măiestria. Ai obiceiul să ceri mai puțin decât merită munca.','Bani prin parteneri, estetică, negocieri.','Talent pentru banii altora: investiții, procente, proiecte de criză.','Venit din cunoaștere, străinătate, predare. Pericolul: optimism în loc de calcul.','Creștere lentă, dar solidă. Disciplina aduce mai mult decât norocul.','Venit neobișnuit, tehnologie, salturi. Îți trebuie o pernă de siguranță.','Venit prin creație și ajutor; banii se scurg pe nesimțite, automatizarea ajută.'],
CAREER:['Afacere proprie, sport, managementul crizelor, lansări.','Finanțe, frumusețe, mâncare, design, imobiliare.','Media, limbi, vânzări, predare, marketing.','Îngrijire, psihologie, ospitalitate, imobiliare.','Scenă, brand personal, conducere, lucru cu copiii.','Analiză, medicină, redactare, servicii, meșteșug.','Drept, diplomație, modă, PR, proiecte în parteneriat.','Psihologie, investigații, finanțe, crize, chirurgie.','Educație, proiecte internaționale, edituri, turism.','Management, sector public, construcții, cariere lungi.','Tehnologie, știință, comunități, proiecte sociale.','Artă, film, muzică, terapie, caritate.'],
BODY_SIGN:[['cap, ochi','Tensiune în cap din cauza grabei. Ajută sportul intens și somnul la ore fixe.'],['gât, ceafă','Stresul merge în ceafă și în mâncare. Ajută căldura, vocea, cântatul, plimbările.'],['brațe, umeri, respirație','Mintea supraîncărcată strică respirația. Ajută exercițiile de respirație și pauza de ecran.'],['stomac, piept','Emoțiile se văd în digestie. Ajută mesele liniștite și apa.'],['inimă, spate','Te obosește munca fără bucurie. Ajută dansul, postura, soarele.'],['intestine','Neliniștea se simte în burtă. Ajută mâncarea simplă și rutina.'],['rinichi, zona lombară, piele','Semn de suprasolicitare: echilibrul e stricat. Ajută apa, întinderile, frumosul din jur.'],['sistemul reproducător','Sentimentele reprimate se adună în corp. Ajută odihna profundă și apa.'],['șolduri, ficat','Înclinație spre excese. Ajută mersul, alergarea, măsura.'],['genunchi, oase, dinți, piele','Corpului îi lipsesc odihna și căldura. Ajută forța cu măsură și întinderile.'],['gambe, vase, sistem nervos','Excitația nervoasă strică somnul. Ajută ritmul și aerul curat.'],['tălpi, limfă, imunitate','Absorbi stresul altora. Ajută somnul, înotul, timpul în singurătate.']],
EL_HI:['Mult foc: energie vie, dar arde repede. Planifică refacerea din timp.','Mult pământ: rezistență mare, dar semnalul „ajunge” vine târziu.','Mult aer: capul lucrează fără zile libere. Corpul cere pași, mâini, mese la ore fixe.','Multă apă: starea ta urmează emoțiile și oamenii din jur.'],
EL_LO:['Puțin foc: pornire lentă. Ajută mișcarea de dimineață, soarele, scopurile scurte.','Puțin pământ: rutina, mâncarea și banii nu se aranjează singure. E nevoie de sistem, nu de voință.','Puțin aer: e greu să te vezi din lateral. Ajută jurnalul și conversația.','Puțină apă: observi sentimentele cu întârziere, abia prin oboseala corpului.'],
T:{sun:'sentimentul de sine',moon:'sentimentele',mercury:'mintea și vorbirea',venus:'iubirea și gustul',mars:'voința și furia',jupiter:'încrederea și creșterea',saturn:'teama și disciplina',uranus:'libertatea',neptune:'visul',pluto:'puterea și profunzimea'},
PAIR: pairs(`
sun-moon|Dorințele și sentimentele trag în aceeași parte, deci există sprijin înăuntru.|Vrei una și ai nevoie de alta. Din acest dezacord crește o motivație puternică.
sun-mercury|Gândul și personalitatea sunt una, vorbești în numele tău.|Gândul și personalitatea sunt una, e greu să te vezi din afară.
sun-venus|Farmecul și gustul vin firesc.|Iubirea de sine depinde de cât te plac alții.
sun-mars|Voința te ascultă: de la decizie la faptă e un pas.|Motor interior fără frâne: izbucniri, conflicte cu autoritatea, mare curaj.
sun-jupiter|Încredere firească în sine și noroc cu oamenii.|Supraestimarea puterilor, prea multe promisiuni.
sun-saturn|Maturitate și rezistență, rezultatul ține mult.|Un judecător interior: senzația că dreptul de a străluci trebuie meritat.
sun-uranus|Independență și originalitate fără război.|Cotituri bruște și revoltă când te pune cineva în tipare.
sun-neptune|Imaginația și compasiunea hrănesc personalitatea.|Un „cine sunt” neclar, idealuri și dezamăgiri.
sun-pluto|Voință și puterea de a renaște.|Lupta pentru putere și control, inclusiv asupra ta.
moon-mercury|Sentimentele își găsesc ușor cuvintele.|Capul se ceartă cu inima, dialoguri nocturne cu tine.
moon-venus|Blândețe, farmec cald, darul de a plăcea.|Tandrețe în schimbul aprobării.
moon-mars|Curaj emoțional, apărare rapidă a celor dragi.|Supărarea devine instantaneu furie.
moon-jupiter|Inimă generoasă, speranța revine repede.|Emoții peste margini, mâncat din emoție și exces.
moon-saturn|Rezistență emoțională, loialitate.|Sentimente sub lacăt, obiceiul de a te descurca fără ajutor.
moon-uranus|Libertate emoțională, scântei de intuiție.|Apropierea și distanța se comută brusc.
moon-neptune|Sensibilitate rară, presimțiri, talent artistic.|Sentimentele altora ca ale tale, idealizarea oamenilor.
moon-pluto|Trăiri adânci, darul de a vindeca.|Sentimentele te cuprind cu totul, teama de pierdere și control.
mercury-venus|Vorbire plăcută, simțul stilului.|Îndulcești adevărul ca să nu rănești.
mercury-mars|Minte rapidă, forța argumentului.|Cuvintele rănesc înainte să observi.
mercury-jupiter|Talent de a preda, gândire largă.|Multe promisiuni și concluzii la cald.
mercury-saturn|Concentrare adâncă, precizie.|Teama de a spune o prostie, gânduri grele.
mercury-uranus|Intuiții geniale, simț tehnic.|Excitație nervoasă, mintea se oprește greu.
mercury-neptune|Poezie, citit printre rânduri.|Confuzie, lucruri nespuse, autoamăgire.
mercury-pluto|Perspicacitate, puterea de a convinge.|Gânduri obsesive, dorința de a afla cu orice preț.
venus-mars|Atracția și acțiunea sunt de acord, magnetism puternic.|Balans în iubire: tandrețe și luptă alături.
venus-jupiter|Generozitate, noroc în iubire și bani.|Excese, gust pentru ce e mai bun peste buget.
venus-saturn|Loialitate, iubire pe ani.|Teama de respingere, obiceiul de a merita iubirea.
venus-uranus|Prospețimea sentimentelor, uniuni neobișnuite.|Începuturi și rupturi bruște.
venus-neptune|Romantism și dar artistic.|Te îndrăgostești de o imagine, fără să vezi omul.
venus-pluto|Iubire adâncă, transformatoare.|Gelozie și atracție spre pericol.
mars-jupiter|Norocul celor curajoși, energie care inspiră.|Miza crește mai repede decât calculul.
mars-saturn|Forță sub control, disciplină de fier.|Accelerație și frână deodată: furia se adună, startul se amână.
mars-uranus|Viteză de fulger și inventivitate.|Bruschețe, grabă cu risc de accidentare.
mars-neptune|Acțiune din inspirație, slujirea visului.|Scurgere de energie, intenții neclare.
mars-pluto|Rezervă uriașă de forță, mergi până la capăt.|Furie de o forță înfricoșătoare, luptă până la victorie.
jupiter-saturn|Echilibru între creștere și calcul.|Speranța se ceartă cu teama; proiectele cresc, apoi îngheață.
saturn-uranus|Noul primește o formă solidă.|Reguli vechi contra libertății.
saturn-neptune|Visul devine faptă.|Neliniște fără adresă, îndoieli despre vis.
saturn-pluto|Rezistență în vremuri grele.|Asprime cu tine, teama de a pierde controlul.`),
TENDT:[['Impulsivitate','Întâi gândești, apoi acționezi. Uneori prea mult timp.','Acțiunea o ia înaintea gândului. Regula unei nopți înainte de o decizie mare îți va cruța multe puteri.'],['Autocritică','Te porți destul de blând cu tine.','Înăuntru trăiește un examinator sever. Ți-a dat calitatea și îți ia bucuria de ce ai făcut.'],['Nevoia de control','Dai drumul ușor situației.','Necunoscutul e mai rău pentru tine decât o veste proastă. Controlul ascunde adesea teama că te vor dezamăgi.'],['Gelozie și posesivitate','Libertatea altuia aproape nu te atinge.','Te legi puternic și simți amenințarea înaintea faptelor. O întrebare directă ajută mai mult decât un test.'],['Idealizarea oamenilor','Vezi oamenii destul de lucid.','Te îndrăgostești de o posibilitate și trăiești cu realitatea. Privește faptele din trei luni, nu vorbele dintr-o seară.'],['Setea de libertate','Ți-e mai bine în limite clare.','Presiunea te îndepărtează mai tare decât o ceartă. Discută din timp despre spațiul personal.'],['Empatie','Emoțiile altora nu te abat din drum.','Citești oamenii fără cuvinte. Fără granițe, acest dar devine oboseală.'],['Înclinație spre risc','Preferi ce e verificat.','Riscul te învie. Decide separat ce se poate risca și ce niciodată.'],['Ambiție','Succesul contează mai puțin decât calitatea vieții.','Vrei mai mult decât spui cu voce tare. Numește scopul, și jumătate din tensiune dispare.'],['Discreție','Multe despre tine se înțeleg imediat.','Oamenii îți știu coperta. Spune-i celui mai apropiat om un lucru pe care de obicei îl sari.']],
PROF:['Anul startului personal: imagine nouă, decizii noi.','Anul banilor și al valorii de sine.','Anul studiului, al textelor, drumurilor și discuțiilor.','Anul casei, al familiei și al sprijinului interior.','Anul iubirii, al creației și al vizibilității.','Anul rutinei, al muncii și al grijii pentru corp.','Anul parteneriatului: uniunile devin oglinda principală.','Anul profunzimii: încredere, bani comuni, încheieri.','Anul străinătății, al educației și al sensului.','Anul carierei și al reputației.','Anul prietenilor, al comunităților și al planurilor.','Anul liniștii, al încheierilor și al muncii interioare.'],
TR:{jupiter:['extinde','Jupiter dă creștere și o șansă'],saturn:['pune la încercare','Saturn cere sinceritate și formă'],uranus:['zguduie','Uranus eliberează și rupe tiparul'],neptune:['estompează','Neptun întărește visul și ceața'],pluto:['transformă','Pluto schimbă din temelii']},
TR_ON:{sun:'sentimentul de sine și scopurile',moon:'sentimentele, casa și obiceiurile',mercury:'gândurile, studiul și înțelegerile',venus:'iubirea, gustul și banii',mars:'voința, energia și furia',asc:'imaginea, începuturile și relațiile',mc:'cariera și reputația'},
TR_TIP:{jupiter:['Moment bun să ceri, să începi și să te arăți.','Posibilități multe: alege una și numără-ți resursele.'],saturn:['Fixează: rutină, contract, abilitate.','Nu te forța. Taie ce e în plus și termină esențialul.'],uranus:['Încearcă noul, schimbările îți sunt favorabile.','Lasă loc de libertate în planuri și nu rupe la nervi.'],neptune:['Ai încredere în creație și intuiție.','Verifică faptele și contractele de două ori, dormi mai mult.'],pluto:['Ai putere pentru o schimbare adâncă.','Nu te lupta pentru control. Întreabă-te ce e timpul să lași.']},
RANK:['As','Doi','Trei','Patru','Cinci','Șase','Șapte','Opt','Nouă','Zece','Paj','Cavaler','Regină','Rege'],
SUITS:[['Bâte'],['Cupe'],['Spade'],['Pentacle']], card:(r,s) => `${r} de ${s}`,
MTIP:['Îndreaptă energia spre un singur lucru.','Spune sentimentul cu voce tare.','Scrie gândul și verifică-l cu un fapt.','Fă un pas practic.'],
MAJ: lines(`
Nebunul|început curat, încredere în viață, pas fără hartă|nesăbuință sau teama de primul pas|Fă un pas mic, fără să aștepți să fie totul pregătit.
Magicianul|voință, măiestrie, tot ce trebuie e în mâinile tale|risipire, autoamăgire, talent nefolosit|Spune scopul într-o frază și începe azi.
Marea Preoteasă|intuiție, mister, cunoaștere fără cuvinte|zgomotul acoperă vocea interioară, secrete|Taci despre planuri. Răspunsul e deja înăuntru.
Împărăteasa|rodnicie, frumos, grijă, creștere|epuizare din grija pentru alții, dependență|Dă-i corpului plăcere și odihnă, din asta va crește restul.
Împăratul|structură, putere asupra propriei vieți, granițe|rigiditate, control, conflict cu autoritatea|Pune o singură regulă și ține-o.
Marele Preot|profesor, tradiție, fidelitate față de valori|regulile altora, formalism, revoltă|Cere sfatul cuiva care a mers deja pe acest drum.
Îndrăgostiții|alegere cu inima, uniune, dorințe sincere|dezbinare, alegere amânată|Alege acel lucru pentru care vrei să răspunzi.
Carul|mișcare, victorie prin voință, stăpânire de sine|salturi, pierderea direcției|Adună dorințele contradictorii sub un singur scop.
Forța|putere blândă asupra instinctului, curajul inimii|îndoială de sine, furie reprimată|Acționează blând și nu da înapoi.
Eremitul|înțelepciune, pauză, lumină interioară|izolare, retragere de oameni|Ia-ți timp în singurătate, cu o întrebare precisă.
Roata Norocului|cotitură, șansă fericită, ciclu|repetarea vechiului scenariu, întârziere|Observă ce se repetă și răspunde altfel.
Dreptatea|echilibru, consecințe, decizie clară|nedreptate, autojustificare|Privește faptele ca un străin.
Spânzuratul|privire nouă, pauză voluntară|blocaj, sacrificiu inutil|Nu mai împinge. Întoarce întrebarea.
Moartea|încheiere, eliberare, schimbarea pielii|agățare de ce s-a învechit|Închide ce s-a terminat deja.
Cumpătarea|unirea contrariilor, vindecare, măsură|extreme, grabă|Amestecă puțin câte puțin: nici tot, nici nimic.
Diavolul|pasiune, ispită, atașament|eliberare de dependență, întâlnirea cu umbra|Numește sincer ce te ține și ce câștigi din asta.
Turnul|adevărul iese la iveală, falsul se prăbușește|teama de schimbare, criză prelungită|Nu repara ce cade pe bună dreptate.
Steaua|speranță, vindecare, inspirație|pierderea încrederii, oboseală|Întoarce-te la visul despre care taci de mult.
Luna|subconștient, vise, neclaritate|ceața se ridică, temerile au nume|Nu decide noaptea. Așteaptă faptele.
Soarele|bucurie, claritate, succes|bucurie sub nor, așteptări prea mari|Arată-te. Acum e momentul.
Judecata|trezire, chemare, iertarea trecutului|autocondamnare, chemare ratată|Răspunde la ce te cheamă de mult.
Lumea|împlinire, întregime, un nivel nou|aproape gata, lipsește punctul final|Du până la capăt și sărbătorește.`),
MIN:[`scânteia unei idei, inspirație|scânteia se stinge, start fals
planificare, alegerea amplorii|teama de necunoscut
extindere, corăbii pe drum|întârziere, privire îngustă
sărbătoare, sprijin, casă proprie|bucurie amânată
competiție, ciocnire de păreri|evitarea conflictului sau oboseala de el
recunoaștere, victorie|succes fără recunoaștere, orgoliu
apărarea poziției tale|apărare când atacul a trecut
viteză, vești, mișcare|grabă, termene ratate
tenacitate, ultima redută|epuizare, suspiciune
povara responsabilității|e timpul să delegi și să lași ce e în plus
curiozitate, vestea unui nou proiect|împrăștiere
avânt, aventură|irascibilitate, alergare fără țintă
carismă, siguranță caldă|invidie pe succesul altuia
lider cu viziune|presiune, intoleranță`,`inimă deschisă, iubire nouă|închidere, revărsare de sentimente
reciprocitate, uniunea a doi|dezacord, schimb inegal
prietenie, bucurie împreună|bârfe, un al treilea în plus
plictiseală, un dar neprimit|interesul pentru viață revine
regret, privirea spre pierdere|iertare, un pas mai departe
nostalgie, bunătate din trecut|viață din amintiri
visuri, multe ispite|claritate, o singură alegere
plecarea de la ce nu te mai umple|teama de a pleca
dorință împlinită, mulțumire|gol după ce ai primit
plinătate emoțională, familie|imaginea fericirii în locul fericirii
veste tandră, sensibilitate|supărare ușoară, fantezii
romantic, o propunere|vorbe frumoase fără fapte
empatie, profunzime|dizolvare în sentimentele altora
maturitatea sentimentelor|reținere devenită răceală`,`claritate, o descoperire a gândului|confuzie, cuvinte tăioase
impas, ochi închiși|decizia se coace
durerea adevărului, ruptură|vindecare
odihnă, refacere|epuizare, pauză amânată
victorie cu prețul relației|împăcare, sfârșitul disputei
trecere spre ape liniștite|ceva neterminat te urmează
viclenie, drum ocolit|adevărul iese la iveală
capcana propriilor gânduri|se vede ieșirea
neliniște nocturnă|teama e mai mică decât părea
sfârșitul unui capitol greu|puterile revin încet
minte curioasă, vigilență|bârfe, concluzie pripită
atac rapid cu o idee|agresivitate, ceartă de dragul certei
sinceritate, minte independentă|amărăciune, răceală
logică, judecător drept|tirania dreptății proprii`,`oportunitate nouă, sămânța belșugului|șansă ratată, lăcomie
echilibru, flexibilitate|jonglerie la limită
măiestrie, lucru în echipă|lucru de mântuială, lipsă de coordonare
acumulare, păstrare|renunțarea la controlul banilor
lipsuri, senzația de excludere|ajutorul e aproape, perioada grea se termină
generozitate, schimb cinstit|datorie, ajutor cu condiții
răbdare, evaluarea recoltei|nerăbdare, investiție fără câștig
practică, meșteșug|rutină fără sens
independență, bunăstare|lux în loc de apropiere
moștenire, familie și bani solizi|certuri pe bani, temelie șubredă
învățare, șansă practică|amânare
seriozitate, metodă|stagnare, încăpățânare
grijă, confort și belșug|grijă pentru toți, mai puțin pentru tine
bogăție, stabilitate|obsesia statutului`].map(lines),
ROLET:[['Proiecte internaționale și educație','Să legi oameni din țări diferite și să vezi cum li se schimbă viața după admitere sau mutare.','consultant educațional, coordonator de programe, manager de schimburi',['Ajută un om să aleagă un program și notează ce a fost ușor','Adună trei povești de acest fel','Propune un parteneriat unei universități sau fundații']],
['Marketing, brand și conținut','Să găsești cuvintele și imaginea la care oamenii se opresc și să vezi imediat reacția.','brand manager, strateg de conținut, producător creativ',['Analizează trei clipuri care te-au oprit','Ține un brand o lună de conținut','Fă un portofoliu din trei studii de caz cu cifre']],
['Psihologie și coaching','Să auzi ce omul nu spune și să fii alături când se schimbă.','psiholog, terapeut, coach, HR pe dezvoltare',['Ai o conversație în care doar pui întrebări','Fă un curs introductiv','Află cerințele de studii și practică din țara ta']],
['Frumusețe, modă și stil','Să transformi gustul în muncă și să vezi cum cineva își îndreaptă umerii.','stilist, expert beauty, buyer, brand de cosmetice',['Compune o ținută și explică fiecare alegere','Fă cinci ținute pentru oameni diferiți','Propune o ședință foto unui brand local']],
['Afacere proprie','Să decizi fără aprobări, să riști și să răspunzi de rezultat cu numele tău.','fondator, partener administrator, freelancer cu echipă',['Vinde un serviciu înainte să fie gata','Calculează profitul de la trei clienți','Dă altcuiva o sarcină care se repetă']],
['Finanțe și investiții','Să vezi ordinea din spatele cifrelor și unde merg de fapt banii.','analist financiar, controlor, manager de risc',['Studiază raportul unei companii cunoscute','Fă un curs de modelare financiară','Găsește un stagiu sau un proiect cu buget']],
['Tehnologie, date și produse','Să construiești un sistem care nu exista și să faci simplu ce e complicat.','product manager, analist de date, cercetător UX',['Automatizează un lucru pe care îl faci','Fă un produs mic pentru zece oameni','Descrie-l ca studiu de caz cu rezultat']],
['Predare și mentorat','Clipa în care în ochii omului se aprinde „am înțeles”.','profesor, autor de curs, trainer',['Explică o temă grea în cinci minute','Ține o mini-lecție gratuită pentru cinci oameni','Fă un program de patru lecții']],
['PR, negocieri și parteneriate','Să faci cunoștință oamenilor potriviți și să ieși din întâlnire cu o înțelegere.','manager PR, manager de parteneriate, producător de evenimente',['Prezintă doi oameni care își pot fi de folos','Stabilește o colaborare','Organizează un eveniment de douăzeci de oameni']],
['Scenă, video și dans','Să fii în cadru sau pe scenă și să simți răspunsul viu al sălii.','prezentator, dansator, actor, creator video',['Filmează o dublă fără pregătire','Apari în fața unor oameni reali','Montează un showreel de un minut']],
['Managementul proiectelor și al oamenilor','Să faci din haos un plan și să duci echipa la final.','manager de proiect, director operațional, șef de departament',['Ia un proiect cu termen de o săptămână','Du o echipă de trei oameni la rezultat','Descrie felul tău de lucru pe o pagină']],
['Medicină și îngrijirea corpului','Să aduci o ușurare care se vede imediat.','medic, fizioterapeut, nutriționist, cosmetician',['Vorbește cu cineva din domeniu','Petrece o zi lângă un specialist','Află exact drumul și durata studiilor']],
['Design și artă','Să uiți de timp cât imaginea din minte devine un lucru.','designer, ilustrator, art director, fotograf',['Fă o lucrare într-o seară și arat-o','Adună o serie de șase lucrări','Ia prima comandă plătită']],
['Drept și proiecte publice','Să aperi, să argumentezi la obiect și să vezi dreptatea funcționând.','jurist, specialist ONG, expert în politici',['Studiază un caz real sau o lege','Fă voluntariat într-un proiect','Scrie o poziție argumentată și cere părerea unui jurist']],
['Cercetare și investigații','Să sapi până găsești ce au scăpat ceilalți.','cercetător, jurnalist, specialist în securitate cibernetică',['Pune o întrebare la care prima pagină de căutare nu răspunde','Fă zece interviuri','Publică o concluzie cu surse']],
['Călătorii și ospitalitate','Să creezi un loc în care oamenii vor să revină.','organizator de tururi, manager de hotel, ghid',['Fă un traseu de o zi prin orașul tău','Du trei oameni pe el','Calculează costul și oferă-l contra cost']],
['Sport și mișcare','Să simți forța în corp și s-o transmiți altora.','antrenor, coregraf, organizator de evenimente sportive',['Ține un antrenament pentru cineva apropiat','Adună un grup pentru patru ședințe','Află cerințele pentru certificare']],
['Casă, interior și imobiliare','Să vezi cum un loc gol devine casa cuiva.','designer de interior, agent imobiliar, dezvoltator',['Refă un colț al camerei','Vezi cinci locuințe și compară prețurile','Ajută un om să-și găsească locuință']]],
WORK: split(`
Sarcini rapide, competiție, dreptul de a începe|Aprobări lungi și așteptare|Sprinturi scurte cu final clar.
Ritm calm, loc frumos, plată clară|Urgență permanentă și reguli schimbate|Ritualuri: aceleași ore, un scaun bun, un prânz gustos.
Varietate, oameni, mai multe proiecte|Monotonie și birou tăcut|Schimbarea sarcinii la o oră și jumătate.
Echipă caldă, grijă pentru oameni|Atmosferă rece și țipete|Colțul tău și oameni de încredere.
Recunoaștere, creație, numele tău pe rezultat|Muncă pe care n-o vede nimeni|Să arăți rezultatul în fiecare săptămână.
Ordine, măiestrie, proces clar|Haos și cerințe vagi|Liste și un „gata” stabilit din timp.
Partener, estetică, înțelegeri cinstite|Colectiv conflictual|Lucrul în doi și un spațiu frumos.
Problemă grea, autonomie, profunzime|Superficialitate și jocuri de birou|Blocuri mari de timp fără notificări.
Libertate, sens, călătorii, învățare|Program rigid și microcontrol|Un scop pe trimestru în locul planului pe ore.
Responsabilitate, creștere, trepte clare|Lipsa perspectivei|Etape măsurabile și o zi liberă adevărată.
Program flexibil, tehnologii noi, oameni cu aceleași idei|Ierarhie de dragul ierarhiei|Orele tale și dreptul la experiment.
Creație, liniște, ajutor pentru alții|Zgomot, presiune, cinism|Muzică, apă, pauze cu tine.`),
U:{loc:'ro-RO', ai:'română', asp:{conj:'conjuncție',sext:'sextil',sq:'careu',tri:'trigon',opp:'opoziție'}, inH:(n,h) => `${n} în casa ${h}`, hN:h => `casa ${h}`, much:'Mult: ', little:'Puțin: ',
  mcR:n => `Guvernatorul MC: ${n}`, mcRh:h => `Guvernatorul MC în casa ${h}`, ws:' (semne întregi)', toMC:n => `${n} în aspect cu MC`, many:(n,h) => `${n} planete în casa ${h}`,
  nav:{chart:'Harta',reading:'Analiza',career:'Carieră',tarot:'Tarot',time:'Perioade',basics:'Baze',ask:'Întreabă'},
  f_name:'Nume',f_name_ph:'Cum te cheamă',f_date:'Data nașterii',f_time:'Ora',f_notime:'Nu știu ora',f_city:'Orașul nașterii',f_city_ph:'Scrie orice oraș din lume',f_manual:'Orașul nu e în listă',f_lat:'Latitudine',f_lon:'Longitudine',f_tz:'Fus orar',f_go:'Deschide harta',cancel:'Anulează',
  day_h:'Cartea zilei',day_p:'O singură carte pentru azi. Rămâne până la miezul nopții.',sp_h:'Etalare pentru o întrebare',sp_l:'Despre ce întrebi?',sp_ph:'De exemplu: să accept această propunere?',sp_go:'Trage trei cărți',ask_h:'Întreabă harta',ask_l:'Întrebarea ta',ask_go:'Întreabă',ask_stop:'Oprește',
  foot:'Planetele sunt calculate cu precizie astronomică. Interpretările țin de tradiția astrologică și de Tarot: nu au dovezi științifice, sunt un limbaj pentru a vorbi despre sine. Datele nașterii se păstrează doar în acest browser; nu sunt trimise nicăieri. Orașe: GeoNames.org, CC BY 4.0.',
  edit_h:'Datele nașterii',new_h:'Persoană nouă',start_h:'Totul despre tine',start_m:'Soarta e de partea ta',start_p:'Introdu data, ora și orașul nașterii, iar roata va deveni harta ta.',mychart:'Harta mea',notime:'oră necunoscută',read:'Citește analiza',edit:'Modifică',add:'Adaugă o persoană',tap:'Apasă pe o planetă de pe roată sau din tabel.',th:['Punct','Poziție','Casa'],plac:'Placidus',whole:'Semne întregi',polar:'La această latitudine Placidus nu se poate construi, casele sunt arătate în semne întregi.',nohouse:'Fără ora nașterii nu se calculează casele și Ascendentul, iar Luna poate diferi cu până la 7°.',retro:', retrograd',
  luck:x => `Norocul vine ${x}.`,grow:x => `Direcția creșterii: ${x}.`,chi:'Locul unei dureri vechi, din care crește puterea de a-i ajuta pe alții.',gen:'Semnul e comun unei întregi generații, așa că partea personală se citește prin casă și aspecte.',
  need_h:'Întâi data ta',need_p:'Scrie data nașterii în secțiunea „Harta”, și aici va apărea analiza personală.',need_b:'Scrie datele',you:n => n ? n+', așa ești tu' : 'Așa ești tu',
  sec:{core:'Miezul personalității',both:'Plusuri și minusuri',tend:'Înclinații',love:'Iubire și intimitate',money:'Bani și muncă',body:'Corp și sănătate',shadow:'Umbra și partea ascunsă',path:'Drumul'},plus:'Ce îți dă putere',minus:'Ce te trage în jos',
  tend_p:'Cu cât sunt mai multe indicații în hartă, cu atât scala e mai sus. Două sau mai multe înseamnă că puncte diferite confirmă concluzia. E o numărare de semne astrologice, nu un test psihologic.',conf:n => n>1?'confirmat: '+n:n?'o indicație':'nicio indicație',mid:'Apare din când în când, de obicei sub presiune.',
  fight:'La ceartă și oboseală apare: ',fields:'Domenii potrivite: ',best:': așa obții cel mai ușor.',health:'Acestea sunt corespondențe tradiționale între semne și corp, o sugestie despre stilul de viață. Harta nu găsește boli și nu le exclude: pentru orice simptom mergi la medic.',growp:x => `Creșterea merge ${x}.`,rul:(n,t,h) => `An după an te conduce ${n}: ${t}. Unde se vede: ${h}.`,rulw:'Guvernatorul Ascendentului',desc:'Descendent',deep:'Mergi mai adânc',
  link_p:(a,t,l) => `În harta ta aceasta e ${a}: ${t}. ${l}`,link_s:(s,p) => `Arcana semnului ${s}. ${p?`Ai aici ${p}, deci cartea vorbește direct despre tine.`:'Nu ai planete aici: e o lecție care vine prin alți oameni.'}`,link_d:(n,s,p) => `Cartea decanului ${n} din ${s}. ${p?`Exact acolo se află punctul tău: ${p}. O potrivire rară și puternică.`:'Nu ai planete în acest decan, cartea descrie împrejurările.'}`,link_e:(e,n) => `Elementul cărții: ${e}. În harta ta e ${n}%.`,
  rev:', inversată',open_h:'Apasă pe carte',open_p:'Gândește-te la ziua de azi și întoarce-o.',open_a:'Deschide cartea zilei',spos:['Ce se întâmplă','Ce încurcă','Încotro'],spai:'Leagă etalarea de harta mea',mine:'Arcanele tale personale',mine0:'Scrie data nașterii în secțiunea „Harta”: fiecărei planete îi corespunde o carte de Tarot.',mine_p:'Arcanele nașterii se calculează din suma cifrelor datei, cartea anului din zi, lună și anul curent. Fiecare planetă are cartea decanului ei, o porțiune de 10° din zodiac, după sistemul Golden Dawn.',b1:'Arcana nașterii',b2:'A doua arcană a nașterii',by:y => `Cartea anului ${y}`,
  trt:(p,v,o) => `${p} ${v} ${o}`,trw:(a,k,now,s,end,e,b) => `${a} cu ${k}, ${now?'are loc acum':'din '+s} până ${end?'la capătul scalei și mai departe':'pe '+e}, cel mai aproape pe ${b}`,prof_p:(h,s,r,l) => `În tehnica profecțiilor, fiecare an de viață activează următoarea casă a hărții. Acum e activă casa ${h}${r?`, semnul ${s}. Stăpânul anului e ${r}: temele pe care le ține în hartă se aud acum mai tare. ${l}`:'.'}`,prof_n:'Până la următoarea zi de naștere. Se numără de la semnul Ascendentului, în semne întregi.',now:'Are loc acum',now0:'Acum nu sunt tranzite exacte',next:'Următoarele 12 luni',next_p:'Banda roz susține, cea stacojie cere efort, cea închisă deschide o temă nouă.',yearai:'Analizează anul meu',yeart:'Perioadele principale din următoarele 12 luni',
  ask0:'Întâi scrie data nașterii în secțiunea „Harta”.',ask1:'Luna răspunde după pozițiile tale exacte, nu după semnul Soarelui. În locul ei scrie inteligența artificială Claude.',ask2:'Aici poți pune o întrebare hărții tale, iar Luna răspunde. În locul ei scrie inteligența artificială Claude, de aceea intră în contul tău Claude: butonul Sign in din partea de sus a paginii. Toate celelalte secțiuni merg fără cont.',wait:'Mă uit în hartă…',stopped:'Oprit.',e_grant:'Claude nu a primit permisiunea de a răspunde pe această pagină.',e_rate:'Prea multe cereri la rând. Încearcă peste câteva minute.',e_any:'Răspunsul nu a venit. Mai încearcă o dată.',
  qs:['Care e principalul meu conflict interior și cum îl rezolv?','Ce talent al meu e subestimat?','De ce se repetă același scenariu în iubire?','Ce muncă îmi va da și bani, și sens?','Ce nu observ la mine?','Pe ce să mă sprijin în următoarele trei luni?'],
  er_tz:'Alege fusul orar din listă, de exemplu Europe/Rome.',er_date:'Scrie o dată a nașterii între 1920 și 2049.',er_time:'Scrie ora sau bifează „Nu știu ora”.',er_city:'Alege orașul din lista de sub câmp. Dacă nu e acolo, deschide „Orașul nu e în listă”.',city_wait:'Se încarcă orașele lumii…',city_err:'Lista de orașe nu s-a încărcat. Verifică internetul sau scrie coordonatele mai jos.',city_none:'Nu am găsit locul. Încearcă altă scriere.',
  car_h:'Munca potrivită pentru tine',car_p:'Harta compară 18 direcții cu punctele tale de muncă: MC și guvernatorul lui, casele 2, 6 și 10, Soarele, Mercur, Marte. Marchează ce rezonează: lista se rearanjează după tine.',car_roles:'Ce ai putea fi',car_why:'De ce',yes:'E al meu',no:'Nu e al meu',choose:'Alege drumul',chosen:'Drumul tău',steps:['Săptămâna asta','Într-o lună','În trei luni'],car_more:'Alte variante puternice',work_h:'Cum lucrezi bine',w1:'Te încarcă',w2:'Te epuizează',w3:'Te ajută',win_h:'Ferestre bune pentru carieră',win0:'În următoarele 12 luni nu sunt tranzite blânde spre punctele de carieră: moment bun să aduni abilități.',car_ai:'Fă-mi traseul de carieră',car_n:'Harta sugerează înclinații, nu decide pentru tine. Verifică-le în practică: un pas mic îți spune mai mult decât orice analiză.',car_all:'Arată toate direcțiile',money_h:'Cum vin banii la tine',
  bas_h:'Bazele în zece minute',bas_f:['Planeta răspunde la „ce”','Semnul răspunde la „cum”','Casa răspunde la „unde”'],bas_ex:'Exemplu din harta ta',bas_ex0:'Exemplu',bp:'Planete și puncte',bs:'Semne',bh:'Case',ba:'Aspecte',bc:'Cuvinte utile',yours:'La tine: ',empty:'goală, citește după guvernator'},
BASICS:{
planet:{sun:'„Eul” tău: pentru ce trăiești și ce îți dă putere. Străbate tot zodiacul într-un an.',moon:'Sentimente, obiceiuri și ce te liniștește. Schimbă semnul la două zile și jumătate, de aceea contează ora nașterii.',mercury:'Cum gândești, vorbești și înveți.',venus:'Ce iubești, cum placi și pe ce cheltui.',mars:'Cum acționezi, te înfurii și obții ce vrei.',jupiter:'Unde ai noroc și vrei mai mult.',saturn:'Unde e greu și înfricoșător și unde, cu timpul, apare măiestria.',uranus:'Unde încalci regulile și aștepți libertate.',neptune:'Vis, intuiție și autoamăgire.',pluto:'Putere, control și înnoire completă.',node:'Direcția creșterii. În opoziție stă Nodul Sud: ce știi deja să faci.',chiron:'Un loc sensibil care te învață să-i ajuți pe alții.',lilith:'Umbra: dorințe greu de recunoscut. E un punct al orbitei Lunii, nu o planetă.',asc:'Semnul care răsărea în minutul nașterii. Prima impresie și începutul primei case.',mc:'Cel mai înalt punct al hărții: vocație, reputație, carieră.'},
sign:['Începe, contestă, merge primul.','Încetinește, adună, savurează.','Întreabă, leagă, glumește.','Simte, ține minte, protejează.','Strălucește, creează, conduce.','Analizează, îmbunătățește, ajută.','Echilibrează, negociază, înfrumusețează.','Sapă adânc, ține secrete, transformă.','Extinde, crede, călătorește.','Construiește, rabdă, urcă.','Eliberează, inventează, unește.','Dizolvă, compătimește, visează.'],
house:['Corpul, înfățișarea, felul în care intri într-o încăpere.','Banii personali, lucrurile și sentimentul propriei valori.','Vorbirea, învățarea, frații, vecinii, drumurile scurte.','Casa, părinții, copilăria, locul în care te întorci.','Romanele de dragoste, creația, jocul, copiii.','Munca zilnică, rutina, sănătatea, ajutorul.','Partenerul, căsnicia, contractele, rivalii declarați.','Intimitatea, crizele, moștenirea, creditele și banii comuni.','Țările îndepărtate, universitatea, credința, sensul.','Cariera, statutul, lucrul pentru care te va ține minte lumea.','Prietenii, comunitățile, planurile de viitor.','Singurătatea, visele, secretele, ce e ascuns de tine.'],
aspect:{conj:['0°','Două forțe se contopesc și acționează ca una.'],sext:['60°','O oportunitate: funcționează dacă faci un pas.'],sq:['90°','O fricțiune care te face să crești.'],tri:['120°','Un talent care curge singur. Ușor de trecut cu vederea.'],opp:['180°','Doi poli. E nevoie de echilibru, adesea printr-un alt om.']},
word:[['Elementele','Focul acționează, pământul face, aerul gândește, apa simte. Vezi ce ai din plin și ce aproape lipsește.'],['Retrograd','Privită de pe Pământ, planeta pare să meargă înapoi. Tema ei se întoarce spre interior și cere revizuire.'],['Guvernator','Planeta care stăpânește un semn. Dacă o casă e goală, caută-i guvernatorul: arată unde se decide tema.'],['Tranzit','O planetă de pe cerul de azi atinge un punct din harta ta. Așa apar perioadele.'],['Profecție','Fiecare an de viață activează următoarea casă: la 0 ani prima, la 1 an a doua, la 12 din nou prima.'],['Placidus și semne întregi','Două moduri de a împărți cerul în case. Dacă răspunsurile diferă, citește-le pe ambele: primul e mai aproape de psihologie, al doilea de evenimente.'],['Arcanele Majore','22 de cărți ale marilor teme ale vieții, de la Nebunul la Lumea.'],['Arcanele Minore','56 de cărți ale zilelor obișnuite. Bâte: fapte, Cupe: sentimente, Spade: gânduri, Pentacle: bani și corp.'],['Decan','O treime de semn, 10 grade. Fiecare decan are cartea lui de Tarot, așa se unesc astrologia și Tarotul.']]}};
