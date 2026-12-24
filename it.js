/* собрано build_lang.py из i18n/it */
{
PACKS.it = {
SIGNS:['Ariete','Toro','Gemelli','Cancro','Leone','Vergine','Bilancia','Scorpione','Sagittario','Capricorno','Acquario','Pesci'],
SIGN_IN:['in Ariete','in Toro','in Gemelli','in Cancro','in Leone','in Vergine','in Bilancia','in Scorpione','in Sagittario','in Capricorno','in Acquario','in Pesci'],
ELS:['Fuoco','Terra','Aria','Acqua'],
NAMES:{sun:'Sole',moon:'Luna',mercury:'Mercurio',venus:'Venere',mars:'Marte',jupiter:'Giove',saturn:'Saturno',uranus:'Urano',neptune:'Nettuno',pluto:'Plutone',node:'Nodo Nord',chiron:'Chirone',lilith:'Lilith',asc:'Ascendente',mc:'MC'},
IN_SIGN:{
sun: split(`
Il coraggio di cominciare senza garanzie|Impazienza: l’interesse si spegne appena finisce la novità|Senti di esistere quando agisci. Aspettare un permesso ti toglie energia, cominciare te la restituisce.
Stabilità e capacità di arrivare a un risultato concreto|Testardaggine e paura di perdere ciò che conosci|Ti riconosci in ciò che si può toccare, mettere da parte e conservare. Il ritmo è lento, ma quello che costruisci dura.
Una mente viva che collega persone e idee|Dispersione: tanto iniziato, poco vissuto fino in fondo|Vivi nello scambio. Senza nuove conversazioni e informazioni la vita sembra fermarsi.
Memoria profonda dei sentimenti e dono di creare i «tuoi»|Le offese restano in silenzio e a lungo|Il tuo io poggia sulla sicurezza emotiva. Fuori può esserci un guscio, e pochi sanno quanto senti lì sotto.
Generosità, calore, capacità di accendere gli altri|Dipendenza dolorosa dal riconoscimento|Hai bisogno di essere una fonte di luce, non un dettaglio nella storia di altri. Senza risposta ti spegni, anche se lo ammetti di rado.
Precisione, mestiere, talento nel migliorare le cose|Un critico interiore che non va mai in ferie|Ti rispetti per l’utilità e la qualità. Il rischio è che «abbastanza bene» non arrivi mai.
Senso della misura, diplomazia, gusto|La tua opinione si perde nel voler piacere a tutti|Ti vedi nello specchio delle relazioni. Si cresce quando scegli da che parte stare, anche se qualcuno ci resta male.
Forza psicologica, lealtà, capacità di attraversare le crisi|Controllo e sospetto al posto di una richiesta di vicinanza|Vivi in profondità. Il superficiale ti stanca, il vero ti spaventa e ti attira allo stesso tempo.
Fiducia nel meglio, sguardo ampio, onestà|Più promesse che forze per mantenerle|Ti serve un orizzonte: un viaggio, uno studio, un senso. Senza un grande obiettivo cominci a litigare con le piccole cose.
Resistenza, responsabilità, progetti a lungo termine|Sentimenti rimandati a un «dopo» che non arriva|Ti costruisci come una montagna: piano e sul serio. Con gli anni dentro diventa tutto più leggero e giovane.
Sguardo indipendente e fiuto per il futuro|Distanza fredda quando qualcuno si avvicina troppo|Resti te grazie alla tua diversità. Il paradosso: ti servono sia la libertà sia il tuo gruppo.
Empatia, immaginazione, sensibilità per il non detto|Perderti negli altri e fuggire dalla realtà|I confini del tuo io sono sottili. Assorbi l’atmosfera e spesso non sai dove finisce l’umore di un’altra persona.`),
moon: split(`
Recupero emotivo rapido, sentimenti diretti|Scatti di cui poi ti penti|Il sentimento diventa subito azione. È più facile arrabbiarti che ammettere che fa male.
Calma, lealtà, conforto fatto di calore e casa|Restare in ciò che conosci anche quando non ti nutre più|La sicurezza è fisica: cibo, sonno, contatto, soldi sul conto. I cambiamenti improvvisi ti colpiscono più di quanto si veda.
Leggerezza, capacità di dare un nome a ogni emozione|Una mente ansiosa che di notte non tace|Vivi i sentimenti parlando. Senza qualcuno con cui parlare, le emozioni girano in tondo nella testa.
Cura profonda e intuito forte|Sbalzi d’umore e attaccamento al passato|Le emozioni arrivano a ondate. Ricordi il tono di una frase detta anni fa: ti aiuta a capire le persone e rende difficile lasciar andare.
Cuore caldo, talento per la festa|L’orgoglio nasconde la ferita: «sto bene»|Hai bisogno di sentire che per qualcuno vieni al primo posto. Lo fai capire con gli indizi e ci resti male se non li colgono.
Cura fatta di gesti, attenzione ai dettagli|Ansia travestita da controllo e critica|Per calmarti metti in ordine. La cosa più difficile è accettare le cure senza averle meritate.
Tatto, bisogno di bellezza e accordo|Conflitto rimandato fino a quando è tardi|Senti il malcontento degli altri quasi nel corpo. Smussi gli angoli e dimentichi di chiederti che cosa vuoi.
Capacità di sentire fino in fondo e non temere il dolore altrui|Gelosia, prove, un conto segreto delle offese|La fiducia si dà una volta e per molto tempo. Il tradimento lo ricorda il corpo, non solo la memoria.
Ottimismo, speranza che torna presto|Fuga nei progetti invece di vivere la tristezza|Ti curano il movimento, la strada, le risate e il senso. Salti i sentimenti pesanti, ma loro ti aspettano dietro l’angolo.
Autocontrollo, affidabilità nei guai|La sensazione di poter contare solo sulle tue forze|I tuoi sentimenti hanno imparato presto a fare gli adulti. Chiedere aiuto sembra debolezza, ma chi ti vuole bene lo sta aspettando.
Mente lucida nelle emozioni, amicizia senza pressioni|Distacco proprio quando serve vicinanza|Guardi i tuoi sentimenti da fuori. Ti calmano la comprensione e la libertà, le troppe premure ti soffocano.
Sensibilità immensa, immaginazione creativa|Prendere per tue le emozioni degli altri|Hai la porta sempre aperta. Solitudine e acqua, musica, sonno sono la tua igiene dei sentimenti.`),
mercury: split(`
Decisioni rapide, parole dirette|Interrompere, concludere prima che la frase finisca|Il pensiero è una scintilla: la tua idea migliore arriva per prima.
Accuratezza, mente pratica|Cambiare idea è difficile anche davanti ai fatti|Pensi piano e ricordi per sempre, soprattutto con le mani e l’esperienza.
Impari al volo, orecchio per le lingue|Superficialità, venti schede aperte insieme|La mente gioca su più tavoli e su uno solo si annoia.
Memoria, capacità di sentire tra le righe|Soggettività: la logica si colora di offesa|Pensi per immagini e ricordi; un fatto resta se dietro c’è un’emozione.
Parola convincente e vivace|Una critica all’idea la senti come una critica a te|Parli e ti ascoltano. I tuoi pensieri hanno bisogno di un palco.
Analisi, parole precise|Blocco nei dettagli e nei dubbi|Vedi l’errore prima dell’insieme. Uno strumento raro e un vicino faticoso.
Vedere tutti e due i lati|Pesare all’infinito invece di decidere|Il tuo pensiero nasce nel dialogo: faccia a faccia è più affilato che in solitudine.
Intuito da detective|Sospetto e parole che toccano il punto dolente|Senti quello che non viene detto. Le tue domande vanno più a fondo di quanto agli altri faccia comodo.
Grandi idee, dono di insegnare e ispirare|Esagerazione, poca cura dei dettagli|La mente va dritta al senso e raccoglie le prove dopo.
Pensiero strategico, struttura chiara|Pessimismo vestito da realismo|Pensi per tappe e scadenze. Poche parole, ma ci si può costruire sopra.
Originalità, pensiero in anticipo sui tempi|Discutere per il gusto di farlo, teorie ostinate|Le idee arrivano in un lampo, poi devi spiegare la strada fatta per trovarle.
Sapere intuitivo, mente poetica|Distrazione, logica difficile da spiegare|Assorbi il senso tutto intero, come la musica. La precisione va allenata a parte.`),
venus: split(`
Audacia in amore, capacità di accendere|Raffreddamento dopo la conquista|Ami con ardore e subito. Ti piacciono le scintille visibili e le intenzioni chiare.
Sensualità, fedeltà, gusto per la vita|Possessività|Per te l’amore vive nel corpo, nelle cose e nella costanza.
Flirt, leggerezza, interesse per la persona|I sentimenti si discutono invece di viverli|Ti innamori di una conversazione. La noia rovina tutto più in fretta di un litigio.
Tenerezza, dedizione, capacità di creare casa|Trattenere con le cure e il senso di colpa|Ami come chi rimbocca una coperta, e aspetti lo stesso senza parole.
Amore generoso, da festa|Bisogno di prove e attenzioni|L’amore deve vedersi. Le mezze misure e il vago feriscono la tua dignità.
Cura nelle piccole cose, selettività|Pignoleria e la sensazione che l’amore vada meritato|Mostri il sentimento aiutando. Ricevere amore ti è più difficile che darlo.
Fascino, vita di coppia, occhio per la bellezza|Paura di restare senza qualcuno, dire sì per stare in pace|Bellezza e reciprocità ti servono come l’aria.
Passione, dedizione assoluta|Tutto o niente, gelosia, prove|Ami con tutto il tuo essere e senti subito il falso. Le storie leggere ti saziano di rado.
Libertà, umorismo, generosità|Fuga quando si fa sul serio|Ti attirano le persone che vengono da lontano, con una storia e un orizzonte.
Affidabilità, intenzioni serie|Riservatezza che sembra freddezza|Metti l’amore alla prova del tempo e dei fatti. Quello che scegli, lo proteggi.
Amicizia dentro l’amore, tolleranza per le stranezze|Distanza davanti alle pretese|Ti serve qualcuno con cui stare insieme e, a volte, lontano.
Romanticismo, compassione, perdono|Idealizzare, fare da salvagente|Ami il potenziale di una persona più della persona. Da qui i miracoli e le delusioni.`),
mars: split(`
Volontà potente, reazione immediata|Temperamento acceso, lavoro a strappi|L’energia è diretta e pulita: vedo, voglio, vado. Le servono sport e un obiettivo, altrimenti cerca la lite.
Resistenza, tenacia|Pazienza lunga, poi l’esplosione|Acceleri piano, ma fermarti è quasi impossibile.
Agilità, saper combattere con le parole|L’energia se ne va nel parlare di quello che c’è da fare|Agisci in fretta su più fronti e perdi forza nella monotonia.
Difendere i tuoi, tenacia che viene dal sentimento|Aggressività passiva al posto di «provo rabbia»|Agisci a ondate, secondo l’umore. Per i tuoi puoi fare qualsiasi cosa.
Slancio, carisma, capacità di guidare|L’orgoglio non ti lascia fare un passo indietro in tempo|Agisci in grande, soprattutto quando si vede.
Azione precisa e di qualità|Troppi dettagli, fastidio per l’imperfezione|La tua forza è il metodo: passo dopo passo fin dove gli altri mollano.
Strategia, capacità di trattare|La rabbia viene negata ed esce come freddezza|Agisci attraverso le alleanze. Decidere per conto tuo è più difficile che convincere due persone.
Concentrazione di ferro, assenza di paura|Rancore accumulato, vendetta col silenzio|Non mostri quanto lo vuoi. Colpisci una volta e nel punto giusto.
Entusiasmo, fiducia nel successo|Partenze di slancio senza contare le forze|Ti dà energia una meta oltre l’orizzonte. La routine la consuma.
Disciplina, ambizione, sangue freddo|Il lavoro al posto della vita|La tua forza si accende con la responsabilità. Per un risultato sai resistere.
Mosse insolite, indipendenza|Ribellione contro ogni «devi»|Agisci secondo il tuo piano. Sotto pressione perdi tutte le forze.
Flessibilità, azione intuitiva|Dispersione di energia, evitare il conflitto|Arrivi alla meta per una corrente laterale. Ti si può ispirare, non costringere.`),
asc: split(`
Franchezza, energia viva|I tuoi modi sembrano più duri di come ti senti dentro|Entri nel nuovo di corsa. Gli altri vedono grinta e di rado immaginano i dubbi.
Presenza calma e attraente|Lentezza nell’entrare nei cambiamenti|Trasmetti affidabilità. Metterti fretta è inutile.
Socievolezza, aria sempre giovane|Rischi che non ti prendano sul serio|Incontri il mondo con una domanda. Viso e mani parlano prima delle parole.
Dolcezza, calore che invita|Chiusura alla minima minaccia|Prima annusi l’atmosfera. La fiducia ti apre poco a poco.
Luminosità, dignità, calore|La sicurezza che mostri rende difficile chiedere sostegno|Ti notano anche quando non ne avevi l’intenzione.
Compostezza, attenzione|Tensione e autocontrollo in pubblico|Sembri sapere come si fanno le cose. Dentro è in corso un’ispezione.
Fascino, tatto, belle maniere|Una maschera di gentilezza|Con te si sta bene dai primi minuti. Gli altri faticano a capire che cosa non ti piace.
Magnetismo, sguardo forte|Si sente una distanza e un po’ di soggezione|Vedi più di quanto mostri, e si avverte senza parole.
Apertura, umorismo, energia che ispira|L’impressione che per te vada sempre tutto bene|Incontri il mondo come un viaggio. Dietro la leggerezza spesso non notano la parte seria.
Compostezza, autorevolezza|Dai l’impressione di freddezza e di avere più anni|La vita è cominciata con un «devi». Con gli anni viso e carattere si alleggeriscono.
Originalità, cordialità|Un’impressione di distacco|Fin dall’inizio stai un po’ in disparte, ed è proprio questo che attira.
Un’immagine morbida e mutevole|Le persone proiettano su di te le loro attese|Hai la natura dell’acqua: ognuno ci vede la sua. Ricorda chi sei quando non c’è pubblico.`)},
J_SIGN:['quando rischi prima degli altri','quando ti prendi il tempo e metti da parte','attraverso contatti, testi e studio','attraverso casa, famiglia e fiducia','quando sali sul palco e condividi con generosità','attraverso il mestiere e l’utilità','attraverso soci, alleanze e bellezza','attraverso crisi, psicologia e risorse condivise','attraverso studio, viaggi e fiducia in qualcosa di più grande','attraverso strategia e pazienza','attraverso comunità e idee insolite','attraverso creatività, compassione e intuito'],
S_SIGN:['Fa paura agire senza approvazione. La lezione: il diritto di prendere l’iniziativa.','Paura che non basti. La lezione: il tuo valore non è il saldo del conto.','Paura di dire una sciocchezza. La lezione: parlare prima che la frase sia perfetta.','I sentimenti sembrano pericolosi. La lezione: trovare una casa dentro di te.','Paura di uscire alla luce e non ricevere riconoscimento. La lezione: il diritto di brillare senza doverlo meritare.','Paura di sbagliare. La lezione: qualità senza punirti.','Paura di dipendere nella coppia. La lezione: un accordo onesto invece di compiacere.','Paura di perdere il controllo. La lezione: una fiducia che regge la verità.','Crisi di fede. La lezione: una filosofia tua invece di verità prese in prestito.','Paura di non essere all’altezza. La lezione: un’autorità che viene da dentro, non da un titolo.','Paura di restare fuori. La lezione: il tuo gruppo senza perdere te.','Colpa vaga e ansia. La lezione: dare una forma ai sentimenti sottili.'],
HOUSE:['aspetto e carattere','soldi e valore di sé','parola, studio, persone vicine','casa, famiglia, radici','amore, creatività, figli','abitudini, lavoro, corpo','coppia e matrimonio','intimità, crisi, soldi condivisi','estero, istruzione, visione del mondo','carriera e reputazione','amicizie, comunità, progetti','solitudine, segreti, inconscio'],
IN_HOUSE:{
sun:['Ti si nota subito; la vita gira intorno al definire chi sei.','Il rispetto per te è legato ai soldi che guadagni.','La tua strada passa per la parola, lo studio e i contatti.','Radici e casa ti definiscono più di quanto sembri.','Ti accendi quando crei, ti innamori e giochi.','La tua forza è nel mestiere di ogni giorno.','Capisci chi sei attraverso chi ti sta accanto; stare senza coppia sembra incompleto.','Diventi te attraverso crisi, fiducia e rinascita.','Ti formano l’estero, lo studio e la ricerca di un senso.','La vita ti chiede un ruolo pubblico e un nome.','Ti apri in squadra e tra persone che la pensano come te.','Molto di te resta nascosto; la forza arriva nel silenzio.'],
moon:['I sentimenti ti si leggono in faccia.','La tua calma dipende dai risparmi.','Ti calmano la conversazione e il movimento.','La casa per te è un intero universo emotivo.','I sentimenti cercano gioco e creatività.','L’umore si vede subito nel corpo e nelle abitudini.','Il tuo clima emotivo dipende da chi ti sta accanto.','Senti i segreti degli altri e temi le perdite improvvise.','L’anima è tranquilla in viaggio e lontano da casa.','La gente si affeziona facilmente alla tua immagine pubblica.','Le amicizie diventano famiglia.','I sentimenti spesso restano poco chiari anche a te; i sogni contano.'],
mercury:['Parli prima ancora di presentarti.','Guadagni con le parole e le idee.','La mente è nel suo elemento: lingue, testi, persone.','I pensieri tornano a casa e al passato.','Un pensiero creativo e giocoso.','Talento per sistemi, analisi e mestiere.','Ti serve una persona con cui sia interessante parlare.','Mente da ricerca: psicologia, segreti, denaro.','Impari e insegni, entri con facilità in altre culture.','Carriera attraverso parola, testi o commercio.','Le idee nascono tra la tua gente.','Pensi in silenzio; sai molto e non lo dici.'],
venus:['Fascino naturale e cura della bellezza.','Attiri cose e soldi con il gusto.','Incanti con le parole.','Per la felicità ti serve una casa bella.','Romanticismo e talento vanno a braccetto.','L’amore nasce nel lavoro e nella cura.','Forte bisogno di unione e capacità di custodirla.','Amore profondo, con risorse comuni e un segreto.','Ti attirano chi viene da altri paesi, chi insegna, i viaggi.','Il fascino aiuta la carriera.','L’amore cresce dall’amicizia.','Tendenza a sentimenti segreti o di sacrificio.'],
mars:['Grinta, spirito sportivo, una sfida nell’aspetto.','I soldi te li conquisti lottando e muovendoti.','Lingua tagliente, discussioni, velocità.','L’indipendenza si è temprata in casa; l’energia ribolle a porte chiuse.','Passione, brivido, competizione.','Lavori fino allo sfinimento; il corpo ha bisogno di movimento.','Partner forti, conflitti accesi.','Intensità nell’intimità e nelle crisi.','Lotti per le tue convinzioni.','Ambizione e rivalità nella carriera.','Guidi il gruppo.','La rabbia si nasconde e si consuma in segreto.'],
jupiter:['Ottimismo e generosità aprono le porte.','I soldi arrivano facilmente e facilmente se ne vanno.','Fortuna attraverso conoscenze e contatti.','Una casa con la porta aperta; il sostegno della famiglia.','Fortuna nella creatività e in amore.','Buone condizioni e buone persone al lavoro.','La coppia porta crescita.','L’aiuto arriva nella crisi; le risorse condivise ti sostengono.','Fortuna all’estero e nello studio.','Reputazione e persone influenti lavorano per te.','Amicizie influenti e gentili.','Protezione invisibile: tutto si risolve all’ultimo momento.'],
saturn:['Maturi presto e ti guardi con severità.','Soldi attraverso la disciplina, paura che non bastino.','Prudenza nelle parole, forza nel sapere profondo.','Senso del dovere verso la famiglia.','È difficile giocare e chiedere amore.','Responsabilità per tutto, rischio di sovraccarico.','Unioni serie, migliori nella maturità.','La fiducia arriva piano, ma dura.','Studio e fede costano fatica e diventano un sostegno.','Una lunga salita verso un’autorità vera.','Poche amicizie, ma per anni.','Un lavoro interiore solitario di cui nessuno sa.'],
uranus:['Diversità e svolte brusche.','Entrate a salti, guadagni da indipendente.','Pensieri a lampi.','Traslochi o una famiglia insolita.','L’amore è improvviso.','Ti serve un orario libero.','Una coppia insolita, forte bisogno di libertà.','Cambiamenti improvvisi nell’intimità e nelle finanze.','Studi insoliti, idee che cambiano di colpo.','Una carriera con svolte inattese.','Un giro di persone originali.','Intuizioni dall’inconscio.'],
neptune:['Un’immagine misteriosa, pelle sottile.','I soldi scivolano via se non li segni; talento nel guadagnare con la creatività.','Immaginazione, confusione nei fatti.','Un segreto di famiglia o una casa idealizzata.','Romanticismo e ispirazione.','Un corpo sensibile; conta un ritmo pulito.','Idealizzi chi ti sta accanto.','Profondità mistica, confini sottili nell’intimità.','Ricerca spirituale.','Vocazione creativa o di aiuto.','Sogni, illusioni sulle amicizie.','Intuito forte e sogni.'],
pluto:['Magnetismo e capacità di rinascere.','Il tema del potere e dei soldi.','La parola come arma e medicina.','Copioni familiari profondi che stai cambiando.','Passioni e forte creatività.','Ossessione per il lavoro.','Le relazioni ti cambiano fino alle fondamenta.','Forza psicologica, interesse per il proibito.','Un cambio completo di visione del mondo.','Desiderio di influenza.','Gruppi forti, lotta per un ruolo.','Forza nascosta e paure profonde.'],
node:['Imparare a scegliere te.','Costruire i tuoi appoggi.','Parlare e chiedere.','Creare una casa, dentro e fuori.','Rischiare, creare, gioire.','Mettere ordine passo dopo passo.','Imparare a stare in due.','Fidarti e condividere.','Seguire il senso nel mondo grande.','Uscire in un posto visibile.','Lavorare per un futuro comune.','Fidarti del silenzio e lasciar andare.'],
chiron:['La ferita «in me c’è qualcosa che non va»; il dono di sostenere l’io degli altri.','Ferita del valore di sé; il dono di vedere il valore altrui.','Ferita di chi non è stato ascoltato; il dono di trovare le parole.','Ferita della casa; il dono di creare sicurezza.','Ferita dell’infanzia senza abbastanza amore; il dono di accendere la gioia.','Ferita dell’imperfezione; il dono di guarire con i fatti.','Ferita del rifiuto; il dono di capire le coppie.','Ferita del tradimento; il dono di accompagnare nelle crisi.','Ferita della fede; il dono di fare da guida.','Ferita del mancato riconoscimento; il dono di condurre.','Ferita di chi resta fuori; il dono di riunire la propria gente.','Ferita della solitudine; il dono di una compassione profonda.']},
LILITH:['Un desiderio nascosto di vincere a ogni costo e una rabbia di cui ci si vergogna.','Un’attrazione nascosta per il lusso e il possesso, paura di ammettere «voglio».','La tentazione dei giochi di parole e del doppio gioco, sete di sapere tutto di tutti.','Il bisogno segreto di avere tutte le attenzioni, come in una famiglia con un solo bambino, manipolazione attraverso la cura.','Sete di adorazione nascosta dietro modestia o ironia.','Ricerca ossessiva di purezza e perfezione, vergogna del corpo.','Potere attraverso il fascino, paura dell’abbandono.','Attrazione per il proibito, il potere e la vicinanza pericolosa.','Voglia di avere sempre ragione e nessun legame.','Fame segreta di prestigio e paura della debolezza.','Bisogno di scioccare, freddezza come arma.','La tentazione di sparire, dissolversi, fare la vittima o chi salva tutti.'],
NODE_SIGN:['dal compiacere gli altri al tuo «io voglio»','dal dramma alla pace e ai valori semplici','dalle verità già pronte alla curiosità','dal controllo alla tenerezza','dalla folla alla tua luce personale','dal caos all’ordine e all’utilità','dal gioco solitario alla coppia','dalla comodità di sempre alla profondità','dai dettagli a un senso grande','dalla dipendenza dalla famiglia alla tua vetta','dalla fame di attenzioni a una causa comune','dal controllo dei dettagli alla fiducia'],
PARTNER:['Attiri persone dirette, audaci, a volte brusche. Per te conta che prendano l’iniziativa.','Ti serve una persona calma, fisica, affidabile. Alle promesse preferisci i fatti.','Ti attirano le persone sveglie, leggere, che parlano volentieri. La loro incostanza è parte del fascino e della tua ansia.','Attiri persone premurose e vulnerabili; la relazione diventa presto famiglia.','Ti attirano le persone brillanti e fiere. L’unione vive di ammirazione reciproca.','Ti piacciono le persone composte e attente; l’amore passa per l’aiuto e la vita di ogni giorno.','Cerchi parità, tatto e bellezza; diventa difficile quando tutti e due evitate la discussione.','Attiri persone forti e chiuse; la relazione cambia entrambi.','Ti serve qualcuno con un orizzonte: chi viene da fuori, chi studia, chi viaggia.','Scegli persone mature e ambiziose, a volte con più anni di te.','Ti attirano le persone insolite e libere; l’amicizia conta più del rito.','Ti attirano le persone dolci, creative, misteriose; attenzione che l’amore non diventi un salvataggio.'],
MONEY:['I soldi arrivano da iniziativa e velocità. Punto debole: spese d’impulso.','Sai mettere da parte e conosci il prezzo delle cose. Le tue entrate amano la stabilità.','Più fonti insieme: testi, vendite, mediazione. Tieni i conti.','Le entrate sono legate a cura, casa, famiglia e dipendono dall’umore.','Guadagni con il tuo nome e la creatività e ami spendere con stile.','Le entrate crescono con il mestiere. Tendi a chiedere meno di quanto vale il lavoro.','Soldi attraverso soci, estetica, trattative.','Talento per i soldi degli altri: investimenti, percentuali, progetti in crisi.','Entrate da conoscenze, estero, insegnamento. Il rischio è l’ottimismo al posto dei calcoli.','Crescita lenta ma solida. La disciplina porta più della fortuna.','Entrate insolite, tecnologia, salti. Ti serve un cuscinetto.','Entrate attraverso creatività e aiuto; i soldi sfuggono senza farsi notare, gli automatismi aiutano.'],
CAREER:['Un’attività tua, sport, gestione delle emergenze, lancio di cose nuove.','Finanza, bellezza, cibo, design, immobili.','Media, lingue, vendite, insegnamento, marketing.','Cura, psicologia, ospitalità, immobili.','Palco, marchio personale, ruoli di guida, lavoro con i bambini.','Analisi, medicina, editing, servizi, artigianato.','Diritto, diplomazia, moda, PR, progetti in partnership.','Psicologia, indagini, finanza, crisi, chirurgia.','Istruzione, progetti internazionali, editoria, turismo.','Gestione, settore pubblico, costruzioni, carriere lunghe.','Tecnologia, scienza, comunità, progetti sociali.','Arte, cinema, musica, terapia, beneficenza.'],
BODY_SIGN:[['testa, occhi','Tensione alla testa per la fretta. Aiutano sport intenso e sonno regolare.'],['gola, collo','Lo stress va al collo e nel cibo. Aiutano calore, voce, canto, passeggiate.'],['braccia, spalle, respiro','Una mente sovraccarica disturba il respiro. Aiutano esercizi di respirazione e pause dagli schermi.'],['stomaco, petto','Le emozioni si vedono nella digestione. Aiutano pasti tranquilli e acqua.'],['cuore, schiena','Il lavoro senza gioia stanca. Aiutano danza, postura, sole.'],['intestino','L’ansia si sente nella pancia. Aiutano cibo semplice e regolarità.'],['reni, zona lombare, pelle','Segno di sovraccarico: l’equilibrio è saltato. Aiutano acqua, stretching, bellezza intorno.'],['apparato riproduttivo','I sentimenti repressi si accumulano nel corpo. Aiutano riposo profondo e acqua.'],['fianchi, fegato','Tendenza agli eccessi. Aiutano camminare, correre e la misura.'],['ginocchia, ossa, denti, pelle','Al corpo mancano riposo e calore. Aiutano un allenamento moderato e lo stretching.'],['polpacci, vasi, sistema nervoso','L’agitazione disturba il sonno. Aiutano il ritmo e l’aria fresca.'],['piedi, linfa, immunità','Assorbi lo stress degli altri. Aiutano sonno, nuoto, tempo per te.']],
EL_HI:['Tanto fuoco: un’energia brillante che brucia in fretta. Programma prima il recupero.','Tanta terra: grande resistenza, ma il segnale «basta» arriva tardi.','Tanta aria: la testa lavora senza giorni liberi. Il corpo chiede concretezza: passi, mani, pasti a orario.','Tanta acqua: come stai dipende dalle emozioni e dalle persone vicine.'],
EL_LO:['Poco fuoco: l’avvio è lento. Aiutano movimento al mattino, sole, obiettivi brevi.','Poca terra: orari, cibo e soldi non si sistemano senza aiuto. Serve un sistema, non la forza di volontà.','Poca aria: è difficile vederti da fuori. Aiutano un diario e le conversazioni.','Poca acqua: ti accorgi tardi dei sentimenti, quando sono già stanchezza.'],
T:{sun:'senso di sé',moon:'sentimenti',mercury:'mente e parola',venus:'amore e gusto',mars:'volontà e rabbia',jupiter:'fiducia e crescita',saturn:'paura e disciplina',uranus:'libertà',neptune:'sogno',pluto:'potere e profondità'},
PAIR: pairs(`
sun-moon|Desideri e sentimenti tirano dalla stessa parte, dentro hai un appoggio.|Vuoi una cosa e te ne serve un’altra. Questo contrasto fa crescere una forte motivazione.
sun-mercury|Pensiero e personalità sono una cosa sola; parli con la tua voce.|Pensiero e personalità sono una cosa sola; è difficile vederti da fuori.
sun-venus|Fascino e gusto sono di natura.|L’amore per te dipende da quanto piaci.
sun-mars|La volontà obbedisce: dalla decisione al gesto c’è un passo.|Un motore interno senza freni: scatti, scontri con l’autorità, grande coraggio.
sun-jupiter|Fiducia naturale in te e fortuna con le persone.|Sopravvalutare le forze, promettere troppo.
sun-saturn|Maturità e resistenza; i risultati durano.|Un giudice interiore: la sensazione che il diritto di brillare vada meritato.
sun-uranus|Indipendenza e originalità senza guerre.|Svolte brusche e ribellione quando ti stringono.
sun-neptune|Immaginazione e compassione nutrono la personalità.|Un «chi sono» sfocato, ideali e delusioni.
sun-pluto|Forza di volontà e capacità di rinascere.|Lotta per il potere e il controllo, anche su di te.
moon-mercury|I sentimenti trovano facilmente le parole.|La testa discute con il cuore; dialoghi notturni con te.
moon-venus|Dolcezza, fascino caldo, il dono di piacere.|Tenerezza in cambio di approvazione.
moon-mars|Coraggio emotivo, difesa pronta dei tuoi.|La ferita diventa rabbia in un attimo.
moon-jupiter|Cuore generoso; la speranza torna presto.|Le emozioni traboccano; cibo per consolarti ed eccessi.
moon-saturn|Resistenza emotiva, lealtà.|Sentimenti sotto chiave, abitudine a cavartela senza aiuto.
moon-uranus|Libertà emotiva, lampi di intuito.|Vicinanza e distanza si alternano a scatti.
moon-neptune|Sensibilità rara, presentimenti, vena artistica.|I sentimenti altrui come tuoi, persone idealizzate.
moon-pluto|Esperienza profonda, capacità di guarire.|I sentimenti ti prendono tutto; paura di perdere e controllo.
mercury-venus|Parole piacevoli, senso dello stile.|Ammorbidisci la verità per non ferire.
mercury-mars|Mente rapida, forza degli argomenti.|Le parole feriscono prima che te ne accorga.
mercury-jupiter|Talento per insegnare, pensiero ampio.|Tante promesse e conclusioni fatte sull’emozione.
mercury-saturn|Concentrazione profonda, precisione.|Paura di dire una sciocchezza, pensieri pesanti.
mercury-uranus|Intuizioni geniali, istinto tecnico.|Agitazione nervosa; la mente è difficile da rallentare.
mercury-neptune|Poesia, lettura tra le righe.|Confusione, cose non dette, inganno di sé.
mercury-pluto|Acume, forza di persuasione.|Pensieri ossessivi, scavare a ogni costo.
venus-mars|Attrazione e azione vanno d’accordo; forte magnetismo.|Altalena in amore: tenerezza e battaglia fianco a fianco.
venus-jupiter|Generosità, fortuna in amore e nei soldi.|Eccessi, amore per il meglio oltre il budget.
venus-saturn|Fedeltà, amore per anni.|Paura del rifiuto, abitudine a meritarti l’amore.
venus-uranus|Freschezza dei sentimenti, unioni insolite.|Inizi e rotture improvvisi.
venus-neptune|Romanticismo e dono artistico.|Ti innamori di un’immagine e non vedi la persona.
venus-pluto|Amore profondo, che trasforma.|Gelosia e attrazione per il pericolo.
mars-jupiter|La fortuna di chi osa, energia che ispira.|La posta cresce più in fretta dei calcoli.
mars-saturn|Forza sotto controllo, disciplina di ferro.|Acceleratore e freno insieme: la rabbia cresce, la partenza si rimanda.
mars-uranus|Velocità fulminea e inventiva.|Bruschezza, una fretta che porta incidenti.
mars-neptune|Agire per ispirazione, servire un sogno.|Dispersione di energia, intenzioni poco chiare.
mars-pluto|Una riserva enorme di forze, arrivare fino in fondo.|Una rabbia che spaventa, lotta fino alla vittoria.
jupiter-saturn|Equilibrio tra crescita e calcolo.|La speranza discute con la paura; i progetti crescono, poi si fermano.
saturn-uranus|Il nuovo prende una forma stabile.|Vecchie regole contro libertà.
saturn-neptune|Il sogno diventa un fatto.|Ansia senza indirizzo, dubbi sul sogno.
saturn-pluto|Tenuta nei momenti duri.|Durezza verso di te, paura di perdere il controllo.`),
TENDT:[['Impulsività','Prima pensi, poi agisci. A volte troppo a lungo.','L’azione arriva prima del pensiero. La regola di una notte prima delle grandi decisioni ti farà risparmiare molte forze.'],['Autocritica','Verso di te hai abbastanza dolcezza.','Dentro vive un esaminatore severo. Ti ha dato qualità e ti toglie la gioia di ciò che hai fatto.'],['Bisogno di controllo','Lasci andare le situazioni con facilità.','L’incertezza per te è peggio di una cattiva notizia. Il controllo spesso copre la paura che ti deludano.'],['Gelosia e possesso','La libertà degli altri quasi non ti disturba.','Ti leghi forte e senti la minaccia prima dei fatti. Una domanda diretta funziona meglio di una prova.'],['Idealizzare le persone','Vedi le persone in modo piuttosto lucido.','Ti innamori di una possibilità e vivi con la realtà. Guarda tre mesi di fatti, non una sera di parole.'],['Sete di libertà','Stai meglio dentro limiti chiari.','La pressione ti allontana più di un litigio. Mettiti d’accordo prima sul tuo spazio.'],['Empatia','Le emozioni degli altri non ti portano fuori strada.','Leggi le persone senza parole. Senza confini questo dono diventa sfinimento.'],['Gusto del rischio','Preferisci ciò che è provato.','Il rischio ti ravviva. Decidi a parte che cosa si può rischiare e che cosa mai.'],['Ambizione','Il successo conta meno della qualità della vita.','Vuoi più di quanto dici ad alta voce. Dai un nome all’obiettivo e metà della tensione se ne va.'],['Riservatezza','Di te si capisce molto subito.','La gente conosce la tua copertina. Racconta alla persona più vicina una cosa che di solito salti.']],
PROF:['Un anno di inizio personale: nuova immagine, nuove decisioni.','Un anno di soldi e valore di sé.','Un anno di studio, testi, viaggi, conversazioni.','Un anno di casa, famiglia, appoggio interiore.','Un anno di amore, creatività, visibilità.','Un anno di abitudini, lavoro e cura del corpo.','Un anno di coppia: le unioni diventano lo specchio principale.','Un anno di profondità: fiducia, soldi condivisi, chiusure.','Un anno di estero, istruzione e senso.','Un anno di carriera e reputazione.','Un anno di amicizie, comunità e progetti.','Un anno di silenzio, chiusure e lavoro interiore.'],
TR:{jupiter:['amplia','Giove porta crescita e un’occasione'],saturn:['mette alla prova','Saturno chiede onestà e forma'],uranus:['scuote','Urano libera e rompe lo schema'],neptune:['sfuma','Nettuno accresce i sogni e la nebbia'],pluto:['trasforma','Plutone cambia le cose alla radice']},
TR_ON:{sun:'il tuo senso di te e gli obiettivi',moon:'sentimenti, casa e abitudini',mercury:'pensieri, studio e accordi',venus:'amore, gusto e soldi',mars:'volontà, energia e rabbia',asc:'la tua immagine, i nuovi inizi e le relazioni',mc:'carriera e reputazione'},
TR_TIP:{jupiter:['Un buon momento per chiedere, iniziare e farti vedere.','Le possibilità sono tante: scegline una e conta le risorse.'],saturn:['Rendi tutto solido: orari, contratto, competenza.','Non forzarti. Togli il superfluo e finisci la cosa principale.'],uranus:['Prova il nuovo; il cambiamento lavora per te.','Lascia spazio alla libertà nei piani e non rompere nulla a caldo.'],neptune:['Fidati della creatività e dell’intuito.','Controlla due volte fatti e contratti, dormi di più.'],pluto:['Hai la forza per un cambiamento profondo.','Non lottare per il controllo. Chiediti che cosa è ora di lasciare.']},
RANK:['Asso','Due','Tre','Quattro','Cinque','Sei','Sette','Otto','Nove','Dieci','Fante','Cavaliere','Regina','Re'],
SUITS:[['Bastoni'],['Coppe'],['Spade'],['Denari']], card:(r,s) => `${r} di ${s}`,
MTIP:['Metti l’energia in una cosa sola.','Di’ ad alta voce che cosa senti.','Scrivi il pensiero e confrontalo con un fatto.','Fai un passo pratico.'],
MAJ: lines(`
Il Matto|un inizio pulito, fiducia nella vita, un passo senza mappa|imprudenza, o paura del primo passo|Fai un piccolo passo senza aspettare che tutto sia pronto.
Il Bagatto|volontà, abilità, hai in mano tutto ciò che serve|distrazione, inganno di sé, talento non usato|Scrivi l’obiettivo in una frase e comincia oggi.
La Papessa|intuito, mistero, sapere senza parole|il rumore copre la voce interiore, segreti|Non parlare dei tuoi piani. La risposta è già dentro.
L’Imperatrice|fertilità, bellezza, cura, crescita|sfinimento per le cure agli altri, dipendenza|Regala al corpo piacere e riposo; il resto crescerà da lì.
L’Imperatore|struttura, potere sulla tua vita, confini|rigidità, controllo, scontro con l’autorità|Stabilisci una regola e rispettala.
Il Papa|un maestro, la tradizione, fedeltà ai valori|regole di altri, formalità, ribellione|Chiedi consiglio a chi ha già fatto questa strada.
Gli Amanti|una scelta del cuore, unione, desideri onesti|indecisione, scelta rimandata|Scegli ciò di cui vuoi rispondere.
Il Carro|movimento, vittoria della volontà, padronanza di sé|strappi, perdita di direzione|Riunisci i desideri opposti sotto un solo obiettivo.
La Forza|potere dolce sull’istinto, coraggio del cuore|dubbi su di te, rabbia repressa|Agisci con dolcezza e non indietreggiare.
L’Eremita|saggezza, una pausa, luce interiore|isolamento, distanza dalle persone|Prenditi del tempo in solitudine con una domanda precisa.
La Ruota della Fortuna|una svolta, un caso fortunato, un ciclo|un vecchio copione che si ripete, ritardo|Nota che cosa si ripete e rispondi in modo diverso.
La Giustizia|equilibrio, conseguenze, una decisione chiara|ingiustizia, scuse per te|Guarda i fatti come se fossero di un’altra persona.
L’Appeso|uno sguardo nuovo, una pausa voluta|blocco, un sacrificio inutile|Smetti di spingere. Capovolgi la domanda.
La Morte|chiusura, liberazione, cambio di pelle|attaccamento a ciò che è scaduto|Chiudi quello che è già finito.
La Temperanza|unire gli opposti, guarigione, misura|estremi, fretta|Mescola poco alla volta: né tutto né niente.
Il Diavolo|passione, tentazione, attaccamento|uscita dalla dipendenza, incontro con l’ombra|Di’ con onestà che cosa ti trattiene e che cosa ne ricavi.
La Torre|la verità che irrompe, la caduta del falso|paura del cambiamento, crisi che si trascina|Non riparare ciò che cade per un buon motivo.
La Stella|speranza, guarigione, ispirazione|perdita di fiducia, stanchezza|Torna al sogno di cui taci da tempo.
La Luna|inconscio, sogni, incertezza|la nebbia si alza, le paure hanno un nome|Non decidere di notte. Aspetta i fatti.
Il Sole|gioia, chiarezza, successo|gioia sotto una nuvola, attese alte|Fatti vedere. È il momento.
Il Giudizio|risveglio, una chiamata, perdono del passato|accusarti, una chiamata persa|Rispondi a ciò che ti chiama da tempo.
Il Mondo|compimento, interezza, un livello nuovo|quasi fatto, manca un punto|Finisci e festeggia.`),
MIN:[`la scintilla di un’idea, ispirazione|la scintilla si spegne, falsa partenza
pianificare, scegliere la portata|paura dell’ignoto
espansione, le navi sono in viaggio|ritardo, sguardo stretto
festa, sostegno, una casa tua|gioia rimandata
competizione, opinioni che si scontrano|evitare il conflitto, o stanchezza da conflitto
riconoscimento, vittoria|successo senza riconoscimento, orgoglio
difendere la tua posizione|difesa quando l’attacco è finito
velocità, notizie, movimento|fretta, scadenze saltate
tenuta, l’ultima linea|sfinimento, sospetto
il peso della responsabilità|è ora di delegare e buttare il superfluo
curiosità, notizia di una nuova impresa|attenzione dispersa
slancio, avventura|temperamento acceso, corsa senza meta
carisma, sicurezza calda|invidia del successo altrui
una guida con una visione|pressione, intolleranza`,`cuore aperto, nuovo amore|chiusura, sentimenti che traboccano
reciprocità, unione di due|disaccordo, scambio impari
amicizia, gioia insieme|pettegolezzi, una persona di troppo
noia, un dono non accettato|torna l’interesse per la vita
rimpianto, sguardo sulla perdita|perdono, un passo avanti
nostalgia, una gentilezza dal passato|vivere di ricordi
sogni, tante tentazioni|chiarezza, una scelta
lasciare ciò che non riempie più|paura di andare via
un desiderio esaudito, soddisfazione|vuoto dopo averlo ottenuto
pienezza emotiva, famiglia|l’immagine della felicità al posto della felicità
notizie tenere, sensibilità|permalosità, fantasie
romanticismo, una proposta|belle parole senza fatti
empatia, profondità|sciogliersi nei sentimenti altrui
maturità emotiva|riservatezza diventata freddezza`,`chiarezza, un pensiero che sfonda|confusione, parole dure
stallo, occhi chiusi|una decisione matura
il dolore della verità, una rottura|la ferita si chiude
riposo, recupero|esaurimento, pausa rimandata
vincere al prezzo della relazione|riconciliazione, fine della discussione
passaggio verso acque calme|le cose in sospeso ti seguono
astuzia, una via laterale|la verità viene fuori
la trappola dei tuoi pensieri|si vede un’uscita
ansia notturna|la paura è più piccola di quanto sembrava
la fine di un capitolo difficile|le forze tornano piano
mente curiosa, vigilanza|pettegolezzo, conclusione affrettata
attacco rapido con un’idea|aggressività, discutere per discutere
onestà, mente indipendente|amarezza, freddezza
logica, un giudice giusto|la tirannia di chi ha ragione`,`una nuova possibilità, seme di abbondanza|occasione persa, avidità
equilibrio, flessibilità|giocoleria al limite
maestria, lavoro di squadra|lavoro trascurato, nessun coordinamento
risparmiare, trattenere|lasciare il controllo sui soldi
bisogno, sensazione di restare fuori|l’aiuto è vicino, il tratto difficile finisce
generosità, scambio equo|debito, aiuto con condizioni
pazienza, valutare il raccolto|impazienza, investire senza ritorno
pratica, mestiere|routine senza senso
indipendenza, agio|lusso al posto della vicinanza
eredità, famiglia e soldi solidi|liti per i soldi, basi fragili
studio, un’occasione pratica|rimandare
affidabilità, metodo|immobilità, testardaggine
cura, calore e abbondanza|cura per tutti tranne che per te
ricchezza, stabilità|ossessione per il prestigio`].map(lines),
ROLET:[['Progetti internazionali e istruzione','Collegare persone di paesi diversi e vedere una vita cambiare dopo un trasferimento o un’ammissione.','consulenza per gli studi, coordinamento di programmi, gestione di scambi',['Aiuta una persona a scegliere un programma e annota che cosa ti è venuto facile','Raccogli tre storie così','Proponi una collaborazione a un’università o a una fondazione']],
['Marketing, marchio e contenuti','Trovare le parole e l’immagine che fermano le persone e vedere subito la risposta.','brand manager, strategia dei contenuti, produzione creativa',['Analizza tre video che ti hanno fermato','Segui un marchio per un mese di contenuti','Crea un portfolio di tre casi con i numeri']],
['Psicologia e coaching','Sentire ciò che una persona non dice ed esserci mentre cambia.','psicologia, terapia, coaching, sviluppo delle persone',['Fai una conversazione in cui poni solo domande','Segui un corso introduttivo','Informati sui requisiti di formazione e pratica nel tuo paese']],
['Bellezza, moda e stile','Trasformare il gusto in lavoro e vedere una persona raddrizzare le spalle.','stylist, esperienza nella bellezza, buyer, marchio di cosmetici',['Componi un look e spiega ogni scelta','Crea cinque look per persone diverse','Proponi un servizio fotografico a un marchio locale']],
['Un’attività tua','Decidere senza approvazioni, rischiare e rispondere del risultato con il tuo nome.','fondare un’azienda, guidarla in società, lavorare in proprio con una squadra',['Vendi un servizio prima che sia pronto','Calcola il guadagno da tre clienti','Affida a qualcuno un compito che si ripete']],
['Finanza e investimenti','Vedere l’ordine dietro i numeri e dove vanno davvero i soldi.','analisi finanziaria, controllo di gestione, gestione del rischio',['Leggi il bilancio di un’azienda che conosci','Segui un corso di modelli finanziari','Trova uno stage o un progetto con un budget']],
['Tecnologia, dati e prodotti','Costruire un sistema che non c’era e rendere comodo il complicato.','product manager, analisi dei dati, ricerca UX',['Automatizza una cosa che fai','Crea un piccolo prodotto per dieci persone','Descrivilo come un caso con un risultato']],
['Insegnamento e guida','Il momento in cui negli occhi di qualcuno si accende «ho capito».','insegnare, creare corsi, formare',['Spiega un tema difficile in cinque minuti','Tieni una mini lezione gratuita per cinque persone','Prepara un programma di quattro lezioni']],
['PR, trattative e collaborazioni','Presentare le persone giuste e uscire da un incontro con un accordo.','PR manager, gestione delle partnership, produzione di eventi',['Presenta due persone che possono aiutarsi','Organizza una collaborazione','Fai un evento per venti persone']],
['Palco, video e danza','Stare davanti alla camera o sul palco e sentire la sala rispondere.','condurre, danzare, recitare, creare video',['Gira una ripresa senza prepararti','Esibisciti davanti a persone vere','Monta uno showreel di un minuto']],
['Gestione di progetti e persone','Trasformare il caos in un piano e portare la squadra al traguardo.','project manager, direzione operativa, guida di un reparto',['Prendi un progetto con scadenza a una settimana','Porta una squadra di tre a un risultato','Descrivi il tuo metodo in una pagina']],
['Medicina e cura del corpo','Dare un sollievo che si vede subito.','medicina, fisioterapia, nutrizione, cosmetologia',['Parla con chi lavora in questo campo','Passa una giornata accanto a chi lo fa per mestiere','Scopri il percorso esatto e la durata degli studi']],
['Design e arte','Perdere il senso del tempo mentre un’immagine nella testa diventa una cosa.','design, illustrazione, direzione artistica, fotografia',['Fai un lavoro in una sera e mostralo','Crea una serie di sei lavori','Accetta la tua prima commissione pagata']],
['Diritto e progetti sociali','Difendere, argomentare con precisione e vedere la giustizia funzionare.','avvocatura, lavoro nelle ONG, politiche pubbliche',['Studia un caso o una legge reale','Fai volontariato in un progetto','Scrivi una posizione motivata e chiedi un parere legale']],
['Ricerca e indagine','Scavare finché trovi ciò che è sfuggito a tutti.','ricerca, giornalismo, sicurezza informatica',['Fai una domanda a cui la prima pagina di ricerca non risponde','Fai dieci interviste','Pubblica una conclusione con le fonti']],
['Viaggi e ospitalità','Creare un posto in cui si ha voglia di tornare.','organizzare viaggi, gestire un hotel, fare da guida',['Pensa un itinerario di un giorno nella tua città','Portaci tre persone','Calcola i costi e offrilo a pagamento']],
['Sport e movimento','Sentire la forza nel corpo e passarla agli altri.','allenare, creare coreografie, organizzare eventi sportivi',['Fai un allenamento per una persona amica','Riunisci un gruppo per quattro incontri','Scopri che cosa serve per la certificazione']],
['Casa, interni e immobili','Vedere un posto vuoto diventare la casa di qualcuno.','design d’interni, agenzia immobiliare, sviluppo immobiliare',['Rifai un angolo di una stanza','Visita cinque immobili e confronta i prezzi','Aiuta una persona a trovare casa']]],
WORK: split(`
Compiti veloci, competizione, diritto di cominciare|Lunghe approvazioni e attese|Scatti brevi con un traguardo chiaro.
Ritmo tranquillo, un posto bello, un compenso chiaro|Urgenza continua e regole che cambiano|Riti: gli stessi orari, una buona sedia, un pranzo gustoso.
Varietà, persone, più progetti|Monotonia e un ufficio muto|Cambiare compito ogni ora e mezza.
Una squadra calda, la cura delle persone|Atmosfera fredda e urla|Un angolo tuo e persone di cui ti fidi.
Riconoscimento, creatività, il tuo nome sul risultato|Un lavoro che nessuno vede|Mostrare un risultato ogni settimana.
Ordine, mestiere, un processo chiaro|Caos e richieste vaghe|Liste di controllo e un accordo su che cosa vuol dire «fatto».
Una persona accanto, bellezza, accordi onesti|Una squadra litigiosa|Lavorare in due e in uno spazio bello.
Un problema difficile, autonomia, profondità|Superficialità e giochi d’ufficio|Lunghi blocchi di tempo senza notifiche.
Libertà, senso, viaggi, studio|Orario rigido e controllo di ogni passo|Un obiettivo a tre mesi invece di un piano a ore.
Responsabilità, crescita, una scala chiara|Nessuna prospettiva|Tappe misurabili e un vero giorno libero.
Orari flessibili, nuove tecnologie, persone affini|Gerarchia fine a se stessa|Un orario tuo e il diritto di sperimentare.
Creatività, silenzio, aiuto agli altri|Rumore, pressione, cinismo|Musica, acqua, pause in solitudine.`),
U:{loc:'it-IT', ai:'italiano', asp:{conj:'congiunzione',sext:'sestile',sq:'quadrato',tri:'trigono',opp:'opposizione'}, inH:(n,h) => `${n} in casa ${h}`, hN:h => `casa ${h}`, much:'Molto: ', little:'Poco: ',
  mcR:n => `Governatore del MC: ${n}`, mcRh:h => `Governatore del MC in casa ${h}`, ws:' (segni interi)', toMC:n => `${n} in aspetto al MC`, many:(n,h) => `${n} pianeti in casa ${h}`,
  nav:{chart:'Carta',reading:'Lettura',career:'Carriera',tarot:'Tarocchi',time:'Periodi',basics:'Le basi',ask:'Chiedi'},
  f_name:'Nome',f_name_ph:'Come ti chiami',f_date:'Data di nascita',f_time:'Ora',f_notime:'Non so l’ora',f_city:'Città di nascita',f_city_ph:'Scrivi qualsiasi città del mondo',f_manual:'La mia città non c’è',f_lat:'Latitudine',f_lon:'Longitudine',f_tz:'Fuso orario',f_go:'Apri la mia carta',cancel:'Annulla',
  day_h:'Carta del giorno',day_p:'Una carta per oggi. Resta fino a mezzanotte.',sp_h:'Chiedi alle carte',sp_l:'Qual è la tua domanda?',sp_ph:'Per esempio: accetto questa proposta',sp_go:'Estrai tre carte',ask_h:'Chiedi alla tua carta',ask_l:'La tua domanda',ask_go:'Chiedi',ask_stop:'Ferma',
  foot:'Le posizioni dei pianeti sono precise dal punto di vista astronomico. Le interpretazioni appartengono alla tradizione dell’astrologia e dei Tarocchi: non hanno prove scientifiche, sono un linguaggio per parlare di te. I dati di nascita restano solo in questo browser; non vengono inviati da nessuna parte. Città: GeoNames.org, CC BY 4.0.',
  edit_h:'Dati di nascita',new_h:'Nuova persona',start_h:'Tutto su di te',start_m:'Il destino è dalla tua parte',start_p:'Inserisci data, ora e città di nascita, e la ruota diventerà la tua carta.',mychart:'La mia carta',notime:'ora sconosciuta',read:'Leggi la mia analisi',edit:'Modifica',add:'Aggiungi una persona',tap:'Tocca un pianeta sulla ruota o nella tabella.',th:['Punto','Posizione','Casa'],plac:'Placido',whole:'Segni interi',polar:'A questa latitudine il sistema di Placido non si può calcolare, quindi le case sono in segni interi.',nohouse:'Senza l’ora di nascita non ci sono case né Ascendente, e la Luna può spostarsi fino a 7°.',retro:', retrogrado',
  luck:x => `La fortuna arriva ${x}.`,grow:x => `Direzione di crescita: ${x}.`,chi:'Il luogo di un vecchio dolore da cui cresce la capacità di aiutare gli altri.',gen:'Questo segno è comune a un’intera generazione, quindi la parte personale si legge dalla casa e dagli aspetti.',
  need_h:'Prima la tua data',need_p:'Inserisci la data di nascita nella scheda Carta e qui apparirà la tua lettura personale.',need_b:'Inserisci i dati',you:n => n ? n+', ecco chi sei' : 'Ecco chi sei',
  sec:{core:'Il cuore della personalità',both:'Punti forti e deboli',tend:'Tendenze',love:'Amore e intimità',money:'Soldi e lavoro',body:'Corpo e salute',shadow:'Ombra e lato nascosto',path:'Il cammino'},plus:'Che cosa ti dà forza',minus:'Che cosa ti tira giù',
  tend_p:'Più indicazioni ci sono nella carta, più alta è la scala. Due o più vuol dire che punti diversi confermano la conclusione. È un conteggio di segni astrologici, non un test psicologico.',conf:n => n>1?'conferme: '+n:n?'un’indicazione':'nessuna indicazione',mid:'Si vede a volte, di solito sotto pressione.',
  fight:'Quando litighi o la stanchezza è tanta: ',fields:'Campi adatti: ',best:': è così che ottieni più facilmente.',health:'Sono legami tradizionali tra i segni e il corpo, uno spunto sullo stile di vita. Una carta non trova malattie e non le esclude: per ogni sintomo rivolgiti a un medico.',growp:x => `La crescita va ${x}.`,rul:(n,t,h) => `Anno dopo anno ti guida ${n}: ${t}. Dove si vede: ${h}.`,rulw:'Governatore dell’Ascendente',desc:'Discendente',deep:'Vai più a fondo',
  link_p:(a,t,l) => `Nella tua carta è ${a}: ${t}. ${l}`,link_s:(s,p) => `L’arcano di ${s}. ${p?`Qui hai ${p}, quindi la carta parla direttamente di te.`:'Qui non hai pianeti: è una lezione che arriva attraverso altre persone.'}`,link_d:(n,s,p) => `La carta del decano ${n} di ${s}. ${p?`Proprio lì c’è un tuo punto: ${p}. Una coincidenza rara e forte.`:'Nessun tuo pianeta è in questo decano; la carta descrive le circostanze.'}`,link_e:(e,n) => `Elemento della carta: ${e}. Nella tua carta la sua parte è ${n}%.`,
  rev:', rovesciata',open_h:'Tocca la carta',open_p:'Pensa a oggi e girala.',open_a:'Apri la carta del giorno',spos:['Che cosa succede','Che cosa ostacola','Dove andare'],spai:'Collega le carte alla mia carta natale',mine:'I tuoi arcani personali',mine0:'Inserisci la data di nascita nella scheda Carta: ogni tuo pianeta ha una carta dei Tarocchi.',mine_p:'Gli arcani di nascita vengono dalla somma delle cifre della tua data; la carta dell’anno da giorno, mese e anno in corso. Ogni pianeta ha la carta del suo decano, uno spicchio di zodiaco di 10°, secondo il sistema della Golden Dawn.',b1:'Arcano di nascita',b2:'Secondo arcano di nascita',by:y => `Carta del ${y}`,
  trt:(p,v,o) => `${p} ${v} ${o}`,trw:(a,k,now,s,end,e,b) => `${a} con ${k}, ${now?'in corso':'dal '+s} fino al ${end?'termine della scala e oltre':e}, più vicino il ${b}`,prof_p:(h,s,r,l) => `Nella tecnica delle profezioni ogni anno di vita accende la casa successiva della carta. Ora è la casa ${h}${r?`, segno ${s}. Governa l’anno ${r}: i temi che porta nella tua carta ora si sentono di più. ${l}`:'.'}`,prof_n:'Fino al prossimo compleanno. Si conta dal segno dell’Ascendente, in segni interi.',now:'In corso adesso',now0:'Ora non ci sono transiti esatti',next:'I prossimi 12 mesi',next_p:'Una barra rosa sostiene, una scarlatta chiede impegno, una scura apre un tema nuovo.',yearai:'Leggi il mio anno',yeart:'I periodi principali dei prossimi 12 mesi',
  ask0:'Prima inserisci la data di nascita nella scheda Carta.',ask1:'La Luna risponde in base alle posizioni esatte dei tuoi pianeti, non solo al segno solare. Al posto suo scrive l’IA Claude.',ask2:'Qui puoi fare una domanda alla tua carta e la Luna risponde. Al posto suo scrive l’IA Claude, quindi accedi al tuo account Claude con il pulsante di accesso in cima alla pagina. Tutte le altre sezioni funzionano senza account.',wait:'Guardo nella carta…',stopped:'Interrotto.',e_grant:'Claude non ha il permesso di rispondere su questa pagina.',e_rate:'Troppe richieste di seguito. Riprova tra qualche minuto.',e_any:'La risposta non è arrivata. Riprova.',
  qs:['Qual è il mio principale conflitto interiore e come lo risolvo?','Quale mio talento è sottovalutato?','Perché in amore si ripete lo stesso copione?','Quale lavoro mi darà sia soldi sia senso?','Che cosa non noto di me?','Su che cosa posso contare nei prossimi tre mesi?'],
  er_tz:'Scegli un fuso orario dalla lista, per esempio Europe/Rome.',er_date:'Inserisci una data di nascita tra il 1920 e il 2049.',er_time:'Inserisci l’ora o spunta «Non so l’ora».',er_city:'Scegli una città dalla lista sotto il campo. Se non c’è, apri «La mia città non c’è».',city_wait:'Carico le città del mondo…',city_err:'La lista delle città non si è caricata. Controlla la connessione o inserisci le coordinate qui sotto.',city_none:'Nessun posto trovato. Prova a scriverlo in un altro modo.',
  car_h:'Un lavoro che ti piace',car_p:'La carta confronta 18 direzioni con i tuoi punti del lavoro: il MC e il suo governatore, le case 2, 6 e 10, il Sole, Mercurio e Marte. Segna che cosa ti risuona e la lista si riordina intorno a te.',car_roles:'Che cosa potresti fare',car_why:'Perché',yes:'Sono io',no:'Non fa per me',choose:'Scegli questa strada',chosen:'La tua strada',steps:['Questa settimana','Entro un mese','Entro tre mesi'],car_more:'Altre opzioni forti',work_h:'Come lavori bene',w1:'Ti carica',w2:'Ti consuma',w3:'Aiuta',win_h:'Finestre buone per la carriera',win0:'Nei prossimi 12 mesi non ci sono transiti morbidi ai punti della carriera: un buon momento per costruire competenze.',car_ai:'Prepara il mio percorso di carriera',car_n:'La carta suggerisce inclinazioni, non decide per te. Mettile alla prova nella pratica: un piccolo passo dice più di qualsiasi lettura.',car_all:'Mostra tutte le direzioni',money_h:'Come ti arrivano i soldi',
  bas_h:'Le basi in dieci minuti',bas_f:['Il pianeta risponde a «che cosa»','Il segno risponde a «come»','La casa risponde a «dove»'],bas_ex:'Un esempio dalla tua carta',bas_ex0:'Un esempio',bp:'Pianeti e punti',bs:'Segni',bh:'Case',ba:'Aspetti',bc:'Parole utili',yours:'Tuoi: ',empty:'vuoto, si legge attraverso il governatore'},
BASICS:{
planet:{sun:'Il tuo «io»: per che cosa vivi e che cosa ti dà forza. Attraversa tutto lo zodiaco in un anno.',moon:'Sentimenti, abitudini e ciò che ti calma. Cambia segno ogni due giorni e mezzo, per questo conta l’ora di nascita.',mercury:'Come pensi, parli e impari.',venus:'Che cosa ami, come attiri e per che cosa spendi.',mars:'Come agisci, ti arrabbi e ottieni ciò che vuoi.',jupiter:'Dove hai fortuna e vuoi di più.',saturn:'Dove fa paura ed è difficile, e dove col tempo arriva la maestria.',uranus:'Dove rompi le regole e aspetti la libertà.',neptune:'Sogno, intuito e inganno di sé.',pluto:'Potere, controllo e rinnovamento totale.',node:'La direzione della crescita. Di fronte c’è il Nodo Sud: ciò che sai già fare.',chiron:'Un punto sensibile che insegna ad aiutare gli altri.',lilith:'L’ombra: desideri difficili da ammettere. È un punto dell’orbita della Luna, non un pianeta.',asc:'Il segno che sorgeva nel minuto della nascita. La prima impressione e l’inizio della prima casa.',mc:'Il punto più alto della carta: vocazione, reputazione, carriera.'},
sign:['Comincia, discute, va per primo.','Rallenta, accumula, gode.','Chiede, collega, scherza.','Sente, ricorda, protegge.','Brilla, crea, guida.','Ordina, migliora, aiuta.','Bilancia, tratta, abbellisce.','Scava a fondo, custodisce segreti, trasforma.','Allarga, crede, viaggia.','Costruisce, resiste, sale.','Libera, inventa, unisce.','Scioglie, compatisce, sogna.'],
house:['Il corpo, l’aspetto, il modo di entrare in una stanza.','I tuoi soldi, le cose e il senso del tuo valore.','Parola, studio, fratelli e sorelle, vicini, viaggi brevi.','Casa, genitori, infanzia, il posto in cui torni.','Romanticismo, creatività, gioco, figli.','Lavoro quotidiano, abitudini, salute, servizio.','La coppia, il matrimonio, i contratti, i rivali aperti.','Intimità, crisi, eredità, prestiti e soldi condivisi.','Paesi lontani, università, fede, senso.','Carriera, posizione, ciò per cui ti ricorderanno.','Amicizie, comunità, progetti per il futuro.','Solitudine, sogni, segreti, ciò che ti resta nascosto.'],
aspect:{conj:['0°','Due forze si fondono e agiscono come una sola.'],sext:['60°','Una possibilità: funziona se fai un passo.'],sq:['90°','Un attrito che fa crescere.'],tri:['120°','Un talento che scorre senza sforzo. Facile non notarlo.'],opp:['180°','Due poli. Serve equilibrio, spesso attraverso un’altra persona.']},
word:[['Elementi','Il fuoco agisce, la terra fa, l’aria pensa, l’acqua sente. Guarda che cosa hai in abbondanza e che cosa quasi manca.'],['Retrogrado','Visto dalla Terra, il pianeta sembra andare all’indietro. Il suo tema si rivolge all’interno e chiede una revisione.'],['Governatore','Il pianeta che possiede un segno. Se una casa è vuota, trova il suo governatore: mostra dove si decide il tema.'],['Transito','Un pianeta nel cielo di oggi tocca un punto della tua carta. Così nascono i periodi.'],['Profezione','Ogni anno di vita accende la casa successiva: la prima a 0 anni, la seconda a 1, di nuovo la prima a 12.'],['Placido e segni interi','Due modi di dividere il cielo in case. Se le risposte sono diverse, leggi entrambe: la prima è più vicina alla psicologia, la seconda agli eventi.'],['Arcani maggiori','22 carte dei grandi temi della vita, dal Matto al Mondo.'],['Arcani minori','56 carte della vita quotidiana. Bastoni: azione, Coppe: sentimenti, Spade: pensieri, Denari: soldi e corpo.'],['Decano','Un terzo di segno, 10 gradi. Ogni decano ha la sua carta dei Tarocchi: così astrologia e Tarocchi si uniscono.']]}};
DEEP.it = {
char:'Il carattere dal vivo', cusp:'Cuspidi: dodici porte', fine:'Piccoli dettagli',
char_p:'Nessun pianeta da solo decide qualcosa. Questi tratti compaiono in più punti della tua carta. Più coincidenze ci sono, più è facile notare il tratto nella vita.',
cusp_p:'La cuspide è la soglia di una casa. Il segno che ci sta sopra mostra come entri in quella parte della vita, e il governatore del segno dice dove cercare la chiave.',
cusp0:'Per le cuspidi serve l’ora esatta di nascita. Aggiungila e si apriranno tutte e dodici le case.',
fine_p:'Piccole particolarità della carta che danno una sfumatura a tutto il resto.',
good:'Forza', cost:'Prezzo', tip:'Che cosa aiuta', hint:'un accenno, un solo segno', seen:n=>`coincidenze: ${n}`, more:'Mostra tutti i tratti',
ruler:(p,s,h)=>`Governatore della casa: ${p} ${s}, ${h}.`, own:'Il governatore sta nella sua casa: quest’area si nutre da sé e lascia di rado la tua attenzione.', inside:'Dentro la casa', empty:'Dentro non ci sono pianeti. Non è un vuoto: di quest’area si occupa il governatore.',
late:'La soglia è proprio alla fine del segno: all’inizio vivi secondo questo segno, e col tempo si vede sempre di più il successivo.', early:'La soglia è proprio all’inizio del segno: qui le sue qualità suonano pure e immediate.',
via:lines(`
La chiave sei tu: come appari, come cominci e come ti fai valere.
La chiave sono i soldi e il valore di te: quando sai quanto vali, le cose si muovono.
La chiave è nella conversazione, nello studio, nei viaggi brevi e nelle persone con cui parli ogni giorno.
La chiave sono casa e famiglia: prima serve un terreno solido.
La chiave è in gioia, creatività, amore e figli: senza piacere quest’area resta ferma.
La chiave sono orari e lavoro quotidiano: i piccoli passi fanno più di una grande spinta.
La chiave è la persona accanto a te e l’arte di accordarsi: in solitudine va peggio.
La chiave è nella fiducia, nei soldi condivisi e nel coraggio di attraversare una crisi.
La chiave è in viaggi, studio, fede e persone di un altro mondo.
La chiave sono il tuo lavoro e la reputazione: quest’area si apre quando ti si vede.
La chiave sono le amicizie e le persone affini: l’aiuto arriva dal tuo giro.
La chiave è nel silenzio e nel lavoro interiore: molto si risolve dietro le quinte.`).map(x=>x[0]),
cusps:lines(`
Entri in fretta e prendi subito il tuo posto. Gli altri vedono il coraggio prima dell’agitazione.|Entri con calma e solidità. Trasmetti affidabilità, ed è inutile metterti fretta.|Entri con una domanda o una battuta. Sembri avere meno anni, e parlano anche viso e mani.|Entri con cautela e prima senti l’umore. Viene voglia di fidarsi di te.|Entri e la stanza se ne accorge. Postura, capelli e sorriso lavorano per te.|Entri in silenzio e vedi subito che cosa non va. Dai un’impressione di compostezza.|Entri con dolcezza e grazia. Con te si sta bene, anche se la tua vera opinione non è subito chiara.|Entri in silenzio e guardi dritto negli occhi. Si sente una forza e non sempre si capisce da dove viene.|Entri a braccia aperte e con una storia. Tanta energia, e a volte non noti i confini degli altri.|Entri con riserbo. Da giovane sembri avere più anni, e col tempo succede il contrario.|Entri come nessuno si aspetta. C’è sempre un dettaglio che resta in mente.|Entri quasi senza rumore. Ognuno vede in te qualcosa di suo: è un dono e una confusione.
I soldi arrivano di slancio: buttarti, arrivare prima, vendere. Se ne vanno altrettanto in fretta, quindi metti subito da parte una quota.|I soldi amano la tua pazienza. Risparmi, scegli la qualità e ti separi dalle cose lentamente.|Le entrate vengono da più rivoli: parole, contatti, abilità. Contarle è noioso, ma serve.|Per te i soldi sono sicurezza. I risparmi ti calmano più delle parole.|Spendi con bellezza e generosità. Guadagni meglio dove si vede il tuo nome.|Conosci il prezzo delle piccole cose. Le entrate crescono con il mestiere, non con la fortuna.|I soldi arrivano attraverso persone, gusto e accordi. Dire ad alta voce il tuo prezzo è difficile.|I soldi sono una cosa seria: o controllo fino all’ultimo centesimo, o crollo totale e nuovo inizio.|Credi che i soldi si troveranno, e spesso è così. Attenzione alle promesse e ai grandi gesti.|Guadagni piano e in modo sicuro. Ti concedi meno di quanto potresti.|Le entrate sono irregolari ma insolite. Ti pagano meglio per ciò che gli altri non sanno fare.|I soldi scivolano tra le dita se nessuno li conta. Ti nutrono creatività, cura e intuito.
Parli in fretta e in modo diretto, a volte prima di pensare. Impari discutendo e facendo.|Parli poco e al punto. Assorbi le informazioni piano e le tieni per sempre.|La parola è il tuo elemento. Puoi portare avanti tre conversazioni e scordare com’è iniziata la prima.|Ricordi i toni, non i fatti. Parlare con chi ami cura, una voce fredda ferisce.|Racconti in modo che ti ascoltino. La tua versione è più bella dell’evento.|Trovi un errore in un testo in un secondo. I tuoi testi li riscrivi cinque volte.|Sai dire cose spiacevoli con dolcezza. A volte così tanta che nessuno capisce.|Senti quello che non viene detto. Le tue domande sono precise, i tuoi segreti restano con te.|Parli con onestà e ampiezza. Puoi abbellire i dettagli, ma il senso è giusto.|Pesi le parole. Da giovane potevi pensare che la tua opinione non interessasse a nessuno, e non è vero.|Il tuo pensiero salta i passaggi. Agli altri serve tempo per raggiungerti.|Pensi per immagini e musica. Spiegare è più difficile che sentire.
L’infanzia è stata rumorosa, o dovevi difendere le tue cose. Ora ti serve una casa dove nessuno dà ordini.|La casa è silenzio, cibo, comodità e terra sotto i piedi. I traslochi ti pesano.|La casa è un incrocio: libri, ospiti, conversazioni. Le radici possono essere più di una.|La famiglia ti tiene forte anche da lontano. Crei una casa ovunque ti fermi a lungo.|Vuoi una casa che ti dia orgoglio. In famiglia hai bisogno che ti vedano e ti lodino.|L’ordine in casa ti calma la testa. Nell’infanzia l’amore passava spesso per faccende e osservazioni.|La casa deve essere bella e in pace. Le liti di famiglia le senti nel corpo.|Ci sono cose di cui in famiglia non si parla. Tu le senti, e forse il copione finisce con te.|Casa è dove c’è spazio. Le radici possono portare in un altro paese o in un’altra fede.|L’infanzia ha insegnato presto la responsabilità. La tua casa la costruisci piano e perché duri.|La famiglia o la casa non somigliava alle altre. Ti serve un posto dove non devi far entrare nessuno per forza.|La casa è legata a un sogno o alla nostalgia di qualcosa che mancava. Curano acqua, musica e silenzio.
Ti innamori in fretta e fai la prima mossa. La gioia vive dove c’è il brivido.|La gioia è fisica: sapore, contatto, cose belle. I sentimenti si scaldano piano.|Ti innamori della mente e del senso dell’umorismo. La noia uccide il romanticismo più in fretta di un litigio.|Ami prendendoti cura. La creatività nasce da ricordi e stati d’animo.|L’amore è una festa e un palco. Senza attenzioni il sentimento si spegne.|La gioia semplice non è semplice: vuoi che serva a qualcosa. Crei meglio con le mani e nei dettagli.|Romanticismo, bellezza, gesti eleganti. Attenzione a non sparire nei desideri di un’altra persona.|Tutto o niente. L’innamoramento ti cambia per intero, e le storie leggere restano leggere di rado.|L’amore è un’avventura. Ridi e ti senti in libertà finché nessuno ti tiene per la manica.|Prendi la gioia sul serio. Mostri i sentimenti tardi, ma senza giochi.|Ti innamori di chi non somiglia a nessuno. La tua creatività è strana, fresca e un po’ in anticipo sui tempi.|Ami il sogno in una persona. Il tuo dono per musica, immagini e storie ha bisogno di uno sbocco.
Lavori a scatti e non sopporti che ti controllino. Al corpo serve sport, altrimenti si accumula rabbia.|Lavori in modo costante e a lungo se ci sono comodità e un compenso chiaro. Il corpo ama la regolarità e il buon cibo.|Ti servono compiti diversi e persone vive. La monotonia stanca più del carico.|Al lavoro ti prendi cura di tutti. Lo stress colpisce spesso stomaco e appetito.|Ti impegni quando ti apprezzano. Senza riconoscimento il lavoro diventa un dovere.|Fai tutto alla perfezione e prendi compiti in più. Il riposo va messo in agenda, se no non arriva.|Contano un posto piacevole e buoni rapporti. Un conflitto nella squadra rovina il lavoro.|Ti immergi del tutto e puoi lavorare fino allo sfinimento. Fermarti è una cosa da imparare.|Ti servono libertà e senso. Reggi la routine solo se vedi un grande obiettivo.|Disciplina di ferro, e il riposo sembra una colpa. Il corpo risponde con stanchezza e tensione.|Lavori meglio con i tuoi orari. Un ufficio rigido spegne le idee.|Lavori per ispirazione e assorbi l’umore degli altri. Ti serve più sonno che alla maggior parte.
Ti attirano le persone dirette e forti. In coppia discuti con onestà e non gareggiare.|Ti serve una persona calma e affidabile. La metti alla prova col tempo, non con le parole.|Chi ti sta accanto è prima di tutto qualcuno con cui parlare. Se non c’è niente da dire, la vicinanza se ne va.|Cerchi calore e famiglia. Attenzione a non fare da genitore a chi ami.|Ti attirano le persone brillanti. Accanto a loro non dimenticare la tua luce.|Chi ami ti aiuta spesso con i fatti. Fai in modo che l’amore non diventi un elenco di osservazioni.|Nella relazione cerchi parità e bellezza. Decidere in due è più facile che in solitudine.|I tuoi legami sono profondi e ti cambiano. Qui la lezione principale è la fiducia senza prove.|Ti attirano persone che vengono da lontano, libere e pronte a ridere. Una gabbia chiude la relazione.|Scegli sul serio, a volte tardi. Dai valore a una parola mantenuta.|Ti servono amicizia e parità. Meno pretese ci sono, più ti avvicini.|Vedi il meglio in chi ami e a volte lo inventi. Chiedi invece di indovinare.
In una crisi agisci subito. La paura diventa rabbia, e conviene saperlo prima.|Tieni stretto ciò che è tuo. Lasciar andare persone e cose è ciò che ti richiede più tempo.|Smonti la paura con le parole. Una volta detta, perde metà della forza.|Senti il dolore altrui come tuo. L’intimità è possibile solo dove c’è sicurezza.|In una crisi tieni la testa alta. L’orgoglio ti impedisce di chiedere aiuto.|Plachi l’ansia con controllo e piani. Non tutto si può aggiustare, e va bene così.|Parlare di soldi e intimità è scomodo, ma proprio quella conversazione cambia tutto.|La profondità non ti spaventa. Dopo ogni rottura hai più forza, anche se più prudenza.|Ti tirano fuori dalla crisi umorismo e fiducia. Attenzione ai debiti e alle promesse degli altri.|Sopporti il dolore in silenzio. Un giorno dovrai raccontarlo a qualcuno, e sarà più leggero.|Nel momento più duro spegni i sentimenti. Ti raggiungono dopo, quindi fai loro spazio.|Con chi ami i confini sono sottili. Impara a distinguere la compassione dal peso di un’altra persona.
Non accetti la fede sulla parola, la provi su di te. I viaggi sono spontanei.|Credi in ciò che si può toccare. Studi piano, scegliendo una cosa per molto tempo.|Ti interessa tutto insieme. Lingue, corsi, viaggi brevi, e la laurea può aspettare.|Credi con il cuore e con la tradizione. In viaggio vuoi un pezzetto di casa.|Impari quando chi insegna si accende. Difendi le tue idee con vivacità.|Credi ai fatti. In viaggio tutto è pianificato e c’è un piano B.|La conoscenza arriva attraverso le persone. Un’altra cultura ti si apre attraverso la bellezza.|Scavi fino in fondo alla verità. Le tue idee cambiano di rado, ma del tutto.|Ti nutrono la strada e lo studio. L’orizzonte ti serve come l’aria.|Per te il sapere è una scala. Gli studi seri ti riescono anche tardi.|Le tue idee sono più avanti dell’ambiente. Impari per conto tuo e fuori programma.|La tua fede è silenziosa e personale. Luoghi lontani possono sembrarti familiari.
Nella carriera ti servono un inizio e una sfida. Meglio avviare qualcosa di tuo che aspettare in fila.|La reputazione cresce piano e dura decenni. Ti si addice un lavoro con un risultato concreto.|Puoi avere più professioni. Il riconoscimento arriva attraverso parole e contatti.|Ti vedono come chi si prenderà cura. Il successo è legato alla fiducia.|Ti notano. Ti si addice un ruolo visibile più del lavoro nell’ombra.|Ti conoscono per la qualità. La promozione arriva quando smetti di nascondere il risultato.|La reputazione poggia sul gusto e sul saper andare d’accordo. Qui la diplomazia è un mestiere.|Ti rispettano e provano un po’ di soggezione. La tua forza è nelle crisi, nei segreti e nei grandi cambiamenti.|La carriera chiede spazio: persone, paesi, insegnamento, idee.|L’obiettivo è alto, la strada è lunga. In cima arrivi con l’esperienza, non per caso.|Una strada insolita con svolte brusche. Fai cose nuove prima che le riconoscano.|Senti la vocazione prima di saperle dare un nome. Va bene tutto ciò che aiuta le persone o crea immagini.
In un gruppo sei tu a dare il via. Non tieni amicizie per cortesia.|Le tue amicizie durano anni. Fai entrare persone nuove con riluttanza.|Conosci tanta gente, e ognuno ti insegna qualcosa. Le persone vicine sono poche.|Le amicizie diventano famiglia. Una rottura con loro fa male come una lite in casa.|La gente si riunisce intorno a te. Assicurati che cerchino te, non la festa.|Aiuti le amicizie con i fatti. A volte passa a trovarle senza motivo.|Rappacifichi e presenti le persone. Sentire solitudine in compagnia ti pesa.|Un cerchio stretto, fiducia piena. Il tradimento non si perdona.|Amicizie di paesi e mondi diversi. I sogni in comune sono sempre grandi.|Le tue amicizie hanno spesso più anni o più serietà. Vi avvicinano gli obiettivi comuni più delle feste.|Fiorisci nel tuo branco, ma non lasciare che ti ci sciolgano dentro.|Le amicizie ti portano il loro dolore. Ricorda che anche tu hai bisogno di ascolto.
Nascondi la rabbia anche a te. Esce nei sogni o in una parola tagliente.|In segreto temi di perdere l’appoggio. Natura e sonno ti ridanno le forze.|I pensieri non ti lasciano dormire. Un diario aiuta più dei consigli.|La tristezza arriva a ondate senza motivo. Curano acqua, casa e lacrime senza vergogna.|Nascondi il desiderio che ti ammirino. Dillo almeno a una persona.|Ti preoccupi in silenzio per piccole cose. Il critico interiore è più forte di notte.|Cedi e non ne parli. I «no» non detti si accumulano.|I tuoi sentimenti sono più forti di quanto mostri. Quasi nessuno sa la cosa principale.|Dentro vive la fiducia che tutto andrà bene. Ti salva quando i piani crollano.|La paura di sbagliare la tieni per te. Quando non c’è nessuno, sei il tuo giudice più severo.|Ogni tanto hai bisogno di sparire. Le intuizioni arrivano nella solitudine.|Sogni vividi, intuito preciso. Il riposo dalle persone ti serve come il cibo.`),
traits:lines(`
Disciplina senza riposo|Su di te si può contare: lo fai anche quando mancano forze e voglia.|Il riposo non riesce, una voce dentro dice «non te lo sei ancora meritato». Ti spingi più di qualsiasi capo.|Metti il riposo in agenda come un compito: due ore a settimana senza utilità e senza rendiconto.
Il critico interiore|Vedi un errore prima di chiunque e sai come fare meglio.|Non credi ai complimenti e ricordi una critica per anni. I buoni risultati sembrano fortuna.|La sera scrivi una cosa che è riuscita, senza la parola «ma».
Calore che si vede tardi|Dietro il riserbo c’è lealtà. La tua cura è nei gesti.|Scambiano la prudenza per freddezza e non sanno che ti servono.|Di’ ad alta voce cose semplici: «con te sto bene».
Partenza rapida|Mentre gli altri pensano, hai già fatto il primo passo.|Inizi più di quanto finisci. A metà arriva la noia.|Prendi lavori divisi in tratti brevi e trova qualcuno che ama finire.
Tenacia fino in fondo|Resisti dove gli altri se ne sono andati da tempo.|A volte tieni ciò che non serve più, solo perché ci hai messo tanto.|Una volta a stagione chiediti: oggi lo sceglierei?
Una mente che non si spegne|Capisci al volo e colleghi idee lontane.|La testa lavora di notte e ripete dieci volte le conversazioni.|Un’ora prima di dormire scarica i pensieri su carta e lascia il telefono in un’altra stanza.
Sentire gli altri come te|Capisci le persone senza spiegazioni.|La sera non è chiaro quale stanchezza sia tua e quale no.|Fai una pausa dopo le persone: doccia, passeggiata, silenzio. Chiediti: «questo è mio?»
Chi salva in amore|Vedi il meglio in una persona e sai sostenere.|Scegli persone da riparare e resti più a lungo del dovuto.|Guarda che cosa fa la persona adesso, non chi potrebbe diventare.
Tutto sotto controllo|Nel momento difficile ti ricomponi e guidi.|Rilassarti è difficile: sembra che se molli, tutto crolla.|Affida una piccola cosa e non controllare il risultato.
Amore in acque profonde|Ami fino in fondo, senza mezze misure.|Gelosia e prove compaiono dove hai davvero paura.|Invece di una prova, dillo chiaro: «ora ho ansia, resta con me».
Pace a ogni costo|Accanto a te le persone si calmano e si accordano.|Dici di sì ad alta voce e dentro si accumula. Poi te ne vai in silenzio.|Di’ subito un piccolo «no», finché è piccolo.
Prima la libertà|Vivi a modo tuo e lasci respirare gli altri.|Quando ci si avvicina, ti viene da allontanarti. Senti una richiesta come una pretesa.|Avvisa: «mi serve una sera per me, poi torno».
Amore per il palco|Sai accendere le persone e tenere l’attenzione.|Senza risposta ti spegni in fretta e ammetti di rado che ha fatto male.|Chiedi un parere in modo diretto, senza indizi.
Rabbia che nessuno vede|Non aggredisci, dai alle persone una possibilità.|Dici «tutto bene» e il corpo è teso. La rabbia esce come ritardo, silenzio o stanchezza.|Cogli il fastidio all’inizio e dagli un nome lo stesso giorno.
Temperamento acceso|Mostri con onestà quello che senti e ti calmi presto.|Le parole volano prima del pensiero, e gli altri le ricordano più a lungo di te.|Prima venti minuti di movimento, poi la conversazione.
Grandi misure|Credi nel meglio e la gente segue questa fiducia.|Raccogli più promesse di quante ore ha il giorno.|Prima di ogni «sì» guarda il calendario, non l’umore.
Mente strategica|Vedi alcune mosse avanti e tieni il piano in testa.|Ti prepari al peggio con tanti dettagli da scordare il meglio.|A ogni scenario brutto aggiungine uno buono.
Lingua tagliente|Parli con precisione e umorismo, con te non ci si annoia.|A volte la verità colpisce il punto più dolente.|Prima chiedi: «vuoi un consiglio o solo che ti ascolti?»
Chi custodisce la casa|Crei un posto in cui si ha voglia di tornare.|Rispondi di tutti e pensi a te per ultimo.|Scegli una sera in cui la cena la prepara qualcun altro.
Gusto per la vita|Senti con finezza bellezza, qualità, cibo, tessuti, colori.|A volte la comodità ti trattiene più dell’obiettivo.|Fai prima la cosa scomoda e tieni quella piacevole come premio.
Mano generosa|Condividi con facilità, con te la vita è una festa.|I soldi vanno in un bel gesto, e poi contarli è imbarazzante.|Metti da parte una somma per le gioie e spendila senza colpa.
Ansia per le scorte|Sai risparmiare e pensare al domani.|Per quanto ci sia, sembra poco. Comprare per te porta senso di colpa.|Scrivi la somma esatta che ti calmerebbe e controlla: forse c’è già.
Una porta chiusa|Sai custodire segreti, tuoi e altrui.|Chi ti è vicino viene a sapere per ultimo che stai male.|Scegli una persona e raccontale tutto un giorno prima di quanto vorresti.
Fioritura tardiva|Ogni anno hai più forza, l’esperienza lavora per te.|Da giovane tutto era più difficile che per gli altri, e ti è rimasta l’abitudine al dubbio.|Confrontati con te di cinque anni fa, non con chi ha la tua età.
Il dono di spiegare|Accanto a te le cose complicate diventano chiare.|A volte insegni a chi non l’ha chiesto.|Trova un posto dove te lo chiedono: un corso, un blog, chi vuole imparare.
Immaginazione ricca|Vedi immagini, senti stati d’animo, inventi mondi.|A volte il sogno prende il posto dell’azione.|Finisci una cosa piccola: un disegno, una pagina, una canzone.
Un ponte tra le persone|Presenti, colleghi e trovi un linguaggio comune con chiunque.|In tanti ti conoscono, in pochi da vicino.|Una volta a settimana incontra una persona invece di cinque chat.
Solitudine tra la folla|Sai metterti di lato e vedere il quadro intero.|Anche in compagnia sembra che non ti capiscano fino in fondo.|Cerca il tuo cerchio, non quello di moda: un lavoro comune avvicina più delle chiacchiere.
Dubbi prima di scegliere|Consideri tutto e fai di rado errori sciocchi.|Mentre pesi, decide qualcun altro.|Metti una scadenza: un minuto per le cose piccole, tre giorni per le grandi.
Il dono di curare|Accanto a te le persone si aprono e respirano.|Conosci le ferite altrui dalle tue, e le tue spesso restano in fila.|Offri a te lo stesso aiuto che offri agli altri.
Nascere per guidare|Quando la gente è smarrita, guarda te.|È difficile stare al secondo posto e accettare regole altrui.|Chiedi alla squadra prima della decisione, non dopo.
Un corpo che chiede movimento|Hai energia per due e ti ravvivi nell’azione.|Senza movimento diventa irritazione e insonnia.|Muoviti un po’ ogni giorno, non una volta al mese fino a crollare.
Maestria|Lavori con finezza, mani e occhi ricordano.|Il lavoro non viene consegnato perché serve «ancora un pochino».|Decidi prima che cosa vuol dire «finito» e fermati lì.
La lunga memoria del cuore|Non dimentichi mai la gentilezza e dai più valore alla lealtà che alle parole.|Ricordi anche le offese: data, parole, tono.|Scrivi una lettera che non spedirai e di’ che cosa ti è mancato.
Saper ricominciare|Dopo una rottura ti ricomponi in modo nuovo e più autentico.|A volte abbatti ciò che si poteva riparare.|Prima di un passo brusco aspetta una settimana e fai una conversazione.
Fascino|Attiri le persone e le porte si aprono da sole.|È difficile capire se amano te o la bella impressione.|Mostra il tuo lato goffo prima del solito.`),
moonH:'La Luna alla nascita', moon:lines(`
Luna nuova|Agisci d’istinto e cominci da un foglio bianco. Capisci i tuoi motivi solo dopo.
Luna crescente|Qualcosa ti tira avanti mentre il passato ti tiene per mano. La forza cresce con l’impegno.
Primo quarto|Decidi nell’azione e nella discussione. La calma ti annoia presto.
Gibbosa crescente|Perfezioni le cose, impari tutta la vita e cerchi un modo migliore.
Luna piena|Vedi te attraverso gli altri. Le relazioni sono il tuo specchio, i sentimenti sono vivi e visibili.
Luna calante|Hai voglia di dare la tua esperienza: raccontare, insegnare, spiegare.
Ultimo quarto|Fuori tutto è regolare, dentro si rivedono le idee. Lasci il vecchio attraverso una crisi.
Luna balsamica|Senti una fine prima degli altri. Tanta saggezza, tanti sogni, bisogno di silenzio.`),
retro:{mercury:'Il pensiero va verso l’interno. Prima pensi, poi parli, e le risposte migliori arrivano dopo la conversazione.',venus:'Vivi l’amore in silenzio. Trovi il tuo valore da dentro, e i vecchi sentimenti ci mettono tanto ad andarsene.',mars:'Rabbia e desiderio vanno prima verso l’interno. Prendi velocità piano, ma agisci pensando.',jupiter:'Una fede tua invece di una presa in prestito. La fortuna arriva quando segui un senso interiore.',saturn:'La voce severa vive dentro. A te scrivi regole più dure che agli altri.'},
dom:(p,s)=>[`${p} ${s}: a casa`,'Il pianeta è nel suo segno. Questa parte di te è intera e funziona senza sforzo.'], exa:(p,s)=>[`${p} ${s}: con onore`,'Il pianeta è in esaltazione. Qui hai una riserva naturale di forza, e gli altri la notano.'], det:(p,s)=>[`${p} ${s}: in visita`,'Il pianeta è nel segno opposto al suo. I modi soliti non vanno bene, quindi inventi i tuoi.'], fal:(p,s)=>[`${p} ${s}: in ombra`,'Il pianeta è in caduta. Qui è facile sottovalutarti, e la capacità cresce con la pratica.'],
d0:(p)=>[`${p} nel primo grado del segno`,'Una qualità pura, grezza: la impari strada facendo, senza un modello pronto.'], d29:(p)=>[`${p} nell’ultimo grado del segno`,'Un tema al limite: la sensazione di dover fare in fretta a finire. Tanta esperienza e tanta impazienza.'],
stS:(s,l)=>[`Un gruppo ${s}`,`Qui insieme: ${l}. Questo segno in te parla più forte degli altri, anche se il tuo Sole è altrove.`], stH:(h,l)=>[`Un gruppo: ${h}`,`Qui insieme: ${l}. La vita ti riporta sempre a questo tema.`],
busy:(p,n)=>[`Il nodo principale: ${p}`,`Collegamenti: ${n}. Qualsiasi cosa accada, questo pianeta partecipa. Comincia da qui quando vuoi capirti.`], lone:(p)=>[`Per conto suo: ${p}`,'Nessun legame esatto con altri pianeti. Questo lato di te o è acceso del tutto o è sparito.'],
up:['La maggior parte dei pianeti sopra l’orizzonte','Ti apri tra la gente: con il lavoro, la coppia e il mondo esterno.'], low:['La maggior parte dei pianeti sotto l’orizzonte','Le cose principali accadono dentro e tra i tuoi. Il personale conta più del successo esterno.'], east:['La maggior parte dei pianeti a est','Cominci di tua volontà e non ami aspettare un permesso.'], west:['La maggior parte dei pianeti a ovest','Molto nella tua vita arriva attraverso altre persone.']
};
PORT.it = {
h:'Il tuo ritratto', p:'Prima la cosa principale: carattere, sentimenti, come sei con le persone. Gli altri temi qui sotto si aprono con un tocco.', open:'Più a fondo',
c:['La base del tuo carattere','I sentimenti e ciò che ti calma','La prima impressione e come sei con le persone','Testa e cuore insieme','Come pensi e parli','Come agisci e ti arrabbi','Come ami','Che cosa temi e che cosa impari'],
noasc:'Come ti vedono gli altri lo mostra l’Ascendente, e per quello serve l’ora di nascita. Aggiungila e il ritratto diventa più completo.', good:'Forza', bad:'Punto debole',
sun:lines(`
Hai bisogno di cominciare. Quando c’è un compito in cui puoi andare in testa, l’energia arriva da sola, e le lunghe approvazioni la consumano. Parli in modo diretto e aspetti lo stesso. Mostri subito l’offesa e ti calmi in fretta, per questo ti stupisce chi ricorda un litigio dopo una settimana. La parte più difficile è il mezzo: l’inizio è passato e il risultato non c’è ancora.
Vivi al tuo ritmo, che è quasi sempre più lento di quanto gli altri vorrebbero. Ma quello che fai dura. Per te contano buon cibo, cose comode, conti chiari e persone che non spariscono. Una decisione la porti dentro a lungo e, una volta presa, quasi non la cambi. Per questo a volte resti dove si sta male da tempo: ciò che conosci sembra più sicuro del nuovo.
Ti interessa tutto, ed è un vero talento. Cogli in fretta il punto, vai d’accordo con persone molto diverse e spieghi cose difficili con parole semplici. In te vivono almeno due persone: una scherza mentre l’altra dubita. La noia per te è peggio della stanchezza. Il punto debole: la profondità chiede di restare, e un altro argomento ti sta già chiamando.
Prima senti, poi pensi. I tuoi contano più di qualsiasi piano, e per loro trovi sempre le forze. Chi non ti conosce non vede questa dolcezza: incontra un guscio, l’ironia o il silenzio. Ricordi giorni, odori, toni e vecchie parole. Tendi a portare dentro l’offesa e ad aspettare che chi ami la indovini. Di solito non succede, quindi è meglio dirla ad alta voce.
In te c’è molto calore, e accanto a te le persone si sentono più coraggiose. Dai con generosità tempo, attenzioni e regali, ma noti quando nessuno se n’è accorto. Ami fare le cose con bellezza e con il cuore, mai a metà. Prendi le critiche a schiena dritta e poi le vivi a casa. La tua lezione più adulta è apprezzarti anche nei giorni in cui nessuno applaude.
Noti ciò che agli altri sfugge: un errore, la stanchezza in una voce, un passaggio di troppo. Mostri l’amore con l’aiuto più che con grandi parole. L’ordine ti calma, e il caos ti stanca anche quando non è tuo. Il capo più severo sta dentro di te: ricorda gli sbagli e dimentica presto i successi. Aiuta finire a «bene» e non aspettare «perfetto».
Senti l’umore di una stanza e, quasi senza farti notare, rimetti in equilibrio la conversazione. Contano giustizia, bellezza e vita in due: molte cose di te le capisci solo accanto a un’altra persona. Vedi tutti e due i lati, quindi scegliere è difficile. Per evitare un litigio dici «per me è uguale», anche se non è vero. Prima dici che cosa vuoi, meno si accumula.
Non ami le mezze misure: o è una cosa seria o non è niente. Vedi le persone in profondità e scopri presto le bugie, ma non sempre dici che cosa hai capito. Di te racconti poco e osservi come gli altri trattano la tua fiducia. In una crisi ti raccogli invece di crollare. La difficoltà è il controllo: è più facile sapere tutto prima che ammettere la paura.
Ti serve aria: una strada, un’idea, un senso, un grande obiettivo. Credi che le cose si sistemeranno e spesso contagi gli altri. Parli con onestà, a volte più di quanta ne chiedano. Routine e regole piccole uccidono presto il tuo interesse. Prometti di cuore, poi si scopre che il giorno ha poche ore. La tua forza cresce quando scegli una strada e la percorri fino in fondo.
Hai capito presto la parola «devo». Su di te ci si può appoggiare, e lo fanno. Ti dai un obiettivo lontano e ci vai in silenzio, anche con la stanchezza addosso. Il riposo porta senso di colpa, e chiedere aiuto sembra debolezza. Dietro la serietà si nasconde un umorismo asciutto e molto preciso. Con l’età diventa più facile: meno peso, più gioia.
Guardi le cose dal tuo angolo e sopporti poco il «si fa così». Stai bene con persone di ogni tipo, ma ne lasci avvicinare poche. Quando intorno ci sono troppe emozioni ti metti da parte e cominci a ragionare. Questo ti tiene a galla, ma a chi ti ama sembra freddezza. Ti servono la libertà e il tuo gruppo, e una cosa senza l’altra stanca presto.
Cogli l’umore prima che qualcuno parli. Hai molta immaginazione, e il mondo interiore è spesso più interessante di quello esterno. Le persone ti raccontano facilmente i loro segreti. La difficoltà sono i confini: porti a casa la tristezza degli altri come fosse tua e non trovi il coraggio di un «no». Ti serve davvero tempo in solitudine per capire che cosa è tuo.`).map(x=>x[0]),
moon:lines(`
Il sentimento si accende all’istante e chiede azione. Rabbia, gioia e interesse si vedono subito. Quando fa male, è più facile che ti arrabbi piuttosto che piangere. Ti calma il movimento: una camminata veloce, lo sport, una cosa che puoi finire oggi. Nei primi venti minuti non decidere nulla: di solito il quadro cambia.
È difficile farti perdere l’equilibrio, e altrettanto difficile riportarti indietro quando succede. La sicurezza per te è fisica: una casa che conosci, una buona cena, un abbraccio, qualche risparmio. Accetti i cambiamenti se hai il tempo di abituarti. Ti ridanno forza cibo, giardino, acqua calda e un silenzio senza fretta.
Capisci che cosa senti quando lo racconti a qualcuno. Il silenzio ti preoccupa più di un litigio. L’umore cambia in fretta, e in una brutta giornata i pensieri girano fino a notte. Ti calmano i messaggi con una persona amica, una passeggiata con chiacchiere o scrivere tutto. A volte smetti di spiegare il sentimento e lascialo semplicemente essere.
I sentimenti arrivano a ondate, e l’onda ti copre fino in fondo. Ti prendi cura degli altri quasi in automatico: prepari da mangiare, chiedi, ricordi. Di te dici «sto bene». Ti calmano la casa, l’acqua, le vecchie foto e una voce amata. Anche tu hai bisogno di cure, ed è giusto chiederle in modo diretto.
Hai bisogno di sapere che ti amano, e di vederlo. Gioisci con vivacità e ami la festa intorno. Nascondi la ferita dietro l’orgoglio: il sorriso è al suo posto e dentro fa freddo. Ti ridanno forza creatività, bambini, battute e le attenzioni di chi ami. Di’ chiaramente «mi serve calore»: funziona meglio degli indizi.
La tua ansia si trasforma in faccende. Riordini, controlli, fai una lista, e va meglio. Vedi il dolore degli altri nei dettagli e aiuti in modo concreto. Il tuo lo riduci: «c’è chi sta peggio». Ti calmano la regolarità, una passeggiata e un semplice lavoro manuale. Prova ad accettare un aiuto senza fare nulla in cambio.
Stai male dove si urla o si tace con rabbia. Senti la tensione sulla pelle e cerchi di toglierla subito. Per questo la tua rabbia ti arriva tardi, a volte dopo una settimana. Ti calmano bellezza, musica, ordine in casa e una persona tranquilla accanto. Prima chiediti: io che cosa voglio?
Senti con forza e non mostri quasi a nessuno quanto. Fuori un viso calmo, dentro una tempesta. Ti fidi piano ma per sempre, e il tradimento lo ricorda il corpo. Ti calmano solitudine, un diario segreto, l’acqua e una conversazione con chi non teme la profondità. Non serve mettere alla prova le persone: si può chiedere.
La tristezza non vive a lungo con te: trovi presto un motivo per sperare. Del brutto vuoi liberarti con un salto, partire, iniziare qualcosa di nuovo. A chi ami può sembrare che tu non prenda sul serio il suo dolore. Ti ridanno forza la strada, la natura, le risate e un libro con una grande idea. Le lacrime non piante ti raggiungono, quindi fai loro spazio subito.
Sai resistere, e nessuno vede quando è difficile. Metti i sentimenti in fila dietro ai compiti, e la fila non finisce mai. Fin dall’infanzia conti sulle tue forze. Ti calmano un piano, un risultato chiaro e del tempo in solitudine nella natura. Chi ami non legge nel pensiero: ha bisogno di sentirti dire che ti stanchi.
Guardi i tuoi sentimenti come un fenomeno interessante e cerchi di spiegarli. Nel panico degli altri tieni la testa lucida. Quando pretendono da te emozioni, ti viene voglia di andartene. Ti calmano libertà, amicizie, un’idea nuova e tempo senza telefonate. Per te la vicinanza comincia dall’amicizia, e vale la pena dirlo prima.
Assorbi tutto: le lacrime altrui, un film, il tempo. A volte le persone ti stancano anche se non succede niente. Confondi facilmente la compassione con l’amore. Ti calmano sonno, musica, acqua, disegno e tempo senza schermi. La sera chiediti: questo sentimento è mio o è arrivato a casa con me dalla giornata di qualcun altro?`).map(x=>x[0]),
asc:lines(`
Ti vedono con decisione e grinta. Fai conoscenza in fretta, inizi la conversazione, ti muovi con slancio e non ami aspettare. Una discussione ti sveglia più che spaventarti. Gli altri pensano che non hai dubbi e ti offrono sostegno più di rado. Ti servono accanto persone che non temono la franchezza e sanno dire «basta».
Ti vedono come una persona calma e affidabile. Voce regolare, movimenti senza fretta: accanto a te viene voglia di respirare. Osservi a lungo chi è nuovo. La pressione è inutile: più spingono, più tieni la posizione. Le amicizie possono essere poche, ma restano per anni.
Ti vedono come una persona vivace e curiosa. Inizi facilmente a parlare, scherzi, fai domande e ricordi dettagli buffi. Conosci tanta gente, e solo pochi conoscono il tuo lato serio. Sembra che per te sia tutto facile. Se un tema conta, dillo subito, altrimenti penseranno che scherzi.
Ti vedono come una persona dolce e un po’ chiusa. Prima ascolti e senti se qui puoi rilassarti, solo dopo ti apri. Gli altri cominciano presto a raccontarti cose personali. Un tono duro ti fa nascondere. Ai tuoi dai molte cure, e non dovrebbe diventare l’unico modo per sentirti utile.
Ti notano. Postura, voce, capelli, risata: qualcosa attira lo sguardo anche quando stai nell’angolo. Sollevi l’umore e diventi facilmente l’anima della serata. È difficile credere che a volte provi imbarazzo. Se ti ignorano, ti ferisce più di quanto mostri.
Ti vedono come una persona composta e attenta. Prima osservi, poi parli, di solito al punto. Vengono da te per consigli e aiuto. A qualcuno sembri avere un occhio critico, ma la severità più grande è verso di te. Ti sciogli poco a poco, soprattutto facendo qualcosa insieme.
Ti vedono come una persona piacevole e piena di tatto. Sorridi al momento giusto, trovi la parola, sciogli l’imbarazzo. Vogliono la tua amicizia e i tuoi consigli. Ma nascondi il disaccordo, e gli altri lo scoprono troppo tardi. Una frase onesta all’inizio salva più relazioni di una lunga cortesia.
Ti vedono come una persona forte e un po’ misteriosa. Di te parli poco e guardi con attenzione, quindi c’è chi si avvicina e chi sta in guardia. Le chiacchiere vuote ti stancano. Capisci presto di chi fidarti. Di’ a chi ti sta accanto che il tuo silenzio non vuol dire sempre malcontento.
Ti vedono come una persona aperta e allegra. Parli in grande, ridi forte e trovi un argomento con chiunque. Da te si prende la fiducia nel meglio. La tua franchezza a volte passa per mancanza di tatto. Mostri di rado il lato serio, e chi ti è vicino dovrebbe conoscerlo.
Ti vedono come una persona seria e adulta, a volte fin dall’infanzia. Tieni le distanze finché non capisci chi hai davanti. Ti affidano responsabilità. Chi non ti conosce ti crede una persona più fredda di come sei. Una battuta e una piccola confessione all’inizio cambiano subito l’impressione.
Ti vedono come una persona insolita e cordiale. Hai modi semplici ma stai un po’ in disparte, come chi osserva. È difficile metterti in un gruppo. Parli con tutti alla pari, qualunque sia il loro ruolo. Qualcuno prende la tua indipendenza per indifferenza, quindi di’ a chi conta che conta.
Ti vedono come una persona dolce e un po’ sognante. Con persone diverse cambi, e ognuna è sicura di conoscere il tuo vero io. Ti raccontano segreti e chiedono aiuto. Spesso gli altri si inventano quello che non dici. Più chiaro è che cosa vuoi e che cosa non farai, più le tue relazioni sono tranquille.`).map(x=>x[0]),
mix:lines(`
Fuoco dentro e fuori. Vuoi tutto in fretta, vivace e adesso. Ti accendi e accendi gli altri, e ti accorgi della stanchezza quando le forze sono finite. Programma le pause in anticipo.
Un carattere caldo e un cuore che ha bisogno di appoggio. Corri avanti e intanto controlli se bastano soldi, energia e tempo. Quando le due parti si accordano, porti a termine idee audaci.
L’azione ti chiama, e i sentimenti chiedono di parlarne. Le conversazioni ti ispirano e riunisci in fretta le persone. Attenzione che il lavoro non si sciolga nei progetti.
Coraggio fuori, vulnerabilità dentro. Ti butti nella mischia e poi rivivi ogni parola. Gli altri vedono la forza e non la sensibilità. Raccontala a chi ha la tua fiducia.
Costruisci con attenzione, e il cuore vuole festa e rischio. Da qui i salti improvvisi in una vita tranquilla. Lascia spazio all’avventura in agenda e non dovrai rompere tutto.
Stai a terra con tutti e due i piedi. Affidabilità, pazienza e buon senso nel lavoro e nei sentimenti. Rischi troppo di rado, più che troppo spesso. Prova il nuovo a piccole dosi.
Fai le cose con cura e vuoi capire i sentimenti con la mente. Vedi che cosa funziona e sai spiegarlo. A chi ami a volte manca un semplice «provo tristezza» senza analisi.
Una persona pratica con sentimenti profondi. Ti prendi cura con i fatti: ripari, cucini, paghi. Dentro c’è un mare intero di cui parli poco. Sai creare un posto dove gli altri stanno tranquilli.
Idee ed entusiasmo vanno insieme. Un pensiero ti accende e vuoi provarlo subito. Con te non ci si annoia mai. Il giorno più difficile è quando la novità è finita e il lavoro no.
La mente vola avanti, e il cuore ha bisogno di abitudini. I cambiamenti ti interessano, ma dormi bene solo quando tutto è sistemato. Una vita quotidiana stabile ti dà la libertà di pensare in modo audace.
Vivi nella testa: discuti, confronti, cerchi parole. Capisci facilmente gli altri e sai coltivare le amicizie. Il corpo e i sentimenti a volte sanno le notizie per ultimi, quindi chiedi a loro a parte.
La mente vuole chiarezza, e i sentimenti arrivano senza spiegazioni. Puoi dimostrare una cosa con la logica e volerne un’altra con tutto il cuore. Non litigare con te: dai al sentimento una notte e decidi al mattino.
Senti in profondità e lo esprimi con calore. Difendi chi ami senza pensarci due volte. Il tuo umore è come il tempo in montagna. Movimento e creatività mettono a frutto questa forza.
La tua sensibilità poggia su un terreno solido. Capisci le persone e sai aiutare davvero. Si fidano facilmente di te. La cosa principale è non raccogliere più preoccupazioni altrui di quante ne puoi portare.
Il cuore sente, e la mente cerca subito un nome. Sai parlare di cose difficili con dolcezza e precisione. A volte la spiegazione arriva al posto del sentimento. Non avere fretta di capire tutto il primo giorno.
Vivi di sentimento e intuito. Sai cose sulle persone che loro non hanno mai detto. Ma prendi facilmente per tuo ciò che è loro e rimandi le questioni pratiche. Ti tengono a galla acqua, sonno e un ritmo chiaro.`).map(x=>x[0]),
b:'Anno, giorno e ora di nascita', b_p:'Qui la data è smontata in pezzi. L’anno e l’ora seguono il calendario cinese, il giorno della settimana il suo pianeta, il numero del giorno la sua sfumatura. È un’aggiunta alla carta, non la sostituisce.',
year:'Anno', day:'Giorno', hour:'Ora', yr:(a,e)=>`Anno: ${a}, elemento ${e}`, yrw:(y)=>`Anno cinese ${y}`, early:'L’anno cinese comincia a gennaio o febbraio, quindi per la tua data vale ancora il segno dell’anno precedente.',
dy:(w,n)=>`${w}, giorno ${n}`, hr:(a)=>`Ora: ${a}`, hrw:(a,b)=>`Dalle ${a} alle ${b}`, nohour:'L’ora di nascita non è indicata. Con l’ora avrai anche l’ora cinese, l’Ascendente e le dodici case.',
shift:'Se l’ora non è esatta', shiftp:'L’Ascendente cambia circa ogni due ore. Confronta quale prima impressione ti somiglia di più.', at:(t)=>`Alle ${t}`, mshift:(a,b)=>`In questo giorno la Luna è stata sia ${a} sia ${b}, quindi l’ora di nascita conta anche per i sentimenti.`,
el:['Legno','Fuoco','Terra','Metallo','Acqua'],
elt:lines(`
Il Legno aggiunge crescita: impari tutta la vita e coinvolgi facilmente gli altri in un’impresa comune.
Il Fuoco aggiunge coraggio e velocità: esprimi apertamente ciò che altri nascondono.
La Terra aggiunge pazienza e buon senso: viene voglia di appoggiarsi a te.
Il Metallo aggiunge fermezza: hai dei principi e non hai fretta di cedere.
L’Acqua aggiunge flessibilità e fiuto: trovi un passaggio dove altri sbattono contro un muro.`).map(x=>x[0]),
an:['Topo','Bufalo','Tigre','Coniglio','Drago','Serpente','Cavallo','Capra','Scimmia','Gallo','Cane','Maiale'],
ant:lines(`
Mente pronta e capacità di trovare una via d’uscita. Noti presto le occasioni e non ami restare senza scorte. Ti fidi meno di quanto sembri.
Pazienza e una forza che non fa rumore. Fai la tua parte mentre gli altri discutono. La testardaggine aiuta nel lavoro e ostacola le riconciliazioni.
Coraggio e senso di giustizia. Difendi i più deboli e sopporti male gli ordini. Prima il salto, poi i calcoli.
Tatto, gusto e prudenza. Eviti i litigi e crei un ambiente accogliente. Dietro la dolcezza c’è un buon giudizio, che sbaglia di rado.
Grandi misure, orgoglio ed energia. Da te si aspettano molto, e tu ti aspetti ancora di più. Devi concederti il diritto di sbagliare.
Acume e riserbo. Pensi in profondità, parli poco e ricordi tutto. Le decisioni le prendi in solitudine.
Movimento, leggerezza e amore per la libertà. Trascini gli altri, ma i limiti ti stancano presto. Le lunghe attese sono una tortura.
Gentilezza, immaginazione e senso del bello. Crei meglio quando non ti mettono fretta. L’approvazione di chi ami conta molto.
Inventiva e umorismo. Impari strada facendo e risolvi in modi insoliti. Il lavoro noioso lo lasci per primo.
Precisione, onestà e amore per l’ordine. Dici quello che pensi e curi l’aspetto. Ti servono i complimenti, anche se chiederli ti imbarazza.
Lealtà e senso del dovere. Metti a lungo alla prova le persone e poi ci sei del tutto. Ti preoccupi per ciò che non è ancora successo.
Generosità e sincerità. Credi alle persone e ami le cose semplici. Dire di no ti è difficile, e qualcuno ne approfitta.`).map(x=>x[0]),
ht:lines(`
Notte fonda. Dentro hai più prudenza che fuori: noti tutto e tieni un piano di riserva. I pensieri migliori arrivano quando tutti dormono.
Prima dell’alba. Dentro resisti e tieni duro più del necessario. Concediti di fermarti prima.
Prima luce. Dentro vive uno spirito ribelle che non sopporta che altri decidano per te. Il mattino porta spesso determinazione.
Alba. Dentro cerchi pace e bellezza. La maleducazione ti ferisce più di quanto ammetti.
Mattina piena. Dentro ci sono grandi sogni che non racconti a tutti. Una vita piccola ti sta stretta.
Tarda mattina. Dentro pesi tutto e taci le tue conclusioni. Il tuo intuito è più fine di quanto pensi.
Mezzogiorno. Dentro ci sono impazienza e sete di vita. Hai bisogno di avere sempre qualcosa di bello davanti.
Primo pomeriggio. Dentro hai più dolcezza di quanta se ne veda, e cerchi chi capisca senza parole.
Pomeriggio inoltrato. Dentro vive uno spirito scherzoso e inventivo. L’umorismo ti aiuta nei momenti duri.
Sera. Dentro ti osservi con severità e vuoi che tutto sia fatto bene. Concediti un po’ di disordine, almeno nel fine settimana.
Tramonto. Dentro fai la guardia: ti chiedi se i tuoi stanno bene. Alla tua tranquillità pensi per ultima cosa.
Tarda sera. Dentro hai fiducia e calore, e ti servono gioie semplici e persone oneste.`).map(x=>x[0]),
wd:lines(`
Domenica|Il giorno del Sole. Hai bisogno di essere te e di vedere che il tuo lavoro scalda qualcuno.
Lunedì|Il giorno della Luna. L’umore guida la tua giornata più dell’agenda, e il tuo istinto sbaglia di rado.
Martedì|Il giorno di Marte. Ti servono un obiettivo e un po’ di resistenza, altrimenti l’energia diventa irritazione.
Mercoledì|Il giorno di Mercurio. Vivi di parole, domande e novità, e impari in fretta.
Giovedì|Il giorno di Giove. Tendi a guardare più lontano e a credere che le cose andranno bene.
Venerdì|Il giorno di Venere. Bellezza, piacere e relazioni per te sono carburante, non sciocchezze.
Sabato|Il giorno di Saturno. Ti prendi molto sulle spalle e arrivi con il tempo, non con la fortuna.`),
num:lines(`
Vuoi decidere senza suggerimenti. Cominciare ti è più facile che chiedere.
Senti gli altri e lavori bene in coppia. Proteggiti dai capricci altrui.
Parole e battute ti aiutano. È utile finire ciò che cominci.
Costruisci con ordine e mantieni la parola. I cambi improvvisi ti destabilizzano.
Ti servono impressioni nuove. La libertà conta più della comodità.
Ti prendi cura e crei bellezza intorno. Non caricarti dei doveri degli altri.
Scavi a fondo e ami il silenzio. Non tutto ha bisogno di una spiegazione razionale.
Sai gestire persone e soldi. La dolcezza non è un ostacolo.
Ti commuovi per tanti, anche per chi non conosci. Impara a lasciar andare in tempo.
Unisci coraggio e indipendenza. Conta avere un progetto tuo.
Cogli le cose sottili e spesso sai in anticipo. I tuoi nervi hanno bisogno di riposo.
Parli e scrivi in modo espressivo. L’umore influisce sul risultato.
Porti a termine con il lavoro. Il cambiamento per te è un passo, non un disastro.
Hai fortuna nel movimento e nelle idee rischiose. Mantieni il senso della misura.
Attiri aiuto e custodisci il calore di famiglia. Scegli liberamente i tuoi obblighi.
Analizzi e cerchi un senso. Mentre ascolti può sembrare che la mente sia altrove.
Pensi in grande e sai aspettare. L’orgoglio a volte chiude una porta.
Guidi per il bene comune. Alla gente serve il tuo cuore, non solo il piano.
Ottieni le cose con le tue forze. Un aiuto non cancella il tuo merito.
Sai ascoltare con sensibilità e portare pace. Non nascondere la tua opinione.
Ti si addicono palco, compagnia e leggerezza. A volte il sorriso nasconde un’ansia.
Hai la forza per grandi cose. Non schiacciarti con le dimensioni.
Vai d’accordo facilmente con le persone e cambi piani in fretta. Al corpo serve regolarità.
Sei una presenza leale, e la casa poggia su di te. Chiedi cure in cambio.
Verifichi tutto con l’esperienza e il pensiero. Anche i sentimenti sono una prova.
Sai organizzare bene e hai un cuore gentile. I soldi arrivano con l’ordine.
Ispiri in silenzio, con l’esempio. Condividi le preoccupazioni, non accumularle.
Guidi con dolcezza. Ti servono sia la libertà sia qualcuno vicino.
Vivi di sentimenti forti e presentimenti. I compiti semplici ti riportano a terra.
Sai interessare e raccontare una storia. Non disperdere i talenti.
Fai cose solide e apprezzi le persone affidabili. Lascia spazio all’inatteso.`).map(x=>x[0]),
m:'Chi fa per te', m_p:'È il ritratto di una persona da amare, ricavato dalla tua carta. Suggerisce il carattere che ti completa e non predice una persona precisa.', m18:'Questa sezione si apre a 18 anni.', m0:'Senza l’ora di nascita non c’è il Discendente, quindi il ritratto usa Venere, Marte e la Luna. Aggiungi l’ora per renderlo più preciso.',
who:'La persona che ti serve', close:'Che cosa vi avvicina', hard:'Dove sarà difficile', whov:'Chi ti attira', in7:'Che cos’altro fa parte del ritratto', meet:'Dove e come potete incontrarvi', spark:'Che cosa accende l’interesse', home:'Che cosa ti serve per stare in pace con qualcuno', dsc:'Discendente', rul7:(p)=>`governatore della settima casa: ${p}`,
f:'Una persona straniera o di un altro ambiente', flv:['La carta non lo indica. Puoi incontrare una persona così anche senza alcun segno.','Un accenno leggero: è possibile, ma non è un tema principale della carta.','Un segno evidente: ti si addice una persona di un altro paese, cultura o ambiente.','Un segno forte: il tema di una persona straniera o di un ambiente molto diverso si ripete più volte nella carta.'], fn:'La scala mostra quanti segni di questo tipo ci sono nella carta. Non è una probabilità in percentuale.', fr:{r79:'il governatore della settima casa è nella nona, la casa dei paesi lontani', r97:'il governatore della nona casa è nella settima, la casa della coppia', rr:'i governatori della settima e della nona casa sono collegati', v9:'Venere nella nona casa', j7:'Giove nella settima casa', u7:'Urano nella settima casa', n7:'Nodo Nord nella settima casa', ds:'la settima casa comincia in Sagittario', da:'la settima casa comincia in Acquario', dp:'la settima casa comincia in Pesci', vs:'Venere in Sagittario', va:'Venere in Acquario', vj:'Venere collegata a Giove', vu:'Venere collegata a Urano', r712:'il governatore della settima casa è nella dodicesima, la casa dei luoghi stranieri'},
type:lines(`
Una persona diretta, coraggiosa, viva, con idee e interessi propri. Non annoia mai, chiama per prima e per prima fa pace.|Un obiettivo comune, sport, viaggi, parole oneste senza allusioni.|Temperamento acceso e voglia di decidere per due.
Una persona calma, affidabile e di buon gusto. Sa guadagnare, risparmiare e godere delle cose semplici. L’amore si vede nel contatto e nei gesti.|Buon cibo, comodità, fine settimana lenti, progetti per la casa.|Testardaggine e poco amore per i cambiamenti.
Una persona sveglia, che parla volentieri e ha umorismo. Interessante anche dopo dieci anni, perché non smette di imparare.|Lunghe conversazioni, studio, viaggi brevi, battute solo vostre.|Incostanza e battute per evitare ciò che conta.
Una persona premurosa e sensibile, per cui la famiglia è una cosa vera. Ricorda come ti piace il tè e nota quando stai male.|Casa, serate in famiglia, confidenze, ricordi comuni.|Offese silenziose e un legame molto forte con i parenti.
Una persona brillante, generosa, con dignità. Sa corteggiare, è fiera di te e ama vivere con stile.|Feste, creatività, bambini, complimenti sinceri.|Orgoglio e bisogno di stare al centro.
Una persona attenta, modesta, capace. Promette meno e fa di più, si occupa delle piccole cose.|Compiti comuni, abitudini sane, aiuto quotidiano.|Critiche e ansia per le sciocchezze.
Una persona gentile, educata, che sa accordarsi. La vita insieme è bella e tranquilla, e ti chiede che cosa vuoi.|Arte, passeggiate, amicizie comuni, decisioni prese insieme.|Indecisione e cose non dette.
Una persona profonda, forte, leale. Parla poco, sente molto e non scappa quando è difficile.|Onestà totale, segreti condivisi, prove superate insieme.|Controllo, gelosia e lunga memoria delle offese.
Una persona aperta, allegra, dallo sguardo ampio. Ama la strada, lo studio e i discorsi sul senso, e fa le valigie in fretta.|Viaggi, lingue, grandi progetti, risate.|Poca affidabilità e paura di perdere la libertà.
Una persona seria e matura su cui contare. Corteggia piano, ma le intenzioni sono chiare.|Obiettivi comuni, rispetto, tempo e promesse mantenute.|Riserbo nei sentimenti e il lavoro al primo posto.
Una persona insolita e indipendente, con idee proprie. Prima l’amicizia, poi l’amore.|Libertà, amicizie, idee nuove, nessun interrogatorio.|Distanza e decisioni improvvise.
Una persona dolce, sensibile, con immaginazione. Capisce senza parole, ama la musica, l’arte o l’aiuto agli altri.|Silenzio in due, il mare, creatività, compassione.|Vaghezza, problemi evitati e voglia di salvare tutti.`),
p7:{sun:'Qui il Sole: ti serve accanto una persona brillante con una causa sua, e vicino a lei capisci meglio chi sei.', moon:'Qui la Luna: contano più di tutto vicinanza emotiva, cura e senso di famiglia.', mercury:'Qui Mercurio: chi ti sta accanto è prima di tutto qualcuno con cui parlare, spesso con uno spirito giovane o che lavora con parole, studio o commercio.', venus:'Qui Venere: una persona piacevole con senso del bello, e le relazioni sono una delle tue gioie principali.', mars:'Qui Marte: una persona attiva e appassionata. Le scintille sono tante, quindi stabilite regole oneste per i litigi.', jupiter:'Qui Giove: una persona generosa che allarga la vita. Possono entrarci un altro paese, gli studi o la fede.', saturn:'Qui Saturno: un’unione seria, a volte tardiva o con differenza d’età. Il tempo lavora per te.', uranus:'Qui Urano: una persona insolita o un tipo di relazione insolito. A entrambi serve spazio personale.', neptune:'Qui Nettuno: una persona romantica e creativa. Verifica le promesse con i fatti e non completare il quadro con la fantasia.', pluto:'Qui Plutone: una personalità forte e una relazione che ti cambia. Non lottate per il potere.', node:'Qui il Nodo Nord: le relazioni e lo stare in due sono per te un grande tema di crescita.', chiron:'Qui Chirone: attraverso chi ami riaffiora un vecchio dolore, e con una persona attenta guarisce.', lilith:'Qui Lilith: ti attirano gli spiriti ribelli. Distingui la forza di carattere dalla maleducazione.'},
place:lines(`
Possono notarti per primi. Vi incontrate dove cominci qualcosa di nuovo e ti fai vedere.
Attraverso questioni di soldi, acquisti, bellezza, cibo, valori comuni.
Attraverso messaggi, studio, vicini, fratelli e sorelle, un viaggio breve.
Attraverso la famiglia, la casa, la città natale, le amicizie dei genitori.
A una festa, a un concerto, a un appuntamento, nella creatività, nel gioco o vicino ai bambini.
Al lavoro, in palestra, dal medico, nelle cose di ogni giorno.
Attraverso amicizie che vi presentano, consulenze, progetti comuni. Diventa presto una cosa seria.
In un momento di svolta, attraverso soldi condivisi, psicologia o una conversazione di fiducia.
In viaggio, in un altro paese, durante gli studi, attraverso lingue, fede o libri.
Attraverso la carriera, il lavoro pubblico, la direzione o persone conosciute.
Tra amicizie, online, in una comunità di interesse.
In un posto tranquillo: vicino all’acqua, in ospedale, in ritiro, all’estero o lontano dagli occhi di tutti.`).map(x=>x[0])
};
MORE.it = {
lab:{love:'In amore',work:'Nelle cose da fare',body:'Corpo ed energia',exp:'Che cosa aspettarti',step:'Un piccolo passo',ask:'Domanda del giorno',feel:'Come ci si sente',avoid:'Che cosa è meglio non fare',q:'Chiediti',num:'Questo cerchio',day:'Una giornata normale',easy:'Che cosa ti piacerà',hard:'Che cosa ti stancherà',how:'Come lavori',howp:'È il tuo stile, qualunque professione tu scelga.',think:'Come pensi e decidi',act:'Come porti avanti le cose',team:'Che cosa ti serve dalle persone intorno',story:'Immagina questa storia',grow:'Come capire che stai crescendo',fear:'Che cosa ti fa paura',try:'Da dove cominciare'},
sg:kRows(`
C’è voglia di scintille e parole dirette. È facile accendersi per una sciocchezza e altrettanto facile fare pace.|Vanno bene i compiti brevi e le prime telefonate. Dividi in pezzi tutto ciò che è lungo e noioso.|L’energia è tanta e cerca uno sfogo: camminata veloce, sport, pulizie. Proteggi la testa da caldo e fretta.
C’è voglia di calore, contatto e una serata tranquilla. Oggi la cura vale più delle parole.|Vanno bene soldi, acquisti e tutto ciò che si fa con le mani. Mettere fretta agli altri è inutile.|C’è voglia di cibo buono e più sonno. Una passeggiata nel verde ti ridà forza meglio dei dolci.
C’è voglia di chiacchierare, scherzare e imparare qualcosa di nuovo. La noia raffredda più di un litigio.|Buona giornata per messaggi, incontri e studio. L’attenzione salta, quindi scrivi gli accordi.|La testa si stanca prima del corpo. Fai una pausa senza telefono, almeno mezz’ora.
C’è voglia di vicinanza e cure, e le offese si sentono di più. Parla con dolcezza e non mettere alla prova l’amore col silenzio.|Riescono meglio le cose di casa e il lavoro con chi ha bisogno di sostegno. Rimanda le trattative dure.|L’umore influisce su stomaco e sonno. Aiutano cibo caldo e andare a letto presto.
C’è voglia di ammirazione, bei gesti e festa. Oggi un complimento funziona meglio di un consiglio.|È il momento di mostrare risultati, parlare in pubblico, chiedere un ruolo visibile. La piccola routine va peggio.|La gioia dà forza: musica, danza, sole. Attenzione che il divertimento non ti mangi il sonno.
L’amore si vede nelle piccole cose: chi ha cucinato, riparato, ricordato. Trattieni le critiche, feriscono più del solito.|Giornata ottima per ordine, relazioni, controlli e piani. Non fissarti sulla perfezione.|Il corpo chiede regolarità, acqua e cibo leggero. Buon momento per prenotare un controllo.
C’è voglia di pace, bellezza e tempo in due. Decidere per entrambi è difficile, quindi di’ ad alta voce che cosa vuoi.|Vanno bene trattative, incontri e tutto ciò che riguarda la bellezza. Le decisioni si allungano, quindi metti una scadenza.|C’è più energia in buona compagnia e in un bel posto. Non accettare cose in più per cortesia.
I sentimenti sono più forti del solito: attirano profondità, gelosia, verità. Non fare prove, chiedi in modo diretto.|Riescono i compiti difficili in cui bisogna arrivare al nocciolo. Meglio evitare le lotte di potere.|La tensione si accumula dentro. Aiutano acqua, un lungo respiro fuori e una conversazione onesta.
C’è voglia di libertà, risate e progetti comuni. I discorsi pesanti vanno meglio in movimento, durante una passeggiata.|Vanno bene studio, viaggi, grandi idee e persone nuove da lontano. Controlla i dettagli: oggi è facile promettere troppo.|Il corpo chiede movimento e spazio. È più difficile tenere la misura nel cibo e nei piani.
I sentimenti sono riservati ma affidabili. Oggi l’amore si vede nei fatti e nelle promesse mantenute.|Giornata forte per il lavoro importante, i contratti e un colloquio con chi dirige. Comincia dalla cosa più difficile.|È facile dimenticare il riposo. Stabilisci prima a che ora finisci di lavorare e tieni la schiena al caldo.
C’è voglia di amicizia, aria e spazio personale. Dai libertà all’altra persona e chiedi la tua.|Vanno bene idee nuove, tecnologia e incontri con persone affini. L’ordine solito può cambiare all’improvviso.|I nervi sono accesi e il sonno è leggero. Meno schermi la sera e più passi.
C’è voglia di tenerezza, musica e comprensione senza parole. Non indovinare al posto dell’altra persona, chiedi.|Va bene il lavoro creativo e tutto ciò che chiede intuito. Controlla due volte numeri e documenti.|C’è meno energia del solito, e l’umore degli altri ti si attacca addosso. Regalati silenzio, acqua e sonno.`),
hs:kRows(`
L’attenzione viene verso di te: notano come appari e che cosa dici. L’umore si legge in faccia ed è difficile nasconderlo.|Fai oggi una cosa solo per te.|Che cosa voglio, se non chiedo a nessuno?
In primo piano i soldi, le cose e la sensazione di averne abbastanza. È facile comprare qualcosa di troppo per tirarsi su.|Guarda dove sono andati i soldi questa settimana, senza accusarti.|Che cosa ha davvero valore per me adesso?
La giornata è piena di messaggi, spostamenti brevi e conversazioni. Notizie da famiglia o vicini possono cambiare i piani.|Scrivi a una persona che non senti da molto.|Quali parole sto rimandando?
Ti attirano la casa, la famiglia e i ricordi. Possono salire vecchi sentimenti: hanno bisogno di un po’ di spazio.|Rendi più accogliente un angolo di casa.|Dove sento sicurezza?
Si sveglia la voglia di giocare, innamorarsi e creare. Bambini, passioni e appuntamenti danno più forza dei doveri.|Passa mezz’ora con qualcosa che piace e non serve a niente.|Quand’è stata l’ultima volta di vero divertimento?
L’attenzione va a faccende, lavoro e a come stai. Le piccole cose irritano, ma è facile metterle in ordine.|Chiudi una piccola faccenda in sospeso da tempo.|Quale abitudine mi toglie forza?
Oggi la cosa principale accade tra te e un’altra persona. La sua reazione funziona come uno specchio.|Chiedi a chi ami com’è andata la giornata e ascolta fino alla fine.|Che cosa mi aspetto dall’altra persona, e lo dico?
Salgono sentimenti forti, i temi della fiducia, dei soldi condivisi e dell’intimità. Si vuole tutto o niente.|Lascia andare un vecchio conto: un’offesa, una cosa o un debito.|Che cosa trattengo per paura?
C’è voglia di uscire dal solito: imparare qualcosa, partire, parlare del senso delle cose. La routine sta stretta.|Leggi o guarda qualcosa di un campo del tutto diverso.|In che cosa credo oggi?
Hai gli occhi addosso: lavoro, reputazione e opinione di chi sta sopra contano più del solito. Le tue azioni si noteranno.|Fai un passo verso un grande obiettivo, anche piccolo.|Per che cosa voglio che mi conoscano?
Contano le amicizie, le squadre e i progetti per il futuro. Il sostegno può arrivare da chi non ti aspetti.|Chiedi aiuto a una persona amica o offrile il tuo.|Tra quali persone mi è facile essere me?
Ti serve silenzio e tempo senza gente. L’intuito è forte, ma c’è meno energia per parlare.|Scrivi un sogno o un pensiero arrivato da solo.|Da che cosa è ora che mi riposi?`),
life:kMap(`
jup|Si respira meglio: inviti, idee, voglia di imparare e provare. Sembra possibile più di prima.|È più facile conoscere persone e aprirsi. Chi è in coppia vuole viaggiare e fare progetti insieme.|È il momento di crescere: chiedere, candidarsi, allargare ciò che fai, farti vedere di più.|Non afferrare tutto insieme e non promettere più di quanto puoi.|Dove la mia vita mi sta ormai stretta?
sat1|Vuoi che ti prendano sul serio, e le regole sembrano ingiuste. Spesso pare che nessuno capisca.|I primi sentimenti seri e i primi rifiuti. Insegnano la differenza tra interesse e rispetto.|Nasce una domanda: che cosa so fare senza l’aiuto degli adulti?|Non prendere il giudizio di qualcuno per la verità su di te.|Quale regola scelgo io, e non perché mi costringono?
ura1|Inquietudine, noia per ciò che è solito e un coraggio improvviso. Vuoi vedere chi sei senza le attese degli altri.|Le relazioni cominciano e finiscono di colpo. Attira chi vive in modo diverso da tutti.|Cambi frequenti di studi, lavoro o città. Qui gli errori costano poco e danno molta esperienza.|Non bruciare i ponti solo per sentirti in libertà.|Da che cosa scappo e dove sto andando?
sat2|Arriva la lucidità: si vede che cosa funziona e che cosa stava in piedi per speranza. Possono esserci stanchezza e solitudine, e poi terreno solido.|Le relazioni diventano serie o finiscono. Il casuale non regge, il vero prende un nome e una forma.|Le prove sono finite. Vuoi un lavoro di cui rispondere con orgoglio e condizioni decenti.|Non scegliere perché «è ora» e non confrontare la tua strada con quella degli altri.|Che cosa nella mia vita ho scelto io, e che cosa è rimasto per abitudine?
nep|Nebbia e stanchezza dei vecchi obiettivi. A volte tristezza senza motivo, a volte una forte spinta verso creatività e ricerca spirituale.|È facile vedere un sogno al posto della persona reale. Aiutano il tempo e domande semplici.|I successi di prima danno meno gioia. Vuoi un lavoro che abbia un senso.|Non firmare cose importanti in fretta e non fuggire dalle difficoltà nell’oblio.|Che cosa sogno quando nessuno mi giudica?
plu|È come se da dentro cambiassero le fondamenta. Il solito controllo non funziona, e le vecchie paure salgono per andarsene finalmente.|Le relazioni o diventano molto più oneste o perdono forza. La lotta per il potere si vede subito.|Può venirti voglia di lasciare un posto dove resisti e basta. Compare la forza di ripartire da zero.|Non fare pressione sugli altri e non trattenere ciò che è già finito.|Che cosa ho paura di perdere, e che cosa mi dà davvero?
ura2|All’improvviso la tua vita sta stretta. Si sveglia tutto ciò che hai rimandato per vent’anni.|Alla coppia servono aria e regole nuove. Chi non è in coppia incontra spesso una persona molto diversa dalle precedenti.|Vuoi cambiare lavoro, orari o modo di guadagnare. La vecchia esperienza servirà in una forma nuova.|Non demolire tutto in una settimana. Prima prova in piccolo.|Se potessi ricominciare, che cosa resterebbe e che cosa no?
sat3|Si vede il prezzo di quello che è stato fatto: dove ha funzionato e dove porti troppo. Vuoi onestà, non applausi.|Conversazioni su chi mette quanto. Il rispetto diventa più importante della passione.|Il picco della responsabilità. È utile passare una parte dei compiti e smettere di dimostrare.|Non prenderti il lavoro degli altri e non tacere la stanchezza.|Quale peso porto solo perché tutti ci sono abituati?
chi|Tornano vecchi sentimenti, ma senza l’impotenza di allora. Ti tratti con più dolcezza.|Si può finalmente dire ciò che ha fatto male per anni. La vicinanza cresce dall’onestà, non dalla forza.|La tua strada diventa preziosa per gli altri: viene voglia di insegnare, sostenere e condividere.|Non fingere che non sia successo niente.|Che cosa mi ha insegnato la cosa più difficile?
sat4|Cambia il tuo posto nella vita: meno corsa, più scelta. A volte fa paura perdere il ruolo a cui tutti sono abituati.|Dai valore a chi ti porta calma. La coppia si accorda di nuovo su come vivere avanti.|È ora di decidere quanto lavorare, per che cosa e a chi passare l’esperienza.|Non pensare che le cose nuove non facciano più per te.|Per che cosa voglio spendere le mie ore migliori?
ura3|Si risveglia la curiosità. Le attese degli altri perdono potere, e questo dà leggerezza.|C’è voglia di amicizia, avventure insieme e del diritto a uno spazio proprio.|Vanno bene progetti tuoi, studio senza voti e occupazioni insolite.|Non rinunciare ai cambiamenti solo perché non si usa.|Che cosa voglio provare da tempo senza dare spiegazioni?
sat5|Il ritmo rallenta e si vede ciò che conta. Le forze vanno curate, ma c’è meno agitazione inutile.|Il calore sta nelle cose semplici: mangiare insieme, telefonarsi, sedersi accanto.|Si apprezzano i consigli e lo sguardo tranquillo. Meglio un compito alla tua portata che cinque obbligati.|Non chiuderti alle persone e non vergognarti di un aiuto.|Con chi mi piace stare in silenzio?
ura4|Una strana sensazione di libertà: tante cose non vanno più dimostrate. Tornano il coraggio e l’umorismo della gioventù.|Chi ti ama vuole sentire le tue storie. Raccontandole avvicini le generazioni.|Il lavoro principale ora sono la memoria, le storie e il passaggio di ciò che sai.|Non pensare che la tua esperienza non interessi a nessuno.|Quale momento della mia vita voglio raccontare per primo?
sat6|La vita si compone in un quadro intero, dove ogni pezzo ha il suo posto.|Contano la presenza, il contatto e semplici parole di gratitudine.|Si possono scegliere solo le cose che danno pace.|Non conservare un’offesa che si può lasciare andare.|Di che cosa ringrazio la mia vita?`),
jup:['Il primo cerchio, intorno ai 12 anni: nascono interessi propri e i primi grandi sogni.','Il secondo cerchio, intorno ai 24: il mondo si allarga con studio, viaggi e persone nuove.','Il terzo cerchio, intorno ai 36: ormai c’è esperienza, e la crescita diventa consapevole.','Il quarto cerchio, intorno ai 47: si può crescere in una direzione nuova, appoggiandosi a tutto ciò che si è vissuto.','Il quinto cerchio, intorno ai 59: arriva il gusto per il senso, i viaggi e la trasmissione dell’esperienza.','Il sesto cerchio, intorno ai 71: la gioia arriva attraverso le persone, la fiducia nel bene e la curiosità.','Il settimo cerchio, intorno agli 83: un tempo di generosità e bilanci sereni.'],
car:kRows(`
Messaggi, telefonate, moduli, racconti su paesi e programmi. In un giorno puoi aiutare chi studia e chiudere un accordo con un’organizzazione.|Vedere il sogno di qualcuno ricevere un biglietto e una data.|Carte, scadenze, visti e risposte che si aspettano per settimane.
Al mattino guardi i numeri, di giorno inventi un tema, la sera monti un video o un testo.|Risposta rapida: si vede subito che cosa ha toccato le persone.|Correzioni infinite e la sensazione di dover stare sempre online.
Poche conversazioni profonde, appunti, silenzio tra una e l’altra. Ascolti molto e consigli poco.|Il momento in cui una persona trova la risposta da sola.|Il dolore degli altri ti resta addosso. Servono confini, formazione e un sostegno tuo.
Incontri, prove, scelte, servizi fotografici, ricerca continua del nuovo.|Una persona si guarda allo specchio e sorride.|Capricci altrui, lavoro in piedi e corse di stagione.
Decisioni dalla mattina alla sera: un cliente, i soldi, la squadra, un’idea nuova.|Tutto ciò che è riuscito è tuo.|Nessun giorno libero fisso, entrate irregolari e nessuno dietro cui nascondersi.
Tabelle, relazioni, controlli, discussioni sui rischi.|Ordine nei numeri e regole chiare per crescere.|Molta responsabilità per un piccolo errore e poche gioie per caso.
Dividi un problema in parti, provi un’idea, ne parli con la squadra, pubblichi una versione nuova.|Una cosa complicata finalmente funziona e per qualcuno è più facile.|Molte ore a sedere, studio continuo e guasti urgenti.
Preparazione, lezione, domande, correzioni, un altro tentativo di spiegare più semplice.|Gli occhi in cui compare la comprensione.|Ripetere sempre lo stesso e dare tanta energia.
Telefonate, incontri, presentazioni tra persone, trattative ed eventi.|Quando da un solo incontro nasce qualcosa di grande.|Bisogna sorridere anche senza energie e ricordarsi di tutti.
Prove, riprese, viaggi, minuti di vera esibizione.|Un pubblico vivo o commenti che dicono «parla di me».|Attese, rifiuti, confronti con gli altri e guadagni irregolari.
Un piano, una riunione, controllo delle scadenze, nodi altrui da sciogliere, una relazione.|La squadra è arrivata al traguardo e tutto è andato a posto.|Stai tra due fuochi: chi sta sopra mette fretta, chi sta sotto è in ritardo.
Un appuntamento dopo l’altro, attenzione ai dettagli, appunti, conversazioni con chi sta male.|Una persona sta meglio e lo vedi subito.|Studi lunghi, stanchezza fisica e ansia degli altri.
Ricerca di un’immagine, schizzi, correzioni, altri schizzi, una presentazione.|Le ore volano e alla fine c’è una cosa.|Il gusto altrui nelle correzioni e la paura del foglio bianco.
Letture, lettere, discussioni, incontri, attesa di una decisione.|Hai difeso qualcuno che non ce l’avrebbe fatta per conto suo.|È lento, i testi sono tanti, e chi ha ragione non sempre vince.
Cerchi fonti, confronti, fai domande scomode, scrivi una conclusione.|Trovare il dettaglio che cambia tutto il quadro.|A lungo senza risultati, molta solitudine e dubbi.
Accoglienza, itinerari, imprevisti, telefonate, cura delle piccole cose.|Gli ospiti partono felici e tornano.|Lavori quando gli altri riposano e risolvi di notte i problemi altrui.
Allenamenti, dimostrazioni, correzioni, incoraggiamento, movimento tutto il giorno.|Qualcuno ha fatto ciò che ieri non gli riusciva.|Fatica fisica, mattine presto e dipendenza dalla stagione.
Sopralluoghi, misure, scelte, trattative, un cantiere o una visita.|Muri vuoti diventano la casa di qualcuno.|Trattative lunghe, clienti nervosi e soldi che arrivano tardi.`),
think:kRows(`
In fretta e in movimento. La prima decisione è spesso giusta, ma le cose importanti ricontrollale il giorno dopo.
Piano e con cura. Ti serve tempo, ma poi è difficile farti cambiare strada.
Attraverso conversazione e confronto. Il pensiero nasce mentre parli, quindi trova qualcuno con cui parlare.
Attraverso sentimento e memoria. Ricordi l’atmosfera di un incontro meglio dei numeri.
In grande e con vivacità. Sai spiegare e ispirare, ma i dettagli scrivili.
Con precisione e a passi. Vedi l’errore che è sfuggito a tutti. Non restarci sopra troppo.
Pesando tutti e due i lati. Senti le ragioni degli altri, e per la tua ti serve una scadenza.
In profondità e con verifica. Senti il non detto e arrivi al nocciolo.
In largo, dall’idea ai dettagli. Vedi il senso dell’insieme; le scadenze lasciale al calendario.
In modo pratico, con l’occhio al risultato. Chiedi a che cosa serve e salti di rado una scadenza.
In modo insolito. Trovi una mossa a cui nessuno ha pensato, ma spiegala passo dopo passo.
Per immagini e intuito. Cogli la cosa principale prima di poterla dimostrare. Scrivila per non perderla.`).map(x=>x[0]),
act:kRows(`
Subito. Per te conta partire prima degli altri, e la routine finale è meglio dividerla.
Senza fretta ma fino in fondo. È difficile metterti in moto e altrettanto difficile fermarti.
Con leggerezza e in più posti insieme. Non tenere più di tre cose aperte, o tutto resterà a metà.
A ondate, secondo l’umore. Quando ci metti il cuore hai più forza di molti.
In grande e sotto gli occhi di tutti. I complimenti sono il tuo carburante, quindi mostra il lavoro mentre lo fai.
Con ordine e secondo un piano. Lavori bene, ma comincia prima che tutto sia pronto.
Meglio insieme. Accanto a qualcuno hai più energia, in solitudine scegli più a lungo.
In silenzio e fino alla vittoria. Sai aspettare il momento, ma ricorda che puoi anche riposare.
Con slancio e per uno scopo. Un obiettivo noioso spegne l’energia, uno grande la crea.
Con costanza e sulla lunga distanza. Sali gradino dopo gradino, solo non dimenticare di festeggiare.
A scatti e a modo tuo. Più libertà hai nel metodo, migliore è il risultato.
Con dolcezza, aggirando gli ostacoli. Riesce meglio ciò che ispira; le scadenze lasciale ricordare a qualcun altro.`).map(x=>x[0]),
team:kRows(`
Franchezza e velocità. Stai meglio con chi dice le cose come sono e non tira per le lunghe.
Calma e costanza. Cambi bruschi e urla ti tolgono presto le forze.
Conversazione viva e umorismo. In una squadra muta ti spegni.
Fiducia e cure. Hai bisogno di sapere che in un giorno difficile qualcuno ci sarà.
Riconoscimento e calore. Un «ottimo lavoro» sincero ti tiene su per una settimana.
Ordine e regole chiare. Hai calma quando si sa chi risponde di che cosa.
Cortesia e accordo. Una lite altrui ti impedisce di lavorare, anche se non riguarda te.
Onestà e profondità. Perdoni un errore ma non una bugia.
Libertà e fiducia in te. Il controllo minuzioso uccide la voglia di provare.
Rispetto e affidabilità. Ti servono persone che mantengono la parola.
Parità e aria. Stai bene dove si apprezzano le idee, non i ruoli.
Dolcezza e comprensione. Ti servono pause dalle persone per non assorbirne la stanchezza.`).map(x=>x[0]),
kar:kRows(`
Una persona che andava sempre per prima. Intorno c’erano pericolo e velocità, non c’era tempo di chiedere aiuto e sopravviveva chi decideva in un secondo.|Ti innamori in fretta e altrettanto in fretta decidi tutto per due. A volte l’altra persona fatica a dire una parola.|Ti è più facile fare che spiegare. Per questo porti spesso più del dovuto.|Mostrare debolezza e dipendere da qualcuno.|Chiedi «e tu che cosa vorresti?» e aspetti la risposta.|Questa settimana prendi una decisione insieme a qualcuno, non per conto tuo.
Una persona con la terra, una casa e dispense piene. Tutto era guadagnato con le mani e ogni cosa ricordava la fatica, quindi perderla faceva paura.|Ti leghi a lungo e puoi tenerti una relazione che non scalda più.|Apprezzi la sicurezza e a volte resti dove era ora di andarsene da tempo.|Restare senza niente.|Regali o chiudi qualcosa e senti sollievo, non perdita.|Dai via una cosa che non usi e nota che cosa è cambiato.
Una persona che portava notizie, imparava lingue e conosceva tutti al mercato. Sentiva cento opinioni e dava di rado la propria.|Incanti facilmente con le parole e te la cavi con una battuta davanti ai sentimenti seri.|Impari in fretta e cominci il nuovo prima di finire il vecchio.|Scegliere una cosa e perdere il resto.|Dici «in questo credo» e non controlli se tutti sono d’accordo.|Scegli un tema e non cambiarlo per un mese.
Una persona che reggeva la casa e la famiglia. Tutti venivano a cercare calore, e la sua tristezza la nascondeva dietro la cena e le cure.|Ti prendi cura prima che te lo chiedano e ci resti male quando non lo notano.|Assumi il ruolo di chi consola tutti invece di chiedere una promozione.|Restare senza i tuoi.|Occupi un posto visibile e non senti colpa verso la famiglia.|Di’ ad alta voce un tuo obiettivo che non riguarda chi ami.
Una persona che tutti guardavano. L’amavano per il suo splendore e ci si era abituata: se in sala c’è silenzio, l’amore è finito.|Sai corteggiare con stile e aspetti lo stesso. Senza attenzioni i sentimenti si raffreddano presto.|Brilli nel ruolo principale, ma puoi perdere interesse per il lavoro comune.|Non essere più sotto gli sguardi.|Gioisci del successo altrui quanto del tuo.|Fai una cosa buona e non dirlo a nessuno.
Una persona che curava, riparava e serviva. Il lavoro non finiva mai, e lodi non ne aspettava, perché vedeva sempre come si poteva fare meglio.|Mostri l’amore aiutando e noti i difetti prima dei pregi.|Su di te si può contare, e ne approfittano. Il riposo sembra pigrizia.|Sbagliare e deludere qualcuno.|Lasci una cosa imperfetta e vai a dormire in pace.|Per una sera non aggiustare niente: né te, né gli altri, né la casa.
Una persona la cui vita passava accanto a qualcuno d’importante. Portava pace, smussava e capiva gli altri così bene da dimenticare i propri desideri.|Ti adatti e indovini, e poi ti stupisci che nessuno ti conosca davvero.|Sai mediare meglio di chiunque, ma aspetti che siano gli altri a decidere.|Restare senza una persona accanto e senza approvazione.|Dici «voglio» senza la parola «se».|Ogni giorno scegli una cosa senza consultare nessuno.
Una persona che ha visto perdite e conosceva i segreti altrui. È sopravvissuta grazie al fiuto e da allora non si è mai rilassata del tutto.|Ami in profondità e metti alla prova la solidità dell’amore. Dietro la gelosia c’è paura.|Hai forza nelle crisi, e nei tempi tranquilli cerchi l’inganno.|Fidarti e ricevere un colpo.|Stai bene quando tutto è semplice e non succede niente.|Concediti qualcosa di semplice: cibo, una passeggiata, una coperta morbida.
Una persona di strada e di grandi verità. Parlava davanti alla gente, credeva con ardore e partiva prima che cominciasse la parte noiosa.|Ispiri e prometti, ma la vita quotidiana ti sta stretta.|Vedi la meta oltre l’orizzonte e non noti i dettagli sotto i piedi.|Restare in trappola in una vita piccola.|Fai domande invece di spiegare come si deve.|Parla con chi la pensa diversamente e limitati ad ascoltare.
Una persona che rispondeva di tutti. La rispettavano e un po’ la temevano, e nessuno sapeva quanto le pesasse.|Mostri l’amore con i fatti e taci a lungo i sentimenti.|Ottieni molto e pensi ancora che sia poco.|Perdere controllo e rispetto.|Piangi o chiedi un abbraccio, e il mondo non crolla.|Racconta a chi ami che cosa ti preoccupa, senza proporre una soluzione.
Una persona che pensava diversamente da tutti. Credeva nel futuro e nella causa comune, e teneva chi amava a distanza di braccio.|Fai amicizia facilmente, ma dai sentimenti forti ti allontani e li osservi da fuori.|Inventi cose nuove per tutti, ma ti imbarazza firmarle.|Diventare come tutti e perdere la libertà.|Ti concedi di volere attenzioni e ne godi.|Mostra agli altri una cosa che fai con il cuore.
Una persona di silenzio: un monastero, un ospedale, una bottega, il mare. Sentiva il dolore altrui come suo e sapeva sparire quando il mondo faceva troppo rumore.|Ami compatendo e perdonando, a volte chi andava fermato.|Hai un intuito forte, ma ordine e scadenze ti sfuggono.|La durezza del mondo e il bisogno di dire «no».|Hai una routine semplice, e ti sostiene invece di soffocarti.|Scegli una cosa utile e falla ogni giorno alla stessa ora.`)};
LIVE.it = {nav:'Tu nella vita reale', p:'Qui il carattere si vede nei fatti: come vivi la tristezza, la rabbia, le discussioni, l’amore e il riposo. Leggi e guarda se ti riconosci.', no:'Per sapere come ti vede chi non ti conosce serve l’ora di nascita.',
 h:{sad:'Quando provi tristezza',angry:'Quando ti arrabbi',argue:'Quando discuti',love:'Quando ti innamori',new:'Tra persone nuove',tired:'Quando finiscono le forze',duty:'Quando devi rispondere di tutto',joy:'Quando stai bene'},
 m:'Istruzioni per starti accanto', mp:'Mostrale a chi ami. A volte è più facile far leggere che spiegare.', mh:{yes:'Come sostenermi',not:'Che cosa non fare con me',like:'Come mostrarmi amore'},
sad:lv(`
La tua tristezza diventa presto irritazione, e gli altri pensano che tu ce l’abbia con loro. In realtà ti fa male. Aiuta il movimento: uscire, camminare, fare qualcosa con le mani. Dopo un’ora vedi già una via d’uscita.
Taci e cerchi conforto: cibo, una coperta, un film che conosci. All’inizio parlare disturba, ma una presenza silenziosa cura. La tristezza se ne va piano, ed è inutile metterle fretta.
Cominci a parlare molto, a scherzare o a scorrere il telefono pur di non restare in due con quel sentimento. Va meglio quando gli dai un nome. Va bene una persona amica, va bene anche un foglio.
Ti copre del tutto, insieme ai vecchi ricordi. Vuoi nasconderti e vuoi che qualcuno venga senza che tu lo chieda. Dillo almeno a una persona: gli altri non sempre vedono che stai male.
Tieni il viso fino all’ultimo, poi il dolore è serio e lungo. L’indifferenza ferisce più di tutto. Una parola calda di chi conta ti rialza più in fretta di dieci consigli.
Cerchi l’errore e di solito lo trovi in te. Poi ti butti nelle pulizie o nel lavoro per non sentire. Prova prima ad avere un po’ di pietà per te, e a fare ordine dopo.
Sorridi e dici che va tutto bene per non pesare su nessuno. Dentro c’è vuoto. Ti serve una persona tranquilla con cui non devi reggere il sorriso.
Scendi in profondità e chiudi la porta. Da fuori si vedono solo freddezza o silenzio. Il sentimento è così forte che fa paura raccontarlo. Raccontato a una persona leale, perde metà del peso.
Fingi che sia tutto magnifico e fai un piano: un viaggio, un corso, un nuovo obiettivo. Aiuta, ma la sera la tristezza ti raggiunge. Dalle mezz’ora: non mangerà la tua fiducia nel bene.
Te la cavi in silenzio e vedi le lacrime come una debolezza. C’è più lavoro e meno sonno. Chi ami lo scopre per ultimo. Dillo prima: nessuno ti rispetterà di meno.
Ti metti da parte e guardi il tuo dolore come da lontano, lo spieghi con la mente. Sembra che non faccia male niente. Il corpo di solito sa la verità: ascolta il sonno e le spalle.
Assorbi il dolore tuo e quello degli altri, e la sera non riesci a separarli. Vuoi dormire, piangere o perderti nella musica. Silenzio e acqua ti riportano a te.`),
angry:lv(`
Lo scatto è istantaneo: voce più alta, parole più dure, e dopo dieci minuti ridi già. Agli altri serve più tempo per calmarsi. Chiedi scusa per il tono, anche se nella sostanza hai ragione.
Sopporti molto a lungo e avverti con calma. Ma quando la pazienza finisce, nessuno ti smuove. Meglio dire subito le piccole cose che accumulare per una grande tempesta.
Ti arrabbi con le parole: affilate, veloci, ironiche. Puoi colpire il punto più dolente e dimenticarlo subito. Prima di mandare un messaggio, rileggilo dopo cinque minuti.
Ti offendi e ti allontani, e la rabbia esce di lato: una porta che sbatte, il gelo. Dirlo in modo diretto è difficile. Comincia da «mi fa male perché» e metà della tempesta passerà.
Ti arrabbi forte e si vede, soprattutto se toccano la tua dignità. Una presa in giro in pubblico la ricordi a lungo. Ma un «scusami» sincero ti scioglie subito.
Ti irritano le piccole cose: briciole, un ritardo, la trascuratezza di qualcuno. Di solito dietro c’è la stanchezza. Di’ chiaro che ti serve aiuto, non un ordine perfetto.
Smussi a lungo e dici «non è niente». Poi all’improvviso ti raffreddi o te ne vai. Un piccolo «questo non mi piace» oggi ti salva da una grande rottura domani.
La tua rabbia è silenziosa e forte. Ricordi chi ha fatto che cosa e sai aspettare. Perché non ti avveleni, lasciala uscire dal corpo e parlane lo stesso giorno.
Esplodi e dici tutta la verità senza incarto. Poi ti stupisci sinceramente che gli altri si siano offesi. Di’ la stessa cosa un po’ più piano e su un caso solo, non su tutto insieme.
Ti arrabbi con riserbo: voce ferma, frasi brevi, occhi freddi. Tutti capiscono senza parole, ma nessuno sa che cosa fare. Di’ un gesto che rimetterebbe a posto le cose.
Ti allontani e smetti di rispondere, come se la persona non esistesse. Per te è una pausa, per l’altra persona una punizione. Avvisa: «mi serve tempo, ne riparliamo stasera».
Non ti arrabbi quasi mai ad alta voce: senti stanchezza, nebbia o voglia di sparire. Quella è la rabbia. Concediti un «no» chiaro e le forze torneranno.`),
argue:lv(`
Entri subito nella discussione e spesso interrompi. Vuoi parlare prima di tutti. Vinci con la pressione, ma i tuoi argomenti migliori arrivano quando prima ascolti fino in fondo.
Tieni la tua posizione e ripeti la stessa cosa con voce calma. La pressione ti rende solo più tenace. Datti una regola: trova almeno un punto in cui l’altra persona ha ragione.
Discuti per piacere e cambi parte con facilità. L’altra persona può prendere il gioco sul serio. Avvisa quando stai solo pensando ad alta voce.
Senti il tono, non le parole. Se è freddo, gli argomenti non contano più. Chiedi di parlare con più dolcezza e torna al punto quando torna la calma.
Parli con sicurezza e bellezza, ed è difficile contraddirti. Ammettere un errore davanti a tutti pesa. Fallo una volta: guadagnerai rispetto, non lo perderai.
Ti aggrappi a fatti, date e parole esatte. Nei dettagli di solito hai ragione, ma la persona vuole essere capita nella cosa principale. Comincia da lì.
Vedi tutti e due i lati e cerchi il centro. A volte dici di sì solo per finire, e poi te ne penti. Fai una pausa e torna con un’opinione tua.
Taci, osservi e fai una sola domanda precisa che mette tutti a disagio. Senti dov’è il punto debole. Usalo per capire, non per ferire.
Parli in largo: di giustizia, di senso, di come funziona tutto. L’altra persona perde il filo. Torna a un solo esempio e ti ascolteranno.
Porti esperienza, numeri e risultati. I sentimenti ti sembrano superflui, ma spesso la discussione è proprio su quelli. Chiedi: «qui per te che cosa conta di più?»
Porti un pensiero che nessuno si aspettava e discuti per principio. Più spingono, più ti impunti. Controlla se stai discutendo con l’idea o con la persona.
La durezza ti confonde e dimentichi che cosa volevi dire. La risposta arriva di notte. Puoi riprendere il discorso domani o scrivere una lettera: è leale.`),
love:lv(`
Lo capisci subito e agisci: scrivi, inviti, prendi per mano. Ti piace conquistare. La parte più interessante comincia dopo, quando bisogna restare e continuare a conoscere la persona.
Osservi a lungo e poi ti innamori in modo saldo. L’amore per te è contatto, cibo, una casa comune. Non confondere la sicurezza con l’abitudine, e di’ i sentimenti a parole.
Prima ti prendono la mente e le risate. Vi scrivete fino a notte, ed è già quasi amore. Ti serve qualcuno con cui il silenzio non annoia e tra dieci anni ci sarà ancora di che parlare.
Cominci a prenderti cura prima di dichiararti. Ricordi che cosa ama e aspetti la stessa memoria. Hai bisogno di sentire che non ti lasceranno.
Ti innamori con stile: regali, attenzioni, grandi parole. Hai bisogno che qualcuno sia orgoglioso di te. Anche i giorni normali fanno parte dell’amore: impara a vederlo lì.
Metti a lungo alla prova te e l’altra persona, noti le piccole cose e nascondi l’emozione dietro le battute. Mostri l’amore aiutando. Dillo ad alta voce: non tutti sanno leggere tra le righe.
In coppia fiorisci e ti adatti in fretta all’altra persona. Tutto diventa bello e comune. Tieni un interesse e un’opinione solo tuoi: ti rendono ancora più interessante.
Ti innamori con tutto il tuo essere e vuoi sapere tutto della persona. Non ci sono mezzi toni. La gelosia parla della paura di perdere più spesso che della persona. Chiedi in modo diretto invece di controllare.
Ti innamori di una persona e della strada che si apre con lei. Ti servono risate, libertà e progetti comuni. Di’ subito che hai bisogno d’aria: non è segno di indifferenza.
Non hai fretta e osservi se la persona mantiene la parola. Da fuori sembra che non ti importi. In realtà decidi sul serio e a lungo. Un po’ di calore all’inizio non ti toglierà forza.
Il tuo amore cresce dall’amicizia. Apprezzi una persona perché non somiglia a nessuno. Quando diventa troppo vicino, vuoi allontanarti. Dillo, invece di sparire.
Ti innamori dell’anima e vedi il meglio in una persona, a volte più di quanto ci sia. Dai tenerezza senza contarla. Guarda i fatti: l’amore non chiede di salvare nessuno.`),
new:lv(`
Entri in fretta e fai la prima mossa: saluti, proponi, cominci. Ti vedono come una persona coraggiosa e diretta. A qualcuno servono un paio di minuti per abituarsi alla tua velocità.
Stai con calma e non hai fretta di aprirti. Accanto a te si sta bene, come in una stanza calda. Non capiscono subito con quanta ostinazione sai difendere la tua posizione.
Trovi un argomento con chiunque e in dieci minuti conosci mezza stanza. Ti vedono come una persona leggera e spiritosa. La profondità non la mostri subito, ma c’è.
Prima ti guardi intorno: qui c’è sicurezza? Parli piano e chiedi degli altri più di quanto racconti di te. La gente sente la cura e si fida presto.
Ti notano anche quando taci: postura, sguardo, sorriso. Da te si aspettano sicurezza. Pochi immaginano quanto conti per te l’approvazione.
Ti comporti con modestia e noti tutto: chi ha stanchezza addosso, quale quadro pende storto. Ti vedono come una persona intelligente e un po’ severa. Un sorriso all’inizio cambia tutto.
Piaci subito: cortesia, gusto, capacità di ascoltare. Con te è facile. Per questo è difficile capire che cosa pensi davvero: dillo più spesso.
Parli poco e guardi con attenzione. Sentono una forza e vanno con un po’ di cautela. Chi non si spaventa riceve una delle amicizie più leali.
Porti rumore, risate e storie. Ti vedono come una persona aperta, che non annoia mai. Non tutti sono pronti alla tua onestà dal primo minuto.
Sembri avere più anni e più serietà di quanta ne senti dentro. Ti affidano subito un compito, ma non osano venire a chiacchierare. Fai il primo passo e vedranno il tuo umorismo discreto.
Parli con tutti e non ti attacchi a nessuno. Ti vedono come una persona insolita, un po’ di un altro mondo. Provano curiosità, ma lasci avvicinare pochi.
Ti adatti all’atmosfera della stanza, e ognuno vede in te qualcosa di suo. Ti vedono come una persona dolce e un po’ misteriosa. Dopo un incontro rumoroso ti serve silenzio.`),
tired:lv(`
Non ti accorgi della stanchezza finché non crolli. Il primo segno: tutto intorno sembra troppo lento. Ti ridanno forza un po’ di movimento e il sonno, non un altro compito.
Metterti in moto diventa più difficile, vuoi dolci e silenzio. Ti ridanno forza natura, un massaggio, buon cibo e un giorno senza fretta. Non rimproverarti per il ritmo lento.
I pensieri saltano, le parole si confondono, il sonno non arriva. Non ti stanca il lavoro, ma il flusso di notizie. Mezza giornata senza telefono dà più di un fine settimana con il telefono.
Diventi più sensibile e ti offendi per poco. Significa che le cure per gli altri hanno mangiato le tue forze. Ti rimetteranno in piedi casa, calore e qualcuno che si prenda cura di te.
La luce si spegne: non vuoi né gente né bei vestiti. Significa che da tempo dai più di quanto ricevi. Aiutano sole, gioco e un po’ di complimenti.
Cominci a trovare difetti e a rifare tutto. I primi a reagire sono stomaco e sonno. Ti ridanno forza un ordine semplice della giornata e il permesso di fare meno oggi.
Non riesci a scegliere nemmeno la cena. Ti stancano le liti altrui e il continuo cedere. Un bel posto, musica e una sera senza richieste ti ridanno equilibrio.
Ti ritiri nell’ombra e non vuoi vedere nessuno. Le forze se ne vanno in tensione e controllo. Aiutano acqua, sonno lungo e una conversazione in cui non devi difenderti.
Sparisce la fiducia nel bene, e a te succede di rado. Ti stancano gli spazi stretti e le piccolezze. Ti ridanno forza strada, aria, un libro nuovo e le risate con chi vuoi bene.
Continui a lavorare con la sola volontà, mentre il corpo ti chiede di fermarti: schiena, denti, ginocchia. Il riposo va messo in agenda come un appuntamento. Il mondo non crollerà in un giorno libero.
I nervi vibrano, il sonno diventa leggero, le persone irritano. Ti stancano la folla e le regole. Ti ridanno forza solitudine, una passeggiata e una cosa fatta senza motivo.
Ti sciogli: dimentichi, arrivi tardi, dormi e non riposi. Ti stanca il dolore degli altri. Ti ridanno forza silenzio, mare o una vasca e un confine chiaro: oggi non aiuto nessuno.`),
duty:lv(`
Temi di mostrare debolezza, quindi ti prendi tutto e taci. La responsabilità ti insegna la pazienza: non tutto si risolve di slancio. Qui chiedere aiuto è più coraggioso che farcela per conto tuo.
Temi di restare senza appoggio, quindi risparmi e ti tieni a ciò che è sicuro. La responsabilità ti insegna a distinguere il necessario dal superfluo. Il tuo valore non è uguale a ciò che possiedi.
Temi di dire una sciocchezza o di non sapere qualcosa. La responsabilità ti insegna a parlare semplice e a finire un pensiero. Una domanda non ti rende meno intelligente.
Temi che nessuno si prenderà cura di te, quindi sostieni tutti. La responsabilità ti insegna a essere un appoggio anche per te. Una casa calda comincia dalla tua tranquillità.
Temi che non ti riconoscano e pretendi da te lo splendore. La responsabilità ti insegna a fare le cose importanti senza pubblico. Anche la gioia si può mettere in agenda.
Temi di sbagliare e controlli tre volte. La responsabilità ti insegna a lasciar andare le piccolezze. Fatto in tempo spesso è meglio che perfetto.
Temi di commettere un’ingiustizia o di restare senza una persona accanto. La responsabilità ti insegna accordi onesti in cui ci sei anche tu. Di’ che cosa ti serve prima di dire di sì.
Temi di fidarti e perdere il controllo. La responsabilità ti insegna a condividere: soldi, segreti, potere. La tua forza resta con te anche quando apri la porta.
Temi di sbagliarti sulla cosa principale: fede, scelta, strada. La responsabilità ti insegna a verificare le idee con i fatti. Si può non sapere la risposta e andare avanti lo stesso.
Impari presto che cosa vuol dire «devo» e ti lamenti di rado. La responsabilità ti si addice, ma non dovrebbe essere tutta la vita. Impara a fermarti prima che ti costringa il corpo.
Temi di non trovare posto nel gruppo e altrettanto di diventare come tutti. La responsabilità ti insegna a far parte di una squadra e restare te. La tua gente esiste, solo che è poca.
Temi di annegare nel caos e nel dolore degli altri. La responsabilità ti insegna i confini e una routine semplice. Si può aiutare senza sacrificarsi.`),
joy:lv(`
Stai bene quando qualcosa comincia: un primo giorno, una strada nuova, una sfida. La fortuna arriva se decidi prima degli altri. Il coraggio è il tuo talismano.
Stai bene quando tutto è calmo e buono e i soldi sono al loro posto. La fortuna arriva con la pazienza e le cose fatte bene. Non avere fretta: ciò che è tuo sta crescendo.
Stai bene tra conversazioni, novità e battute intelligenti. La fortuna arriva attraverso persone nuove, studio e un messaggio per caso. Rispondi alla gente, anche quando sembra una sciocchezza.
Stai bene a casa, tra i tuoi, a una grande tavola. La fortuna arriva attraverso famiglia, cure e luoghi dove si ricordano di te. La generosità verso chi ami torna indietro.
Stai bene quando puoi brillare, creare e far felici gli altri. La fortuna arriva se non ti nascondi. Mostra quello che hai fatto, anche quando fa un po’ paura.
Stai bene quando tutto è al suo posto e aiuti davvero qualcuno. La fortuna arriva con la capacità e l’attenzione ai dettagli. I piccoli passi ti portano grandi cose.
Stai bene accanto a una persona piacevole in un bel posto. La fortuna arriva attraverso chi ti sta accanto e il saper trovare un accordo. Una presentazione giusta cambia molto.
Stai bene quando arrivi al nocciolo o vivi qualcosa di vero. La fortuna arriva dopo una crisi, dove gli altri si sono già arresi. Sai trovare un tesoro sotto le macerie.
Stai bene in viaggio, in una discussione di idee, tra persone di altri luoghi. La fortuna arriva attraverso viaggi, studio e fiducia nel meglio. Di’ «sì» agli inviti da lontano.
Stai bene quando si vede il risultato di un lungo lavoro. La fortuna ama la tua disciplina e arriva più tardi, ma resta. Festeggia ogni gradino, non solo la cima.
Stai bene tra amicizie e idee insolite. La fortuna arriva attraverso chi vuole cambiare il mondo come te. Racconta i tuoi progetti strani: qualcuno vorrà unirsi.
Stai bene vicino all’acqua, nella musica, nella gentilezza silenziosa. La fortuna arriva come per caso quando ascolti l’intuito. Il bene fatto in silenzio torna da te.`),
yes:lv(`
Lasciami dire tutto, poi invitami a fare qualcosa.
Abbracciami, dammi da mangiare e non mettermi fretta di parlare.
Parla con me, fammi ridere e fammi una domanda.
Vieni senza invito e resta semplicemente qui.
Di’ «che bravura!» e prendi le mie parti.
Fai per me una piccola cosa e di’ che ce la sto facendo.
Chiedi che cosa voglio e aspetta la risposta.
Non farmi l’interrogatorio. Di’ che non te ne vai.
Portami all’aria aperta e ricordami che è tutto ancora davanti.
Toglimi una parte del lavoro e non farmi prediche.
Lasciami un po’ in solitudine e mandami qualcosa di buffo.
Parla piano, abbassa la luce e resta con me.`),
not:lv(`
Non rimandare la risposta e non darmi ordini.
Non spingermi e non cambiare i piani all’ultimo minuto.
Non pretendere promesse per sempre e non costringermi a stare in silenzio.
Non parlarmi con tono freddo e non ridere dei miei sentimenti.
Non prendermi in giro in pubblico e non fare finta che io non ci sia.
Non dire «va bene anche così» quando per me conta.
Non urlare e non costringermi a scegliere in questo secondo.
Non mentirmi nemmeno sulle piccole cose: lo sento comunque.
Non chiudermi nelle regole e non controllare ogni mio passo.
Non arrivare tardi senza avvisare e non fare promesse vuote.
Non fare leva sulla mia pietà e non pretendere un rapporto su dove sono.
Non usare modi bruschi e non dire che mi invento tutto.`),
like:lv(`
Fammi una sorpresa e fai il primo passo.
Dammi tempo in due, una buona cena e un lungo abbraccio.
Scrivimi durante il giorno senza motivo e ascolta le mie storie.
Ricorda le piccole cose che nomino una volta sola.
Fammi un complimento ad alta voce e festeggia il mio successo.
Aiutami in qualcosa e nota quanto faccio.
Organizza una bella serata e chiedi la mia opinione.
Dimmi la verità e scegli me ogni volta.
Andiamo da qualche parte insieme, anche per un giorno.
Mantieni la parola e resta quando è difficile.
Rispetta il mio spazio e dammi la tua amicizia.
Usa tenerezza, metti la mia canzone, credi nel mio sogno.`)};
HEART.it = {nav:'Tu in amore', p:'Tutta la storia dell’amore, dal primo sguardo ai lunghi anni insieme. Tocca le scene e guarda che cosa ti succede in quel momento.',
 h:{flirt:'Come affascini',date:'Il tuo appuntamento ideale',daily:'Quando vivete insieme',jeal:'Quando provi gelosia',peace:'Come fai pace',fear:'Che cosa temi in amore',part:'Quando finisce',last:'Che cosa farà durare il vostro amore'},
 m:'Due suggerimenti per il cuore', mh:{say:'Le parole che hai bisogno di sentire',ask:'Una domanda che vale la pena farti'},
flirt:lv(`
Flirti con audacia: uno sguardo, una battuta, una sfida. Attira il fatto che accanto a te tutto succede ora, non un giorno. Se la risposta non arriva subito, dai alla persona un giorno: forse non riesce a starti dietro.
Affascini con la calma, la voce e il modo in cui ti godi la vita. Non rincorri, lasci che si avvicinino. Dai un segno più chiaro: molti non osano perché non vedono il tuo interesse.
Affascini parlando: scherzi, stuzzichi, cogli i pensieri al volo. Viene voglia di scriverti fino al mattino. Mostra anche il lato serio, così capiranno che non è solo un gioco.
Affascini con il calore: ricordi, chiedi, ti prendi cura. Accanto a te anche chi non conosci si sente a casa. Non nasconderti dopo il primo passo, o penseranno di averlo immaginato.
Affascini con la luce: sorriso, stile, generosità, il dono di trasformare una sera in una festa. È difficile non notarti. Lascia spazio alla storia dell’altra persona e vorrà tornare.
Affascini con l’attenzione ai dettagli e un umorismo discreto. Non ti si nota subito, ma ti si ricorda a lungo. Non cercarti difetti prima dell’incontro: non li vedranno nemmeno.
Affascini con leggerezza, gusto e capacità di ascoltare. A tutti sembra di conoscerti da sempre. Per questo scambiano la cortesia per interesse: fai capire chi ti piace davvero.
Affascini con lo sguardo e il mistero. Parli poco, ma l’altra persona si sente vista dentro. Racconta di te qualcosa di semplice, perché l’attrazione non diventi paura.
Affascini con risate, idee audaci e racconti di posti lontani. Con te la vita sembra più ampia. Se la persona conta, fissa subito il prossimo incontro, non lasciarlo al caso.
Affascini con il riserbo e con i fatti dietro le parole. Prima ti rispettano, poi si innamorano. Concediti un sorriso alla prima frase e la distanza sparirà.
Affascini perché non somigli a nessuno: una battuta strana, un’opinione tua, nessuna pressione. Con te è facile essere naturali. Di’ chiaro che è più di un’amicizia, o l’altra persona può non capirlo.
Affascini con dolcezza e uno sguardo sognante. Alla gente sembra che tu capisca senza parole. Controlla se vedi la persona o una bella storia su di lei.`),
date:lv(`
Qualcosa con movimento e brivido: kart, arrampicata, una gita senza piano. Tre ore a tavola ti annoiano. Conosci meglio una persona quando provate insieme qualcosa per la prima volta.
Una cena gustosa, un bel posto, calore e nessuna fretta. Per te contano profumi, musica e una sedia comoda. Una passeggiata nel parco con del buon cibo dice più di una festa rumorosa.
Un giro in città dove gli argomenti cambiano a ogni angolo: una mostra, una libreria, un caffè, un concerto per caso. L’importante è che la conversazione non si spenga. Portate un gioco di domande: ti piacerà.
Cucinare insieme, guardare un vecchio film, sedersi vicino all’acqua. I posti rumorosi ti impediscono di aprirti. Un buon appuntamento per te somiglia a una sera in casa, anche se vi conoscete appena.
Teatro, concerto, un bel ristorante, un motivo per vestirti bene. Ti piace quando la serata è pensata proprio per te. Anche sorprendere a tua volta ti dà gioia.
Un laboratorio, un mercato, un piccolo caffè senza folla. Ti rilassi quando c’è qualcosa per le mani e un piano chiaro. Nota come la persona parla con chi serve ai tavoli: ti dirà tutto.
Una mostra, un calice di qualcosa di buono, una vista sulla città. Per te contano la bellezza e come state insieme. Scegli il posto tu almeno una volta, senza lunghe discussioni: piace anche questo.
Una passeggiata notturna, un film con un mistero, una conversazione onesta in due. Ti serve profondità, non scenografia. Basta una confessione vera perché ricordi la serata per sempre.
Un viaggio improvviso, cucina di un altro paese, un’escursione, il cielo stellato. Ti piace non sapere come andrà a finire. Il segno migliore: ridete e state già pensando alla prossima strada.
Un bel posto scelto in anticipo e una persona che arriva puntuale. Una salita in collina o un museo ti si addicono più di una sorpresa. Vuoi vedere che l’incontro è stato preso sul serio.
Qualcosa di insolito: un planetario, un festival, giochi da tavolo in compagnia, una conferenza. Il romanticismo normale ti fa ridere. Ti apri quando la stessa idea strana prende entrambi.
Mare, musica, cinema, una lunga passeggiata senza meta. Ti serve un posto dove il silenzio non imbarazza. Mettetevi d’accordo prima sull’ora, così la fiaba non comincia in ritardo.`),
daily:lv(`
La casa per te è un posto da cui partire. Risolvi in fretta le faccende e in fretta ti accendi per poco. Aiutano le cose da fare insieme con una fine chiara: costruito, fatto, usciti a passeggio.
Crei comodità e abitudini: la tua tazza, il tuo lato del letto, la colazione della domenica. Ti servono pace e vicinanza fisica. Parlate prima dei cambiamenti in casa: l’improvviso ti ferisce.
Hai bisogno di parlare ogni giorno, anche di sciocchezze. Il silenzio a cena ti spaventa più di una lite. Accordatevi su un tempo senza telefoni e tornerete a sentirvi.
Fai della casa il cuore della relazione e senti ogni umore attraverso il muro. Dai molte cure e te ne aspetti altrettante. Chiedile a parole: l’altra persona può davvero non accorgersene.
Porti in casa festa, calore e un po’ di teatro. Hai bisogno di sentire «grazie» e «ti è venuto benissimo». Senza attenzioni ti intristisci: parlane prima di offenderti.
Tieni in ordine la casa e ricordi che cosa è finito e che cosa va riparato. Per te l’amore è una cosa fatta. Dividete le faccende e non rifare ciò che ha fatto l’altra persona.
Ti servono pace e bellezza: voce calma, fiori freschi, decisioni comuni. Dopo una lite non riesci né a mangiare né a dormire. Impara a discutere delle piccole cose per non accumularne di grandi.
Non fai entrare una persona in casa, ma nel punto più profondo della tua vita. Ti servono lealtà e una porta chiusa solo tua. Avvisa quando vuoi silenzio, così non sembrerà freddezza.
Stai bene dove ci sono libertà e risate. Una casa con orari rigidi ti soffoca. Programmate viaggi e tieni i tuoi interessi: allora avrai voglia di tornare.
Reggi con sicurezza casa, bollette e piani, ma parli di rado dei sentimenti. L’altra persona può pensare che non ti importi. Cinque minuti di tenerezza al giorno non ti toglieranno forze.
Ti serve spazio personale anche nella coppia più felice. Vivi meglio come in un’amicizia tra due persone che si sono scelte. Create un progetto comune: vi avvicina più in fretta dei discorsi sui sentimenti.
Porti in casa tenerezza, musica e compassione, e delle faccende ti dimentichi. L’umore dell’altra persona diventa il tuo. Ti servono regole semplici e un angolo dove recuperare in solitudine.`),
jeal:lv(`
La gelosia si accende all’istante e vai subito a chiarire. Dopo un’ora non c’è più niente da bruciare. Fai dieci respiri prima della prima domanda e la conversazione durerà la metà.
La tua gelosia è lenta e profonda, perché vedi l’amore come qualcosa di solido. Cominci a stringere di più. Di’ «mi serve sicurezza»: è più onesto che osservare in silenzio.
La gelosia vive nella testa: inventi dialoghi e cerchi indizi. Chiedi come per scherzo. Fai una sola domanda diretta e credi alla risposta, non alla tua versione.
Non ammetti la gelosia, ti offendi e ti allontani. In realtà vuoi un abbraccio. Dillo in modo diretto e la paura di perdere passerà prima.
Non ti ferisce chi compete con te, ma il pensiero che qualcun altro venga ammirato di più. Alzi la voce o te ne vai con orgoglio. Chiedi attenzioni invece di metterle alla prova.
Quando provi gelosia cominci a confrontarti e a trovarti difetti. Poi te la prendi con le piccolezze. Ricorda: non hanno scelto te perché non hai difetti.
Fingi che vada tutto bene e passi a una cortesia fredda. Dentro è in corso un processo. Di’ che cosa ti ha ferito prima che esca la sentenza.
La tua gelosia è forte e nota tutto. Vuoi controllare, mettere alla prova, sapere la verità a ogni costo. I controlli distruggono la fiducia più in fretta del tradimento: chiedi apertamente.
Provi gelosia di rado e la trovi sciocca. Ma se ti hanno mentito, te ne vai di colpo. Di’ prima quali regole contano per te: anche la libertà ha bisogno di un accordo.
Non mostri gelosia, ma solo più severità e distanza. Dentro decidi se vale la pena investire. Una frase onesta salverà ciò che hai costruito a lungo.
Dici che la gelosia è superata e all’improvviso te la scopri addosso. Allora spegni i sentimenti e sparisci nelle cose da fare. Ammetterla non è una vergogna, e non ti toglie libertà.
Senti un cambiamento prima dei fatti e ti tormenti con le ipotesi. A volte l’istinto ha ragione, a volte parla la paura. Controlla: che cosa sai di certo e che cosa stai immaginando?`),
peace:lv(`
Fai pace in fretta e in modo diretto: «dai, basta, vieni qui». Le lunghe analisi ti stancano. Assicurati che anche l’altra persona si sia calmata e chiedi che cosa è rimasto non detto.
Ti serve tempo perché le parole si posino. Poi torni con un tè, una cena o semplicemente ti siedi accanto. Aggiungi al gesto una frase, così sarà chiaro che è pace.
Fai pace con una battuta o un lungo messaggio. Parlare ti è più facile che tacere. Fai attenzione che la battuta non suoni come una scusa, e di’ di che cosa ti dispiace.
Aspetti il primo passo e ricordi ogni parola. Quando qualcuno viene con calore, perdoni con tutto il cuore. Prova una volta a fare tu quel passo: non toglie nulla alla tua forza.
Chiedere scusa ti pesa, ma lo fai con stile e generosità. Un regalo va bene, ma prima di’ un semplice «mi dispiace, ho sbagliato». Vale più di qualsiasi fiore.
Smonti la lite punto per punto e proponi come rimediare. È utile, ma prima l’altra persona ha bisogno di comprensione. Comincia da «vedo che ti ha fatto male» e lascia il piano per dopo.
Vuoi così tanto la pace da dire di sì a tutto. Dopo una settimana torna la stessa cosa. Fai pace, ma lascia sul tavolo una tua richiesta.
Non perdoni subito, ma quando perdoni è vero. Ti serve tutta la verità. Non portare una vecchia lite in una nuova: un caso chiuso deve restare chiuso.
Il giorno dopo hai già dimenticato la lite e davvero non ricordi che cosa si è detto. L’altra persona sì. Torna su una tua parola dura e ritirala ad alta voce.
Fai pace con i fatti: ripari, arrivi, mantieni una promessa. Le parole quasi non ci sono. Di’ almeno: «conti più di questa discussione».
Prima te ne vai a pensare e torni con una spiegazione calma. È intelligente ma freddo. Aggiungi che cosa senti, non solo che cosa pensi.
Perdoni quasi tutto e fai pace con le lacrime, un abbraccio, una canzone. A volte ti prendi una colpa che non è tua. Dividila con onestà: quale parte è tua e quale no.`),
fear:lv(`
Temi di perderti accanto a qualcuno e di dipendere. Per questo mostri che te la cavi senza aiuto. La vicinanza non ti toglierà la forza, le permetterà di riposare.
Temi di restare senza appoggio: soldi, casa, una spalla sicura. Per questo metti a lungo alla prova l’affidabilità. Costruisci qualcosa di tuo, e l’amore sarà una scelta, non un’assicurazione.
Temi che non ti capiscano o di diventare una noia. Per questo parli di tutto tranne che della cosa principale. Una confessione goffa avvicina più di cento frasi spiritose.
Temi che ti lascino nel momento più debole. Per questo ti prendi cura e non chiedi cure. Lascia che qualcuno ti veda in una brutta giornata.
Temi che amino il tuo splendore e non te. Per questo nascondi gli insuccessi. Mostrane uno a chi ti è vicino e vedrai che resta.
Temi di non essere all’altezza in coppia. Per questo ti sforzi, aiuti, ti correggi. L’amore non è un esame, e non devi ripeterlo ogni giorno.
Temi sia la solitudine sia la scelta sbagliata. Per questo rimandi la decisione o sopporti troppo. Una buona relazione regge la parola «no»: verificalo.
Temi il tradimento e la perdita del potere su di te. Per questo ti apri goccia a goccia. La fiducia non si può avere in anticipo, si può solo dare poco a poco.
Temi che l’amore ti chiuda le strade. Per questo tieni un piede fuori dalla porta. Con la persona giusta le strade sono di più, non di meno.
Temi di mostrare debolezza e dipendere dai sentimenti di qualcuno. Per questo scegli lavoro e dovere. Chiedi oggi una piccola cosa: è un buon esercizio.
Temi che vogliano cambiarti. Per questo tieni le distanze e le chiami libertà. Di’ che cosa in te non cambierà e guarda chi è d’accordo.
Temi l’inganno e di scioglierti nell’altra persona. Per questo o credi alla cieca o scappi. Tieniti ai fatti semplici: che cosa fa la persona, non che cosa promette.`),
part:lv(`
Te ne vai di colpo, con una sola decisione, e cerchi subito qualcosa da fare. Il dolore ti raggiunge un paio di settimane dopo. Non cominciare qualcosa di nuovo solo per non sentire il vecchio.
Ti tieni fino all’ultimo e lasci andare molto piano. Fanno male anche gli oggetti e i percorsi di sempre. Cambia qualcosa di piccolo in casa: il corpo crederà più facilmente che la vita va avanti.
Parli molto di ciò che è successo, cerchi una spiegazione, riscrivi in testa l’ultima conversazione. È così che te la cavi. Un giorno lascia che la storia resti senza una risposta perfetta.
Vivi la fine come la perdita di una casa. Conservi le foto e aspetti una chiamata. Circondati dei tuoi e non decidere nulla di notte, quando la memoria è più forte della ragione.
Fanno male il cuore e anche l’orgoglio. Fuori brilli ancora di più, e la sera ti spegni. Di’ la verità a una persona vicina: stai male, ed è normale.
Cerchi che cosa è andato storto e scrivi l’elenco dei tuoi errori. Metà non sono tuoi. Chiudi l’elenco e torna a sonno, cibo e cose semplici.
È difficile abituarsi a «io» dopo un lungo «noi». Vuoi trovare presto un’altra persona. Passa un po’ di tempo con te e la prossima scelta sarà più precisa.
Attraversi la fine come il fuoco: tutto o niente. Non ami tornare indietro, ma osservi da lontano. Smetti di guardare e la tua forza tornerà intera.
Dici che è tutto per il meglio e te ne vai da qualche parte. La strada cura davvero. Solo regalati una sera onesta per dire addio, prima di volare avanti.
Non mostri a nessuno il dolore e ti butti nel lavoro. Sembra tutto sotto controllo. La tristezza non diminuisce se non la metti in agenda: trovale un’ora.
Ti allontani in fretta e proponi di restare in amicizia. I sentimenti arrivano più tardi, quando nessuno chiede più. Scrivili su un foglio, anche se non lo spedirai mai.
Piangi, senti la mancanza e ricordi solo il bello. Vuoi tornare e perdonare tutti. Scrivi anche i momenti difficili, così il cuore vedrà il quadro intero.`),
last:lv(`
L’amore vive di novità e onestà. L’errore facile da ripetere: perdere interesse quando è tutto tranquillo. Una volta al mese provate insieme qualcosa per la prima volta.
L’amore vive di riti e contatto. L’errore: pensare che la persona sia tua per sempre e smettere di corteggiarla. Una volta a settimana fate una sera come all’inizio.
L’amore vive di conversazione. L’errore: parlare di tutto tranne che di ciò che non ti piace. Una volta a settimana chiedetevi: «che cosa ti è mancato?»
L’amore vive della sensazione di casa. L’errore: prenderti così tanta cura da diventare un genitore. Lascia spazio al gioco, al flirt e alle richieste adulte.
L’amore vive di ammirazione. L’errore: aspettarla e dimenticare di darla. Di’ ogni giorno che cosa ti piace nella persona, e riceverai lo stesso.
L’amore vive di aiuto reciproco. L’errore: migliorare l’altra persona invece di godertela. Per ogni osservazione trova tre cose di cui provi gratitudine.
L’amore vive di parità. L’errore: cedere per anni e poi andartene senza spiegare. Di’ i tuoi desideri finché sono piccoli, e decidete a turno.
L’amore vive di fiducia. L’errore: verificare ciò che è già stato dimostrato. Racconta un tuo segreto e non pretenderne uno in cambio.
L’amore vive di un obiettivo comune e di libertà. L’errore: cercare il meglio oltre l’orizzonte quando è qui. Pianificate il prossimo viaggio prima che finisca questo.
L’amore vive di lealtà e progetti comuni. L’errore: mettere i sentimenti per ultimi, dopo le cose da fare. Segnate in calendario una sera per due e non spostatela.
L’amore vive di amicizia. L’errore: allontanarti proprio quando c’è più bisogno di te. Resta nella stanza dieci minuti più di quanto vorresti.
L’amore vive di tenerezza e di un sogno comune. L’errore: salvare e sopportare sperando che la persona cambi. Ama chi è adesso, o lasciala andare con onestà.`),
say:lv(`
«Dai, vengo con te, proprio adesso.»
«Non ho fretta e non me ne vado da nessuna parte.»
«Racconta, mi interessa davvero.»
«La mia casa sei tu.»
«Quello che fai mi riempie d’orgoglio.»
«Vedo quanto fai. Grazie.»
«Per me conta che cosa vuoi tu.»
«Scelgo te. E ti dico la verità.»
«Partiamo, poi vediamo sul posto.»
«Su di me puoi contare.»
«Non cambiare, mi piaci proprio così.»
«Ti capisco. Non devi spiegare niente.»`),
ask:lv(`
So chiedere aiuto, o so solo cavarmela?
Ho bisogno di questa persona o della calma che mi dà?
Che cosa non ho ancora detto da tanto tempo?
Di chi mi prendo cura per non pensare a me?
Resto me quando nessuno mi guarda?
Chi ha detto che l’amore va meritato?
Che cosa voglio, se non c’è nessuno da accontentare?
Che cosa succede se smetto di controllare tutto?
Da che cosa scappo quando dico «mi serve libertà»?
A chi posso mostrare la mia stanchezza?
Chi lascio avvicinare, e perché così poche persone?
Amo la persona o chi potrebbe diventare?`)};
PURSE.it = {nav:'Tu e i soldi', p:'Ognuno ha il suo rapporto con i soldi. Tocca una situazione e il salvadanaio ti mostrerà come succede a te.', note:'Qui si parla di carattere e abitudini, non di consigli finanziari. Le decisioni importanti sui soldi prendile con i numeri e con chi se ne occupa per mestiere.',
 h:{earn:'Come ti arrivano i soldi',spend:'Per che cosa spendi',save:'Come risparmi',want:'Quando vuoi comprare subito',low:'Quando i soldi sono pochi',ask:'Come chiedere di più',luck:'Dove hai fortuna',share:'I soldi e chi ami'},
 m:'Due aiuti per il portafoglio', mh:{rule:'La tua regola',week:'Prova questa settimana'},
earn:lv(`
I soldi arrivano quando fai il primo passo: proporre, prendere un compito, farti avanti. Aspettare a lungo la decisione altrui spegne le entrate. Ti pagano meglio per velocità e coraggio.
I soldi arrivano piano e in modo sicuro, per qualcosa che fai bene da anni. Ti servono condizioni chiare. Non abbassare il prezzo: la tua qualità vale più di quanto pensi.
I soldi arrivano attraverso parole, contatti e più attività insieme. Una sola fonte ti sembra poca e noiosa. Segna quale ti nutre davvero e quale ti diverte soltanto.
I soldi arrivano attraverso la cura: cibo, casa, bambini, aiuto alle persone, un’attività di famiglia. Chi ha sentito il calore ritorna. Non vergognarti di farti pagare per ciò che fai con il cuore.
I soldi arrivano quando ti si vede: un nome, un palco, creatività, un ruolo di guida. La gente paga la tua sicurezza e la tua luce. Racconta più spesso il tuo lavoro: qui la modestia costa cara.
I soldi arrivano per la precisione: trovi errori, metti ordine, fai cose utili. Ti apprezzano, anche se non sempre ad alta voce. Raccogli recensioni e risultati: aiutano a dire un prezzo.
I soldi arrivano attraverso le persone: soci, clienti, bei progetti, trattative. In due guadagni più facilmente che per conto tuo. Accordatevi prima sulle quote, e per iscritto.
I soldi arrivano dove agli altri fa paura o è difficile: crisi, segreti, problemi altrui. Sai rialzare ciò che è caduto. Fatti pagare per la profondità, non per le ore.
I soldi arrivano attraverso sapere, viaggi, lingue e grandi idee. La tua fiducia contagia e la gente ti segue. Finisci ciò che prometti e torneranno.
I soldi arrivano per la responsabilità e crescono con l’età. Costruisci le entrate come una scala. Controlla che insieme ai doveri cresca anche il compenso.
I soldi arrivano in modi insoliti: nuove tecnologie, orari tuoi, un’idea che all’inizio sembra strana. Il lavoro secondo un modello fisso ti rende meno. Cerca chi ha bisogno proprio del tuo sguardo.
I soldi arrivano attraverso immaginazione, musica, aiuto, intuito. A volte tanti, a volte niente. Ti serve una persona o una semplice tabella dove tutto è contato.`),
spend:lv(`
Spendi in fretta: mi piace, quindi è mio. Ami il nuovo e il vivace. Alcuni acquisti ti annoiano dopo una settimana, quindi conserva gli scontrini.
Paghi per la qualità: tessuti, cibo, profumi, comodità. Una cosa bella è meglio di cinque a caso. Attenzione che il comfort non mangi tutti i risparmi.
I soldi vanno nelle piccole cose: libri, app, caffè in compagnia, abbonamenti. Una per una non si vedono. Conta gli abbonamenti una volta al mese: ce n’è quasi sempre uno di troppo.
Spendi per la casa e per i tuoi: regali, spesa, comodità. Per te compri per ultimo, o per consolarti. Metti da parte una piccola somma solo per le tue gioie.
Ti piacciono il bello e il generoso: un regalo che colpisce, un buon ristorante, vestiti che si notano. Essere al risparmio ti dà fastidio. Decidi la somma prima della festa, non dopo.
Confronti a lungo, leggi le recensioni e prendi ciò che serve. Per la gioia ti dispiace spendere. Concediti una cosa bella e inutile al mese.
Spendi per bellezza, vestiti, incontri e regali. A volte compri per non restare indietro o non offendere. Chiediti: lo voglio io, o voglio piacere?
O non spendi niente, o tanto in un colpo solo per ciò che ti ha preso del tutto. Sui grandi acquisti taci. Parlane prima almeno con una persona vicina.
I soldi vanno in biglietti, corsi, esperienze. Di un viaggio non ti penti mai. Calcola il budget insieme al ritorno: l’ultima settimana si dimentica facilmente.
Compri di rado e per molto tempo: un attrezzo, un buon cappotto, una cosa che ha senso. Il piacere lo rimandi a dopo. Il dopo a volte non arriva, quindi concediti qualcosa prima.
Paghi per l’insolito: gadget, rarità, aiuti ad amicizie e idee. Ciò che hanno tutti non ti interessa. Controlla se usi ancora l’ultima novità.
Spendi secondo l’umore e per compassione: musica, bellezza, un guaio altrui. Ricordi vagamente quanto se n’è andato. Guarda il saldo ogni tre giorni, giusto per saperlo.`),
save:lv(`
Risparmiare a lungo ti annoia, ti serve una sfida. Datti un obiettivo breve per un mese e segna ogni cento messi da parte. Il gusto del gioco farà ciò che la pazienza non riesce a fare.
Risparmi per sentire la terra sotto i piedi. Ti viene bene, ma spendere ciò che hai messo da parte fa paura. Decidi prima a che cosa serve, e i soldi saranno una gioia, non un muro.
Cominci a risparmiare tante volte e per tante cose. Aiutano un solo obiettivo e un trasferimento automatico il giorno dello stipendio. Così non devi convincerti ogni volta.
Metti da parte per i tempi difficili e per la famiglia, a volte di nascosto. Ti calma. Aggiungi anche un obiettivo luminoso, per non risparmiare solo per paura.
Ti è più facile risparmiare per qualcosa di bello e grande. Una semplice cifra sul conto non ti scalda. Tieni davanti agli occhi l’immagine del sogno e parlane.
Sai fare economia su tutto e ricordi i prezzi. Il rischio è spendere le forze per i centesimi. Conta le tue tre spese più grandi: la vera riserva è lì.
Risparmi meglio quando siete in due e tutto è equo. Per conto tuo è facile cedere. Accordati con qualcuno per controllare a vicenda gli obiettivi una volta al mese.
Risparmi in silenzio e molto sul serio. Nessuno sa quanto hai. È importante che almeno una persona fidata sappia dove sono i documenti.
Credi che altri soldi arriveranno, e della riserva ti dimentichi. Di solito arrivano, ma non sempre in tempo. Metti subito da parte una quota, prima che nasca un nuovo progetto.
Hai pazienza per anni, ed è il tuo punto forte. Costruisci una riserva come una casa. Non trasformare il risparmio in una punizione, lascia una voce per il riposo.
I metodi soliti non ti vanno, ma un sistema tuo ti piace. Inventa un gioco: per esempio, metti da parte ogni somma inattesa. L’importante è non cambiare le regole ogni settimana.
I risparmi se ne vanno senza farsi notare. Meglio tenerli a parte, dove non si arriva con un solo gesto. Dai al conto il nome del tuo sogno: toccarlo sarà più difficile.`),
want:lv(`
La mano va al portafoglio prima del pensiero. Aiuta la regola di una notte: al mattino metà dei desideri sparisce. Se lo vuoi ancora altrettanto, è davvero tuo.
È difficile convincerti, ma una cosa bella e piacevole al tatto vince. Tienila in mano, rimettila a posto e fai un giro. Se dopo una settimana la ricordi, torna.
Ti prendono con le parole: sconto, novità, ultimo giorno. La curiosità è più forte del bisogno. Prova a spiegare a una persona amica, in un minuto, a che cosa ti serve.
Compri quando provi tristezza o ansia. La cosa promette calore. Prima mangia, chiama chi ami, e poi riguarda il carrello.
Compri tra gli applausi: chi vende ti ha fatto un complimento, le amicizie hanno esclamato. Immagina la cosa a casa, quando nessuno guarda. Ti piace ancora? Allora prendila.
Per un acquisto di troppo ti arrabbi con te per una settimana. Così a volte rinunci anche al necessario. Fai una lista per il mese e compra da lì con calma, senza processi.
Non riesci a scegliere e prendi tutti e due. O dici di sì perché rifiutare imbarazza. La frase «ci penso e torno» funziona in ogni negozio.
Quando vuoi qualcosa, lo vuoi molto, fino a pensarci di notte. Fermarti è difficile. Controlla che cosa c’è dietro il desiderio: la cosa o una vittoria su di te.
Dici «si vive una volta sola», e a volte è vero. Ma non cinque volte al mese. Tieni una somma a parte per le follie e spendila senza colpa.
Ti trattieni, e poi ti premi per un lungo lavoro con un solo grande acquisto. Il premio è giusto. Sceglilo prima, non in un momento di stanchezza.
Compri l’idea: con questa cosa la vita sarà diversa. Prima prova a fartela prestare. Spesso basta una settimana perché la curiosità passi.
Entri in un negozio come in un sogno ed esci con qualcosa di inatteso. Porta con te una lista e i contanti. La bellezza non scappa: si può anche solo guardarla.`),
low:lv(`
Ti arrabbi e prendi subito qualsiasi lavoro. È meglio del panico, ma controlla di non svenderti. Un’ora di piano salva una settimana di forze.
Anche un piccolo buco nella riserva ti spaventa. Ti blocchi e tagli tutto. Conta quante settimane riesci a coprire: una cifra esatta calma.
Passi in rassegna le possibilità e dormi male. La buona notizia: le possibilità ci sono davvero. Scrivine cinque e comincia da quella per cui basta una telefonata.
La paura per la casa e per chi ami ti copre del tutto. Taci per non preoccupare nessuno. Dillo ai tuoi: insieme si risolve meglio, e sentirai più calore.
Ti vergogni e fingi che vada tutto benissimo. A volte paghi pure per tutti. Di’ la verità a una persona: la corona non cadrà.
Ti dai la colpa e segni ogni centesimo. Tenere i conti è utile, accusarti no. Dividi il foglio: che cosa dipende da te e che cosa no.
Aspetti che qualcuno ti aiuti a decidere, e rimandi. Le lettere non aperte spaventano più di quelle aperte. Aprile con una persona amica, davanti a un tè.
Nel momento difficile ti raccogli e vedi con chiarezza. Ma pensi che un aiuto sia un debito che lega. Chiedi un consiglio: non dà a nessuno potere su di te.
Dici che si sistemerà tutto, e spesso hai ragione. Ma non guardi i numeri. Guardali una volta: la tua fiducia avrà su che cosa poggiare.
Lavori di più e ti neghi tutto. La volontà ti basterà, la salute forse no. Taglia prima le spese, non il sonno.
Ti metti da parte come se non succedesse a te. La testa fredda è un vantaggio. Scegli un giorno della settimana in cui guardi i conti e non cancellarlo.
Fuggi nel sonno, nelle serie, nelle preoccupazioni altrui. Al buio l’ansia cresce. Fai sedere accanto a te una persona calma mentre fai i conti.`),
ask:lv(`
Parli in modo diretto, senza lunghe introduzioni. È una forza, ma senza prove suona come un ultimatum. Di’ la somma, un risultato, e fermati.
Sopporti per anni e speri che qualcuno se ne accorga. Non succederà. Fissa una data per il colloquio, scrivi la somma e non abbassarla nel primo minuto.
Sai convincere, ma per l’agitazione parli troppo. La cifra si perde tra le battute. Prepara tre frasi e lascia rispondere l’altra persona.
Ti imbarazza, come se chiedessi amore. Separa le due cose: è il compenso per un lavoro, non un voto a te. Comincia con una lettera, è più facile.
Parli bene e con sicurezza finché qualcuno non dubita. Poi ti offendi. Porta i fatti: quanto è stato utile il tuo lavoro in un anno.
Hai tutti i numeri, ma elenchi prima i difetti. Comincia da ciò che è riuscito. I difetti lasciali cercare all’altra parte.
Dici di sì in anticipo al posto dell’altra persona: «capisco, è un momento difficile». Non decidere per lei. Di’ un prezzo un po’ più alto di quello che vuoi, e sorridi.
Senti quanto sono pronti a dare e sai reggere una pausa. Il silenzio è il tuo argomento migliore. Solo non trasformare il colloquio nella minaccia di andartene.
Chiedi tanto e con leggerezza, e questo conquista. Ma dimentichi i dettagli. Fissate una data e chiedi le condizioni per iscritto.
Parli in modo asciutto e al punto, e ti rispettano. Ma la somma che dici è modesta. Aggiungi un quinto e guarda che cosa succede.
Proponi un’altra strada: una percentuale, orari liberi, uno scambio. È una mossa forte. Spiega con parole semplici che cosa ci guadagna l’altra parte.
Ammorbidisci la richiesta finché non ne resta niente. Scrivila prima e leggila ad alta voce. Una frase, una cifra, nessuna scusa.`),
luck:lv(`
Hai fortuna negli inizi: un primo ordine, un’attività nuova, un messaggio audace a chi non conosci. La fortuna ama la tua velocità. Se ne va quando esiti a lungo.
Hai fortuna in ciò che cresce piano: casa, terra, mestiere, buon cibo, clienti fissi. Non rincorrere ciò che è rapido. La tua fortuna somiglia a un giardino.
Hai fortuna attraverso persone e notizie: una conversazione per caso, un messaggio, un corso, una traduzione. Racconta di che cosa ti occupi. La persona giusta è spesso l’amicizia di un’amicizia.
Hai fortuna attraverso famiglia, casa e cura. Aiutano vecchi legami e luoghi d’origine. Chiedi consiglio ai più anziani: possono avere una chiave di cui non sai nulla.
Hai fortuna quando ti mostri: palco, creatività, bambini, feste. Un talento nascosto non porta entrate. Mostra il lavoro un passo prima che ti sembri pronto.
Hai fortuna nelle piccole cose che si sommano: abilità, ordine, un servizio utile. Non serve aspettare una fortuna enorme, arriva a pezzi. Diventa la persona da cui si va per la precisione.
Hai fortuna in coppia: un socio, un’amicizia, un buon intermediario. La fortuna arriva attraverso accordo e cortesia. Scegli le persone con più attenzione dei progetti.
Hai fortuna dove gli altri si sono arresi: cose vecchie, debiti, faccende intricate. Vedi il valore sotto la polvere. Controlla i documenti due volte.
Hai fortuna lontano da casa: un altro paese, una lingua, uno studio, una grande idea. La fortuna è generosa ma ama esagerare. Dividi per due le promesse altrui.
Hai fortuna tardi e a lungo: ruolo, reputazione, lavoro paziente. I soldi facili non ti arrivano, ed è meglio così. La tua fortuna porta gli abiti da lavoro.
Hai fortuna nel nuovo e nello strano: tecnologia, comunità, amicizie con idee. La fortuna arriva all’improvviso. Sta’ vicino a chi guarda oltre l’oggi.
Hai fortuna quando ascolti l’intuito e aiuti senza calcoli. Il bene ritorna, a volte in denaro. Ma firma un contratto anche se ti fidi.`),
share:lv(`
Paghi subito e non conti. Ci resti male quando nessuno lo nota. Di’ dall’inizio dove offri tu e dove si divide a metà.
I soldi in comune per te sono un segno di fiducia, quindi non apri subito il portafoglio. In famiglia ti serve una riserva tua. Spiega che è per la tranquillità, non per sfiducia.
Parli facilmente di soldi, ma cambi gli accordi strada facendo. Chi ami si confonde. Scrivete le decisioni in un unico posto comune.
Alla famiglia dai anche l’ultimo e non dici quanto ti è costato. Poi aspetti in silenzio un grazie. Aiuta solo con quanto puoi dare per sempre.
Ti piace offrire. Chiedere aiuto è più difficile che dare. Lascia che anche gli altri siano generosi con te.
Tieni i conti e vedi dove chi ami spreca. Le tue osservazioni suonano come rimproveri. Proponi il tuo aiuto una volta e aspetta che te lo chiedano.
Smussi le discussioni sui soldi e paghi un po’ di più pur di stare in pace. Si accumula. Parla della quota giusta prima di arrivare al limite.
I soldi per te sono legati a fiducia e potere. Una spesa nascosta ferisce come un tradimento. Accordatevi sulla somma oltre la quale si decide insieme.
Dai facilmente e facilmente dimentichi a chi. Chiederli indietro imbarazza. Considera un regalo ciò che presti alle amicizie, oppure non prestarlo.
Porti le spese comuni come un dovere e ti lamenti di rado. Gli altri pensano che non ti pesi. Dividi la responsabilità, non solo i conti.
Ti va bene una parità onesta: ognuno ha i suoi e c’è una cassa comune. Dipendere dai soldi di qualcuno per te è doloroso. Rivedete le regole una volta all’anno, le persone cambiano.
Non riesci a dire di no a chi chiede. A volte aiuti a tue spese. Rispondi «devo pensarci fino a domani», e metà delle richieste si risolverà da sola.`),
rule:lv(`
Una notte tra il desiderio e l’acquisto.
Una parte dei miei risparmi va sempre alla gioia.
Un obiettivo, un conto, una data.
Prima la calma, poi gli acquisti.
Decido il budget della festa prima della festa.
Prima conto le grandi spese, poi i centesimi.
Ogni accordo sui soldi è scritto.
Almeno una persona conosce i miei piani.
Prima metto da parte, poi sogno.
Il riposo sta nel budget accanto alle bollette.
Cambio le regole una volta all’anno, non una volta a settimana.
Guardo il saldo anche quando fa paura.`),
week:lv(`
Scrivi a una persona a cui potrebbe servire il tuo lavoro.
Trova in casa tre cose che non ti servono e vendine almeno una.
Disdici un abbonamento che avevi scordato.
Parla di soldi con chi ami, con calma, a cena.
Racconta alla gente che cosa fai bene.
Scrivi le tre spese più grandi del mese, nient’altro.
Di’ «ci penso» invece di accettare subito.
Sistema una cartella di documenti che rimandi sempre.
Calcola quanto costa davvero il tuo prossimo viaggio.
Confronta quanto vale un’ora del tuo lavoro adesso e un anno fa.
Inventa un modo di guadagnare con ciò che fai per piacere.
Guarda il saldo tre volte questa settimana, senza panico.`)};
KIN.it = {nav:'Tu e la famiglia', p:'La famiglia resta con noi anche quando siamo lontani. Tocca le scene e guarda che cosa porti da casa e che cosa costruisci a modo tuo.', note:'Le famiglie sono diverse, e la carta mostra come le percepisci tu, non com’erano davvero le persone. Se la tua infanzia è legata a qualcosa di doloroso, è meglio parlarne con qualcuno di cui ti fidi o con uno specialista.',
 h:{child:'La tua infanzia',mom:'La madre e il calore',dad:'Il padre e l’appoggio',sib:'Fratelli, sorelle e amicizie d’infanzia',table:'La festa in famiglia',bound:'Dov’è il tuo confine',kids:'Tu e i bambini',nest:'La casa in cui stai bene'},
 m:'Due suggerimenti per la famiglia', mh:{say:'Che cosa vale la pena dire ai tuoi',rite:'Una tradizione che ti somiglia'},
child:lv(`
Presto vuoi fare tutto senza aiuto, rispondi in fretta e detesti aspettare. Gli adulti con te non si annoiano mai, ma faticano a starti dietro. Il bambino che hai dentro vuole ancora che gli lascino provare.
Impari al tuo ritmo: prima guardi, poi fai, ma per sempre. Metterti fretta è inutile. Il bambino che hai dentro ha ancora bisogno di tempo, di qualcosa di buono e di una voce calma.
Mille domande al giorno, storie inventate, chiacchiere fino a notte. Il silenzio per te è una punizione. Il bambino che hai dentro ha ancora bisogno che qualcuno risponda a ogni «perché».
Ricordi voci, odori e come ti guardava ognuno. Impari meglio da chi ami. Il bambino che hai dentro ha bisogno di sentire che nessuno è arrabbiato.
Metti in scena spettacoli, guidi il gioco e aspetti gli applausi. I complimenti per te sono come il sole. Il bambino che hai dentro vuole ancora che qualcuno dica: «guarda che meraviglia!»
Fai domande precise, metti le cose al loro posto e temi di sbagliare. Gli adulti si stupiscono della tua serietà. Il bambino che hai dentro ha bisogno del permesso di sbagliare e sporcarsi.
Porti pace tra adulti e bambini e senti la tensione in casa. Vuoi che tutti stiano bene. Il bambino che hai dentro ha bisogno di sapere che le liti degli altri non sono colpa sua.
Noti ciò che gli adulti nascondono e scavi finché trovi la verità. Parli poco e capisci molto. Il bambino che hai dentro ha bisogno di onestà: meglio una verità amara che «te lo sei immaginato».
Discuti, sogni e corri più lontano del permesso. Le regole ti vanno spiegate. Il bambino che hai dentro ha ancora bisogno di spazio e di un adulto che creda nei grandi sogni.
Sembri più grande della tua età: ascolti gli adulti e ti prendi le loro preoccupazioni. A volte per giocare non c’è tempo. Il bambino che hai dentro ha bisogno del diritto di fare lo sciocco.
Pensi in modo diverso dagli altri e te ne accorgi presto. Le tue amicizie sono insolite e le tue domande ancora di più. Il bambino che hai dentro ha bisogno di sentire che in lui va tutto bene.
Vivi a metà in una fiaba: disegni, sogni, parli con chi gli altri non vedono. Una parola dura resta a lungo. Il bambino che hai dentro ha bisogno di tenerezza e di un angolo tranquillo.`),
mom:lv(`
Per te il calore è legato all’azione: una madre veloce, forte, a volte irascibile, o è così che vorresti vederla. L’amore arriva di corsa. Consolati in modo altrettanto semplice: esci, fai, va meglio.
Per te il calore profuma di cibo e biancheria pulita. Contano mani, voce e un ordine familiare. Se era poco, puoi dartelo tu: anche una buona cena per te è cura.
Il calore arriva con le parole: raccontare com’è andata la giornata e ridere. Se in casa si parla più di quanto ci si abbracci, una delle due cose ti manca. Chiedi un abbraccio ad alta voce.
Il legame con tua madre è profondo, anche se c’è distanza o non è facile. Il suo umore sembra diventare il tuo. Impara a distinguere: questo sentimento è mio o suo?
Per te il calore è ammirazione: tua madre ti guarda e il mondo si illumina. Se quello sguardo manca, lo cerchi negli altri. Comincia a notare te anche senza pubblico.
L’amore arriva come cura: berretto, minestra, compiti controllati. A volte insieme a un’osservazione. Prova a sentire «ti voglio bene» in «mettiti la sciarpa», e non una critica.
Per te il calore è la pace in casa. Impari presto a non dare problemi, perché nessuno ci resti male. Ora puoi dire «no» a tua madre, e l’amore resterà.
Il legame è forte e contiene tenerezza, potere e segreti. Non tutto si dice ad alta voce. Racconta una verità su di te: sarà un passo verso di lei.
Il calore è in risate, viaggi e fiducia in te. Una madre è più un’amica, un’insegnante o un sogno di terre lontane. Hai voglia di crescere e partire, e non è un tradimento.
In casa la tenerezza è poca, ma sulla famiglia si può contare. Impari presto che non c’è tempo per piangere. Ora puoi chiedere calore senza guadagnarlo con i fatti.
Il calore arriva in modo irregolare: ora vicino, ora per conto suo. Impari a cavartela. Ma la vicinanza ti serve quanto agli altri, solo con la porta aperta.
Senti tua madre senza parole e vuoi salvarla, rallegrarla, proteggerla. È un grande amore e un grande peso. La sua vita appartiene a lei, e la tua tenerezza conta anche senza salvataggi.`),
dad:lv(`
Per te l’appoggio è coraggio. Un padre, o chi ne ha preso il posto, insegna ad agire e a volte gareggia con te. Non devi più battere nessuno per avere rispetto.
Per te l’appoggio è affidabilità: casa, lavoro, parola mantenuta. Conta che di te sia contento. Controlla se questa è la tua strada o solo la più familiare.
Per te l’appoggio è intelligenza e conversazione. Vuoi che ti si parli alla pari. Se un padre c’era meno di quanto mancava, scrivi a lui o di lui: a te le parole curano.
Per te l’appoggio è la protezione della famiglia. Ti commuove quando una persona forte è tenera. Concediti anche tu una forza così: proteggere, ma non nasconderti.
Per te l’appoggio è orgoglio. Hai tanta voglia di sentire: «guardate che cosa sa fare!» Se quelle parole mancavano, dille tu a te: di motivi ne hai abbastanza.
Per te l’appoggio è saper fare: aggiustare, calcolare, spiegare. I complimenti sono rari, quindi li ricordi tutti. Essere utile non è l’unico motivo per amarti.
Per te l’appoggio è giustizia e buona educazione. Vuoi che si ascoltino tutte e due le parti. La tua opinione, anche scomoda, non distruggerà questo amore.
Per te l’appoggio è una forza che un po’ si teme. Tra voi può esserci una lotta per il diritto di decidere. Cresci quando smetti di dimostrare e cominci a scegliere.
Per te l’appoggio è saggezza e ampiezza. Vuoi che ti lascino andare e si fidino. Prendi da tuo padre il pensiero migliore, e con il resto discuti pure.
Per te l’appoggio è dovere e fermezza. Le pretese sono alte e la tenerezza si mostra di rado. Posa l’esame: l’hai superato da tempo.
Per te l’appoggio è il diritto di essere te. Un padre può essere eccentrico, ribelle o una figura lontana. Solo tu decidi che cosa prenderne, ed è la tua libertà.
L’appoggio è instabile: una persona buona, sognante o spesso assente. Il ritratto lo completi tu. Guarda quella reale, senza fiaba e senza rancore.`),
sib:lv(`
Giochi per vincere, litighi e fai pace in cinque minuti. La rivalità ti rende più forte. Con fratelli e sorelle ormai adulti scegli la stessa squadra, non la stessa pista.
Condividere ti pesa: ciò che è tuo deve restare tuo. Ma quando regali, lo fai davvero. Una lite per le cose spesso riguarda chi è più amato.
Prese in giro, una lingua segreta, battute comuni. Litigate a parole. Chiama la persona con cui ridevi così nell’infanzia: il legame vive a lungo.
Proteggi i più piccoli o aspetti che proteggano te. Ricordi le offese, ma in un guaio arrivi subito. Parla con calma della vecchia ferita: vuole uscire da tempo.
Inventi il gioco e partecipano tutti. Dividere le attenzioni è più difficile che dividere i giocattoli. Loda ad alta voce un fratello, una sorella o una persona amica, e tornerà da te.
Aiuti con i compiti, correggi gli altri e rispondi dell’ordine. Le faccende finiscono sulle tue spalle. Ora puoi non rispondere di tutti, anche se ne hai l’abitudine.
Metti pace tra tutti e bolli in silenzio. Vuoi parità fino all’ultima caramella. Di’ che cosa è ingiusto senza aspettare che qualcuno lo noti.
Con te c’è un’alleanza leale e una rivalità pericolosa. Ricordi chi ha svelato il segreto. Il perdono non cancella la memoria, ma libera spazio.
I giochi migliori sono fuori, lontano da casa. Trascini gli altri e ridi della paura. Un viaggio insieme vi avvicinerà più di una riunione di famiglia.
Gareggi in silenzio: chi ha fatto di più, su chi si può contare. Spesso dicono proprio a te: «tu che sei più responsabile». Dividete la cura dei genitori in parti uguali e in anticipo.
Le amicizie per te non sono meno famiglia dei parenti. Stai un po’ in disparte e sorprendi tutti. Anche una famiglia scelta è famiglia: non chiedere scusa per questo.
Cedi pur di non litigare e poi piangi nel cuscino. È facile ferirti. Impara a dire «questo è mio», anche per una sciocchezza.`),
table:lv(`
Porti movimento alla festa: giochi, gare, un’uscita improvvisa. Cinque ore a tavola ti annoiano. Prendi su di te un’idea vivace e la serata si ricorderà.
Per te la tavola è la cosa principale: ricette, tovaglia, il sapore giusto. Crei la sensazione che il tempo si sia fermato. Chiedi a qualcuno di cucinare con te, per non passare la serata in cucina.
Sei l’anima della conversazione: storie, brindisi, messaggi con chi non è potuto venire. Senza di te c’è più silenzio. Dai la parola anche a chi tace: ha le storie migliori.
Per te la festa sono fotografie, vecchie ricette e tutti insieme. Noti subito una sedia vuota. Ricordate chi non c’è più: sarà più caldo, non più triste.
Rendi la festa brillante: un vestito, candeline, regali pensati. Ci resti male se nessuno esclama. Chiedi una foto insieme e di’ che cosa ti farebbe piacere.
Ricordi chi ha un’allergia e chi parte quando. Tutto l’invisibile si regge su di te. Lascia un dettaglio imperfetto e siediti a tavola con tutti.
Fai in modo che tutti siano contenti e fai sedere lontano chi ha litigato. La bellezza della tavola è opera tua. Ma oggi non devi riconciliare tutti.
Preferisci una cerchia piccola e una conversazione vera a tarda sera. Le riunioni rumorose stancano. Vieni per poco e resta con chi conta.
Inviti vicini, amicizie e chi non ha con chi stare. Più siamo, meglio è. Provate una festa in un’altra città: diventerà la vostra storia.
Organizzi tutto in anticipo e rispetti l’ordine: da noi si fa così. Ti rilassi solo verso la fine. Dai a qualcuno una parte della lista e vieni come ospite alla tua festa.
Il copione solito ti annoia. Festa in pigiama, colazione al posto della cena, un regalo strano: è da te. Proponi una cosa insolita e il resto lascialo com’è sempre.
Crei l’atmosfera: musica, luce, gentilezza. Senti chi prova tristezza e ti siedi accanto. Esci per dieci minuti quando i sentimenti altrui sono troppi.`),
bound:lv(`
È difficile dire che ti serve una pausa, così resisti e poi esplodi. Il tuo confine è un breve «basta» proprio all’inizio. La famiglia lo sopporterà meglio di una tempesta.
Fanno più male soldi, casa e cose. Temi di restare senza appoggio e accetti le condizioni altrui. Un appoggio tuo, anche piccolo, ti dà voce.
Non ti ascoltano o ti interrompono, e taci. Il confine comincia da una frase semplice senza spiegazioni. «È una mia decisione» non ha bisogno di prove.
Porti i sentimenti di tutta la famiglia. Sembra che, se ti allontani, tutto crolli. Allontanati per una sera e vedrai: non è crollato.
Porti l’orgoglio della famiglia e non mostri che ti pesa. Ti ameranno anche senza il ruolo di chi vince sempre. Rinuncia a una cosa che fai solo per le apparenze.
Ti criticano, o ti critichi tu con la voce di un parente. Scopri di chi è quella voce. Rispondile: «grazie, da qui decido io».
Temi di offendere e vivi secondo gli orari degli altri. Nella giustizia ci sei anche tu. Di’ di no a qualcosa di piccolo una volta al mese, così il muscolo si rinforza.
In famiglia ci sono temi di cui non si parla, o un controllo vestito da cura. Ti pesa. Puoi non raccontare tutto e non custodire segreti altrui contro la tua volontà.
Ti dicono in che cosa credere e come vivere. Potresti discutere all’infinito. Vivi a modo tuo con calma: convince più di qualsiasi discorso.
Per te il dovere viene prima, anche quando nessuno lo chiede. Rispondi per persone adulte. Restituisci loro almeno una responsabilità.
Ti allontani per respirare e poi ti senti in colpa. La distanza non vuol dire che manchi l’amore. Di’ quante volte ti va bene chiamare e andare a trovarli, e rispettalo.
I tuoi confini sono sfocati: stai male con le malattie altrui e vivi i loro guai. Chiediti: «mi hanno chiesto aiuto?» Se no, resta semplicemente accanto.`),
kids:lv(`
Con i bambini inventi un gioco e ti diverti quanto loro. Insegni a provare e a non avere paura. A volte lascia vincere i più piccoli, e aspetta che ci arrivino da soli.
Dai ai bambini calma, buon cibo e la sensazione che tutto sia sicuro. Li vizi con generosità. Lascia spazio anche ai cambiamenti: i bambini crescono più in fretta delle abitudini.
Rispondi a tutti i «perché» e leggi con voci diverse. Con te imparare è divertente. Mantieni le promesse: i bambini le ricordano parola per parola.
Con te i bambini stanno come in un nido: al caldo, sazi, liberi di piangere. Li senti senza parole. La cosa più difficile per te è lasciarli andare, quindi comincia dal piccolo.
Credi nei bambini e ne parli con orgoglio ad alta voce. Accanto a te fioriscono. Mostra orgoglio anche quando non riescono: conta di più.
Insegni cose utili e noti ogni dettaglio. La cura è enorme, e anche l’ansia. Lascia che facciano storto, ma senza il tuo aiuto.
Insegni cortesia, bellezza e arte dell’accordo. Punire non ti piace. I bambini sono più tranquilli quando un adulto gentile ha un «no» fermo.
Vedi un bambino da parte a parte e lo difendi come nessuno. Parli con onestà di cose difficili. Lascia che abbia un piccolo segreto suo.
Chiami i bambini all’avventura e racconti il grande mondo. Con te credono che tutto sia possibile. Aggiungi un po’ di ordine: anche cena e sonno fanno parte dell’avventura.
Insegni a mantenere la parola e a finire le cose. I bambini ti rispettano e sentono un appoggio. Abbracciali più spesso senza motivo; i voti aspettano.
Parli con i bambini alla pari e ami le loro stranezze. Con te non devono fingere. Mostra anche tenerezza: anche nell’amicizia ci si abbraccia.
Inventi fiabe e curi con un bacio. I bambini sentono la tua bontà. Fai attenzione che le regole non cambino con l’umore.`),
nest:lv(`
Ti serve una casa in cui ci si muove e si fa rumore: un angolo per lo sport, un balcone, un’uscita verso l’aria. Un museo immobile non fa per te. Sposta oggi almeno una cosa.
Ti serve una casa con una poltrona morbida, una cucina piena e piante. Contano le cose al tatto non meno di come appaiono. Compra una bella coperta al posto di tre normali.
Ti serve una casa con libri, buon internet e posto per gli ospiti. Il silenzio ti piace solo per un po’. Metti un tavolino vicino alla finestra dove leggere e scrivere.
Ti serve una casa come un abbraccio: luce morbida, fotografie, profumo di cibo. Senza un nido tuo ti senti senza radici. Anche in un posto provvisorio metti in vista qualcosa di caro.
Ti serve una casa di cui parlare con orgoglio: una parete vivace, uno specchio, luce, un posto per le feste. Gli angoli grigi spengono l’umore. Rendi bella almeno una parete.
Ti serve una casa dove ogni cosa ha il suo posto. Nel disordine non riposi. Riordina uno scaffale, non tutta la casa, e vai a dormire in pace.
Ti serve una casa bella e in armonia: colori, fiori, musica. Una lite rovina qualsiasi parete. Accordatevi che la camera da letto resti un posto senza discussioni.
Ti serve una casa con una porta che si chiude. Lì ti togli l’armatura. Tieni un angolo dove nessuno entra senza chiedere.
Ti serve una casa con vista, una mappa alla parete e una valigia pronta. Anche nel comfort ti senti allo stretto. Porta una cosa da ogni viaggio e la casa diventerà il tuo atlante.
Ti serve una casa solida, semplice e tua. I muri degli altri ti danno tensione. Comincia da un tavolo robusto e dall’ordine nei documenti: tutto poggia lì.
Ti serve una casa diversa da tutte: una lampada strana, regole tue, amicizie fino a tardi. E di sicuro un posto per stare in solitudine. Rompi una regola d’arredamento: ti piacerà.
Ti serve una casa vicino all’acqua, o almeno con una vasca, musica e luce morbida. I suoni duri ti impediscono di recuperare. Crea un angolo senza schermi e senza notizie.`),
say:lv(`
«Mi dispiace quando scatto. Ti voglio bene.»
«Con te sto in pace. Grazie per questo.»
«Raccontami com’eri alla mia età.»
«Ricordo come ti prendevi cura di me.»
«Quello che fai mi riempie d’orgoglio.»
«Hai fatto bene tante cose.»
«Smettiamo di indovinare. Dico io chiaramente che cosa voglio.»
«Non ti racconto tutto, ma per me conti.»
«La distanza è tanta, ma ti porto con me.»
«A volte è difficile anche per me. Resta qui.»
«Vivo a modo mio, e il bene che ti voglio non cambia.»
«Non voglio più salvarti. Voglio solo volerti bene.»`),
rite:lv(`
Una volta a stagione fate insieme qualcosa che nessuno di voi ha mai provato.
Preparate una ricetta di famiglia nella stessa domenica di ogni mese.
Una chat comune dove ogni sera ognuno scrive una cosa bella.
Un album da sfogliare e completare una volta all’anno.
Un giorno in cui si festeggia uno di voi senza motivo.
Una lettera a voi stessi a Capodanno: che cosa è riuscito e di che cosa ringraziate.
Una sera con una bella tavola e senza telefoni.
Una conversazione onesta in due una volta al mese, senza un tema fissato.
Un viaggio dove vivevano i nonni.
Piantate un albero o fate una cosa che durerà più di voi.
Una festa che nessun altro ha, con regole vostre.
Una serata con la musica della tua infanzia e di quella dei tuoi genitori.`)};
MOOND.it = {h:'Luna del giorno', tap:'Tocca la Luna, ha qualcosa da dirti', you:'Come risuona in te questa giornata', why:(a,b)=>`Oggi la Luna è ${a}, e alla tua nascita era ${b}.`, task:'Un piccolo compito', done:'Fatto', undo:'Annulla', ok:'Fatto, la Luna se ne ricorderà. Domani qui ci sarà una scena nuova.', later:'Il compito si apre in quel giorno.', week:n=>`Fatti negli ultimi sette giorni: ${n}`, weekp:'Ogni giorno un compito nuovo. Si può saltare, non si perde niente.', was:'fatto', need:'Inserisci la data di nascita e la Luna parlerà proprio a te.',
s:`Tè con la Luna|Oggi è meglio andare piano. Metà della fretta ce la inventiamo, e una tazza di tè lo mostra subito.|«Cinque minuti di silenzio sono anche lavoro»|Bevi un tè o un caffè senza telefono.|Fai una cosa due volte più piano del solito.|Siediti cinque minuti alla finestra e non decidere niente.
Sotto l’ombrello|I sentimenti sono come la pioggia: arrivano e passano. Non vanno riparati, basta aspettare sotto un ombrello.|«Bagnato non vuol dire brutto»|Di’ in una parola che cosa senti e scrivila.|Racconta a qualcuno con onestà come stai.|Rimanda a domani una decisione presa a caldo.
Libro notturno|Buona giornata per la curiosità. Un pensiero nuovo cambia più di dieci vecchie ansie.|«Prima leggo, poi mi preoccupo»|Leggi cinque pagine di un libro qualsiasi.|Scopri una cosa che vuoi chiedere da tempo.|Scrivi una frase che adesso ti somiglia.
La lettera|Qualcuno ti pensa e aspetta a sua volta che tu scriva. Oggi le parole arrivano più facilmente.|«Scrivi finché ne hai voglia»|Scrivi a una persona a cui pensi spesso.|Di’ grazie per qualcosa che di solito dai per scontato.|Rispondi al messaggio che rimandi sempre.
Il germoglio|Ciò che cresce, all’inizio quasi non si vede. Non dissotterrare il seme per controllare.|«Annaffia e aspetta»|Fai un passo verso un obiettivo, per dieci minuti.|Annaffia una pianta o comprati un ramo fresco.|Scrivi che cosa ti è riuscito nell’ultimo mese.
Musica|Il corpo capisce prima della testa. Una canzone giusta cambia la serata.|«Più forte, i vicini capiranno»|Metti una canzone che ami da sempre.|Balla in casa su una canzone.|Manda a qualcuno una canzone senza spiegazioni.
La barca|Non sempre bisogna remare. A volte basta alzare la testa e vedere dove porta l’acqua.|«Galleggio, non affondo»|Lascia andare una cosa che non controlli.|Fai una passeggiata senza percorso.|Bevi dell’acqua e sciacquati il viso con acqua fresca.
La candela|Una giornata per ciò che è silenzioso e importante. Abbassa luce e rumore e sentirai che cosa vuoi.|«Meno luce, più chiarezza»|Passa mezz’ora la sera senza schermi.|Scrivi un desiderio che non dirai a nessuno.|Accendi una candela o abbassa la lampada e respira con calma.
Lo specchio|Guardi te con più severità degli altri. Prova con gli occhi di chi ti ama.|«Mi piace quello che vedo»|Di’ a te una cosa buona davanti allo specchio.|Metti qualcosa in cui stai bene.|Scrivi tre tue qualità su cui puoi contare.
La scopa|Il superfluo in una stanza occupa posto anche nella testa. Un po’ di ordine porta un grande sollievo.|«Butto via senza processo»|Riordina uno scaffale o una borsa.|Cancella venti foto che non servono.|Dai via una cosa che non ti serve più.
La scala verso una stella|Un grande desiderio fa paura finché non ha un primo passo. Oggi ti serve solo quello.|«Un gradino vale»|Dividi un grande obiettivo in tre passi.|Fai adesso il più piccolo dei passi.|Racconta il tuo sogno a chi non riderà.
Bagno di schiuma|Le forze tornano attraverso il corpo. Prenderti cura di te non è un premio per il lavoro, è la sua condizione.|«Oggi faccio le bolle»|Fai un bagno caldo o una lunga doccia.|Vai a letto mezz’ora prima.|Massaggiati spalle e collo per tre minuti.
Il palloncino|Da lontano un problema sembra più piccolo. Sollevati e guarda che cosa c’è intorno.|«Dall’alto è tutto più bello»|Immagina che cosa ne dirai tra un anno e scrivilo.|Prendi un’altra strada.|Chiedi consiglio a chi la pensa diversamente.
Il regalo|Dare è un piacere quando non è un dovere. Una piccola generosità torna da dove non te l’aspetti.|«Il fiocco è obbligatorio»|Fai a qualcuno un piccolo regalo senza motivo.|Regalati qualcosa che costa meno di un caffè.|Loda una persona che riceve di rado complimenti.
La macchina fotografica|La bellezza è vicina, ma va messa a fuoco. Oggi vai a caccia di cose belle.|«Così, perfetto, non muoverti»|Fotografa un dettaglio bello.|Trova per strada qualcosa del tuo colore preferito.|Guarda una vecchia foto e ricorda quel giorno.
La pentola|La cura comincia da un cibo caldo. Un cuore affamato litiga, uno sazio trova l’accordo.|«Prima la minestra, poi il dramma»|Preparati qualcosa di caldo e buono.|Mangia a tavola, senza schermi.|Ricorda un piatto dell’infanzia e trova la ricetta.
Festa della Luna piena|Tutto è illuminato, anche i sentimenti. Gioisci di ciò che è cresciuto e oggi non pretendere altro da te.|«Oggi brillo tutta»|Scrivi tre cose per cui ringrazi questo mese.|Esci la sera e trova la Luna in cielo.|Festeggia una tua vittoria, anche piccola.
La Luna dorme|La Luna non si vede, sta riposando. È ora di esprimere piano un desiderio e non dimostrare niente.|«Ssh, i desideri a bassa voce»|Scrivi un desiderio per questo mese.|Scegli che cosa non porterai più con te.|Finisci la giornata prima del solito.`,
y:`I sentimenti sono più forti del solito e ti senti meglio dentro. Buon momento per ricominciare.
C’è voglia di qualcosa di solido. Occupati di ciò che ti sostiene: cibo, soldi, casa.
I pensieri corrono e c’è voglia di parlare. Chiama una persona con cui stai bene.
La giornata può toccarti più a fondo. Non avere fretta di rispondere e tieniti al caldo.
È facile gioire e piacere. Mostra ciò che ti è caro.
Vedi tutti i dettagli insieme. Sistemane uno, il resto può aspettare.
I sentimenti degli altri sembrano tuoi. Chiedi in modo diretto invece di indovinare.
Tutto sembra più serio di quanto è. Datti tempo fino al mattino.
Dentro c’è spazio e voglia di andare più lontano. Fidati di quel desiderio.
Hai voglia di mettere via i sentimenti e lavorare. Il lavoro andrà bene, ma di’ una parola calda a chi ami.
C’è voglia di stare con chi ti accetta come sei. Chiama le tue amicizie o concediti qualche stranezza.
Le forze sono meno ma l’intuito è più fine. Riposa e ascolta la prima impressione.`};
MD_Z.it = {q:'Dove hai passato l’ultimo compleanno?', p:'Scegli la città in cui eri quando è cominciato il tuo anno personale; l’ora è scritta sotto le date. Da questo dipende in quali aree succede tutto.', home:'Nella città di nascita', edit:'Cambia città', now:c=>`L’anno è calcolato per: ${c}`, def:c=>`Per ora è calcolato per la città di nascita: ${c}`};
TODAY.it = {nav:'Oggi', h:'Oggi', lit:n=>`illuminata al ${n}%`, moonIn:(s,t)=>`La Luna è ${s}${t ? ` fino alle ${t}` : ''}`, then:(s,t)=>`Dalle ${t} la Luna è ${s}`, prev:'Un giorno indietro', next:'Un giorno avanti', back:'Torna a oggi',
 ph:lines(`Luna nuova|La Luna non si vede. Un tempo silenzioso per cominciare qualcosa e scegliere dove andare.
Falce crescente|Appare una falce sottile. Fai i primi piccoli passi.
Primo quarto|Si vede metà della Luna. È ora di decidere e agire, anche se ci sono ostacoli.
Luna crescente|La Luna è quasi piena. Porta avanti e migliora ciò che hai cominciato.
Luna piena|La Luna si vede tutta. I sentimenti sono più vivi e molto diventa chiaro. Non discutere quando c’è stanchezza.
Luna calante|La luce diminuisce. Condividi, ringrazia, salda i debiti.
Ultimo quarto|Si vede di nuovo metà. Bene per lasciare il superfluo e mettere ordine.
Falce calante|La Luna è quasi sparita. Riposa e non forzare niente.`),
 sg:lines(`Le persone sono veloci e dirette e vogliono tutto subito.|cominciare, telefonare, muoversi|lunghe trattative
C’è voglia di calma, buon cibo e comodità.|acquisti, soldi, cura del corpo|cambiamenti bruschi
Tante conversazioni, notizie e piccole cose.|incontri, scrivere, studiare|lavoro che chiede silenzio
I sentimenti sono in superficie, la casa chiama.|famiglia, casa, una conversazione sincera|discussioni con chi ami
C’è voglia di gioia, attenzioni e festa.|un appuntamento, creatività, divertimento|critiche e relazioni
Saltano agli occhi dettagli e disordine.|pulizie, salute, liste di cose da fare|sogni senza un piano
C’è voglia di accordo e bellezza.|un appuntamento, un accordo, l’aspetto|decidere per conto tuo
I sentimenti sono profondi, tutto si prende sul serio.|una conversazione importante, lasciare il superfluo|battute su temi dolorosi
C’è voglia di spazio, movimento e senso.|un viaggio, studio, grandi progetti|scartoffie noiose
Le persone sono raccolte e riservate.|lavoro, obiettivi, impegni|aspettare parole tenere
C’è voglia di libertà e novità.|amicizie, idee insolite, tecnologia|limiti rigidi
La percezione è fine, l’energia è meno del solito.|riposo, musica, aiutare qualcuno|firme importanti`),
 good:'Va bene per', later:'Meglio rimandare', me:'Come questa giornata tocca te', area:'Tema del giorno', areap:h=>`La Luna sta passando nella tua area «${h}». Attenzione e umore gireranno intorno a questo.`, acts:'Ora per ora', actsp:'La Luna tocca uno alla volta i punti della tua carta. Gli orari sono approssimativi e valgono un paio d’ore prima e dopo.', none:'Oggi non ci sono contatti esatti. Una giornata regolare, segui il tuo piano.', need:'Inserisci la data di nascita e qui vedrai come la giornata tocca proprio te.', nohour:'Senza l’ora di nascita l’area del giorno non si può calcolare.',
 a:{sun:['Più forza e sicurezza. Mostra che cosa sai fare.','I desideri discutono con l’umore. Non pretendere troppo da te.'],moon:['Dentro c’è calma, con chi ami è facile.','L’umore salta. Prima mangia e riposa, poi decidi.'],mercury:['Le parole vengono da sole. Scrivi e telefona.','È facile fraintendersi. Chiedi di nuovo prima di rispondere.'],venus:['Ore piacevoli per amore e bellezza.','Vuoi più attenzioni di quante ne ricevi. Dillo in modo diretto.'],mars:['Un’ondata di energia. Affronta qualcosa di difficile.','È facile accendersi. Espira e muoviti.'],jupiter:['Fortuna e generosità. Chiedi e proponi.','Viene voglia di promettere troppo. Controlla le forze.'],saturn:['Riesce bene il lavoro serio.','Può esserci tristezza o peso. Passa in poche ore.'],asc:['Attiri le persone, è facile conoscere qualcuno.','Le parole altrui pungono di più. Non prendere tutto sul personale.']},
 cal:'Calendario lunare', calp:'Tocca un giorno e la pagina lo mostrerà.', pm:'Mese precedente', nm:'Mese successivo', nw:'Luna nuova', fl:'Luna piena', nwp:h=>`Comincia qualcosa di nuovo in: ${h}.`, flp:h=>`Fai un bilancio in: ${h}.`,
 merc:'Mercurio', on:(a,b)=>`Adesso è retrogrado: dal ${a} al ${b}. Ricontrolla messaggi, biglietti e contratti, finisci le cose vecchie. Pensa due volte a grandi acquisti e firme.`, off:(a,b)=>`Adesso va in avanti, conversazioni e documenti procedono al ritmo solito. Il prossimo periodo retrogrado: dal ${a} al ${b}.`, mercp:'Retrogrado vuol dire che dalla Terra il pianeta sembra andare all’indietro. In realtà non torna indietro. Secondo la tradizione in questo tempo ci sono più malintesi e ritardi.',
 more:'I grandi temi dell’anno', card:'Carta dei Tarocchi per oggi', ai:'Che cosa conta per me oggi?', honest:'Fase e posizione della Luna sono calcolate con l’astronomia. I consigli vengono dalla tradizione astrologica.', q:'A che cosa faccio attenzione oggi?|È una buona giornata per una conversazione importante?|Come passo al meglio questa serata?'};
PACKS.it.U.nav.today = TODAY.it.nav;
SOLAR.it = {nav:'Rivoluzione solare', h:'La tua rivoluzione solare', p:'La rivoluzione solare è la carta del tuo anno personale. È calcolata per il minuto in cui il Sole torna dov’era alla tua nascita, e vale fino al prossimo compleanno.',
at:(d,c)=>`Il Sole è tornato il ${d}, ${c}`, about:'Il momento esatto non si conosce: senza l’ora di nascita può spostarsi di mezza giornata.', left:n=>`Giorni alla prossima rivoluzione solare: ${n}`, future:'La rivoluzione solare compare dopo la nascita: questa data deve ancora arrivare.', age:'anni compiuti all’inizio di quest’anno personale',
city:'Dove passi il compleanno', cityp:'Le case di questa carta dipendono dalla città. Ora è usata la città di nascita; se l’ultimo compleanno l’hai passato altrove, scegline un’altra.', cityon:c=>`La carta è calcolata per: ${c}`, reset:'Torna alla città di nascita', none:'Città non trovata.', wait:'Cerco la città…',
main:'La cosa principale di quest’anno', mood:'L’umore dell’anno', theme:'Il tema principale', heart:'Sentimenti e casa', arena:(h,t)=>`L’Ascendente dell’anno cade nella tua casa natale ${h}. Quindi l’anno tocca più di tutto questo tema: ${t}.`, rul:(p,h,t)=>`Governatore dell’anno: ${p}. Sta nella casa ${h}, quindi la chiave di molte cose è: ${t}.`,
where:'Che cosa succede in ogni area', luck:'Dove è più facile e c’è fortuna', love:'Che cosa porta gioia', rel:'Amore e relazioni strette', relp:(t,l)=>`Quest’anno le relazioni sono legate al tema: ${t}.${l ? ` Nella casa della coppia: ${l}, quindi qui succede più del solito.` : ''}`, effort:'Dove serve impegno', drive:'Dove va l’energia', turn:'Dove è possibile un cambiamento', turnp:{uranus:'Urano sta su un angolo della carta: l’anno ama le svolte improvvise. Non pianificare tutto troppo stretto.', neptune:'Nettuno sta su un angolo della carta: tanti sogni e poca chiarezza. Scrivi gli accordi importanti.', pluto:'Plutone sta su un angolo della carta: qualcosa di superato se ne va e fa posto a una decisione forte.'},
busy:'I temi più intensi', busyp:(n,l)=>`pianeti: ${n} (${l})`, months:'Il tuo anno mese per mese', monthsp:'In un anno il Sole attraversa tutte e dodici le case di questa carta. Qui si vede quando ogni tema passa in primo piano.', now:'adesso',
notime:'Senza l’ora di nascita le case non si possono calcolare, quindi si vede solo l’umore della Luna. Aggiungi l’ora per aprire i temi dell’anno e il piano mese per mese.', note:'La rivoluzione solare mostra temi e umore dell’anno, non eventi già pronti.', ai:'Leggi più a fondo il mio anno', sun:'Sole', q:'Su che cosa posso contare quest’anno?|Quale mese è migliore per una decisione importante?|Che cosa è meglio rimandare quest’anno?',
asc:lines(`
Un anno di inizi. Hai voglia di agire, discutere, fare il primo passo. Bene per avviare qualcosa di nuovo, male per le lunghe attese.
Un anno per consolidare. Contano soldi, corpo e un ritmo tranquillo. Ciò che fai senza fretta durerà.
Un anno di conversazioni e movimento. Tante persone, spostamenti, studio. Attenzione a non disperdere l’attenzione.
Un anno di casa e sentimenti. Ti attirano i tuoi, le radici e il calore. Prenditi cura di te e non accumulare offese.
Un anno in cui ti si vede. Bene per mostrarti, creare, festeggiare. Puoi anche chiedere riconoscimento.
Un anno di ordine. Competenze, abitudini sane e compiti chiari danno più dei piani altisonanti.
Un anno di relazioni. Molto si decide in due e di comune accordo. Impara a dire subito che cosa vuoi.
Un anno profondo. Il superficiale se ne va, l’importante diventa più onesto. Datti tempo e trova qualcuno di cui fidarti.
Un anno di strada e senso. Viaggi, studio, idee nuove. Prometti un po’ meno di quanto vorresti.
Un anno di obiettivi seri. C’è più responsabilità, e il risultato si vede. Metti il riposo nel piano.
Un anno di libertà. Nuove amicizie, decisioni insolite, voglia di vivere a modo tuo. Avvisa chi ami dei cambiamenti.
Un anno di silenzio e intuito. Meno lotta, più creatività e riposo. I confini servono più che mai.`).map(x => x[0]),
moon:lines(`
I sentimenti sono caldi e veloci. La rabbia è meglio farla uscire con il movimento.
Ti calmano casa, cibo e natura. Ti serve stabilità.
L’umore cambia spesso, e parlare aiuta.
Forte sensibilità e attrazione per la famiglia. Puoi chiedere cure.
Hai voglia di calore, attenzioni e festa.
L’ansia se ne va quando ci sono ordine e regolarità.
Contano armonia e bellezza. Non dire di sì solo per stare in pace.
I sentimenti sono profondi, le mezze misure non bastano. Non accumulare in silenzio.
Il cuore ha bisogno di spazio: strada, studio, speranza.
Le emozioni sono sotto controllo, ma la stanchezza si accumula. Parlane.
Ti servono più aria, amicizie e libertà.
Sensibilità accentuata. Curano sonno e silenzio.`).map(x => x[0]),
hs:lines(`
Cambi tu: immagine, carattere, direzione|Prendi tutto sul personale e con forza|Ti si nota facilmente, e le porte si aprono prima|Più responsabilità per te e meno scuse|Tanta forza personale, l’importante è non correre|Avvia qualcosa di tuo e mostrati.
Soldi, cose e senso del tuo valore|La calma dipende da riserve e stabilità|Puoi rafforzare le entrate e comprare con gioia ciò che serve|Il budget chiede ordine e insegna ad apprezzare ciò che hai|Guadagni attivi e la tentazione di spendere in fretta|Sistema soldi e acquisti.
Studio, comunicazione, documenti, viaggi brevi|Ti serve qualcuno con cui parlare, altrimenti i pensieri fanno rumore|Vanno bene corsi, testi, trattative e contatti nuovi|Studio e accordi chiedono pazienza|Lingua tagliente e decisioni veloci|Scrivi, chiama, studia, sistema i documenti.
Casa, famiglia, trasloco o lavori, radici|L’anima chiede calore e i tuoi|La casa dà gioia, la famiglia sostiene|Le questioni di famiglia chiedono maturità e pazienza|L’energia va nella casa, sono possibili discussioni in famiglia|Occupati della casa e stai con i tuoi.
Gioia, creatività, innamoramento, figli|Hai voglia di giocare, amare e creare|Buon tempo per creatività, feste e amore|La gioia va messa in agenda, da sola non arriva|Passione, gioco, voglia di vincere|Riposa con piacere e crea.
Orari, lavoro, abitudini, cura del corpo|L’umore si vede subito in come stai|Il lavoro va bene, le buone abitudini attecchiscono|Il carico cresce, e senza regolarità sarà pesante|Slancio nel lavoro, attenzione al sovraccarico|Metti ordine in compiti e orari.
Relazioni, coppia, contratti|Hai molto bisogno di una persona vicina|È più facile incontrarsi, fare pace e accordarsi|Le relazioni vengono messe alla prova|Scintille nella comunicazione, impara a discutere con onestà|Incontrate, discutete e trovate un accordo.
Vicinanza, soldi condivisi, cambiamenti interiori|I sentimenti vanno a fondo, il vecchio riaffiora e lascia andare|Il sostegno può arrivare da altri e dalle risorse comuni|Bisogna sistemare debiti, fiducia e paure|Desideri forti, evita la lotta per il controllo|Chiudi le vecchie questioni, prima di tutto quelle di soldi.
Viaggi, studio, un’altra cultura, senso|Il cuore chiede strada e idee nuove|Vanno bene viaggi, studio e contatti con l’estero|Il sapere costa fatica e resta con te|Hai voglia di partire e di difendere le tue idee|Vai, impara, guarda più lontano.
Carriera, obiettivo, reputazione|Lavoro e riconoscimento pesano molto sull’umore|Possono notarti e proporti di più|Grande responsabilità, un risultato meritato|Slancio verso l’obiettivo, prudenza nelle discussioni con chi dirige|Fai ciò che conta per la carriera e mostra i risultati.
Amicizie, comunità, progetti per il futuro|Ti scalda la tua cerchia|L’aiuto arriva da amicizie e progetti comuni|Il giro diventa più stretto e più sicuro|Energia nella squadra, sono possibili discussioni con le amicizie|Vedi le tue amicizie e fai progetti.
Riposo, chiusure, lavoro interiore|Ti servono silenzio e tempo senza gente|Un sostegno invisibile, fortuna nella solitudine e nella creatività|Il vecchio chiede di essere chiuso, non portare tutto per conto tuo|Le forze è meglio spenderle in silenzio, senza disperderle|Riposa, finisci ciò che hai iniziato e preparati al nuovo.`)};
PACKS.it.U.nav.solar = SOLAR.it.nav;
KARMA.it = {nav:'Karma',h:'Karma e vita passata',p:'L’astrologia legge l’esperienza passata dal Nodo Sud: ciò che l’anima sembra sapere già e in cui ricade per abitudine. Il Nodo Nord mostra dove crescere.',
 past:'Chi potevi essere',gift:'Che cosa hai portato con te',habit:'La vecchia abitudine',where:'Dove si ripete',to:'Dove crescere adesso',lesson:'La lezione principale',retro:'Questioni in sospeso',retroP:'Nella tradizione un pianeta retrogrado è un tema già vissuto a cui si torna per finirlo.',noretro:'Non hai pianeti retrogradi: poche vecchie code, i temi si aprono su una pagina pulita.',twelve:'La stanza segreta',twelveP:'La dodicesima casa custodisce ciò che resta nascosto anche a te.',no12:'La dodicesima casa è vuota: c’è poco peso nascosto.',shadow:'Ombra',
 work:'Su che cosa lavorare',workP:'Sono le aree con più tensione nella carta. Non è un difetto, è il posto dove l’impegno si vede di più.',how:'Come si sente',tips:'Che cosa aiuta',why:'Perché è nella tua carta',calmT:'Nella carta non c’è un’area di forte tensione. Ecco un tema che vale la pena tenere in forma.',x:['moto retrogrado','un segno debole per il pianeta','dodicesima casa'],
 week:'Pratica della settimana',weekP:'Scegli un tema, fai un piccolo compito e segna i giorni.',note:'Che cosa ho notato',notePh:'Qualche parola per te',old:'Settimane passate',days:n=>`Giorni segnati: ${n} su 7`,saved:'Le note restano solo in questo browser.',ai:'Leggi il mio karma',
 care:'Una vita passata non si può verificare: è un’immagine che aiuta a pensare a te. I consigli qui sono quelli di ogni giorno. Se da tempo è difficile parlare, dormire, mangiare o gestire i sentimenti, può aiutare uno specialista: logopedia, psicologia o medicina.',
 south:kRows(`
Una persona guerriera, pioniera, che decideva da sola|Coraggio e reazioni rapide|Agire per conto tuo e non chiedere aiuto
Una persona della terra, del mestiere, custode di beni|Pazienza e senso del valore delle cose|Tenerti a ciò che conosci anche quando ti tira a fondo
Una persona che scriveva, commerciava, faceva da tramite, imparava|Lingua sciolta e curiosità|Raccogliere opinioni invece di decidere
Una persona custode della casa, sostegno della famiglia|Cura e memoria del cuore|Nasconderti nella famiglia e nel passato, vivere i sentimenti altrui
Una persona di scena, al comando, amata dalla folla|Fascino e generosità|Aspettare gli applausi e offenderti se non arrivano
Una persona che curava, serviva, aiutava, creava con le mani|Precisione e dono di mettere ordine|Criticarti e lavorare invece di vivere
Una persona di coppia, di diplomazia, di giustizia, accanto a qualcuno|Tatto e senso del bello|Compiacere e perderti nella coppia
Una persona che guariva, consigliava in segreto, aveva vissuto perdite|Forza nelle crisi e fiuto per la verità|Tenere tutto sotto controllo e aspettare il colpo
Una persona in cammino, che insegnava e predicava|Fede e sguardo ampio|Fare prediche, e fuggire quando arriva la noia
Una persona di governo, di autorità, di dovere|Resistenza e responsabilità|Nasconderti dai sentimenti dietro il lavoro
Una persona ribelle, di scienza, di una cerchia segreta|Mente libera e idee fresche|Tenere le distanze, con tutti e con nessuno
Una persona di preghiera, di cura, d’arte, di solitudine|Compassione e immaginazione|Scioglierti negli altri e fuggire nei sogni`),
 house:kRows(`
Nel modo in cui ti metti al primo posto e decidi tutto per conto tuo.
Nei soldi e nelle cose: fa paura lasciare ciò che hai raccolto.
Nelle parole e nelle discussioni, nei legami con fratelli, sorelle e vicini.
In famiglia: torni nel ruolo di chi è piccolo o di chi si prende cura.
Nell’amore e nella creatività: vuoi stare al centro.
Nel lavoro e nella salute: ti carichi troppo.
Nelle relazioni: l’abitudine di vivere attraverso chi ti sta accanto.
Nei soldi altrui, nei segreti e nelle passioni forti.
Negli studi e nelle convinzioni: la risposta sembra già trovata.
Nella carriera e nella posizione: ti misuri con i risultati.
Tra le amicizie: ti sciogli nel gruppo.
Nella solitudine: l’abitudine di nasconderti quando è difficile.`).map(x=>x[0]),
 rx:kMap(`
mercury|Un tempo bisognava tacere, o le parole si sono rivoltate contro di te. Ora impari a dire ciò che è tuo.
venus|Una storia d’amore non finita. Impari a scegliere persone che portano pace e a darti valore senza prove.
mars|La forza un tempo ha causato dolore. Impari ad arrabbiarti apertamente e ad agire senza colpa.
jupiter|La fede è stata imposta o persa. Cerchi un senso tuo, non uno già pronto.
saturn|Un dovere troppo pesante. Impari la disciplina senza punirti.
uranus|La libertà è costata cara. Impari a essere te senza fuggire.
neptune|Un inganno o una fede cieca. Impari a sognare a occhi aperti.
pluto|Il tema del potere e della perdita. Impari a lasciare il controllo.`),
 xii:kMap(`
sun|L’abitudine di nascondere la tua luce e aiutare da dietro le quinte.
moon|I sentimenti altrui sembrano tuoi; le lacrime arrivano senza motivo.
mercury|Pensieri profondi che ci mettono tempo a uscire. Aiutano scrittura e silenzio.
venus|Sentimenti segreti, amore attraverso il sacrificio. Impari a ricevere oltre che a dare.
mars|La rabbia va verso l’interno. Le serve uno sfogo sicuro: sport, movimento, una parola diretta.
jupiter|Una protezione invisibile: l’aiuto arriva all’ultimo momento.
saturn|Una vecchia paura e una colpa senza causa. Si sciolgono quando le dici ad alta voce.
uranus|Intuizioni improvvise e inquietudine prima dei cambiamenti.
neptune|Intuito forte e sogni, ma servono confini.
pluto|Una forza profonda e nascosta. Si vede nelle crisi.
chiron|Una ferita di cui non si parla. Da lì cresce il dono di curare gli altri.
lilith|Desideri proibiti a cui ci si vergogna perfino di pensare.`),
 zone:kMap(`
mercury|Pensieri e parola|Il pensiero c’è, ma le parole non si mettono insieme. Salti da una cosa all’altra, taci o capisci solo dopo che cosa volevi dire.|Prima di una conversazione importante scrivi tre punti e tienili davanti agli occhi.|Comincia dalla conclusione, poi spiega: «voglio questo. Perché…».|Parla più piano di quanto ti sembri necessario, e fai una pausa invece di dire «ehm».|Puoi dire: «dammi un minuto per raccogliere il pensiero». È normale.|Ogni giorno racconta ad alta voce, in un minuto, qualcosa che hai letto o visto.|Registra un messaggio vocale per te, ascoltalo e di’ la stessa cosa nella metà del tempo.|Ogni mattina scrivi a mano mezza pagina di pensieri, senza correggere.
moon|Sentimenti|Arriva un’onda, ed è difficile dire che cosa è successo. Poi viene vergogna per la reazione, o stanchezza.|Dai un nome al sentimento con una parola e un voto da 1 a 10.|Prima il corpo: acqua, cibo, sonno, un lungo respiro fuori. Poi la conversazione.|Non decidere cose importanti nel momento più forte, lascia tutto al mattino.|Di’ in modo diretto a chi ami: «ho solo bisogno che resti qui con me».|Ogni sera scrivi un sentimento della giornata e che cosa l’ha causato.|Ogni giorno fai una cosa solo per la tua tranquillità, 10 minuti.|Una volta al giorno chiediti «che cosa voglio adesso?» e rispondi con onestà.
venus|Amore e valore di sé|Ti accontenti di poco, aspetti che ti amino per l’impegno o ti attirano persone irraggiungibili.|Prima di un «sì» prenditi una pausa fino a domani.|Fai una lista: che cosa deve esserci in una relazione e che cosa non accetti più.|Guarda che cosa fanno le persone, non che cosa promettono.|Accetta un complimento con un semplice «grazie».|Ogni giorno scrivi una cosa bella di te, che non sia l’aspetto né l’utilità.|Ogni giorno di’ un piccolo «no» o «così non mi va bene».|Ogni giorno regalati un piccolo piacere senza motivo.
mars|Rabbia e azione|Sopporti e poi esplodi. Oppure parti di scatto e molli.|Parla al primo piccolo segno di fastidio.|La formula: «quando fai così, mi arrabbio. Mi serve invece questo: …».|Scarica la tensione con il corpo: camminata veloce, danza, sport.|Dividi il lavoro fino a un passo di dieci minuti.|Ogni giorno muoviti per 15 minuti fino ad avere il fiato corto.|Ogni giorno finisci una piccola cosa.|Ogni giorno di’ con calma e in modo diretto una cosa che non ti piace.
sun|Fiducia in te|Sembra che il diritto di farti vedere vada meritato. Ti confronti e ti spegni davanti alle critiche.|Tieni una lista di ciò che hai fatto, non solo dei piani.|Mostra il lavoro quando è pronto all’80 per cento.|Dividi le critiche in due: ciò che è utile e ciò che è solo l’umore di qualcuno.|Chiedi ciò che vuoi senza scusarti prima.|Ogni sera scrivi tre cose che ti sono riuscite.|Ogni giorno mostrati una volta: parla, condividi, proponi.|Ogni giorno dedica 20 minuti a qualcosa che ami e che agli altri non serve.
saturn|Paura e pressione|Il giudice interiore dice che è poco e che è tardi. Rimandi per paura che non venga perfetto.|Stabilisci un minimo che riesci a fare anche in una brutta giornata.|Chiediti: «lo direi a una persona amica?» Se no, dillo in un altro modo.|Metti il riposo in calendario come il lavoro.|Chiedi aiuto prima che diventi insopportabile.|Ogni giorno dedica 10 minuti a ciò che rimandi, e fermati al timer.|Ogni giorno nota una frase del giudice interiore e rispondile con calma.|Ogni giorno riposa mezz’ora senza telefono e senza colpa.`)};
PACKS.it.U.nav.karma = KARMA.it.nav;
SYN.it = {nav:'Insieme', h:'Insieme', p:'Scegli due persone. Le carte mostrano che cosa vi attira, dove nasce l’attrito e come parlarvi.', one:'Prima persona', two:'Seconda persona', add:'Aggiungi una persona', need:'Bisogna essere in due', needp:'Aggiungi un’altra persona con la data di nascita e qui apparirà la vostra compatibilità.',
 love:'Coppia', kin:'Amicizia o famiglia', minor:'Una delle due persone non ha 18 anni, quindi la sezione mostra amicizia e parentela, senza romanticismo.', scales:['Attrazione','Vicinanza emotiva','Conversazione','Solidità','Attrito'], than:n=>`più forte che ${/^(8|1$|11$)/.test(n) ? 'nell’' : 'nel '}${n}% delle coppie casuali`, sc:'Le scale vi confrontano con migliaia di coppie casuali. Non danno un voto alla relazione: anche le coppie felici possono avere molto attrito, e decidono i fatti.',
 good:'Che cosa vi unisce', bad:'Dov’è l’attrito', none:'Qui ci sono pochi legami esatti di questo tipo.', tips:'Come parlarvi', man:n=>`Istruzioni: ${n}`, calm:'Che cosa aiuta a calmarsi', talk:'Come parlare', fight:'Come va una lite', warm:'Come si sente l’amore', notime:'Senza l’ora di nascita la Luna può spostarsi fino a 7° e manca l’Ascendente, quindi leggi il risultato con più elasticità.', ai:'Leggi più a fondo noi due', wheel:'Pianeti crema: {a}. Pianeti rosa: {b}.', p1:'Prima persona', p2:'Seconda persona',
 txt: synMap(`
sun-sun|Vi riconoscete facilmente l’uno nell’altro e volete cose simili.|Due soli in una stanza: ognuno ha il suo modo di comandare.
sun-moon|{a} dà la direzione, {b} dà il calore. Uno dei legami più stretti che ci siano.|{a} va verso l’obiettivo, mentre {b} aspetta attenzione per i sentimenti.
sun-mercury|{b} trova le parole per ciò di cui vive {a}.|{b} spiega e corregge, e {a} sente una critica.
sun-venus|{b} ammira sinceramente com’è {a}.|La simpatia c’è, ma gusti e abitudini discutono.
sun-mars|{b} accende e spinge, e {a} agisce con più coraggio.|La gara scatta per poco: {b} preme, {a} non cede.
sun-jupiter|{b} crede in ciò che fa {a}, e da lì cresce tutto.|Insieme è facile promettere più di quanto si può.
sun-saturn|{b} dà appoggio e ordine, {a} ci porta vita.|{a} si sente sotto esame, {b} sente il peso della responsabilità.
sun-uranus|{b} risveglia il coraggio di essere se stessi.|{b} c’è e poi sparisce, e {a} perde l’appoggio.
sun-neptune|{b} sente con finezza che cosa sogna {a}.|Uno di voi vede un’immagine, non una persona.
sun-pluto|{b} vede la profondità e aiuta a cambiare.|Lotta per l’influenza: {b} vuole sapere tutto, {a} si difende.
moon-moon|Gli umori combaciano senza parole, la vita quotidiana si sistema.|Uno ha bisogno di parlare e l’altro di tacere, proprio nello stesso momento.
moon-mercury|{b} sa dare un nome a ciò che sente {a}.|{b} analizza quando {a} vuole solo comprensione.
moon-venus|Tenerezza, cura e benessere arrivano senza sforzo.|La tenerezza c’è, ma la mostrate in modo diverso.
moon-mars|{b} protegge, e {a} si ravviva accanto a quella forza.|{b} non si accorge di essere tagliente, e {a} se lo ricorda per settimane.
moon-jupiter|{b} solleva l’umore, e {a} respira meglio.|I sentimenti si gonfiano: gioia e offesa superano la loro causa.
moon-saturn|{b} dà una sicurezza su cui {a} può contare.|{a} aspetta calore, e {b} dà un consiglio o tace.
moon-uranus|Si sente aria fresca: {b} libera dalle vecchie abitudini.|{b} cambia i piani, e {a} va in ansia.
moon-neptune|Quasi telepatia: {b} sente quando {a} sta male.|Cose non dette: {a} immagina, {b} evita la risposta.
moon-pluto|Una fiducia in cui si può raccontare la cosa più difficile.|I sentimenti travolgono: gelosia, prove, paura di perdere.
mercury-mercury|Pensate nella stessa lingua, e la conversazione non finisce.|Capite in modo diverso le stesse parole.
mercury-venus|{b} smussa gli angoli, e parlare è un piacere.|{b} evita il tema spiacevole, e {a} vuole chiarezza.
mercury-mars|Le idee diventano subito azione.|Una discussione scoppia in un minuto: {b} risponde prima che {a} finisca.
mercury-jupiter|È interessante imparare e fare progetti insieme.|I progetti sono enormi e i dettagli si perdono.
mercury-saturn|{b} aiuta a portare un pensiero al risultato.|{a} condivide un’idea, {b} ci trova subito un errore.
mercury-uranus|Le conversazioni brillano, e vi stupite a vicenda.|Gli argomenti saltano, gli accordi si dimenticano.
mercury-neptune|Capite allusioni, musica e immagini.|Le cose importanti restano poco chiare. Meglio scrivere gli accordi.
mercury-pluto|Le conversazioni arrivano al nocciolo.|{b} interroga, {a} si chiude.
venus-venus|Gusti simili e un’idea simile dell’amore.|Regali, soldi e riposo significano cose diverse per ognuno.
venus-mars|Forte attrazione reciproca: {b} fa una mossa, {a} risponde.|Attira e irrita insieme: il ritmo è diverso.
venus-jupiter|Generosità e festa; insieme state bene.|È facile esagerare con spese e attese.
venus-saturn|Una fedeltà che si rafforza con gli anni.|{a} aspetta affetto, {b} teme di mostrare i sentimenti.
venus-uranus|Scintilla al primo sguardo, noia mai.|Ora un lampo, ora una pausa: {b} protegge la libertà.
venus-neptune|Romanticismo, musica, sensazione di fiaba.|Occhiali rosa: la delusione arriva quando compare la persona reale.
venus-pluto|Il sentimento è profondo e cambia entrambi.|Una calamita e la gelosia insieme.
mars-mars|Vi muovete allo stesso ritmo e insieme spostate le montagne.|Tutti e due premono l’acceleratore e nessuno vuole cedere.
mars-jupiter|{b} crede nel successo, {a} agisce. Una grande squadra.|L’entusiasmo batte i calcoli, e il rischio raddoppia.
mars-saturn|{a} dà la forza, {b} dà il piano.|{a} accelera, {b} frena.
mars-uranus|Stare insieme fa venire voglia di provare cose nuove.|Scoppi, decisioni brusche, porte che sbattono.
mars-neptune|{b} ispira, {a} realizza.|{a} agisce in modo diretto, {b} sfugge, e la rabbia si accumula.
mars-pluto|Una forza comune enorme, se l’obiettivo è lo stesso.|Lotta fino alla vittoria. Stabilite prima le regole delle liti.
sun-asc|{a} piace subito; accanto si sta bene.|La prima impressione discute con ciò che c’è dentro.
moon-asc|{a} si prende cura come in famiglia; si stava bene dai primi giorni.|{a} prende troppo a cuore il comportamento altrui.
mercury-asc|È cominciato da una conversazione, e la conversazione vi tiene insieme.|{a} commenta cose che nessuno ha chiesto.
venus-asc|{a} vede la bellezza dell’altra persona e la dice.|I complimenti ci sono, ma i modi di vivere combaciano meno.
mars-asc|{a} agisce sull’altra persona come una scintilla.|{a} mette fretta e tocca un nervo senza volerlo.
saturn-asc|{a} resta accanto in modo sicuro.|È difficile rilassarsi sotto uno sguardo che sembra severo.`),
 tip:{sun:'Lodatevi ad alta voce. Decidete «chi comanda» per aree: ognuno ha la sua.',moon:'Chiedete: «ti serve un consiglio o vuoi solo che ti ascolti?» Toglie metà delle offese.',mercury:'Ripetete con parole vostre ciò che avete sentito, prima di rispondere.',venus:'Raccontatevi quali tre gesti considerate amore. Le liste saranno diverse.',mars:'Accordatevi su una parola di stop: venti minuti di pausa, e poi si torna sempre a parlare.',saturn:'Sostituite la critica con una richiesta: che cosa fare, quando e perché.',uranus:'Programmate il tempo libero di ognuno con la stessa cura del tempo insieme.',neptune:'Non indovinate. Scrivete gli accordi importanti.',pluto:'Niente prove e niente messaggi altrui da leggere. Dite la paura in modo diretto.',jupiter:'Dormiteci sopra prima di una grande promessa.',asc:'Parlate del gesto, non del carattere.'},
 moon:['movimento e un onesto «provo rabbia»','cibo, silenzio e un abbraccio','una conversazione, anche sul niente','casa e la sensazione «per me conti»','attenzioni e lodi sincere','ordine e un aiuto concreto','un tono dolce e un bel posto','intimità e fiducia senza interrogatori','risate, strada e una prospettiva nuova','un piano chiaro e un po’ di silenzio','spazio e una conversazione senza pressione','sonno, musica e dolcezza'],
 merc:['In breve e dritto al punto. Le lunghe introduzioni irritano.','Con esempi, numeri e tempo per pensare.','Discutete le possibilità ad alta voce, scherzate, non pretendete subito una decisione.','Prima il tono, poi le parole. La dolcezza si sente prima del senso.'],
 mars:['Si accende in fretta e in fretta si calma. Lasciate il tempo di respirare e non aggiungete argomenti.','Sopporta molto, poi non si smuove. Affrontate il tema prima che si accumuli.','Lotta con le parole e coglie le imprecisioni. Restate su un solo argomento.','Si chiude nell’offesa o nel silenzio. Chiedete in modo diretto che cosa ha fatto male.'],
 ven:['Attraverso ammirazione, iniziativa e gesti audaci.','Attraverso affidabilità, contatto e fatti.','Attraverso conversazione, attenzioni e libertà.','Attraverso tenerezza, cura e onestà nei sentimenti.']};
PACKS.it.U.nav.pair = SYN.it.nav;
EASY.it = {
 car:'L’app ha confrontato 18 direzioni con la tua carta e ha messo prima le più vicine. Segna che cosa è tuo e che cosa no, e l’ordine cambierà.',
 orb:'Mappa delle professioni', orbp:'Tu sei al centro. Più il cerchio è vicino, più la direzione ti si addice secondo la carta. Toccane uno qualsiasi.', place:(n,a)=>`Posto ${n} di ${a}`, roles:'Che cosa potresti fare: ',
 kar:'Non si parla di punizione o colpa. È un racconto su che cosa ti viene naturale, quale abitudine ti ostacola e dove è utile crescere. «Vita passata» qui è solo un’immagine.',
 path:'Il tuo cammino in quattro passi', steps:['Sai farlo','Ostacola','Dove si vede','Dove crescere'], stept:['Questo ti viene naturale','Una vecchia abitudine ostacola','Qui si ripete','Qui è utile crescere'], prev:'Indietro', next:'Avanti',
 retro:'Nel giorno della tua nascita questi pianeti sembravano andare all’indietro nel cielo. La tradizione dice che temi così non si risolvono al primo tentativo, e si torna a finirli.', no:'Nel giorno della tua nascita nessun pianeta sembrava andare all’indietro. Secondo la tradizione vuol dire pochi vecchi temi in sospeso.',
 twelve:'C’è una parte della carta che parla di ciò che nascondiamo perfino a noi stessi. Ecco che cosa c’è nella tua.', no12:'La tua è vuota: c’è poco di nascosto.',
 zones:'Dove è facile e dove è difficile', zonesp:'Più lunga è la barra, più impegno chiede questo lato della vita. Toccane una per vedere i consigli.', lev:['tranquillo','si nota','tanto impegno'],
 year:(h,d)=>`Con ogni compleanno comincia un nuovo tema dell’anno. Adesso il tuo tema è: ${h}. Resta con te fino al ${d}.`, three:['L’anno scorso','Adesso','L’anno prossimo'],
 calm:'Adesso è un periodo tranquillo, senza grandi temi', weather:'Il meteo dell’anno', weatherp:'Barra chiara in su: sostegno. Barra scarlatta in giù: tempo di impegno. Tocca un mese.', best:'Più sostegno: ', hard:'Più impegno: ', nomon:'In questo mese non ci sono grandi temi. Puoi vivere al tuo ritmo.',
 kind:{help:'Sostegno',change:'Cambiamento',effort:'Impegno'}, area:{sun:'Tu e i tuoi obiettivi',moon:'Sentimenti e casa',mercury:'Pensieri e conversazioni',venus:'Amore e soldi',mars:'Forza e azione',asc:'La tua immagine, i nuovi inizi, le relazioni',mc:'Il lavoro e il tuo nome'},
 force:{jupiter:['Più occasioni e persone pronte ad aiutare.','Si vuole tutto insieme, ed è facile caricarsi troppo.'],saturn:['Il lavoro comincia a dare un risultato duraturo.','La vita verifica che cosa qui regge davvero. Può essere più difficile del solito.'],uranus:['Arrivano idee fresche e belle sorprese.','Sono possibili svolte brusche e la voglia di cambiare tutto.'],neptune:['Più sensibilità, ispirazione e coincidenze sottili.','Tutto è nella nebbia: è facile sbagliare o stancarsi.'],pluto:['Arriva la forza di cambiare davvero qualcosa.','Il vecchio se ne va, e lasciarlo può essere difficile.']},
 span:(now,a,b,end)=>`${now ? 'In corso adesso' : 'Dal '+a}${end ? ', dura più di un anno' : now ? ', fino al '+b : ' al '+b}.`, peak:d=>` Più forte intorno al ${d}.`,
 why:'Perché?', ang:{conj:'proprio sul punto',sq:'ad angolo retto con il punto',opp:'di fronte al punto',tri:'ad angolo morbido con il punto'}, sky:(p,a,k,ar,now)=>`${now ? 'Adesso nel cielo' : 'In quel periodo nel cielo'} ${p} passa ${a} «${k}» della tua carta. Questo punto riguarda: ${ar}.`, trad:'Il movimento dei pianeti è calcolato con l’astronomia, il suo significato è tradizione.'};
SIMP.it = {mode:['Semplice','Dettagliato'], modeL:'Come mostrare', tour:'Mostrami passo per passo', back:'Indietro', next:'Avanti', of:(a,b)=>`Passo ${a} di ${b}`,
 t:{sky:['È una foto del cielo',k=>`${k ? 'Nel minuto' : 'Nel giorno'} della tua nascita i pianeti stavano proprio così. Immagina di stare al centro, sulla Terra, e di guardarti intorno.`],
  sun:['Il Sole: sei tu','Mostra chi sei nel profondo e che cosa ti dà forza.'], moon:['La Luna: i tuoi sentimenti','Mostra che cosa senti dentro e che cosa ti calma.'],
  asc:['L’Ascendente: la prima impressione','È il segno che sorgeva all’orizzonte nel minuto della nascita. Così ti vede chi non ti conosce.'],
  signs:['L’anello colorato: i segni','Sono dodici. Il segno dice come agisce un pianeta: veloce o lento, morbido o deciso.'],
  houses:['Dodici parti: le case','La casa dice dove succede: in famiglia, al lavoro, in amore.',h=>`La maggior parte dei tuoi pianeti è qui: ${h}.`],
  lines:['Le linee: i legami tra pianeti','Una linea chiara aiuta: due forze vanno d’accordo. Una rossa discute, ma fa crescere.','Il tuo legame più esatto: '],
  end:['Ora puoi leggere la ruota','Il pianeta dice «che cosa», il segno dice «come», la casa dice «dove». Componi una frase con tre anelli o passa alla lettura.']},
 build:'Componi una frase', read:'Leggi la mia carta',
 ph:'Tu in immagini', pp:'Tre disegni semplici dalla tua carta. Tocca le parti per saperne di più.',
 elh:'Di che cosa è fatto il tuo carattere', el:['coraggio e azione','fatti e affidabilità','pensieri e comunicazione','sentimenti e intuito'], here:'Qui rientrano: ', noneEl:'Qui è vuoto.',
 moh:'Come agisci', mo:[['Cominci','Il primo passo è facile, portare a termine è più difficile.'],['Mantieni','Non lasci ciò che hai cominciato, cambiare piani è più difficile.'],['Ti adatti','Cambi rotta in fretta, scegliere una cosa sola è più difficile.']],
 hsh:'Dove va la tua energia', hsp:'Più pianeti ci sono in un’area, più eventi e pensieri contiene.', hs0:l=>`Senza pianeti: ${l}. È normale: queste aree sono più tranquille.`,
 skh:'Il cielo nel minuto della tua nascita', skh0:'Il cielo nel giorno della tua nascita', skp:n=>`Così stavano i pianeti${n ? ' per chi si trova in questa città ('+n+')' : ''} guardando verso `, dirs:['nord','nord-est','est','sud-est','sud','sud-ovest','ovest','nord-ovest'], look:['sud','nord'],
 sk0:'L’ora di nascita non si conosce, quindi si vede il mezzogiorno.', ew:['Est','Ovest'], up:'Sopra l’orizzonte', down:'Sotto l’orizzonte', time:'Ora in quel giorno', play:'Mostra 24 ore', stop:'Ferma', reset:'Torna alla nascita', noon:'Torna a mezzogiorno',
 where:(n,up,d,a)=>`${n}: ${up ? 'sopra l’orizzonte' : 'sotto l’orizzonte'}, direzione: ${d}, ${up ? 'altezza' : 'profondità'} ${a}°.`,
 vis:'Si vede senza telescopio, se non ci sono nuvole.', lit:'È giorno: il Sole splende.', tele:'Si vede solo con il telescopio.', day:'Il cielo è troppo chiaro, il pianeta non si vede.', nearsun:'È troppo vicino al Sole per vederlo.', low:'Da questo posto non si vede: lo copre la Terra.', skt:'Tocca un pianeta.',
 bh:'Componi una frase', bp:'Gira gli anelli: tocca un pianeta, un segno e una casa. Si mettono sotto la freccia e formano una frase.', bl:['Che cosa: pianeta','Come: segno','Dove: casa'], most:'soprattutto', mine:'Prendi dalla mia carta:', yes:'È così nella tua carta.', rnd:'A caso',
 who:{sun:'Ti esprimi',moon:'Senti',mercury:'Pensi e parli',venus:'Ami',mars:'Agisci',jupiter:'Cresci',saturn:'Maturi',uranus:'Cambi le regole',neptune:'Sogni',pluto:'Attraversi le difficoltà'},
 how:['in fretta e con coraggio','con calma e a fondo','con leggerezza e curiosità','con cura e profondità','con luce e generosità','con attenzione e precisione','con dolcezza, pensando agli altri','con forza e fino in fondo','in grande, con fiducia nel meglio','con riserbo e tenacia','in libertà e a modo tuo','con finezza, seguendo l’intuito'],
 wh:['al primo incontro con le persone','dove ci sono soldi e cose','nelle conversazioni e nello studio','a casa, tra i tuoi','in amore e nella creatività','nel lavoro di ogni giorno','accanto a chi ami','dove servono vicinanza e fiducia','in viaggio e lontano da casa','nella carriera, sotto gli occhi di tutti','tra le amicizie','in solitudine'],
 why:'Perché?', concl:'La conclusione: ', wp:'La ruota illumina da dove viene.', conf:n=>n>2?`Più punti della carta lo confermano: ${n}. In astrologia è un segno forte.`:n===2?'Due punti della carta lo confermano.':'Un punto della carta lo conferma. Guarda se ti risuona.', link:'Questi punti sono collegati', raw:'Per chi se ne intende: ', honest:'Le posizioni dei pianeti sono calcolate con l’astronomia. I loro significati sono tradizione, non scienza.'};
EXP.it = {open:'Salva la lettura', h:'Salva la lettura', p:'Scegli che cosa mettere nel file.', parts:{chart:'Carta e posizioni dei pianeti', me:'Ritratto e data di nascita', mate:'Chi fa per te', more:'Altri temi della lettura', solar:'Rivoluzione solare dell’anno'}, pdf:'Salva PDF', copy:'Copia il testo', work:'Preparo il file…', done:'Il file è pronto.', copied:'Il testo è copiato. Incollalo nelle note o in un messaggio.', manual:'La copia automatica non è riuscita. Seleziona il testo qui sotto e copialo.', nopdf:'Claude non permette di salvare file qui. Puoi copiare il testo.', wait:'Controllo se si può salvare il file…', declined:'Il salvataggio è stato annullato.', busy:'Una finestra di salvataggio è già aperta. Aspetta un attimo e riprova.', bad:c=>`Il file non è riuscito. Riprova o copia il testo. Codice: ${c}`, lib:'La parte per il PDF non si è caricata. Controlla internet o copia il testo.', none:'Spunta almeno una sezione.', close:'Chiudi', planets:'Posizioni dei pianeti', asp:'Legami principali', priv:'Il file contiene nome e data di nascita. Mandalo solo a chi ha la tua fiducia.'};
CHAT.it = {open:'Chiedi alla Luna',h:'Chat con la Luna',you:'Tu',ph:'Scrivi la tua domanda',send:'Invia',again:'Riprova',clear:'Svuota la chat',clear2:'Vuoi davvero svuotarla?',close:'Chiudi la chat',about:'Chiedilo alla Luna',aboutq:x=>`Raccontami di più: ${x}. Che cosa significa proprio per me?`,
 hi:'Vedo tutta la tua carta. Chiedimi di te, dell’amore, del lavoro, delle carte o di come si usa l’app.',hi0:'Posso spiegarti come funziona tutto. Perché le risposte parlino di te, prima inserisci la data di nascita nella scheda «Carta».',
 wait:['Guardo la tua Luna','Controllo le case','Cerco legami tra i pianeti','Confronto con i transiti','Metto insieme la risposta'],wait0:['Penso alla domanda','Metto insieme la risposta'],slow:'Se Claude chiede il permesso, concedilo.',
 q:{chart:'Qual è la cosa più rara nella mia carta?|Come mi vedono le persone al primo incontro?|Da dove comincio a leggere la carta?',reading:'Qual è il mio principale conflitto interiore?|Quale mio talento è sottovalutato?|Che cosa non noto di me?',career:'Quale lavoro mi darebbe soldi e senso?|È meglio per me lavorare in proprio o in squadra?|Che cosa mi impedisce di guadagnare di più?',pair:'Perché in amore si ripete lo stesso copione?|Che tipo di persona fa per me?|Come faccio pace più facilmente dopo una lite?',karma:'Quale lezione mi si ripete più spesso?|Come smetto di vivere secondo una vecchia abitudine?|Che cosa so già fare dalla nascita?',map:'Quale città è adatta a me per il lavoro?|Dove mi riposo meglio?|Che cosa significano le linee sulla mappa?',tarot:'Che cosa mi dicono queste carte?|Come si fa una buona domanda alle carte?|Quale carta è più vicina alla mia carta natale?',time:'Su che cosa posso contare nei prossimi tre mesi?|Quale periodo è il più importante adesso?|Quando è meglio cominciare qualcosa di nuovo?',basics:'Spiegami l’Ascendente in modo semplice|In che cosa una casa è diversa da un segno?|Che cos’è un pianeta retrogrado?',today:TODAY.it.q,solar:SOLAR.it.q},
 q0:'Che cosa sa fare questa app?|Che cosa faccio se non so l’ora di nascita?|Che cos’è una carta natale?'};
LIFE.it = {h:'Linea della vita', p:'È la strada dalla nascita ai 90 anni. I cerchi sono i grandi periodi, ognuno con il suo senso. Le date sono calcolate per la tua carta. Tocca un cerchio.', here:'Sei qui', prev:'Prima', next:'Dopo', now:'In corso adesso', past:'Già passato', in:n=>n < 1 ? 'Tra poco' : `Tra circa ${n} ${n===1?'anno':'anni'}`, age:(a,b)=>a===b?`Età: ${a}`:`Età: ${a}–${b}`, about:d=>`intorno a ${d}`, range:(a,b)=>`${a} – ${b}`, tip:'Che cosa aiuta', back:'Ricorda', backp:'Che cosa cambiava allora nella tua vita? Così puoi vedere se questa linea ti risuona.', area:h=>`Nella tua carta tocca più di tutto quest’area: ${h}.`, end:'La strada è disegnata fino ai 90 anni per tutti. Non dice quanto vivrà una persona e non promette eventi.', ai:'Leggi la mia linea della vita', nxt:'Prossima tappa: ', none:'Su questa strada non ci sono altre tappe.',
 t:{jup:['Un’onda di fortuna','Circa ogni dodici anni si apre un nuovo cerchio: più occasioni, persone e voglia di crescere.','Di’ di sì al nuovo, impara, chiedi ciò che vuoi.'],
 sat1:['La prova dell’autonomia','C’è voglia di discutere le regole e capire dove finiscono i genitori e dove cominci tu.','Confini chiari e rispetto per la propria opinione.'],
 ura1:['Il primo salto verso la libertà','Vuoi vivere a modo tuo: trasferirti, cambiare studi, lavoro o giro di persone.','Prova il nuovo, ma tieni un piano di riserva.'],
 sat2:['Diventare adulti davvero','Il periodo più conosciuto: la vita verifica su che cosa poggia tutto. Ciò che non hai scelto davvero comincia a ostacolare. Ciò che hai scelto con onestà si rafforza.','Decidi di che cosa rispondi e che cosa è ora di lasciare.'],
 nep:['Tempo di dubbi e di sogni','I vecchi obiettivi sbiadiscono, vuoi un senso, e le risposte non arrivano subito.','Non correre verso decisioni brusche. Fai posto a creatività e riposo.'],
 plu:['Un cambiamento profondo','Se ne va ciò che è superato da tempo: ruoli, paure, l’abitudine di controllare tutto.','Non aggrapparti al passato e chiedi aiuto quando è pesante.'],
 ura2:['A metà strada: voglio altro','È quella che chiamano crisi di mezza età. Si sveglia tutto ciò che era stato rimandato.','Cambia una cosa alla volta. Riprenditi ciò che volevi da tempo.'],
 sat3:['Un bilancio onesto','Si vede che cosa è stato costruito e a che prezzo. Lavoro e relazioni chiedono una conversazione sincera.','Togliti il superfluo e correggi la rotta.'],
 chi:['Una vecchia ferita diventa esperienza','Tornano temi che facevano male dalla gioventù, ma ora c’è la forza di capirli.','Parla di ciò che taci da tempo. La tua esperienza può aiutare altri.'],
 sat4:['Crescere una seconda volta','Il ruolo cambia: meno da dimostrare, più scelta dell’essenziale.','Decidi a che cosa darai tempo e che cosa passerai avanti.'],
 ura3:['Una nuova libertà','C’è di nuovo voglia di rinnovamento, ormai senza badare alle attese altrui.','Comincia ciò per cui prima non c’era tempo.'],
 sat5:['Il tempo della saggezza','Contano di più calma, persone care e cura delle proprie forze.','Tieni una routine semplice e le persone con cui c’è calore.'],
 ura4:['Il cerchio completo','Un punto raro: il pianeta della libertà ha fatto il giro di tutto il cielo ed è tornato al suo posto.','Guarda indietro alla tua strada e racconta la tua storia.'],
 sat6:['Il terzo cerchio','La vita si compone in un quadro intero.','Annota ciò che conta e condividilo.']}};
FAME.it = {h:'Quando arriva il riconoscimento', p:'In astrologia i tempi si calcolano in più modi, e ognuno può indicare un anno diverso. Per questo in un posto ti dicono «a 23 anni» e in un altro «l’anno prossimo». Qui tutti i modi sono uno accanto all’altro.',
 now:'Adesso', was:'Già passato', soon:'Davanti a te', age:n=>`${n} ${n===1?'anno':'anni'}`,
 best:(l,n)=>`L’età che spicca di più: ${l}. Modi di calcolo che coincidono: ${n}.`, flat:'Nessun anno spicca secondo più modi insieme. È più probabile che il riconoscimento arrivi poco a poco.', notime:'Senza l’ora di nascita si vede solo una parte dei segnali. Aggiungi l’ora e la lista sarà più completa.',
 s:{ten:['Anno di carriera e del tuo nome','Il tema dell’anno: lavoro, reputazione e come ti vede la gente. Un buon momento per mostrare che cosa sai fare.','Calcolo per età: ogni compleanno apre un tema nuovo, il cerchio dura 12 anni.'],
  ret:['Un nuovo cerchio di fortuna','Più occasioni, persone utili e coraggio di chiedere di più.','Giove torna dov’era nel giorno della nascita, circa ogni 12 anni.'],
  mc:['Ti notano','È più facile ricevere una proposta, una promozione, un elogio o un pubblico.','Giove passa sul punto più alto della tua carta, legato alla carriera.'],
  sun:['Fiducia in te','È più semplice farti sentire e credere che ce la farai.','Giove passa sul posto dove stava il tuo Sole.'],
  sat:['Un risultato meritato','Riconoscimento per un lungo lavoro, insieme a più responsabilità.','Saturno passa sul punto più alto della tua carta, circa ogni 29 anni.']},
 fromh:'Da dove viene tutto questo', from:['Le posizioni dei pianeti sono calcolate con formule astronomiche per la tua data, ora e città. Questa è la parte esatta.','Il significato («carriera», «fortuna», «riconoscimento») viene dalla tradizione astrologica. Non ci sono prove scientifiche che questi tempi si avverino.','Se l’ora di nascita cambia anche di un’ora, il punto più alto della carta si sposta e una parte dei tempi cambia.','Quindi guarda gli anni come un suggerimento su quando agire con più coraggio. Il riconoscimento viene da ciò che fai e può arrivare in qualsiasi anno.']};
WHOLE.it = {h:'Il quadro intero', p:'Qui c’è tutta la tua carta: dove stava ogni pianeta e che cosa significa per te. Tocca una riga per leggere di più.', in:'Se mettiamo tutto insieme', main:'Quello che hai di più: ', act:'Come agisci: ', zone:'Dove va più energia: ', less:'Che cosa manca: ', link:'Il legame più esatto: ',
 gift:'Il lato forte', cost:'Il lato difficile', house:'Dove si vede', back:'Nel giorno della nascita il pianeta andava all’indietro. La sua forza è rivolta più verso l’interno, quindi si mostra più tardi o senza che gli altri la notino.', nohouse:'Senza l’ora di nascita non si possono conoscere le case, quindi qui ci sono solo i segni. Aggiungi l’ora e le righe saranno più complete.',
 small:{asc:'La prima impressione che dai', mc:'Il lavoro per cui ti conoscono', node:'La direzione in cui cresci', chiron:'Il punto dolente da cui cresce un dono', lilith:'Desideri difficili da dire ad alta voce'}};
GEOTXT.it = {nav:'Città',h:'Le tue città',p:'Questa è l’astrocartografia. Le linee mostrano dove sulla Terra, nel minuto della tua nascita, i pianeti sorgevano, tramontavano o erano nel punto più alto o più basso. Più una città è vicina alla linea, più forte si sente lì quel tema.',notime:'Per questa mappa serve l’ora esatta di nascita. Un’ora di errore sposta le linee di 15 gradi, cioè più di mille chilometri. Scopri l’ora e aggiungila ai dati.',
 theme:{luck:'Fortuna',love:'Amore',work:'Carriera',home:'Casa e pace',hard:'Dove è più difficile',all:'Tutte le linee'},lead:{luck:'Dove potresti avere più fortuna',love:'Dove l’amore è più facile',work:'Dove ti noteranno',home:'Dove l’anima sta in pace',hard:'Dove ci saranno più prove'},
 load:'Cerco le tue città…',fail:'La lista delle città non si è caricata. Controlla internet e riapri la sezione.',none:'Vicino a queste linee non ci sono grandi città: passano sull’oceano o su luoghi poco abitati.',km:n=>`a ${n} km dalla linea`,check:'Controlla qualsiasi città',checkp:'Per esempio dove vivi o dove vuoi andare.',ph:'Nome della città',far:n=>`La linea più vicina è a ${n} km. La città è neutra: non rafforza nessun pianeta, e spesso va bene per una vita tranquilla.`,rel:(a,m)=>`Se vivi qui, l’Ascendente sarà ${a} e il MC ${m}.`,near:'Passano vicino',born:'Luogo di nascita',strong:'molto forte',mid:'si nota',weak:'debole',tap:'Tocca una linea o una città. Puoi ingrandire e spostare la mappa.',zoom:'Ingrandisci',unzoom:'Riduci',ai:'Leggi le mie città',legend:'Linea continua: MC e IC. Tratteggio: Ascendente e Discendente.',
 note:'È una tradizione, non una previsione: non ci sono prove che le linee influenzino la vita. Per un trasferimento contano di più lavoro, documenti, lingua, sicurezza e persone. La mappa va bene come idea su dove viaggiare e che cosa notare lì.',ang:{asc:'Ascendente',dsc:'Discendente',mc:'MC',ic:'IC'},
 txt:geoMap(`
sun|Ti notano, è più facile essere te e cominciare cose nuove.|Accanto compaiono persone brillanti, e attraverso loro capisci chi sei.|Un posto dove si vede il tuo talento. Buono per il nome e la carriera.|Senso di radici: qui è facile dire «sono a casa».
moon|I sentimenti sono in superficie, la gente si fida presto di te.|Ti attirano persone premurose, le relazioni diventano presto famiglia.|Il pubblico ti vuole bene, il lavoro con le persone riesce.|Il posto più di casa: pace, memoria, famiglia.
mercury|La testa lavora in fretta, è facile conoscere persone e imparare.|Conversazioni interessanti, compagni di lavoro e di studio.|Carriera attraverso parola, testi, vendite e contatti.|Una casa con molti libri, conversazioni e ospiti.
venus|Piaci e ti piaci. Bellezza, leggerezza, attenzioni.|La linea più romantica: qui è più facile incontrare l’amore.|Successo attraverso gusto, fascino e bellezza.|Una casa bella e accogliente, armonia con chi ami.
mars|Tanta energia e coraggio, ma anche più discussioni.|Passione e liti vanno insieme, la gente ti mette alla prova.|Slancio nella carriera e concorrenza. Bene per gli affari e lo sport.|In casa è difficile rilassarsi, l’energia vuole uno sfogo.
jupiter|Ottimismo, aiuto dalle persone e porte nuove.|Partner generosi, conoscenze utili, unioni fortunate.|Crescita, riconoscimento e persone che aiutano a salire.|Spazio e calma, la vita si sistema poco a poco.
saturn|Serietà e solitudine, ma cresce la tua spina dorsale.|Relazioni messe alla prova o tenute insieme dal dovere.|Lungo lavoro e vera autorevolezza, senza vittorie rapide.|Può esserci freddo e peso nell’anima. Bene per un lavoro concentrato.
uranus|Vuoi cambiare tutto: libertà, sorprese, un’immagine nuova.|Incontri improvvisi e addii altrettanto improvvisi.|Lavoro insolito e svolte brusche nella carriera.|È difficile fermarsi, traslochi frequenti.
neptune|Ispirazione e sogni, ma è facile perderti.|Romanticismo e illusioni: verifica chi hai davanti.|Creatività e immagine, ma obiettivi sfocati.|Un posto per riposo, mare e silenzio. Nelle cose pratiche c’è nebbia.
pluto|Un profondo cambiamento di te, emozioni forti.|Relazioni che trasformano, a volte con una lotta per il potere.|Influenza e grandi poste in gioco.|Riaffiorano vecchi temi di famiglia. Profondo, ma non facile.`)};
PACKS.it.U.nav.map = GEOTXT.it.nav;
GEOX.it = {reg:{eu:'Europa e Mediterraneo', as:'Asia', am:'Americhe', af:'Africa', oc:'Australia e Oceania', all:'Tutto il mondo'}, regL:'Dove cercare', p:'Qui ci sono solo città in cui di solito ci si trasferisce o si viaggia. Scegli una parte del mondo.', none:'In questa parte del mondo le linee di questo tipo sono lontane dalle città. Ecco i posti migliori di tutto il mondo.', bad:'Vicino c’è anche una linea difficile: ',
 ctry:'Controlla un paese', ctryp:'Per esempio Portogallo o Marocco. Vedrai quali temi rafforza ogni città.', pick:'Scegli un paese', calm:'Nessuna linea forte vicino. Un posto tranquillo e neutro.', good:'Aiuta in: ', hard:'Più difficile',
 whyh:'Perché su un altro sito c’erano altre città', why:['Una linea attraversa tutto il mondo. Un servizio ti mostra il Portogallo, un altro la Tanzania, anche se la linea è la stessa.','Ogni servizio decide da sé che cosa conta come fortuna: solo Giove e Venere o anche Sole e Luna, e fino a che distanza una linea agisce.','L’ora di nascita conta molto. Una differenza di 4 minuti sposta le linee di circa 100 chilometri, e un’ora le sposta di più di mille.','Confronta data, ora e città di nascita lì e qui. Se sono uguali, le linee dovrebbero quasi coincidere, e saranno diversi solo i consigli.'],
 honest:'La felicità in una città la fanno le persone, il lavoro e come ci vivi. La mappa suggerisce dove guardare, ma non promette.'};
/* словари, которые живут внутри app.js */
LOCAL.it = {
WX:{del:'Elimina',del2:'Vuoi davvero eliminare?',open:'Tocca il sole',hint:'Tocca un pianeta, un segno, una casa o una linea. Puoi girare la ruota con la mano, e il sole al centro avvia la roulette.',spin:'Avvia la roulette',won:'La roulette ha scelto per te',close:'Chiudi',prev:'Indietro',next:'Avanti',here:'I tuoi qui: ',none:'Qui non hai pianeti.',cusp:(s,r)=>`La casa comincia ${s}; il suo governatore è ${r}.`,links:'Legami',soft:'Legame armonioso',hard:'Legame teso',nolinks:'Non ci sono legami esatti con l’altra carta.'},
ASK:{load:'Mi collego a Claude, ci vogliono alcuni secondi.', off:'Claude ora non è disponibile qui. Apri il link in un browser normale (Chrome o Safari), accedi al tuo account Claude e ricarica la pagina. Tutte le altre sezioni funzionano comunque.', code:'Codice dell’errore', limit:'Il tuo account Claude ha raggiunto il limite di messaggi. Riprova più tardi, quando si rinnova.', login:'L’accesso a Claude è scaduto. Accedi di nuovo e ricarica la pagina.', no:'Per questo account le risposte di Claude nelle pagine sono disattivate.', refused:'La Luna non risponde a questa domanda. Prova a farla in un altro modo.', cut:'La risposta era lunga e si è interrotta. Chiedi una cosa alla volta.'},
TAP:'Tocca una linea, una stella o un punto qualsiasi della mappa: si apre la grande città più vicina. Puoi ingrandire e spostare la mappa.',
CITY_BAD:'Non è stato possibile mostrare questa città. Ricarica la pagina e riprova.',
/* итальянские имена городов: английское имя = итальянское */
cities:Object.fromEntries(`Lisbon=Lisbona|Seville=Siviglia|Sevilla=Siviglia|Barcelona=Barcellona|Valencia=Valencia|Marrakesh=Marrakech|Tangier=Tangeri|Tunis=Tunisi|Cairo=Il Cairo|Alexandria=Alessandria d’Egitto|Paris=Parigi|Nice=Nizza|Lyon=Lione|Marseille=Marsiglia|Toulouse=Tolosa|Strasbourg=Strasburgo|Rome=Roma|Milan=Milano|Florence=Firenze|Naples=Napoli|Turin=Torino|Venice=Venezia|Genoa=Genova|Padua=Padova|Syracuse=Siracusa|Mantua=Mantova|Leghorn=Livorno|Valletta=La Valletta|London=Londra|Edinburgh=Edimburgo|Dublin=Dublino|Brussels=Bruxelles|Antwerp=Anversa|Luxembourg=Lussemburgo|Berlin=Berlino|Munich=Monaco di Baviera|Hamburg=Amburgo|Cologne=Colonia|Köln=Colonia|Frankfurt am Main=Francoforte|Stuttgart=Stoccarda|Leipzig=Lipsia|Zürich=Zurigo|Geneva=Ginevra|Basel=Basilea|Vienna=Vienna|Salzburg=Salisburgo|Prague=Praga|Warsaw=Varsavia|Kraków=Cracovia|Gdańsk=Danzica|Wrocław=Breslavia|Budapest=Budapest|Ljubljana=Lubiana|Zagreb=Zagabria|Split=Spalato|Belgrade=Belgrado|Athens=Atene|Thessaloníki=Salonicco|Bucharest=Bucarest|Timişoara=Timișoara|Braşov=Brașov|Iaşi=Iași|Constanţa=Costanza|Chisinau=Chișinău|Kyiv=Kiev|Lviv=Leopoli|Odesa=Odessa|Stockholm=Stoccolma|Gothenburg=Göteborg|Copenhagen=Copenaghen|İzmir=Smirne|Moscow=Mosca|Saint Petersburg=San Pietroburgo|Yekaterinburg=Ekaterinburg|Sochi=Soči|Muscat=Mascate|Astana=Astana|Samarkand=Samarcanda|Bengaluru=Bangalore|Singapore=Singapore|Jakarta=Giacarta|Beijing=Pechino|Guangzhou=Canton|Seoul=Seul|New York City=New York|Montréal=Montréal|Mexico City=Città del Messico|Havana=L’Avana|Panama City=Panama|São Paulo=San Paolo|Santiago=Santiago del Cile|Cape Town=Città del Capo|Victoria=Victoria|Addis Ababa=Addis Abeba|Palma=Palma di Maiorca|Jerusalem=Gerusalemme|Hanover=Hannover|Nuremberg=Norimberga|Dresden=Dresda|Zaragoza=Saragozza|Rijeka=Fiume|Trento=Trento|The Hague=L’Aia`.split('|').map(x => x.split('=')))};
Object.assign(CHAT.it, {hist:'Cronologia', histh:'Domande passate', back:'Torna alla chat', find:'Cerca una domanda', none:'Qui appariranno le tue domande e le risposte della Luna.', nofind:'Questa domanda non c’è ancora.', anew:'Chiedi di nuovo', del:'Elimina', wipe:'Elimina tutta la cronologia', wipe2:'Vuoi davvero eliminare tutto?', was:d=>`Questa domanda è già stata fatta${d ? ' il '+d : ''}. Ecco la risposta di allora.`});
SECT.it = {nav:'Giorno o notte', p:'Nel minuto della tua nascita il Sole era in cielo oppure già sotto l’orizzonte. Nell’antichità la lettura cominciava da questa domanda: le carte di giorno e quelle di notte hanno aiuti diversi e difficoltà diverse. Tocca un ruolo sotto l’immagine.',
 d:['La tua forza è alla luce','Stai meglio quando tutto è chiaro e aperto: l’obiettivo, le regole, il risultato. La forza arriva quando agisci e ti si vede.','Quando non sai che cosa fare, non tenerlo dentro: raccontalo a qualcuno, mostra una bozza, comincia.'],
 n:['La tua forza è nel silenzio','Senti le cose meglio di come le spieghi. La forza arriva tra i tuoi e dove non bisogna dimostrare niente.','Non decidere le cose importanti di corsa e davanti a tutti. Resta un po’ in solitudine con il pensiero e lascialo posare.'], sleep:'Non si parla di sonno. Si può amare la notte con una carta di giorno e alzarsi presto con una di notte: conta da dove prendi la forza, non a che ora.',
 day:'La tua è una carta di giorno', night:'La tua è una carta di notte', flip:'E se fosse il contrario?', back:'Torna alla mia carta', other:'Sarebbe così con una nascita nell’altra metà della giornata.', edge:'Il Sole era vicinissimo all’orizzonte. Se l’ora di nascita non è esatta, può essere tutto al contrario. Leggi le due versioni e scegli quella in cui ti riconosci.',
 no:'Per sapere se la tua è una carta di giorno o di notte serve l’ora di nascita. Basta anche approssimativa: mattina, giorno, sera o notte.', yours:'Nella tua carta', from:'È una tradizione antica, di circa duemila anni. Dove stava il Sole è calcolato con precisione, mentre il significato è un’interpretazione, non un fatto dimostrato.',
 c:{light:'Luce principale', help:'Aiuto principale', soft:'Severità amica', test:'Maestro difficile'},
 t:{sun:['Ti guida il Sole: un obiettivo, il tuo nome e un lavoro in cui credi. Quando c’è qualcosa per cui alzarsi, il resto va a posto da sé.','Una volta a settimana fai una cosa che ti riempie d’orgoglio e mostrala agli altri.'],
  moon:['Ti guida la Luna: i sentimenti, le persone care e la sensazione di casa. Quando dentro c’è calma, riesce quasi tutto.','Prima sonno, cibo e una conversazione calda, poi le decisioni. Per te non è un lusso, è la base.'],
  jupiter:['L’aiuto arriva da persone con più esperienza, dallo studio, dalla strada e dalla fiducia nel bene. Spesso la porta si apre appena chiedi.','Chiedi in modo diretto e accetta di imparare. La tua fortuna ama le domande coraggiose.'],
  venus:['L’aiuto arriva da amore, amicizia, bellezza e capacità di accordarsi. Gli altri fanno di più per te quando stanno bene in tua compagnia.','Cura le relazioni e circondati di cose belle. Una richiesta gentile ti dà più di una discussione.'],
  saturn:['La disciplina lavora per te. Regole, scadenze e pazienza all’inizio sembrano noiose, poi danno un risultato solido.','Datti una sola regola semplice e rispettala per un mese. A te riesce più facile che a molti.'],
  mars:['Coraggio e rabbia lavorano per te. Si svegliano al momento giusto, ti proteggono e ti aiutano ad arrivare in fondo.','Quando ti arrabbi, chiediti che cosa vuoi proteggere e fai un passo concreto.'],
  marsT:['La parte più difficile sono rabbia, fretta e discussioni. Qui è facile scottarsi, ma col tempo nasce un vero coraggio.','Fai una pausa prima di una risposta dura e lascia muovere il corpo. Prima espira, poi parla.'],
  saturnT:['La parte più difficile sono solitudine, senso di colpa e il pensiero «non mi impegno abbastanza». Col tempo da qui cresce un grande appoggio interiore.','Non portare tutto senza aiuto. Di’ ad alta voce la tua paura a chi ti è vicino: diventa subito più piccola.']}};
MIGHT.it = {nav:'Il tuo pianeta più forte', p:'Ogni pianeta nella carta ha la sua forza: uno parla forte, un altro si sente appena. Più alta è la colonna, più facilmente ti riesce ciò che lo riguarda. Tocca un pianeta qualsiasi.',
 best:'Il più forte', quiet:'Il più silenzioso', rank:(n,a)=>`Posto ${n} di ${a}`, how:'Come si vede', use:'Come usarlo', low:'Quando tace', help:'Che cosa lo sveglia', why:'Perché', none:'Niente lo rafforza e niente lo ostacola: il pianeta lavora in modo regolare.',
 notime:'Senza l’ora di nascita si conta solo una parte dei segnali. Aggiungi l’ora e i posti possono cambiare.', from:'I punti per i segni vengono da un’antica tabella medievale. Per il posto nella carta, il momento del giorno e il moto all’indietro i pesi sono stabiliti nell’app con le stesse regole: nei libri non ci sono numeri unici. Urano, Nettuno e Plutone non sono inclusi: la vecchia tabella è nata prima della loro scoperta. Un pianeta silenzioso non è cattivo, ha solo bisogno di più attenzione.',
 w:{dom:'è nel suo segno, come a casa', exa:'è in un segno d’onore', tri:'è nel suo elemento', det:'è in un segno che gli è estraneo', fal:'è nel segno in cui fa più fatica', ang:'occupa il posto più visibile della carta', good:'occupa un buon posto nella carta', dim:'è in una parte tranquilla della carta', hid:'è nella parte più nascosta della carta', sect:'lavora nel suo momento del giorno', ret:'nel giorno della nascita andava all’indietro', sun:'è troppo vicino al Sole, la cui luce lo copre'},
 pl:{sun:['Il dono di brillare','Ti notano e sai che cosa vuoi. Accanto a te gli altri diventano più sicuri.','Prendi un ruolo in cui si vede il tuo nome. Di’ «l’ho fatto io» senza imbarazzo.','È difficile capire che cosa vuoi proprio tu, ed è facile finire nell’ombra.','Ogni giorno una decisione solo per te e una cosa per cui meriti un complimento.'],
  moon:['Il dono di sentire','Capisci presto l’umore delle persone e crei una sensazione di casa. Vengono da te per il calore.','Fidati del primo sentimento e scegli persone con cui c’è calma.','I sentimenti arrivano in ritardo o ti coprono senza preavviso.','Sonno, acqua, cibo caldo e la domanda «che cosa sento adesso?» almeno una volta al giorno.'],
  mercury:['Il dono di pensare e parlare','Capisci al volo, trovi le parole e colleghi le persone alle idee.','Scrivi, spiega, tratta. La tua parola apre porte, e puoi farti pagare per questo.','I pensieri si confondono e le parole giuste arrivano dopo la conversazione.','Scrivi i pensieri e prepara tre frasi prima di un incontro importante.'],
  venus:['Il dono di piacere e apprezzare','Attiri le persone, senti la bellezza e sai far piacere.','Unisci gusto e lavoro, chiedi con dolcezza, circondati di cose belle.','È difficile credere che ti amino senza motivo, ed è difficile regalarti gioia.','Un piccolo piacere al giorno senza motivo e un semplice «grazie» ai complimenti.'],
  mars:['Il dono di agire','Cominci in fretta, difendi ciò che è tuo e non temi il difficile.','Prendi cose con un obiettivo e una scadenza chiari, dai movimento al corpo.','La rabbia si accumula in silenzio, e cominciare a volte è la parte più dura.','Passi brevi di dieci minuti, sport e un onesto «questo non mi piace».'],
  jupiter:['Il dono di vedere in grande','Credi nel bene e la gente ti segue. Le occasioni sembrano arrivare da sole.','Studia, viaggia, chiedi di più. Prometti un po’ meno di quanto vorresti.','Sembra che la fortuna tocchi agli altri, e sognare imbarazza.','Nota ogni giorno una fortuna e di’ «sì» a qualcosa di nuovo una volta al mese.'],
  saturn:['Il dono di mantenere la parola','Su di te si può contare. Sai aspettare e arrivare a un risultato solido.','Costruisci ciò che è fatto per durare anni. Il tempo lavora per te.','Le scadenze pesano, l’ordine regge male o, al contrario, diventa una punizione.','Una regola semplice, una scadenza e il riposo scritto in calendario.']}};
LONG.it = {h:'I capitoli della tua vita', p:'Qui non si vedono anni singoli, ma grandi tratti. Ogni blocco è un capitolo che dura molti anni. Più è alto, più in quel capitolo si vedono il tuo lavoro e il tuo nome. Tocca un blocco.',
 here:'Adesso sei qui', ages:(a,b)=>`Età ${a}–${b}`, till:a=>`Dai ${a} anni in poi`, theme:h=>`L’area principale di questo capitolo: ${h}.`,
 lv:{top:['Vetta','In questi anni ti si vede meglio. Grandi passi, riconoscimento e decisioni importanti si concentrano più spesso qui.','Esci alla luce: mostra il lavoro, chiedi un ruolo più grande, di’ di sì alle cose audaci.'], mid:['Salita','Il lavoro cresce, ma senza eventi clamorosi. Qui arrivano le persone giuste e le svolte importanti.','Rafforza ciò che funziona e non temere di cambiare direzione se ti sta stretta.'], calm:['Preparazione','È tempo di imparare, provare e raccogliere le forze. Da fuori si vede poco, ma dentro nascono le basi.','Non confrontarti con chi adesso è in vetta. Impara, raccogli esperienza, trova la tua gente.']},
 next:'Tratti forti dentro i capitoli', nextp:'Ogni capitolo si divide in parti più brevi. Ecco le più vicine in cui lavoro e nome vengono avanti:', no:'Nei prossimi quindici anni non ci sono tratti così, la crescita è regolare.', turn:d=>`Svolta: ${d}. Qui la strada cambia spesso direzione, ed è normale.`,
 s:['Tratto forte del capitolo','Un lungo periodo in cui lavoro e nome vengono avanti. Va bene per iniziare qualcosa di grande.','Calcolo per capitoli della vita, un antico metodo greco.'],
 edge:'Il calcolo è vicino a un confine: se l’ora di nascita è sbagliata anche di pochi minuti, i capitoli possono essere altri.', from:'Questo metodo ha circa millenovecento anni ed è stato descritto da Vettio Valente. È sensibile all’ora di nascita: un’ora di errore può spostare tutti i capitoli. Mettilo alla prova sul passato: se le vette hanno coinciso con i tuoi anni importanti, il calcolo fa per te. Non ci sono prove che sia preciso.', notime:'Per i capitoli della vita serve l’ora esatta di nascita.'};
}
