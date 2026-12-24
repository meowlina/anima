/* собрано build_lang.py из i18n/es */
{
PACKS.es = {
SIGNS:['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'],
SIGN_IN:['en Aries','en Tauro','en Géminis','en Cáncer','en Leo','en Virgo','en Libra','en Escorpio','en Sagitario','en Capricornio','en Acuario','en Piscis'],
ELS:['Fuego','Tierra','Aire','Agua'],
NAMES:{sun:'Sol',moon:'Luna',mercury:'Mercurio',venus:'Venus',mars:'Marte',jupiter:'Júpiter',saturn:'Saturno',uranus:'Urano',neptune:'Neptuno',pluto:'Plutón',node:'Nodo Norte',chiron:'Quirón',lilith:'Lilith',asc:'Ascendente',mc:'MC'},
IN_SIGN:{
sun: split(`
Valor para empezar sin garantías|Impaciencia: el interés se apaga cuando termina la novedad|Sientes que existes cuando actúas. Esperar un permiso te quita energía; empezar te la devuelve.
Estabilidad y capacidad de llegar a un resultado tangible|Terquedad y miedo a perder lo conocido|Te reconoces en lo que se puede tocar, guardar y conservar. El ritmo es lento, pero lo que construyes dura.
Una mente viva que une personas e ideas|Dispersión: mucho empezado, poco vivido hasta el final|Vives en el intercambio. Sin conversaciones e información nuevas parece que la vida se detiene.
Memoria profunda de los sentimientos y el don de crear a «los tuyos»|Las ofensas se guardan en silencio y por mucho tiempo|Tu yo se apoya en la seguridad emocional. Por fuera puede haber un caparazón, y poca gente sabe cuánto sientes debajo.
Generosidad, calidez, capacidad de encender a los demás|Dependencia dolorosa del reconocimiento|Necesitas ser una fuente de luz, no un detalle en la historia de otros. Sin respuesta te apagas, aunque rara vez lo admites.
Precisión, oficio, talento para mejorar las cosas|Un crítico interior que nunca se toma vacaciones|Te respetas por la utilidad y la calidad. El riesgo es que «suficientemente bien» no llegue nunca.
Sentido de la medida, diplomacia, gusto|Tu opinión se pierde al querer agradar a todos|Te ves en el espejo de las relaciones. Se madura cuando eliges un lado, aunque alguien se disguste.
Fuerza psicológica, lealtad, capacidad de atravesar crisis|Control y sospecha en lugar de pedir cercanía|Vives en la profundidad. Lo superficial te cansa, y lo auténtico te asusta y te atrae a la vez.
Fe en lo mejor, mirada amplia, honestidad|Más promesas que fuerzas para cumplirlas|Necesitas un horizonte: un viaje, un estudio, un sentido. Sin una gran meta empiezas a pelearte con lo pequeño.
Resistencia, responsabilidad, planes a largo plazo|Sentimientos aplazados para un «después» que no llega|Te construyes como una montaña: despacio y en serio. Con los años, por dentro todo se vuelve más ligero y joven.
Mirada independiente y olfato para el futuro|Distancia fría cuando alguien se acerca demasiado|Conservas tu identidad siendo diferente. La paradoja: necesitas la libertad y también tu grupo.
Empatía, imaginación, sensibilidad para lo no dicho|Perderte en los demás y huir de la realidad|Los límites de tu yo son finos. Absorbes el ambiente y a menudo no sabes dónde termina el ánimo de otra persona.`),
moon: split(`
Recuperación emocional rápida, sentimientos directos|Arrebatos de los que luego te arrepientes|El sentimiento se vuelve acción enseguida. Es más fácil enfadarte que admitir que duele.
Calma, lealtad, consuelo hecho de calor y hogar|Quedarte en lo conocido aunque ya no te alimente|La seguridad es física: comida, sueño, contacto, dinero en la cuenta. Los cambios bruscos te golpean más de lo que se ve.
Ligereza, capacidad de poner nombre a cualquier emoción|Una mente ansiosa que de noche no calla|Vives los sentimientos hablando. Sin alguien con quien hablar, la emoción da vueltas en la cabeza.
Cuidado profundo e intuición fuerte|Cambios de humor y apego al pasado|Las emociones llegan en oleadas. Recuerdas el tono de una frase dicha hace años: eso te ayuda a entender a la gente y te cuesta soltar.
Corazón cálido, talento para la fiesta|El orgullo esconde la herida: «estoy bien»|Necesitas sentir que para alguien eres lo primero. Lo das a entender con indirectas y te duele cuando no las captan.
Cuidado hecho de gestos, atención a los detalles|Ansiedad disfrazada de control y crítica|Para calmarte pones orden. Lo más difícil es aceptar cuidados sin haberlos merecido.
Tacto, necesidad de belleza y acuerdo|Conflicto aplazado hasta que es tarde|Sientes el disgusto ajeno casi en el cuerpo. Suavizas y olvidas preguntarte qué quieres.
Capacidad de sentir hasta el fondo y no temer el dolor ajeno|Celos, pruebas, una cuenta secreta de ofensas|La confianza se da una vez y para mucho tiempo. La traición la recuerda el cuerpo, no solo la memoria.
Optimismo, esperanza que vuelve pronto|Huir hacia los planes en vez de vivir la tristeza|Te curan el movimiento, el camino, la risa y el sentido. Saltas los sentimientos pesados, pero te esperan a la vuelta de la esquina.
Autocontrol, fiabilidad en los problemas|La sensación de que solo puedes contar con tus fuerzas|Tus sentimientos aprendieron pronto a ser adultos. Pedir ayuda parece debilidad, pero quienes te quieren lo están esperando.
Mente clara en las emociones, amistad sin presión|Distancia justo cuando hace falta cercanía|Miras tus sentimientos desde fuera. Te calman la comprensión y la libertad; el exceso de atenciones te ahoga.
Sensibilidad inmensa, imaginación creativa|Tomar como tuyas las emociones ajenas|Eres como una puerta abierta. La soledad y el agua, la música y el sueño son tu higiene de los sentimientos.`),
mercury: split(`
Decisiones rápidas, palabras directas|Interrumpir, sacar conclusiones antes del final de la frase|El pensamiento es una chispa: tu mejor idea llega primero.
Minuciosidad, mente práctica|Te cuesta cambiar de opinión incluso ante los hechos|Piensas despacio y recuerdas para siempre, sobre todo con las manos y la experiencia.
Aprendes al vuelo, oído para los idiomas|Superficialidad, veinte pestañas abiertas a la vez|La mente juega en varios tableros y se aburre con uno solo.
Memoria, capacidad de oír entre líneas|Subjetividad: la lógica se tiñe de ofensa|Piensas en imágenes y recuerdos; un dato se queda si detrás hay una emoción.
Palabra convincente y viva|Una crítica a la idea la sientes como una crítica a ti|Hablas y te escuchan. Tus pensamientos necesitan un escenario.
Análisis, palabras precisas|Atasco en detalles y dudas|Ves el error antes que el conjunto. Una herramienta rara y una vecina que cansa.
Ver los dos lados|Sopesar sin fin en lugar de decidir|Tu pensamiento nace en el diálogo: cara a cara es más agudo que en soledad.
Intuición de detective|Sospecha y palabras que tocan el punto sensible|Oyes lo que no se dice. Tus preguntas llegan más hondo de lo que resulta cómodo.
Grandes ideas, don de enseñar e inspirar|Exageración, descuido de los detalles|La mente va directa al sentido y junta las pruebas después.
Pensamiento estratégico, estructura clara|Pesimismo vestido de realismo|Piensas por etapas y plazos. Pocas palabras, pero se puede construir sobre ellas.
Originalidad, pensamiento adelantado a su tiempo|Discutir por discutir, teorías obstinadas|Las ideas llegan como un relámpago, y luego hay que explicar el camino.
Saber intuitivo, mente poética|Distracción, lógica difícil de explicar|Absorbes el sentido entero, como la música. La precisión hay que entrenarla aparte.`),
venus: split(`
Audacia en el amor, capacidad de encender|Enfriamiento después de la conquista|Amas con ardor y enseguida. Te gustan las chispas visibles y las intenciones claras.
Sensualidad, fidelidad, gusto por la vida|Posesividad|Para ti el amor vive en el cuerpo, en las cosas y en la constancia.
Coqueteo, ligereza, interés por la persona|Los sentimientos se comentan en lugar de vivirse|Te enamoras de una conversación. El aburrimiento lo estropea todo antes que una pelea.
Ternura, entrega, capacidad de crear hogar|Retener con cuidados y con culpa|Amas como quien arropa con una manta, y esperas lo mismo sin palabras.
Amor generoso, de fiesta|Necesidad de pruebas y atención|El amor tiene que verse. Las medias tintas y lo vago hieren tu dignidad.
Cuidado en lo pequeño, selectividad|Exigencia, y la sensación de que el amor hay que merecerlo|Muestras el sentimiento ayudando. Recibir amor te cuesta más que darlo.
Encanto, vida en pareja, ojo para la belleza|Miedo a la soledad, decir que sí para tener paz|La belleza y la reciprocidad te hacen falta como el aire.
Pasión, entrega absoluta|Todo o nada, celos, pruebas|Amas por entero y notas la falsedad enseguida. Las historias ligeras rara vez te llenan.
Libertad, humor, generosidad|Huida cuando la cosa va en serio|Te atrae la gente que viene de lejos, con una historia y un horizonte.
Fiabilidad, intenciones serias|Una reserva que parece frialdad|Pones a prueba el amor con el tiempo y los hechos. Lo que eliges, lo cuidas.
Amistad dentro del amor, tolerancia con las rarezas|Distancia ante las exigencias|Necesitas a alguien con quien estar cerca y también, a veces, lejos.
Romanticismo, compasión, perdón|Idealizar, ir de salvavidas|Amas el potencial de una persona más que a la persona. De ahí los milagros y las decepciones.`),
mars: split(`
Voluntad potente, reacción inmediata|Genio vivo, trabajo a tirones|La energía es directa y limpia: veo, quiero, voy. Necesita deporte y una meta; si no, busca pelea.
Aguante, tenacidad|Paciencia larga, luego explosión|Aceleras despacio, pero es casi imposible detenerte.
Agilidad, saber luchar con palabras|La energía se va en hablar de lo que hay que hacer|Actúas deprisa en varios frentes y pierdes fuerza en la monotonía.
Defender a los tuyos, tenacidad que nace del sentimiento|Agresividad pasiva en lugar de «siento rabia»|Actúas por oleadas, según el ánimo. Por los tuyos puedes con todo.
Empuje, carisma, capacidad de guiar|El orgullo no te deja dar un paso atrás a tiempo|Actúas a lo grande, sobre todo cuando se ve.
Acción precisa y de calidad|Exceso de detalles, irritación con lo imperfecto|Tu fuerza es el método: paso a paso hasta donde otros se rinden.
Estrategia, capacidad de negociar|La rabia se niega y sale como frialdad|Actúas a través de alianzas. Decidir por tu cuenta cuesta más que convencer a dos personas.
Concentración de hierro, ausencia de miedo|Rencor acumulado, venganza con silencio|No muestras cuánto lo quieres. Golpeas una vez y en el sitio exacto.
Entusiasmo, fe en el éxito|Empezar con ganas sin contar las fuerzas|Te da energía una meta más allá del horizonte. La rutina se la come.
Disciplina, ambición, sangre fría|El trabajo en lugar de la vida|Tu fuerza se enciende con la responsabilidad. Por un resultado sabes aguantar.
Jugadas insólitas, independencia|Rebeldía contra cualquier «tienes que»|Actúas según tu propio plan. Bajo presión pierdes toda la fuerza.
Flexibilidad, acción intuitiva|Fuga de energía, evitar el conflicto|Llegas a la meta por una corriente lateral. Se te puede inspirar, no obligar.`),
asc: split(`
Franqueza, energía viva|Tus maneras parecen más duras de lo que sientes por dentro|Entras en lo nuevo corriendo. La gente ve empuje y rara vez adivina las dudas.
Presencia tranquila y atractiva|Lentitud para entrar en los cambios|Transmites confianza. Meterte prisa es inútil.
Sociabilidad, aire siempre joven|Pueden no tomarte en serio|Recibes al mundo con una pregunta. La cara y las manos hablan antes que las palabras.
Suavidad, calidez que invita|Cerrarte ante la menor amenaza|Primero tanteas el ambiente. La confianza te abre poco a poco.
Brillo, dignidad, calidez|La seguridad que muestras hace difícil pedir apoyo|Se fijan en ti aunque no lo tengas planeado.
Compostura, atención|Tensión y autocontrol en público|Parece que sabes cómo se hacen las cosas. Por dentro hay una inspección en marcha.
Encanto, tacto, buenas maneras|Una máscara de amabilidad|Contigo se está bien desde los primeros minutos. A los demás les cuesta ver qué no te gusta.
Magnetismo, mirada fuerte|Se nota una distancia y algo de respeto|Ves más de lo que muestras, y eso se percibe sin palabras.
Apertura, humor, energía que inspira|La impresión de que siempre te va todo bien|Recibes al mundo como un viaje. Detrás de la ligereza no suelen notar tu parte seria.
Compostura, autoridad|Das impresión de frialdad y de tener más años|La vida empezó con un «hay que». Con los años la cara y el carácter se aligeran.
Originalidad, cordialidad|Impresión de distancia|Desde el principio te quedas un poco al margen, y eso es justo lo que atrae.
Una imagen suave y cambiante|La gente proyecta en ti lo que espera|Eres como el agua: cada quien ve lo suyo. Recuerda quién eres cuando no hay público.`)},
J_SIGN:['cuando te arriesgas antes que los demás','cuando te tomas tu tiempo y ahorras','a través de contactos, textos y estudio','a través del hogar, la familia y la confianza','cuando subes al escenario y compartes con generosidad','a través del oficio y la utilidad','a través de socios, alianzas y belleza','a través de crisis, psicología y recursos compartidos','a través del estudio, los viajes y la fe en algo más grande','a través de la estrategia y la paciencia','a través de comunidades e ideas insólitas','a través de la creatividad, la compasión y la intuición'],
S_SIGN:['Da miedo actuar sin aprobación. La lección: el derecho a tomar la iniciativa.','Miedo a que falte. La lección: tu valor no es el saldo de tu cuenta.','Miedo a decir una tontería. La lección: hablar antes de que la frase sea perfecta.','Los sentimientos parecen peligrosos. La lección: encontrar un hogar dentro de ti.','Miedo a salir a la luz y no recibir reconocimiento. La lección: el derecho a brillar sin tener que merecerlo.','Miedo al error. La lección: calidad sin castigarte.','Miedo a depender en la pareja. La lección: un acuerdo honesto en vez de complacer.','Miedo a perder el control. La lección: una confianza que soporta la verdad.','Crisis de fe. La lección: una filosofía propia en vez de verdades prestadas.','Miedo a no estar a la altura. La lección: una autoridad que nace dentro, no en un cargo.','Miedo a quedarte fuera. La lección: tu grupo sin perderte.','Culpa difusa y ansiedad. La lección: dar forma a los sentimientos sutiles.'],
HOUSE:['aspecto y carácter','dinero y valor propio','palabra, estudio, entorno cercano','hogar, familia, raíces','amor, creatividad, hijos','rutina, trabajo, cuerpo','pareja y matrimonio','intimidad, crisis, dinero compartido','extranjero, estudios, visión del mundo','carrera y reputación','amistades, comunidades, planes','soledad, secretos, inconsciente'],
IN_HOUSE:{
sun:['Se te nota enseguida; la vida gira en torno a definir quién eres.','El respeto por ti está ligado al dinero que ganas.','Tu camino pasa por la palabra, el estudio y los contactos.','Las raíces y el hogar te definen más de lo que parece.','Revives cuando creas, te enamoras y juegas.','Tu fuerza está en el oficio de cada día.','Descubres quién eres a través de tu pareja; la soledad parece incompleta.','Llegas a ser tú a través de crisis, confianza y renacer.','Te forman el extranjero, el estudio y la búsqueda de sentido.','La vida te pide un papel público y un nombre.','Te abres en equipo y entre gente afín.','Mucho de ti queda oculto; la fuerza llega en el silencio.'],
moon:['Los sentimientos se te leen en la cara.','Tu calma depende de los ahorros.','Te calman la conversación y el movimiento.','El hogar es para ti todo un universo emocional.','Los sentimientos buscan juego y creatividad.','El ánimo se nota enseguida en el cuerpo y la rutina.','Tu clima emocional depende de tu pareja.','Percibes los secretos ajenos y temes las pérdidas repentinas.','El alma está tranquila en el camino y lejos de casa.','La gente se encariña fácilmente con tu imagen pública.','Las amistades se vuelven familia.','Los sentimientos a menudo no están claros ni para ti; los sueños importan.'],
mercury:['Hablas antes de presentarte.','Ganas con palabras e ideas.','La mente está en su elemento: idiomas, textos, personas.','Los pensamientos vuelven al hogar y al pasado.','Un pensamiento creativo y juguetón.','Talento para los sistemas, el análisis y el oficio.','Necesitas a alguien con quien sea interesante hablar.','Mente investigadora: psicología, secretos, dinero.','Aprendes y enseñas, entras con facilidad en otras culturas.','Carrera a través de la palabra, los textos o el comercio.','Las ideas nacen entre tu gente.','Piensas en silencio; sabes mucho y no lo dices.'],
venus:['Encanto natural y cuidado de la belleza.','Atraes cosas y dinero con tu gusto.','Encantas con las palabras.','Para ser feliz necesitas una casa bonita.','El romance y el talento van de la mano.','El amor nace en el trabajo y el cuidado.','Fuerte necesidad de unión y capacidad de cuidarla.','Amor profundo, con recursos compartidos y un secreto.','Te atraen personas extranjeras, quienes enseñan, los viajes.','El encanto ayuda a tu carrera.','El amor crece de la amistad.','Tendencia a sentimientos secretos o de sacrificio.'],
mars:['Empuje, espíritu deportivo, un desafío en el aspecto.','El dinero lo consigues luchando y moviéndote.','Lengua afilada, debates, velocidad.','La independencia se forjó en casa; la energía hierve a puerta cerrada.','Pasión, emoción, competición.','Trabajas hasta el agotamiento; el cuerpo necesita ejercicio.','Parejas fuertes, conflictos encendidos.','Intensidad en la intimidad y en las crisis.','Luchas por tus convicciones.','Ambición y rivalidad en la carrera.','Llevas la iniciativa en el grupo.','La rabia se esconde y se gasta en secreto.'],
jupiter:['El optimismo y la generosidad abren puertas.','El dinero viene fácil y fácil se va.','Suerte a través del saber y los contactos.','Una casa de puertas abiertas; apoyo de la familia.','Suerte en la creatividad y el amor.','Buenas condiciones y buena gente en el trabajo.','La pareja trae crecimiento.','La ayuda llega en la crisis; los recursos compartidos te sostienen.','Suerte en el extranjero y en los estudios.','La reputación y la gente influyente trabajan a tu favor.','Amistades influyentes y amables.','Protección invisible: todo se resuelve en el último momento.'],
saturn:['Maduras pronto y te miras con severidad.','Dinero a través de la disciplina, miedo a que falte.','Cautela en las palabras, fuerza en el saber profundo.','Sentido del deber hacia la familia.','Cuesta jugar y pedir amor.','Responsabilidad por todo, riesgo de sobrecarga.','Uniones serias, mejores en la madurez.','La confianza llega despacio, pero dura.','Los estudios y la fe cuestan esfuerzo y se vuelven apoyo.','Una larga subida hacia una autoridad verdadera.','Pocas amistades, pero de años.','Un trabajo interior solitario que nadie conoce.'],
uranus:['Diferencia y giros bruscos.','Ingresos a saltos, trabajo por tu cuenta.','Pensamientos como relámpagos.','Mudanzas o una familia poco común.','El amor es repentino.','Necesitas un horario libre.','Una pareja poco común, gran necesidad de libertad.','Cambios repentinos en la intimidad y las finanzas.','Estudios insólitos, cambio brusco de ideas.','Una carrera con giros inesperados.','Un círculo de gente original.','Revelaciones del inconsciente.'],
neptune:['Una imagen misteriosa, piel fina.','El dinero se escapa si no lo apuntas; talento para ganar con la creatividad.','Imaginación, confusión en los datos.','Un secreto de familia o un hogar idealizado.','Romanticismo e inspiración.','Un cuerpo sensible; importa una rutina limpia.','Idealizas a tu pareja.','Profundidad mística, límites finos en la intimidad.','Búsqueda espiritual.','Vocación creativa o de ayuda.','Sueños, ilusiones sobre las amistades.','Intuición fuerte y sueños.'],
pluto:['Magnetismo y capacidad de renacer.','El tema del poder y el dinero.','La palabra como arma y medicina.','Guiones familiares profundos que estás cambiando.','Pasiones y creatividad fuerte.','Obsesión por el trabajo.','Las relaciones te cambian desde los cimientos.','Fuerza psicológica, interés por lo prohibido.','Un cambio total de visión del mundo.','Deseo de influencia.','Grupos fuertes, lucha por un papel.','Fuerza oculta y miedos profundos.'],
node:['Aprender a elegirte.','Construir tus propios apoyos.','Hablar y preguntar.','Crear un hogar, por dentro y por fuera.','Arriesgar, crear, disfrutar.','Poner orden paso a paso.','Aprender a ser dos.','Confiar y compartir.','Seguir el sentido hacia el mundo grande.','Salir a un lugar visible.','Trabajar por un futuro común.','Confiar en el silencio y soltar.'],
chiron:['La herida «algo falla en mí»; el don de sostener la identidad de otros.','Herida del valor propio; el don de ver el valor ajeno.','Herida de quien no fue oído; el don de encontrar palabras.','Herida del hogar; el don de crear seguridad.','Herida de una infancia sin amor suficiente; el don de encender la alegría.','Herida de la imperfección; el don de curar con hechos.','Herida del rechazo; el don de entender a las parejas.','Herida de la traición; el don de acompañar en las crisis.','Herida de la fe; el don de guiar.','Herida de la falta de reconocimiento; el don de dirigir.','Herida de quedarse fuera; el don de reunir a los suyos.','Herida de la soledad; el don de una compasión profunda.']},
LILITH:['Un deseo oculto de ganar a cualquier precio y una rabia que da vergüenza.','Una atracción oculta por el lujo y la posesión, miedo a admitir «quiero».','La tentación de los juegos de palabras y el doble juego, sed de saberlo todo de todos.','La necesidad secreta de tener toda la atención, manipulación a través del cuidado.','Sed de adoración escondida tras la modestia o la ironía.','Búsqueda obsesiva de pureza y perfección, vergüenza del cuerpo.','Poder a través del encanto, miedo al abandono.','Atracción por lo prohibido, el poder y la cercanía peligrosa.','Ganas de tener siempre la razón y ningún compromiso.','Hambre secreta de estatus y miedo a la debilidad.','Necesidad de escandalizar, frialdad como arma.','La tentación de desaparecer, disolverse, hacer de víctima o de quien salva.'],
NODE_SIGN:['de complacer a los demás a tu propio «yo quiero»','del drama a la calma y los valores sencillos','de las verdades hechas a la curiosidad','del control a la ternura','de la multitud a tu brillo personal','del caos al orden y la utilidad','del juego en solitario a la pareja','de la comodidad de siempre a la profundidad','de los detalles a un gran sentido','de la dependencia familiar a tu propia cumbre','del hambre de atención a una causa común','del control de los detalles a la confianza'],
PARTNER:['Atraes a personas directas, audaces, a veces bruscas. Te importa que tomen la iniciativa.','Necesitas a alguien tranquilo, físico, fiable. Prefieres los hechos a las promesas.','Te atrae la gente lista, ligera, conversadora. Su inconstancia es parte del encanto y de tu inquietud.','Atraes a personas cariñosas y vulnerables; la relación pronto se vuelve familia.','Te atraen las personas brillantes y orgullosas. La unión vive de la admiración mutua.','Te gusta la gente serena y atenta; el amor pasa por la ayuda y la vida diaria.','Buscas igualdad, tacto y belleza; se complica cuando ambos evitan la discusión.','Atraes a personas fuertes y reservadas; la relación cambia a ambos.','Necesitas a alguien con horizonte: de otro país, del estudio o de los viajes.','Eliges a personas maduras y ambiciosas, a veces mayores.','Te atrae la gente insólita y libre; la amistad importa más que el ritual.','Te atraen las personas suaves, creativas, misteriosas; cuida que el amor no se vuelva un rescate.'],
MONEY:['El dinero llega con iniciativa y velocidad. Punto débil: gastos por impulso.','Sabes ahorrar y conoces el precio de las cosas. Tus ingresos aman la estabilidad.','Varias fuentes a la vez: textos, ventas, mediación. Lleva las cuentas.','Los ingresos están ligados al cuidado, el hogar y la familia, y dependen del ánimo.','Ganas con tu nombre y tu creatividad, y te encanta gastar con estilo.','Los ingresos crecen con el oficio. Tiendes a cobrar menos de lo que vale el trabajo.','Dinero a través de socios, estética, negociación.','Talento para el dinero ajeno: inversiones, porcentajes, proyectos en crisis.','Ingresos por el saber, el extranjero, la enseñanza. El riesgo es el optimismo en vez del cálculo.','Crecimiento lento pero sólido. La disciplina trae más que la suerte.','Ingresos insólitos, tecnología, saltos. Necesitas un colchón.','Ingresos por creatividad y ayuda; el dinero se escapa sin que lo notes, lo automático ayuda.'],
CAREER:['Un negocio propio, deporte, gestión de emergencias, lanzar cosas nuevas.','Finanzas, belleza, comida, diseño, inmuebles.','Medios, idiomas, ventas, enseñanza, marketing.','Cuidado, psicología, hostelería, inmuebles.','Escenario, marca personal, dirección, trabajo con niños.','Análisis, medicina, edición, servicios, artesanía.','Derecho, diplomacia, moda, relaciones públicas, proyectos en alianza.','Psicología, investigación, finanzas, crisis, cirugía.','Educación, proyectos internacionales, edición, turismo.','Gestión, sector público, construcción, carreras largas.','Tecnología, ciencia, comunidades, proyectos sociales.','Arte, cine, música, terapia, causas benéficas.'],
BODY_SIGN:[['cabeza, ojos','Tensión en la cabeza por las prisas. Ayudan el deporte intenso y el sueño regular.'],['garganta, cuello','El estrés va al cuello y a la comida. Ayudan el calor, la voz, el canto, los paseos.'],['brazos, hombros, respiración','Una mente sobrecargada altera la respiración. Ayudan los ejercicios de respiración y las pausas sin pantallas.'],['estómago, pecho','Las emociones se notan en la digestión. Ayudan comer con calma y el agua.'],['corazón, espalda','El trabajo sin alegría agota. Ayudan el baile, la postura, el sol.'],['intestino','La ansiedad se siente en el vientre. Ayudan la comida sencilla y la rutina.'],['riñones, zona lumbar, piel','Señal de sobrecarga: se rompió el equilibrio. Ayudan el agua, los estiramientos, la belleza alrededor.'],['sistema reproductor','Los sentimientos reprimidos se acumulan en el cuerpo. Ayudan el descanso profundo y el agua.'],['caderas, hígado','Tendencia a los excesos. Ayudan caminar, correr y la medida.'],['rodillas, huesos, dientes, piel','Al cuerpo le faltan descanso y calor. Ayudan un ejercicio moderado y los estiramientos.'],['pantorrillas, vasos, sistema nervioso','La agitación altera el sueño. Ayudan el ritmo y el aire fresco.'],['pies, linfa, inmunidad','Absorbes el estrés ajeno. Ayudan dormir, nadar y el tiempo a solas.']],
EL_HI:['Mucho fuego: una energía brillante que se quema rápido. Planea antes la recuperación.','Mucha tierra: gran aguante, pero la señal de «basta» llega tarde.','Mucho aire: la cabeza trabaja sin días libres. El cuerpo pide suelo: pasos, manos, comidas a su hora.','Mucha agua: cómo te sientes depende de las emociones y de la gente cercana.'],
EL_LO:['Poco fuego: el arranque es lento. Ayudan la actividad por la mañana, el sol, las metas cortas.','Poca tierra: los horarios, la comida y el dinero no se arreglan por arte de magia. Hace falta un sistema, no fuerza de voluntad.','Poco aire: cuesta verte desde fuera. Ayudan un diario y las conversaciones.','Poca agua: notas tarde los sentimientos, cuando ya son cansancio.'],
T:{sun:'sentido de identidad',moon:'sentimientos',mercury:'mente y palabra',venus:'amor y gusto',mars:'voluntad y rabia',jupiter:'fe y crecimiento',saturn:'miedo y disciplina',uranus:'libertad',neptune:'sueño',pluto:'poder y profundidad'},
PAIR: pairs(`
sun-moon|Deseos y sentimientos tiran hacia el mismo lado, por dentro hay apoyo.|Quieres una cosa y necesitas otra. Ese desacuerdo hace crecer una fuerte motivación.
sun-mercury|Pensamiento y personalidad son uno; hablas con tu propia voz.|Pensamiento y personalidad son uno; cuesta verte desde fuera.
sun-venus|El encanto y el gusto te salen solos.|El amor por ti depende de si gustas.
sun-mars|La voluntad obedece: de la decisión al hecho hay un paso.|Un motor interior sin frenos: arrebatos, choques con la autoridad, gran valor.
sun-jupiter|Confianza natural en ti y suerte con la gente.|Sobrestimar tus fuerzas, prometer de más.
sun-saturn|Madurez y aguante; los resultados duran.|Un juez interior: la sensación de que el derecho a brillar hay que ganárselo.
sun-uranus|Independencia y originalidad sin guerra.|Giros bruscos y rebeldía cuando te encierran.
sun-neptune|La imaginación y la compasión alimentan tu personalidad.|Un «quién soy» borroso, ideales y decepciones.
sun-pluto|Fuerza de voluntad y capacidad de renacer.|Lucha por el poder y el control, también sobre ti.
moon-mercury|Los sentimientos encuentran palabras con facilidad.|La cabeza discute con el corazón; diálogos nocturnos contigo.
moon-venus|Suavidad, encanto cálido, el don de gustar.|Ternura a cambio de aprobación.
moon-mars|Valor emocional, defensa rápida de los tuyos.|La herida se vuelve rabia al instante.
moon-jupiter|Corazón generoso; la esperanza vuelve pronto.|Las emociones se desbordan; comida para consolarte y excesos.
moon-saturn|Aguante emocional, lealtad.|Sentimientos bajo llave, costumbre de arreglártelas sin ayuda.
moon-uranus|Libertad emocional, destellos de intuición.|Cercanía y distancia cambian a tirones.
moon-neptune|Sensibilidad rara, presentimientos, vena artística.|Los sentimientos ajenos como tuyos, gente idealizada.
moon-pluto|Vivencia profunda, capacidad de sanar.|Los sentimientos te toman por entero; miedo a perder y control.
mercury-venus|Palabra agradable, sentido del estilo.|Suavizas la verdad para no herir.
mercury-mars|Mente rápida, fuerza del argumento.|Las palabras hieren antes de que te des cuenta.
mercury-jupiter|Talento para enseñar, pensamiento amplio.|Muchas promesas y conclusiones hechas con la emoción.
mercury-saturn|Concentración profunda, precisión.|Miedo a decir una tontería, pensamientos pesados.
mercury-uranus|Ocurrencias brillantes, instinto técnico.|Agitación nerviosa; cuesta frenar la mente.
mercury-neptune|Poesía, lectura entre líneas.|Confusión, cosas sin decir, autoengaño.
mercury-pluto|Agudeza, fuerza de persuasión.|Pensamientos obsesivos, escarbar a cualquier precio.
venus-mars|Atracción y acción se entienden; fuerte magnetismo.|Altibajos en el amor: ternura y batalla codo con codo.
venus-jupiter|Generosidad, suerte en el amor y el dinero.|Excesos, amor por lo mejor más allá del presupuesto.
venus-saturn|Fidelidad, amor para años.|Miedo al rechazo, costumbre de ganarte el amor.
venus-uranus|Sentimientos frescos, uniones insólitas.|Comienzos y rupturas repentinos.
venus-neptune|Romanticismo y don artístico.|Te enamoras de una imagen y no ves a la persona.
venus-pluto|Amor profundo que transforma.|Celos y atracción por lo peligroso.
mars-jupiter|La suerte de quien se atreve, energía que inspira.|Las apuestas crecen más rápido que el cálculo.
mars-saturn|Fuerza bajo control, disciplina de hierro.|Acelerador y freno a la vez: la rabia crece, la salida se retrasa.
mars-uranus|Velocidad de rayo e inventiva.|Brusquedad, una prisa que trae accidentes.
mars-neptune|Actuar por inspiración, servir a un sueño.|Fuga de energía, intenciones poco claras.
mars-pluto|Una reserva enorme de fuerza, llegar hasta el final.|Una rabia que asusta, lucha hasta la victoria.
jupiter-saturn|Equilibrio entre crecimiento y cálculo.|La esperanza discute con el miedo; los proyectos crecen y luego se detienen.
saturn-uranus|Lo nuevo recibe una forma duradera.|Reglas viejas contra libertad.
saturn-neptune|El sueño se vuelve hecho.|Ansiedad sin dirección, dudas sobre el sueño.
saturn-pluto|Firmeza en tiempos duros.|Dureza contigo, miedo a perder el control.`),
TENDT:[['Impulsividad','Primero piensas y luego actúas. A veces durante demasiado tiempo.','La acción va por delante del pensamiento. La regla de una noche antes de las grandes decisiones te ahorrará muchas fuerzas.'],['Autocrítica','Te tratas con bastante suavidad.','Dentro vive alguien que examina con severidad. Te dio calidad y te quita la alegría por lo hecho.'],['Necesidad de control','Sueltas las situaciones con facilidad.','La incertidumbre es para ti peor que una mala noticia. El control suele tapar el miedo a que te fallen.'],['Celos y posesión','La libertad ajena casi no te molesta.','Te apegas con fuerza y sientes la amenaza antes que los hechos. Una pregunta directa funciona mejor que una prueba.'],['Idealizar a la gente','Ves a las personas con bastante claridad.','Te enamoras de una posibilidad y vives con la realidad. Mira tres meses de hechos, no una noche de palabras.'],['Sed de libertad','Estás mejor dentro de límites claros.','La presión te aleja más que una pelea. Acuerda de antemano tu espacio personal.'],['Empatía','Las emociones ajenas no te sacan de tu camino.','Lees a la gente sin palabras. Sin límites, ese don se vuelve agotamiento.'],['Gusto por el riesgo','Prefieres lo probado.','El riesgo te da vida. Decide aparte qué se puede arriesgar y qué no, nunca.'],['Ambición','El éxito importa menos que la calidad de vida.','Quieres más de lo que dices en voz alta. Nombra la meta y se irá la mitad de la tensión.'],['Reserva','Muchas cosas de ti se entienden enseguida.','La gente conoce tu portada. Cuéntale a la persona más cercana algo que sueles saltarte.']],
PROF:['Un año de comienzo personal: nueva imagen, nuevas decisiones.','Un año de dinero y valor propio.','Un año de estudio, textos, viajes, conversaciones.','Un año de hogar, familia, apoyo interior.','Un año de amor, creatividad, visibilidad.','Un año de rutina, trabajo y cuidado del cuerpo.','Un año de pareja: las uniones se vuelven el espejo principal.','Un año de profundidad: confianza, dinero compartido, cierres.','Un año de extranjero, estudios y sentido.','Un año de carrera y reputación.','Un año de amistades, comunidades y planes.','Un año de silencio, cierres y trabajo interior.'],
TR:{jupiter:['amplía','Júpiter trae crecimiento y una oportunidad'],saturn:['pone a prueba','Saturno pide honestidad y forma'],uranus:['sacude','Urano libera y rompe el patrón'],neptune:['difumina','Neptuno aumenta los sueños y la niebla'],pluto:['transforma','Plutón cambia las cosas de raíz']},
TR_ON:{sun:'tu sentido de identidad y tus metas',moon:'los sentimientos, el hogar y las costumbres',mercury:'los pensamientos, el estudio y los acuerdos',venus:'el amor, el gusto y el dinero',mars:'la voluntad, la energía y la rabia',asc:'tu imagen, los nuevos comienzos y las relaciones',mc:'la carrera y la reputación'},
TR_TIP:{jupiter:['Buen momento para pedir, empezar y mostrarte.','Hay muchas opciones: elige una y cuenta tus recursos.'],saturn:['Hazlo sólido: rutina, contrato, habilidad.','No te fuerces. Quita lo que sobra y termina lo principal.'],uranus:['Prueba lo nuevo; el cambio trabaja a tu favor.','Deja sitio a la libertad en los planes y no rompas nada en caliente.'],neptune:['Confía en la creatividad y la intuición.','Revisa dos veces datos y contratos, duerme más.'],pluto:['Tienes fuerza para un cambio profundo.','No luches por el control. Pregúntate qué es hora de soltar.']},
RANK:['As','Dos','Tres','Cuatro','Cinco','Seis','Siete','Ocho','Nueve','Diez','Sota','Caballero','Reina','Rey'],
SUITS:[['Bastos'],['Copas'],['Espadas'],['Oros']], card:(r,s) => `${r} de ${s}`,
MTIP:['Dirige la energía a una sola cosa.','Di en voz alta lo que sientes.','Escribe el pensamiento y compáralo con un hecho.','Da un paso práctico.'],
MAJ: lines(`
El Loco|un comienzo limpio, confianza en la vida, un paso sin mapa|imprudencia, o miedo al primer paso|Da un paso pequeño sin esperar a que todo esté listo.
El Mago|voluntad, destreza, tienes en las manos todo lo necesario|distracción, autoengaño, talento sin usar|Formula la meta en una frase y empieza hoy.
La Sacerdotisa|intuición, misterio, saber sin palabras|el ruido tapa la voz interior, secretos|No hables de tus planes. La respuesta ya está dentro.
La Emperatriz|fertilidad, belleza, cuidado, crecimiento|agotamiento por cuidar a otros, dependencia|Regálale al cuerpo placer y descanso; lo demás crecerá de ahí.
El Emperador|estructura, poder sobre tu vida, límites|rigidez, control, choque con la autoridad|Pon una regla y cúmplela.
El Sumo Sacerdote|enseñanza, tradición, fidelidad a los valores|reglas ajenas, formalidad, rebeldía|Pide consejo a quien ya recorrió este camino.
Los Enamorados|una elección del corazón, unión, deseos honestos|indecisión, elección aplazada|Elige aquello por lo que quieres responder.
El Carro|movimiento, victoria de la voluntad, dominio propio|tirones, pérdida de rumbo|Reúne los deseos opuestos bajo una sola meta.
La Fuerza|poder suave sobre el instinto, valor del corazón|dudas sobre ti, rabia reprimida|Actúa con suavidad y no retrocedas.
El Ermitaño|sabiduría, una pausa, luz interior|aislamiento, alejarte de la gente|Tómate un tiempo a solas con una pregunta concreta.
La Rueda de la Fortuna|un giro, un golpe de suerte, un ciclo|un viejo guion que se repite, retraso|Fíjate en qué se repite y responde de otra manera.
La Justicia|equilibrio, consecuencias, una decisión clara|injusticia, excusas|Mira los hechos como si fueran de otra persona.
El Colgado|una mirada nueva, una pausa voluntaria|estancamiento, un sacrificio inútil|Deja de empujar. Dale la vuelta a la pregunta.
La Muerte|cierre, liberación, cambio de piel|aferrarse a lo caducado|Cierra lo que ya terminó.
La Templanza|unir opuestos, curación, medida|extremos, prisa|Mezcla poco a poco: ni todo ni nada.
El Diablo|pasión, tentación, apego|salida de la dependencia, encuentro con la sombra|Di con honestidad qué te retiene y qué ganas con ello.
La Torre|la verdad que irrumpe, la caída de lo falso|miedo al cambio, crisis que se alarga|No repares lo que cae por un buen motivo.
La Estrella|esperanza, curación, inspiración|pérdida de fe, cansancio|Vuelve al sueño del que callas hace tiempo.
La Luna|inconsciente, sueños, incertidumbre|la niebla se levanta, los miedos tienen nombre|No decidas de noche. Espera los hechos.
El Sol|alegría, claridad, éxito|alegría bajo una nube, expectativas altas|Muéstrate. Ahora es el momento.
El Juicio|despertar, una llamada, perdón del pasado|culparte, una llamada perdida|Responde a lo que te llama desde hace tiempo.
El Mundo|culminación, plenitud, un nuevo nivel|casi listo, falta el punto final|Termina y celebra.`),
MIN:[`la chispa de una idea, inspiración|la chispa se apaga, salida en falso
planear, elegir la escala|miedo a lo desconocido
expansión, los barcos ya van en camino|retraso, mirada estrecha
fiesta, apoyo, un hogar propio|alegría aplazada
competencia, choque de opiniones|evitar el conflicto, o cansancio del conflicto
reconocimiento, victoria|éxito sin reconocimiento, orgullo
defender tu posición|defensa cuando el ataque ya terminó
velocidad, noticias, movimiento|prisa, plazos perdidos
firmeza, la última línea|agotamiento, sospecha
la carga de la responsabilidad|es hora de delegar y soltar lo que sobra
curiosidad, noticia de un proyecto nuevo|atención dispersa
impulso, aventura|genio vivo, carrera sin meta
carisma, seguridad cálida|envidia del éxito ajeno
liderazgo con visión|presión, intolerancia`,`corazón abierto, amor nuevo|cierre, sentimientos desbordados
reciprocidad, unión de dos|desacuerdo, intercambio desigual
amistad, alegría en compañía|chismes, alguien de más
aburrimiento, un regalo no aceptado|vuelve el interés por la vida
pena, mirar la pérdida|perdón, un paso adelante
nostalgia, una bondad del pasado|vivir de recuerdos
sueños, muchas tentaciones|claridad, una elección
dejar lo que ya no llena|miedo a marcharse
un deseo cumplido, satisfacción|vacío después de conseguirlo
plenitud emocional, familia|la imagen de la felicidad en lugar de la felicidad
noticias tiernas, sensibilidad|susceptibilidad, fantasías
romanticismo, una propuesta|palabras bonitas sin hechos
empatía, profundidad|disolverse en sentimientos ajenos
madurez emocional|reserva convertida en frialdad`,`claridad, una idea que se abre paso|confusión, palabras duras
punto muerto, ojos cerrados|una decisión madura
el dolor de la verdad, una ruptura|la herida cierra
descanso, recuperación|agotamiento, pausa aplazada
ganar a costa de la relación|reconciliación, fin de la discusión
paso hacia aguas tranquilas|lo pendiente viene detrás
astucia, un camino lateral|la verdad sale a la luz
la trampa de tus propios pensamientos|se ve una salida
ansiedad nocturna|el miedo es más pequeño de lo que parecía
el final de un capítulo difícil|las fuerzas vuelven despacio
mente curiosa, atención|chisme, conclusión apresurada
ataque veloz con una idea|agresividad, discutir por discutir
honestidad, mente independiente|amargura, frialdad
lógica, un juicio justo|la tiranía de tener razón`,`una nueva oportunidad, semilla de abundancia|ocasión perdida, codicia
equilibrio, flexibilidad|malabares al límite
maestría, trabajo en equipo|trabajo descuidado, sin coordinación
ahorrar, retener|soltar el control sobre el dinero
necesidad, sensación de quedarse fuera|la ayuda está cerca, termina el tramo duro
generosidad, intercambio justo|deuda, ayuda con condiciones
paciencia, valorar la cosecha|impaciencia, invertir sin retorno
práctica, oficio|rutina sin sentido
independencia, comodidad|lujo en lugar de cercanía
herencia, familia y dinero sólidos|peleas por dinero, base frágil
estudio, una ocasión práctica|dejarlo para después
fiabilidad, método|estancamiento, terquedad
cuidado, calor y abundancia|cuidar de todos menos de ti
riqueza, estabilidad|obsesión por el estatus`].map(lines),
ROLET:[['Proyectos internacionales y educación','Unir a personas de distintos países y ver cómo cambia una vida tras una mudanza o una admisión.','asesoría de estudios, coordinación de programas, gestión de intercambios',['Ayuda a una persona a elegir un programa y anota qué te resultó fácil','Reúne tres historias así','Propón una colaboración a una universidad o fundación']],
['Marketing, marca y contenido','Encontrar las palabras y la imagen que detienen a la gente y ver enseguida la respuesta.','gestión de marca, estrategia de contenido, producción creativa',['Analiza tres videos que te hayan detenido','Lleva una marca durante un mes de contenido','Crea un portafolio de tres casos con números']],
['Psicología y coaching','Oír lo que una persona no dice y acompañarla mientras cambia.','psicología, terapia, coaching, desarrollo de personas',['Ten una conversación en la que solo hagas preguntas','Haz un curso introductorio','Averigua los requisitos de formación y práctica en tu país']],
['Belleza, moda y estilo','Convertir el gusto en trabajo y ver a alguien enderezar la espalda.','estilismo, belleza, compras de moda, marca de cosmética',['Crea un conjunto y explica cada elección','Haz cinco conjuntos para personas distintas','Propón una sesión de fotos a una marca local']],
['Un negocio propio','Decidir sin pedir permiso, arriesgar y responder del resultado con tu nombre.','fundar una empresa, dirigirla en sociedad, trabajar por tu cuenta con equipo',['Vende un servicio antes de que esté listo','Calcula la ganancia de tres clientes','Entrega a alguien una tarea que se repite']],
['Finanzas e inversión','Ver el orden detrás de los números y adónde va de verdad el dinero.','análisis financiero, control de gestión, gestión de riesgos',['Lee el informe de una empresa que conozcas','Haz un curso de modelos financieros','Busca unas prácticas o un proyecto con presupuesto']],
['Tecnología, datos y productos','Construir un sistema que no existía y hacer cómodo lo complejo.','gestión de producto, análisis de datos, investigación de usuarios',['Automatiza una cosa que haces','Crea un producto pequeño para diez personas','Descríbelo como un caso con resultado']],
['Enseñanza y mentoría','El momento en que en los ojos de alguien se enciende «ya entiendo».','enseñar, crear cursos, formar',['Explica un tema difícil en cinco minutos','Da una miniclase gratis a cinco personas','Prepara un programa de cuatro clases']],
['Relaciones públicas, negociación y alianzas','Presentar a las personas adecuadas y salir de una reunión con un acuerdo.','relaciones públicas, gestión de alianzas, producción de eventos',['Presenta a dos personas que puedan ayudarse','Organiza una colaboración','Haz un evento para veinte personas']],
['Escenario, video y danza','Estar ante la cámara o en el escenario y sentir que la sala responde.','presentar, bailar, actuar, crear videos',['Graba una toma sin prepararte','Actúa ante gente real','Monta un video de presentación de un minuto']],
['Gestión de proyectos y personas','Convertir el caos en un plan y llevar al equipo a la meta.','gestión de proyectos, dirección de operaciones, jefatura de área',['Toma un proyecto con plazo de una semana','Lleva a un equipo de tres hasta un resultado','Describe tu método en una página']],
['Medicina y cuidado del cuerpo','Dar un alivio que se ve enseguida.','medicina, fisioterapia, nutrición, cosmetología',['Habla con alguien que trabaje en esto','Pasa un día junto a un especialista','Averigua el camino exacto y la duración de los estudios']],
['Diseño y arte','Perder la noción del tiempo mientras una imagen en la cabeza se vuelve cosa.','diseño, ilustración, dirección de arte, fotografía',['Haz un trabajo en una tarde y enséñalo','Crea una serie de seis trabajos','Acepta tu primer encargo pagado']],
['Derecho y proyectos sociales','Defender, argumentar con precisión y ver funcionar la justicia.','abogacía, trabajo en ONG, políticas públicas',['Estudia un caso o una ley real','Haz voluntariado en un proyecto','Escribe una postura razonada y pide una opinión legal']],
['Investigación','Escarbar hasta encontrar lo que a todos se les escapó.','investigación, periodismo, ciberseguridad',['Haz una pregunta que no responda la primera página del buscador','Haz diez entrevistas','Publica una conclusión con fuentes']],
['Viajes y hospitalidad','Crear un lugar al que se quiere volver.','organizar viajes, dirigir un hotel, guiar visitas',['Diseña una ruta de un día por tu ciudad','Lleva a tres personas','Calcula el costo y ofrécela con precio']],
['Deporte y movimiento','Sentir la fuerza en el cuerpo y transmitirla.','entrenar, crear coreografías, organizar eventos deportivos',['Haz un entrenamiento para alguien cercano','Reúne un grupo para cuatro sesiones','Averigua qué exige la certificación']],
['Hogar, interiores e inmuebles','Ver cómo un lugar vacío se vuelve el hogar de alguien.','interiorismo, agencia inmobiliaria, promoción inmobiliaria',['Renueva un rincón de una habitación','Visita cinco inmuebles y compara precios','Ayuda a una persona a encontrar vivienda']]],
WORK: split(`
Tareas rápidas, competencia, derecho a empezar|Aprobaciones largas y esperas|Tramos cortos con una meta clara.
Ritmo tranquilo, un lugar bonito, un pago claro|Urgencia constante y reglas que cambian|Rituales: las mismas horas, una buena silla, una comida rica.
Variedad, gente, varios proyectos|Monotonía y una oficina muda|Cambiar de tarea cada hora y media.
Un equipo cálido, el cuidado de las personas|Ambiente frío y gritos|Un rincón propio y gente de confianza.
Reconocimiento, creatividad, tu nombre en el resultado|Un trabajo que nadie ve|Mostrar un resultado cada semana.
Orden, oficio, un proceso claro|Caos y exigencias vagas|Listas y un acuerdo sobre qué significa «terminado».
Alguien al lado, belleza, acuerdos honestos|Un equipo conflictivo|Trabajar en pareja y en un espacio bonito.
Un problema difícil, autonomía, profundidad|Superficialidad y juegos de oficina|Bloques largos de tiempo sin notificaciones.
Libertad, sentido, viajes, estudio|Horario rígido y control de cada paso|Una meta trimestral en lugar de un plan por horas.
Responsabilidad, crecimiento, una escalera clara|Falta de perspectivas|Etapas medibles y un día libre de verdad.
Horario flexible, tecnología nueva, gente afín|Jerarquía porque sí|Un horario propio y derecho a experimentar.
Creatividad, silencio, ayuda a otros|Ruido, presión, cinismo|Música, agua, pausas a solas.`),
U:{loc:'es-ES', ai:'español', asp:{conj:'conjunción',sext:'sextil',sq:'cuadratura',tri:'trígono',opp:'oposición'}, inH:(n,h) => `${n} en la casa ${h}`, hN:h => `casa ${h}`, much:'Mucho: ', little:'Poco: ',
  mcR:n => `Regente del MC: ${n}`, mcRh:h => `Regente del MC en la casa ${h}`, ws:' (signos enteros)', toMC:n => `${n} en aspecto con el MC`, many:(n,h) => `${n} planetas en la casa ${h}`,
  nav:{chart:'Carta',reading:'Lectura',career:'Carrera',tarot:'Tarot',time:'Períodos',basics:'Lo básico',ask:'Preguntar'},
  f_name:'Nombre',f_name_ph:'Cómo te llamas',f_date:'Fecha de nacimiento',f_time:'Hora',f_notime:'No sé la hora',f_city:'Ciudad de nacimiento',f_city_ph:'Escribe cualquier ciudad del mundo',f_manual:'Mi ciudad no aparece',f_lat:'Latitud',f_lon:'Longitud',f_tz:'Zona horaria',f_go:'Abrir mi carta',cancel:'Cancelar',
  day_h:'Carta del día',day_p:'Una carta para hoy. Se queda hasta medianoche.',sp_h:'Pregunta a las cartas',sp_l:'¿Cuál es tu pregunta?',sp_ph:'Por ejemplo: ¿acepto esta propuesta?',sp_go:'Sacar tres cartas',ask_h:'Pregunta a tu carta',ask_l:'Tu pregunta',ask_go:'Preguntar',ask_stop:'Detener',
  foot:'Las posiciones de los planetas son exactas según la astronomía. Las interpretaciones pertenecen a la tradición de la astrología y el Tarot: no tienen pruebas científicas, son un lenguaje para hablar de ti. Los datos de nacimiento se guardan solo en este navegador; no se envían a ninguna parte. Ciudades: GeoNames.org, CC BY 4.0.',
  edit_h:'Datos de nacimiento',new_h:'Nueva persona',start_h:'Todo sobre ti',start_m:'El destino está de tu lado',start_p:'Escribe la fecha, la hora y la ciudad de nacimiento, y la rueda se convertirá en tu carta.',mychart:'Mi carta',notime:'hora desconocida',read:'Leer mi análisis',edit:'Editar',add:'Añadir persona',tap:'Toca un planeta en la rueda o en la tabla.',th:['Punto','Posición','Casa'],plac:'Plácido',whole:'Signos enteros',polar:'En esta latitud no se puede calcular Plácido, así que las casas van por signos enteros.',nohouse:'Sin la hora de nacimiento no hay casas ni Ascendente, y la Luna puede variar hasta 7°.',retro:', retrógrado',
  luck:x => `La suerte llega ${x}.`,grow:x => `Dirección de crecimiento: ${x}.`,chi:'El lugar de un viejo dolor del que crece la capacidad de ayudar a otros.',gen:'Este signo es común a toda una generación, así que lo personal se lee por la casa y los aspectos.',
  need_h:'Primero, tu fecha',need_p:'Escribe tu fecha de nacimiento en la pestaña Carta y aquí aparecerá tu lectura personal.',need_b:'Escribir mis datos',you:n => n ? n+', así eres tú' : 'Así eres tú',
  sec:{core:'El centro de tu personalidad',both:'Puntos fuertes y débiles',tend:'Tendencias',love:'Amor e intimidad',money:'Dinero y trabajo',body:'Cuerpo y salud',shadow:'Sombra y lado oculto',path:'El camino'},plus:'Qué te da fuerza',minus:'Qué te frena',
  tend_p:'Cuantas más señales hay en la carta, más alta es la escala. Dos o más significa que puntos distintos confirman la conclusión. Es un recuento de señales astrológicas, no una prueba psicológica.',conf:n => n>1?'confirmaciones: '+n:n?'una señal':'sin señales',mid:'Se nota a veces, normalmente bajo presión.',
  fight:'En una pelea o con cansancio: ',fields:'Campos adecuados: ',best:': así es como más fácil lo consigues.',health:'Son relaciones tradicionales entre los signos y el cuerpo, una pista sobre el estilo de vida. Una carta no detecta enfermedades ni las descarta: ante cualquier síntoma consulta con un médico.',growp:x => `El crecimiento va ${x}.`,rul:(n,t,h) => `Año tras año te guía ${n}: ${t}. Dónde se nota: ${h}.`,rulw:'Regente del Ascendente',desc:'Descendente',deep:'Profundizar',
  link_p:(a,t,l) => `En tu carta es ${a}: ${t}. ${l}`,link_s:(s,p) => `El arcano de ${s}. ${p?`Aquí tienes ${p}, así que la carta habla directamente de ti.`:'Aquí no tienes planetas: es una lección que llega a través de otras personas.'}`,link_d:(n,s,p) => `La carta del decanato ${n} de ${s}. ${p?`Justo ahí hay un punto tuyo: ${p}. Una coincidencia rara y fuerte.`:'Ningún planeta tuyo está en este decanato; la carta describe las circunstancias.'}`,link_e:(e,n) => `Elemento de la carta: ${e}. En tu carta natal hay un ${n}%.`,
  rev:', invertida',open_h:'Toca la carta',open_p:'Piensa en el día de hoy y dale la vuelta.',open_a:'Abrir la carta del día',spos:['Qué ocurre','Qué estorba','Hacia dónde ir'],spai:'Relacionar la tirada con mi carta natal',mine:'Tus arcanos personales',mine0:'Escribe tu fecha de nacimiento en la pestaña Carta: cada planeta tuyo tiene su carta del Tarot.',mine_p:'Los arcanos de nacimiento salen de la suma de las cifras de tu fecha; la carta del año, del día, el mes y el año actual. Cada planeta tiene la carta de su decanato, un tramo de 10° del zodiaco, según el sistema de la Golden Dawn.',b1:'Arcano de nacimiento',b2:'Segundo arcano de nacimiento',by:y => `Carta de ${y}`,
  trt:(p,v,o) => `${p} ${v} ${o}`,trw:(a,k,now,s,end,e,b) => `${a} con ${k}, ${now?'ahora mismo':'desde el '+s} hasta ${end?'el final de la escala y más allá':'el '+e}, más exacto el ${b}`,prof_p:(h,s,r,l) => `En la técnica de las profecciones, cada año de vida enciende la casa siguiente de la carta. Ahora es la casa ${h}${r?`, signo ${s}. Rige el año ${r}: los temas que lleva en tu carta suenan ahora más fuerte. ${l}`:'.'}`,prof_n:'Hasta tu próximo cumpleaños. Se cuenta desde el signo del Ascendente, por signos enteros.',now:'Ocurre ahora',now0:'Ahora no hay tránsitos exactos',next:'Los próximos 12 meses',next_p:'Una barra rosa apoya, una escarlata pide esfuerzo, una oscura abre un tema nuevo.',yearai:'Leer mi año',yeart:'Los períodos principales de los próximos 12 meses',
  ask0:'Primero escribe tu fecha de nacimiento en la pestaña Carta.',ask1:'La Luna responde según las posiciones exactas de tus planetas, no solo por tu signo solar. En su lugar escribe la IA Claude.',ask2:'Aquí puedes hacer una pregunta a tu carta y la Luna responde. En su lugar escribe la IA Claude, así que inicia sesión en tu cuenta de Claude con el botón de acceso en la parte superior de la página. Las demás secciones funcionan sin cuenta.',wait:'Miro la carta…',stopped:'Detenido.',e_grant:'Claude no tiene permiso para responder en esta página.',e_rate:'Demasiadas preguntas seguidas. Inténtalo de nuevo en unos minutos.',e_any:'No llegó la respuesta. Inténtalo otra vez.',
  qs:['¿Cuál es mi principal conflicto interior y cómo lo resuelvo?','¿Qué talento mío está subestimado?','¿Por qué en el amor se repite el mismo guion?','¿Qué trabajo me dará dinero y sentido?','¿Qué no noto de mí?','¿En qué me puedo apoyar los próximos tres meses?'],
  er_tz:'Elige una zona horaria de la lista, por ejemplo Europe/Rome.',er_date:'Escribe una fecha de nacimiento entre 1920 y 2049.',er_time:'Escribe la hora o marca «No sé la hora».',er_city:'Elige una ciudad de la lista bajo el campo. Si no está, abre «Mi ciudad no aparece».',city_wait:'Cargo las ciudades del mundo…',city_err:'La lista de ciudades no se cargó. Revisa la conexión o escribe las coordenadas abajo.',city_none:'No encontré ese lugar. Prueba a escribirlo de otra forma.',
  car_h:'Un trabajo que te gustará',car_p:'La carta compara 18 direcciones con tus puntos de trabajo: el MC y su regente, las casas 2, 6 y 10, el Sol, Mercurio y Marte. Marca lo que va contigo y la lista se reordenará.',car_roles:'Qué podrías hacer',car_why:'Por qué',yes:'Va conmigo',no:'No es lo mío',choose:'Elegir este camino',chosen:'Tu camino',steps:['Esta semana','En un mes','En tres meses'],car_more:'Más opciones fuertes',work_h:'Cómo trabajas bien',w1:'Te da energía',w2:'Te quema',w3:'Ayuda',win_h:'Buenos momentos para tu carrera',win0:'En los próximos 12 meses no hay tránsitos suaves a tus puntos de carrera: buen momento para ganar habilidad.',car_ai:'Planear mi camino profesional',car_n:'La carta sugiere inclinaciones, no decide por ti. Pruébalas en la práctica: un paso pequeño dice más que cualquier lectura.',car_all:'Mostrar todas las direcciones',money_h:'Cómo te llega el dinero',
  bas_h:'Lo básico en diez minutos',bas_f:['El planeta responde «qué»','El signo responde «cómo»','La casa responde «dónde»'],bas_ex:'Un ejemplo de tu carta',bas_ex0:'Un ejemplo',bp:'Planetas y puntos',bs:'Signos',bh:'Casas',ba:'Aspectos',bc:'Palabras útiles',yours:'Tuyo: ',empty:'vacío, se lee por el regente'},
BASICS:{
planet:{sun:'Tu «yo»: para qué vives y qué te da fuerza. Recorre todo el zodiaco en un año.',moon:'Sentimientos, costumbres y lo que te calma. Cambia de signo cada dos días y medio, por eso importa la hora de nacimiento.',mercury:'Cómo piensas, hablas y aprendes.',venus:'Qué amas, cómo atraes y en qué gastas.',mars:'Cómo actúas, te enfadas y consigues lo tuyo.',jupiter:'Dónde tienes suerte y quieres más.',saturn:'Dónde da miedo y cuesta, y dónde con el tiempo aparece la maestría.',uranus:'Dónde rompes las reglas y esperas libertad.',neptune:'Sueño, intuición y autoengaño.',pluto:'Poder, control y renovación total.',node:'La dirección del crecimiento. Enfrente está el Nodo Sur: lo que ya sabes hacer.',chiron:'Un punto sensible que enseña a ayudar a otros.',lilith:'La sombra: deseos difíciles de admitir. Es un punto de la órbita de la Luna, no un planeta.',asc:'El signo que salía en el minuto del nacimiento. La primera impresión y el comienzo de la primera casa.',mc:'El punto más alto de la carta: vocación, reputación, carrera.'},
sign:['Empieza, discute, va por delante.','Frena, reúne, disfruta.','Pregunta, une, bromea.','Siente, recuerda, protege.','Brilla, crea, guía.','Ordena, mejora, ayuda.','Equilibra, negocia, embellece.','Cava hondo, guarda secretos, transforma.','Amplía, cree, viaja.','Construye, aguanta, sube.','Libera, inventa, reúne.','Disuelve, compadece, sueña.'],
house:['El cuerpo, el aspecto, tu forma de entrar en un lugar.','Tu dinero, tus cosas y tu sentido de valor.','Palabra, estudio, hermanos y hermanas, vecinos, viajes cortos.','Hogar, padres, infancia, el lugar al que vuelves.','Romance, creatividad, juego, hijos.','Trabajo diario, rutina, salud, servicio.','La pareja, el matrimonio, los contratos, los rivales abiertos.','Intimidad, crisis, herencia, préstamos y dinero compartido.','Países lejanos, universidad, fe, sentido.','Carrera, posición, aquello por lo que te recordarán.','Amistades, comunidades, planes de futuro.','Soledad, sueños, secretos, lo que se te oculta.'],
aspect:{conj:['0°','Dos fuerzas se funden y actúan como una.'],sext:['60°','Una oportunidad: funciona si das un paso.'],sq:['90°','Un roce que hace crecer.'],tri:['120°','Un talento que fluye sin esfuerzo. Es fácil no verlo.'],opp:['180°','Dos polos. Hace falta equilibrio, a menudo a través de otra persona.']},
word:[['Elementos','El fuego actúa, la tierra hace, el aire piensa, el agua siente. Mira qué tienes de sobra y qué casi falta.'],['Retrógrado','Visto desde la Tierra, el planeta parece ir hacia atrás. Su tema se vuelve hacia dentro y pide revisión.'],['Regente','El planeta dueño de un signo. Si una casa está vacía, busca su regente: muestra dónde se decide el tema.'],['Tránsito','Un planeta del cielo de hoy toca un punto de tu carta. Así aparecen los períodos.'],['Profección','Cada año de vida enciende la casa siguiente: la primera a los 0 años, la segunda al cumplir 1, otra vez la primera a los 12.'],['Plácido y signos enteros','Dos formas de dividir el cielo en casas. Si las respuestas difieren, lee ambas: la primera está más cerca de la psicología, la segunda de los hechos.'],['Arcanos mayores','22 cartas de los grandes temas de la vida, del Loco al Mundo.'],['Arcanos menores','56 cartas de la vida diaria. Bastos: acción, Copas: sentimientos, Espadas: pensamientos, Oros: dinero y cuerpo.'],['Decanato','Un tercio de signo, 10 grados. Cada decanato tiene su carta del Tarot: así se unen la astrología y el Tarot.']]}};
DEEP.es = {
char:'Tu carácter en vivo', cusp:'Cúspides: doce puertas', fine:'Pequeños detalles',
char_p:'Ningún planeta decide nada por separado. Estos rasgos aparecen en varios puntos de tu carta a la vez. Cuantas más coincidencias, más fácil es notar el rasgo en la vida.',
cusp_p:'La cúspide es el umbral de una casa. El signo que está en ella muestra cómo entras en esa parte de la vida, y el regente del signo dice dónde buscar la llave.',
cusp0:'Las cúspides necesitan la hora exacta de nacimiento. Añádela y se abrirán las doce casas.',
fine_p:'Pequeñas particularidades de la carta que dan un matiz a todo lo demás.',
good:'Fuerza', cost:'Precio', tip:'Qué ayuda', hint:'una insinuación, una sola señal', seen:n=>`coincidencias: ${n}`, more:'Mostrar todos los rasgos',
ruler:(p,s,h)=>`Regente de la casa: ${p} ${s}, ${h}.`, own:'El regente está en su propia casa: esta área se alimenta por sí misma y rara vez suelta tu atención.', inside:'Dentro de la casa', empty:'Dentro no hay planetas. No es un vacío: de esta área se ocupa el regente.',
late:'El umbral está al final del signo: al principio vives según él, y con el tiempo se nota cada vez más el siguiente.', early:'El umbral está al comienzo del signo: aquí sus cualidades suenan puras e inmediatas.',
via:lines(`
La llave eres tú: cómo te ves, cómo empiezas y cómo te haces valer.
La llave es el dinero y tu valor: cuando sabes cuánto vales, las cosas se mueven.
La llave está en la conversación, el estudio, los viajes cortos y la gente con la que hablas cada día.
La llave son el hogar y la familia: primero hace falta suelo firme.
La llave está en la alegría, la creatividad, el amor y los hijos: sin placer esta área no avanza.
La llave son la rutina y el trabajo diario: los pasos pequeños hacen más que un gran empujón.
La llave es la pareja y el arte de llegar a acuerdos: a solas va peor.
La llave está en la confianza, el dinero compartido y el valor de atravesar una crisis.
La llave está en los viajes, el estudio, la fe y la gente de otro mundo.
La llave es tu trabajo y tu reputación: esta área se abre cuando se te ve.
La llave son las amistades y la gente afín: la ayuda llega por tu círculo.
La llave está en el silencio y el trabajo interior: mucho se resuelve entre bastidores.`).map(x=>x[0]),
cusps:lines(`
Entras rápido y ocupas tu sitio enseguida. La gente ve el valor antes que los nervios.|Entras con calma y solidez. Transmites confianza, y no sirve de nada meterte prisa.|Entras con una pregunta o una broma. Pareces más joven, y también hablan tu cara y tus manos.|Entras con cautela y primero tanteas el ambiente. Dan ganas de confiar en ti.|Entras y la sala lo nota. La postura, el pelo y la sonrisa trabajan para ti.|Entras en silencio y ves enseguida qué está mal. Das impresión de serenidad.|Entras con suavidad y gracia. Contigo se está a gusto, aunque tu opinión real no se ve enseguida.|Entras en silencio y miras de frente. Se siente una fuerza y no siempre se sabe de dónde viene.|Entras de par en par y con una historia. Mucha energía, y a veces no notas los límites ajenos.|Entras con reserva. En la juventud pareces mayor, y con los años ocurre al revés.|Entras como nadie espera. Siempre hay un detalle que se recuerda.|Entras casi sin ruido. Cada quien ve en ti algo suyo: es un don y una confusión.
El dinero llega de un tirón: lanzarte, llegar antes, vender. Se va igual de rápido, así que guarda una parte enseguida.|El dinero ama tu paciencia. Ahorras, eliges calidad y te separas de las cosas despacio.|Los ingresos vienen por varios arroyos: palabras, contactos, habilidades. Contarlos aburre, pero hace falta.|Para ti el dinero es seguridad. Los ahorros te calman más que las palabras.|Gastas con belleza y generosidad. Ganas mejor donde se ve tu nombre.|Conoces el precio de lo pequeño. Los ingresos crecen con la habilidad, no con la suerte.|El dinero llega a través de personas, gusto y acuerdos. Decir tu precio en voz alta cuesta.|El dinero va en serio: o control hasta el último centavo, o derrumbe total y un nuevo comienzo.|Crees que el dinero aparecerá, y a menudo es así. Cuidado con las promesas y los grandes gestos.|Ganas despacio y con seguridad. Te permites menos de lo que podrías.|Los ingresos son irregulares pero poco comunes. Te pagan mejor por lo que otros no saben hacer.|El dinero se va entre los dedos si nadie lo cuenta. Te alimentan la creatividad, el cuidado y la intuición.
Hablas rápido y directo, a veces antes de pensar. Aprendes discutiendo y haciendo.|Hablas poco y al grano. Absorbes la información despacio y la guardas para siempre.|La palabra es tu elemento. Puedes llevar tres conversaciones y olvidar cómo empezó la primera.|Recuerdas los tonos, no los datos. Hablar con quien quieres cura, una voz fría hiere.|Cuentas las cosas de modo que te escuchan. Tu versión es más bonita que el suceso.|Encuentras un error en un texto en un segundo. Los tuyos los reescribes cinco veces.|Sabes decir lo desagradable con suavidad. A veces con tanta que nadie lo entiende.|Oyes lo que se calla. Tus preguntas son precisas, tus secretos se quedan contigo.|Hablas con honestidad y amplitud. Puedes adornar los detalles, pero el sentido es cierto.|Pesas las palabras. En la juventud podía parecer que a nadie le importaba tu opinión, y no es verdad.|Tu pensamiento salta pasos. Los demás necesitan tiempo para alcanzarte.|Piensas en imágenes y música. Explicar cuesta más que sentir.
La infancia fue ruidosa, o había que defender lo tuyo. Ahora necesitas una casa donde nadie mande.|El hogar es silencio, comida, comodidad y tierra bajo los pies. Las mudanzas te pesan.|El hogar es como un cruce de caminos: libros, visitas, charlas. Puedes tener más de una raíz.|La familia te sujeta fuerte incluso de lejos. Creas hogar dondequiera que te quedes un tiempo.|Quieres una casa que te dé orgullo. En la familia necesitas que te vean y te elogien.|El orden en casa te calma la cabeza. En la infancia el amor solía mostrarse con tareas y observaciones.|La casa tiene que ser bonita y pacífica. Las peleas de familia las sientes en el cuerpo.|Hay cosas de las que en la familia no se habla. Tú las percibes, y quizá el guion termine contigo.|El hogar está donde hay espacio. Las raíces pueden llevar a otro país o a otra fe.|La infancia enseñó pronto la responsabilidad. Tu casa la construyes despacio y para que dure.|La familia o la casa no se parecía a las demás. Necesitas un lugar donde no tengas que dejar entrar a nadie.|El hogar está unido a un sueño o a la nostalgia de algo que faltó. Curan el agua, la música y el silencio.
Te enamoras rápido y das el primer paso. La alegría vive donde hay emoción.|La alegría es física: sabor, contacto, cosas bonitas. Los sentimientos se calientan despacio.|Te enamoras de la mente y del sentido del humor. El aburrimiento mata el romance antes que una pelea.|Amas cuidando. La creatividad nace de recuerdos y estados de ánimo.|El amor es una fiesta y un escenario. Sin atención el sentimiento se apaga.|La alegría sencilla no es sencilla: quieres que sirva para algo. Creas mejor con las manos y en los detalles.|Romance, belleza, gestos bonitos. Cuida de no perderte en los deseos de otra persona.|Todo o nada. Enamorarte te cambia por completo, y las historias ligeras rara vez se quedan en eso.|El amor es una aventura. Ríes y sientes libertad mientras nadie te tire de la manga.|Te tomas la alegría en serio. Muestras los sentimientos tarde, pero sin juegos.|Te enamoras de quien no se parece a nadie. Tu creatividad es rara, fresca y algo adelantada a su tiempo.|Amas el sueño en una persona. Tu don para la música, las imágenes y las historias necesita salida.
Trabajas a tirones y no soportas que te vigilen. El cuerpo necesita deporte; si no, se acumula rabia.|Trabajas parejo y mucho tiempo si hay comodidad y un pago claro. El cuerpo ama la rutina y la buena comida.|Necesitas tareas distintas y gente viva. La monotonía cansa más que la carga.|En el trabajo cuidas de todos. El estrés suele golpear el estómago y el apetito.|Te esfuerzas cuando te valoran. Sin reconocimiento el trabajo se vuelve obligación.|Lo haces todo impecable y te cargas de más. El descanso hay que ponerlo en la agenda o no llega.|Importan un lugar agradable y las buenas relaciones. Un conflicto en el equipo estropea el trabajo.|Te sumerges del todo y puedes trabajar hasta el agotamiento. Parar es algo que hay que aprender.|Necesitas libertad y sentido. Soportas la rutina solo si ves una gran meta.|Disciplina de hierro, y el descanso parece una falta. El cuerpo responde con cansancio y tensión.|Trabajas mejor con tu propio horario. Una oficina rígida apaga las ideas.|Trabajas por inspiración y absorbes el ánimo ajeno. Necesitas más sueño que la mayoría.
Te atraen personas directas y fuertes. En pareja, discute con honestidad y no compitas.|Necesitas a alguien tranquilo y fiable. Pones a prueba con el tiempo, no con palabras.|La pareja es ante todo alguien con quien hablar. Si no hay de qué, la cercanía se va.|Buscas calor y familia. Cuida de no volverte madre o padre de tu pareja.|Te atrae la gente brillante. A su lado no olvides tu propia luz.|Tu pareja suele ayudar con hechos. Cuida que el amor no se vuelva una lista de observaciones.|En la relación buscas igualdad y belleza. Decidir en pareja es más fácil que a solas.|Tus vínculos son profundos y te cambian. La lección principal aquí es la confianza sin pruebas.|Te atrae gente que viene de lejos, libre y de risa fácil. Una jaula termina la relación.|Eliges en serio, a veces tarde. Valoras la palabra cumplida.|Necesitas amistad e igualdad. Cuantas menos exigencias, más te acercas.|Ves lo mejor de tu pareja y a veces lo inventas. Pregunta en vez de adivinar.
En una crisis actúas enseguida. El miedo se vuelve rabia, y conviene saberlo antes.|Te aferras a lo tuyo. Soltar personas y cosas es lo que más tiempo te lleva.|Desmontas el miedo con palabras. Una vez dicho, pierde la mitad de su fuerza.|Sientes el dolor ajeno como tuyo. La intimidad solo es posible donde hay seguridad.|En una crisis mantienes la cabeza alta. El orgullo te impide pedir ayuda.|Calmas la ansiedad con control y planes. No todo se puede arreglar, y está bien.|Hablar de dinero e intimidad incomoda, pero justo esa conversación lo cambia todo.|La profundidad no te asusta. Tras cada ruptura tienes más fuerza, aunque también más cautela.|De la crisis te sacan el humor y la fe. Cuidado con las deudas y las promesas ajenas.|Soportas el dolor en silencio. Un día habrá que contárselo a alguien, y pesará menos.|En el momento más duro apagas los sentimientos. Te alcanzan después, así que déjales sitio.|Con quienes quieres los límites son finos. Aprende a distinguir la compasión de una carga ajena.
No aceptas la fe de palabra, la compruebas en ti. Los viajes son espontáneos.|Crees en lo que se puede tocar. Estudias despacio, eligiendo una cosa para mucho tiempo.|Te interesa todo a la vez. Idiomas, cursos, viajes cortos, y el título puede esperar.|Crees con el corazón y con la tradición. En un viaje quieres un trocito de casa.|Aprendes cuando quien enseña arde de entusiasmo. Defiendes tus ideas con viveza.|Crees en los hechos. En un viaje todo está planeado y hay un plan B.|El saber llega a través de la gente. Otra cultura se te abre por la belleza.|Cavas hasta el fondo de la verdad. Tus ideas cambian pocas veces, pero por completo.|Te alimentan el camino y el estudio. El horizonte te hace falta como el aire.|Tratas el saber como una escalera. Los estudios serios se te dan incluso tarde.|Tus ideas van por delante de tu entorno. Aprendes por tu cuenta y fuera de programa.|Tu fe es callada y personal. Lugares lejanos pueden parecerte familiares.
En la carrera necesitas un comienzo y un desafío. Mejor iniciar algo propio que esperar en la fila.|La reputación crece despacio y dura décadas. Te va un trabajo con resultado tangible.|Puedes tener varias profesiones. El reconocimiento llega por palabras y contactos.|Te ven como alguien que cuidará. El éxito está ligado a la confianza.|Se fijan en ti. Te va un papel visible más que trabajar en la sombra.|Te conocen por la calidad. El ascenso llega cuando dejas de esconder el resultado.|La reputación se apoya en el gusto y en saber llevarse bien. Aquí la diplomacia es una profesión.|Te respetan y te temen un poco. Tu fuerza está en las crisis, los secretos y los grandes cambios.|La carrera pide espacio: gente, países, enseñanza, ideas.|La meta es alta, el camino largo. A la cima llegas con experiencia, no por azar.|Un camino insólito con giros bruscos. Haces lo nuevo antes de que lo reconozcan.|Sientes la vocación antes de poder nombrarla. Sirve todo lo que ayude a la gente o cree imágenes.
En un grupo eres quien empieza. No mantienes amistades por cortesía.|Tus amistades son de años. A la gente nueva la dejas entrar de mala gana.|Conoces a mucha gente, y cada quien te enseña algo. Cercanos hay pocos.|Las amistades se vuelven familia. Un distanciamiento duele como una pelea en casa.|La gente se reúne a tu alrededor. Asegúrate de que te llamen por ti y no por la fiesta.|Ayudas a tus amistades con hechos. A veces ve a verlas sin motivo.|Reconcilias y presentas a la gente. Te pesa sentir soledad en compañía.|Un círculo estrecho, confianza total. La traición no se perdona.|Amistades de países y mundos distintos. Los sueños comunes siempre son grandes.|Tus amistades suelen ser mayores o más serias. Une más una meta común que una fiesta.|Floreces en tu manada, pero no dejes que te disuelvan en ella.|Las amistades te traen su dolor. Recuerda que también necesitas que te escuchen.
Escondes la rabia incluso de ti. Sale en sueños o en una palabra afilada.|En secreto temes perder el apoyo. La naturaleza y el sueño te devuelven fuerzas.|Los pensamientos no te dejan dormir. Un diario ayuda más que los consejos.|La tristeza llega en oleadas sin motivo. Curan el agua, el hogar y las lágrimas sin vergüenza.|Escondes el deseo de que te admiren. Cuéntaselo al menos a una persona.|Te preocupas en silencio por pequeñeces. El crítico interior suena más fuerte de noche.|Cedes y no lo cuentas. Los «no» sin decir se acumulan.|Tus sentimientos son más fuertes de lo que muestras. Casi nadie sabe lo principal.|Dentro vive la fe en que todo saldrá bien. Te salva cuando los planes se caen.|El miedo a equivocarte te lo guardas. A solas eres tu juez más duro.|De vez en cuando necesitas desaparecer. Las revelaciones llegan en soledad.|Sueños vivos, intuición certera. El descanso de la gente te hace falta como la comida.`),
traits:lines(`
Disciplina sin descanso|Se puede contar contigo: lo haces aunque falten fuerzas y ganas.|Descansar no te sale, una voz dentro dice «aún no te lo has ganado». Te exiges más que cualquier jefe.|Pon el descanso en el plan como una tarea: dos horas a la semana sin utilidad y sin informe.
El crítico interior|Ves un error antes que nadie y sabes hacerlo mejor.|No crees en los elogios y recuerdas una observación durante años. Los buenos resultados parecen suerte.|Por la noche escribe una cosa que salió bien, sin la palabra «pero».
Calor que se nota tarde|Detrás de la reserva hay lealtad. Tu cuidado está en los actos.|Toman la cautela por frialdad y no saben que te hacen falta.|Di en voz alta cosas sencillas: «contigo estoy bien».
Arranque rápido|Mientras otros piensan, ya diste el primer paso.|Empiezas más de lo que terminas. A mitad de camino llega el aburrimiento.|Toma trabajos que se dividan en tramos cortos y busca a alguien a quien le guste terminar.
Tenacidad hasta el final|Aguantas donde otros se fueron hace tiempo.|A veces sostienes lo que ya no hace falta, solo porque pusiste mucho en ello.|Una vez por estación pregúntate: ¿hoy lo elegiría?
Una mente que no se apaga|Captas al vuelo y unes ideas lejanas.|La cabeza trabaja de noche y repite diez veces las conversaciones.|Una hora antes de dormir, vuelca los pensamientos en papel y deja el teléfono en otra habitación.
Sentir a los demás como propios|Entiendes a la gente sin explicaciones.|Por la noche no está claro qué cansancio es tuyo y cuál no.|Haz una pausa después de la gente: ducha, paseo, silencio. Pregúntate: «¿esto es mío?»
Quien rescata en el amor|Ves lo mejor de una persona y sabes apoyar.|Eliges a gente que hay que arreglar y te quedas más de lo debido.|Mira lo que la persona hace ahora, no en quién podría convertirse.
Todo bajo control|En un momento difícil te recompones y llevas a los demás.|Relajarte cuesta: parece que si sueltas, todo se cae.|Entrega una cosa pequeña y no compruebes el resultado.
Amor en aguas profundas|Amas de verdad, sin medias tintas.|Los celos y las pruebas aparecen donde de verdad tienes miedo.|En lugar de una prueba, dilo claro: «ahora siento ansiedad, quédate conmigo».
Paz a cualquier precio|A tu lado la gente se calma y llega a acuerdos.|Dices que sí en voz alta y por dentro se acumula. Luego te vas en silencio.|Di un pequeño «no» enseguida, mientras es pequeño.
La libertad primero|Vives a tu manera y dejas respirar a los demás.|Cuando hay mucha cercanía, quieres apartarte. Oyes una petición como una exigencia.|Avisa: «necesito una noche para mí, luego vuelvo».
Amor por el escenario|Sabes encender a la gente y mantener la atención.|Sin respuesta te apagas rápido y rara vez admites que dolió.|Pide opinión de forma directa, sin indirectas.
Rabia que nadie ve|No atacas, das a la gente una oportunidad.|Dices «todo bien» y el cuerpo está tenso. La rabia sale como retraso, silencio o cansancio.|Atrapa la irritación al principio y ponle nombre el mismo día.
Genio vivo|Muestras con honestidad lo que sientes y te calmas pronto.|Las palabras salen antes que el pensamiento, y la gente las recuerda más que tú.|Primero veinte minutos de movimiento, después la conversación.
Gran escala|Crees en lo mejor y la gente sigue esa fe.|Reúnes más promesas que horas tiene el día.|Antes de cada «sí» mira el calendario, no tu ánimo.
Mente estratégica|Ves varias jugadas por delante y tienes el plan en la cabeza.|Te preparas para lo peor con tanto detalle que olvidas lo mejor.|A cada escenario malo añádele uno bueno.
Lengua afilada|Hablas con precisión y humor, contigo nadie se aburre.|A veces la verdad da en el punto más sensible.|Primero pregunta: «¿quieres un consejo o solo que te escuche?»
Quien guarda el hogar|Creas un lugar al que se quiere volver.|Respondes por todos y te acuerdas de ti al final.|Elige una noche en que la cena la haga otra persona.
Gusto por la vida|Percibes con finura la belleza, la calidad, la comida, las telas, el color.|A veces la comodidad te retiene más que la meta.|Haz primero lo incómodo y deja lo agradable como premio.
Mano generosa|Compartes con facilidad, contigo la vida es una fiesta.|El dinero se va en un gesto bonito, y luego da apuro contarlo.|Aparta una suma para alegrías y gástala sin culpa.
Ansiedad por las reservas|Sabes ahorrar y pensar en mañana.|Por mucho que haya, parece poco. Comprarte algo trae culpa.|Escribe la suma exacta que te calmaría y compruébalo: quizá ya la tienes.
Una puerta cerrada|Sabes guardar secretos, propios y ajenos.|Quienes te quieren son los últimos en saber que estás mal.|Elige a una persona y cuéntaselo un día antes de lo que quisieras.
Florecer tarde|Cada año tienes más fuerza, la experiencia trabaja para ti.|En la juventud todo costó más que a los demás, y quedó la costumbre de dudar.|Compárate con tu yo de hace cinco años, no con la gente de tu edad.
El don de explicar|A tu lado lo complicado se vuelve claro.|A veces enseñas a quien no lo pidió.|Encuentra un lugar donde te lo pidan: un curso, un blog, alguien que quiera aprender.
Imaginación rica|Ves imágenes, oyes estados de ánimo, inventas mundos.|A veces el sueño ocupa el lugar de la acción.|Termina algo pequeño: un dibujo, una página, una canción.
Un puente entre personas|Presentas, conectas y encuentras un idioma común con cualquiera.|Mucha gente te conoce, poca de cerca.|Una vez por semana queda con una persona en lugar de cinco chats.
Soledad entre la gente|Sabes hacerte a un lado y ver el cuadro completo.|Incluso en compañía parece que no te entienden del todo.|Busca tu círculo, no el de moda: una tarea común acerca más que la charla.
Dudas antes de elegir|Lo tienes todo en cuenta y rara vez cometes errores tontos.|Mientras sopesas, decide otra persona.|Pon un plazo: un minuto para lo pequeño, tres días para lo grande.
El don de sanar|A tu lado la gente se abre y respira.|Conoces las heridas ajenas por las tuyas, y las tuyas suelen esperar en la fila.|Date la misma ayuda que ofreces a los demás.
Nacer para guiar|Cuando la gente se pierde, te mira a ti.|Cuesta estar en segundo lugar y aceptar reglas ajenas.|Pregunta al equipo antes de decidir, no después.
Un cuerpo que pide movimiento|Tienes energía para dos y revives en la acción.|Sin ejercicio se vuelve irritación e insomnio.|Muévete un poco cada día, no una vez al mes hasta caer.
Maestría|Trabajas con finura, las manos y los ojos recuerdan.|El trabajo no se entrega porque falta «un poquito más».|Decide de antemano qué significa «listo» y detente ahí.
La larga memoria del corazón|Nunca olvidas la bondad y valoras la lealtad por encima de las palabras.|También recuerdas las ofensas: la fecha, las palabras, el tono.|Escribe una carta que no enviarás y di en ella qué te faltó.
Saber empezar de nuevo|Tras una ruptura te recompones de una forma nueva y más auténtica.|A veces derribas lo que se podía reparar.|Antes de un paso brusco espera una semana y ten una conversación.
Encanto|La gente se siente atraída y las puertas se abren solas.|Cuesta saber si te quieren a ti o a la buena impresión.|Muestra tu lado torpe antes de lo habitual.`),
moonH:'La Luna al nacer', moon:lines(`
Luna nueva|Actúas por instinto y empiezas desde una hoja en blanco. Entiendes tus motivos solo después.
Luna creciente|Algo tira de ti hacia delante mientras el pasado te toma de la mano. La fuerza crece con el esfuerzo.
Cuarto creciente|Decides en la acción y en la discusión. La calma te aburre pronto.
Gibosa creciente|Pules las cosas, aprendes toda la vida y buscas una forma mejor.
Luna llena|Te ves a través de los demás. Las relaciones son tu espejo, los sentimientos son vivos y visibles.
Luna menguante|Quieres entregar tu experiencia: contar, enseñar, explicar.
Cuarto menguante|Por fuera todo va parejo, por dentro se revisan las ideas. Sueltas lo viejo a través de una crisis.
Luna balsámica|Sientes un final antes que los demás. Mucha sabiduría, muchos sueños, necesidad de silencio.`),
retro:{mercury:'El pensamiento va hacia dentro. Primero piensas y luego hablas, y las mejores respuestas llegan después de la conversación.',venus:'Vives el amor en silencio. Encuentras tu valor desde dentro, y los sentimientos pasados tardan en irse.',mars:'La rabia y el deseo van primero hacia dentro. Tomas velocidad despacio, pero actúas pensando.',jupiter:'Una fe propia en lugar de una prestada. La suerte llega cuando sigues un sentido interior.',saturn:'La voz severa vive dentro. Te escribes reglas más duras que a los demás.'},
dom:(p,s)=>[`${p} ${s}: en casa`,'El planeta está en su propio signo. Esta parte de ti es íntegra y funciona sin esfuerzo.'], exa:(p,s)=>[`${p} ${s}: con honores`,'El planeta está en exaltación. Aquí tienes una reserva natural de fuerza, y la gente lo nota.'], det:(p,s)=>[`${p} ${s}: de visita`,'El planeta está en el signo opuesto al suyo. Las formas habituales no encajan, así que inventas las tuyas.'], fal:(p,s)=>[`${p} ${s}: en la sombra`,'El planeta está en caída. Aquí es fácil subestimarte, y la habilidad crece con la práctica.'],
d0:(p)=>[`${p} en el primer grado del signo`,'Una cualidad pura, en bruto: la aprendes sobre la marcha, sin un modelo hecho.'], d29:(p)=>[`${p} en el último grado del signo`,'Un tema al límite: la sensación de que hay que darse prisa y terminar. Mucha experiencia y mucha impaciencia.'],
stS:(s,l)=>[`Un grupo ${s}`,`Aquí juntos: ${l}. Este signo habla en ti más fuerte que los otros, aunque tu Sol esté en otro lugar.`], stH:(h,l)=>[`Un grupo: ${h}`,`Aquí juntos: ${l}. La vida te devuelve una y otra vez a este tema.`],
busy:(p,n)=>[`El nudo principal: ${p}`,`Vínculos: ${n}. Pase lo que pase, este planeta participa. Empieza por él cuando quieras entenderte.`], lone:(p)=>[`Por su cuenta: ${p}`,'Sin vínculos exactos con otros planetas. Este lado de ti está encendido del todo o ha desaparecido.'],
up:['La mayoría de los planetas sobre el horizonte','Te abres entre la gente: con el trabajo, la pareja y el mundo exterior.'], low:['La mayoría de los planetas bajo el horizonte','Lo principal ocurre por dentro y entre los tuyos. Lo personal te importa más que el éxito exterior.'], east:['La mayoría de los planetas al este','Empiezas por voluntad propia y no te gusta esperar permiso.'], west:['La mayoría de los planetas al oeste','Mucho en tu vida llega a través de otras personas.']
};
PORT.es = {
h:'Tu retrato', p:'Primero lo principal: el carácter, los sentimientos, cómo eres con la gente. Los demás temas de abajo se abren con un toque.', open:'Más a fondo',
c:['La base de tu carácter','Los sentimientos y lo que te calma','La primera impresión y cómo eres con la gente','Cabeza y corazón juntos','Cómo piensas y hablas','Cómo actúas y te enfadas','Cómo amas','Qué temes y qué estás aprendiendo'],
noasc:'Cómo te ven los demás lo muestra el Ascendente, y para eso hace falta la hora de nacimiento. Añádela y el retrato será más completo.', good:'Fuerza', bad:'Punto débil',
sun:lines(`
Necesitas empezar. Cuando hay una tarea en la que puedes ir por delante, la energía aparece sola, y las largas aprobaciones se la comen. Hablas de frente y esperas lo mismo. Muestras la ofensa enseguida y te calmas rápido, por eso te sorprende que alguien recuerde una pelea una semana después. Lo más difícil es la mitad: el comienzo ya pasó y el resultado aún no llega.
Vives a tu ritmo, que casi siempre es más lento de lo que otros querrían. Pero lo que haces dura. Te importan la buena comida, las cosas cómodas, las cuentas claras y la gente que no desaparece. Llevas una decisión dentro mucho tiempo y, una vez tomada, casi no la cambias. Por eso a veces te quedas donde hace tiempo que se está mal: lo conocido parece más seguro que lo nuevo.
Te interesa todo, y eso es un verdadero talento. Captas pronto lo esencial, te llevas bien con gente muy distinta y explicas lo difícil con palabras sencillas. En ti viven al menos dos personas: una bromea mientras la otra duda. El aburrimiento es para ti peor que el cansancio. El punto débil: la profundidad pide quedarse, y otro tema ya te está llamando.
Primero sientes y después piensas. Los tuyos importan más que cualquier plan, y para ellos siempre encuentras fuerzas. Quien no te conoce no ve esa suavidad: encuentra un caparazón, ironía o silencio. Recuerdas días, olores, tonos y viejas palabras. Sueles llevar la ofensa dentro y esperar a que quienes quieres la adivinen. No suele pasar, así que es mejor decirla en voz alta.
En ti hay mucho calor, y a tu lado la gente se siente más valiente. Das con generosidad tiempo, atención y regalos, pero notas cuando nadie lo vio. Te gusta hacer las cosas con belleza y con el corazón, nunca a medias. Recibes la crítica con la espalda recta y la vives en casa. Tu lección más adulta es valorarte también los días en que nadie aplaude.
Notas lo que a otros se les escapa: un error, el cansancio en una voz, un paso que sobra. Muestras el amor con ayuda más que con grandes palabras. El orden te calma, y el caos te cansa aunque no sea tuyo. La exigencia más severa la llevas dentro: recuerda los fallos y olvida pronto los logros. Ayuda terminar en «bien» y no esperar al «perfecto».
Percibes el ambiente de una sala y, casi sin que se note, equilibras la conversación. Te importan la justicia, la belleza y la vida en pareja: muchas cosas de ti las entiendes solo junto a otra persona. Ves los dos lados, así que elegir cuesta. Para evitar una pelea dices «me da igual», aunque no es verdad. Cuanto antes nombres tu deseo, menos se acumula.
No te gustan las medias tintas: o va en serio o no es nada. Ves a la gente por dentro y detectas pronto la mentira, pero no siempre dices lo que entendiste. De ti cuentas poco y observas cómo tratan tu confianza. En una crisis te recompones en lugar de derrumbarte. La dificultad es el control: es más fácil saberlo todo antes que admitir el miedo.
Necesitas aire: un camino, una idea, un sentido, una gran meta. Crees que las cosas saldrán bien y a menudo contagias a otros. Hablas con honestidad, a veces más de la que te piden. La rutina y las reglas pequeñas matan pronto tu interés. Prometes de corazón, y luego resulta que el día tiene pocas horas. Tu fuerza crece cuando eliges un camino y lo recorres hasta el final.
Entendiste pronto la palabra «debo». La gente puede apoyarse en ti, y lo hace. Te pones una meta lejana y caminas hacia ella en silencio, incluso con cansancio. El descanso trae culpa, y pedir ayuda parece debilidad. Detrás de la seriedad se esconde un humor muy seco y preciso. Con la edad se hace más fácil: menos peso, más alegría.
Miras las cosas desde tu ángulo y soportas mal el «aquí se hace así». Te sientes a gusto con todo tipo de gente, pero dejas acercarse a poca. Cuando hay demasiadas emociones alrededor, te apartas y empiezas a razonar. Eso te mantiene a flote, y a quienes te quieren les parece frialdad. Necesitas la libertad y también tu grupo, y una cosa sin la otra aburre pronto.
Captas el ánimo antes de que nadie hable. Tu imaginación es rica, y el mundo interior suele ser más interesante que el exterior. La gente te cuenta fácilmente sus secretos. La dificultad son los límites: te llevas a casa la tristeza ajena como si fuera tuya y te falta valor para un «no». De verdad necesitas tiempo a solas para entender qué de todo eso es tuyo.`).map(x=>x[0]),
moon:lines(`
El sentimiento se enciende al instante y pide acción. La rabia, la alegría y el interés se notan enseguida. Cuando duele, es más fácil que te enfades que que llores. Te calma el movimiento: caminar rápido, el deporte, algo que puedas terminar hoy. No decidas nada en los primeros veinte minutos: el cuadro suele cambiar.
Cuesta sacarte de tu equilibrio, y cuesta igual devolverte a él cuando ocurre. La seguridad para ti es física: una casa conocida, una buena cena, un abrazo, algunos ahorros. Aceptas los cambios si tienes tiempo de acostumbrarte. Te devuelven fuerzas la comida, un jardín, el agua caliente y un silencio sin prisa.
Entiendes lo que sientes cuando se lo cuentas a alguien. El silencio te inquieta más que una pelea. El ánimo cambia rápido, y en un mal día los pensamientos dan vueltas hasta la noche. Te calman los mensajes con alguien cercano, un paseo con charla o escribirlo todo. A veces deja de explicar el sentimiento y permítele simplemente estar.
Los sentimientos llegan en oleadas, y la ola te cubre por completo. Cuidas de los demás casi sin pensarlo: das de comer, preguntas, recuerdas. De ti dices «estoy bien». Te calman el hogar, el agua, las fotos viejas y una voz querida. También necesitas cuidados, y está bien pedirlos directamente.
Necesitas saber que te quieren, y verlo. Te alegras con brillo y te gusta que haya fiesta alrededor. Escondes la herida tras el orgullo: la sonrisa sigue en su sitio y dentro hace frío. Te devuelven fuerzas la creatividad, los niños, las bromas y la atención de quienes quieres. Di claro «necesito calor»: funciona mejor que las indirectas.
Tu ansiedad se convierte en tareas. Recoges, revisas, haces una lista, y te alivia. Ves el dolor ajeno en detalle y ayudas de forma concreta. El tuyo lo reduces: «hay quien está peor». Te calman la rutina, un paseo y un trabajo manual sencillo. Prueba a aceptar ayuda sin hacer nada a cambio.
Lo pasas mal donde se grita o se calla con rabia. Sientes la tensión en la piel e intentas quitarla enseguida. Por eso tu propia rabia te llega tarde, a veces una semana después. Te calman la belleza, la música, el orden en casa y una persona tranquila al lado. Pregúntate primero: ¿qué quiero yo?
Sientes con fuerza y casi a nadie le muestras cuánto. Por fuera una cara tranquila, por dentro una tormenta. Confías despacio pero para siempre, y la traición la recuerda el cuerpo. Te calman la soledad, un diario secreto, el agua y una conversación con alguien que no tema la profundidad. No hace falta poner a prueba a la gente: se puede preguntar.
La tristeza no vive mucho contigo: pronto encuentras un motivo para la esperanza. De lo malo quieres salir de un salto, marcharte, empezar algo nuevo. A quienes quieres puede parecerles que no tomas en serio su dolor. Te devuelven fuerzas el camino, la naturaleza, la risa y un libro con una gran idea. Las lágrimas sin llorar te alcanzan, así que dales sitio enseguida.
Sabes aguantar, y nadie ve cuándo cuesta. Pones los sentimientos en la fila detrás de las tareas, y la fila nunca termina. Desde la infancia cuentas con tus propias fuerzas. Te calman un plan, un resultado claro y un rato a solas en la naturaleza. Quienes te quieren no leen el pensamiento: necesitan oír que te cansas.
Miras tus sentimientos como un fenómeno interesante e intentas explicarlos. En la histeria ajena conservas la cabeza clara. Cuando te exigen emociones, quieres irte. Te calman la libertad, las amistades, una idea nueva y un rato sin llamadas. Para ti la cercanía empieza por la amistad, y vale la pena decirlo antes.
Lo absorbes todo: las lágrimas ajenas, una película, el clima. A veces la gente te cansa aunque no pase nada. Confundes fácilmente la compasión con el amor. Te calman el sueño, la música, el agua, el dibujo y un rato sin pantalla. Por la noche pregúntate: ¿este sentimiento es mío o llegó a casa conmigo desde el día de otra persona?`).map(x=>x[0]),
asc:lines(`
Te ven con decisión y empuje. Conoces gente rápido, inicias la conversación, te mueves con energía y no te gusta esperar. Una discusión te despierta más que asustarte. La gente piensa que no tienes dudas y te ofrece apoyo menos a menudo. Necesitas cerca a quienes no temen la franqueza y saben decir «basta».
Te ven como alguien tranquilo y fiable. Voz pareja, movimientos sin prisa: a tu lado dan ganas de respirar. Observas mucho a la gente nueva. La presión no sirve: cuanto más empujan, con más firmeza te quedas en tu sitio. Tus amistades pueden ser pocas, pero duran años.
Te ven como alguien vivo y curioso. Empiezas a hablar con facilidad, bromeas, preguntas y recuerdas detalles graciosos. Conoces a mucha gente, y solo unos pocos conocen tu lado serio. Parece que todo te resulta fácil. Si un tema te importa, dilo de entrada, o pensarán que bromeas.
Te ven como alguien suave y algo reservado. Primero escuchas y sientes si aquí puedes relajarte, y solo después te abres. La gente empieza pronto a contarte cosas personales. Un tono brusco hace que te escondas. A los tuyos les das mucho cuidado, y no debería volverse la única forma de sentir que te necesitan.
Se fijan en ti. La postura, la voz, el pelo, la risa: algo atrae la mirada incluso cuando te sientas en un rincón. Levantas el ánimo y te vuelves con facilidad el alma de la noche. Cuesta creer que a veces sientas vergüenza. Que te ignoren te hiere más de lo que muestras.
Te ven como alguien sereno y atento. Primero observas, luego hablas, casi siempre al grano. Acuden a ti por consejo y ayuda. A algunos les parece que criticas, aunque la severidad mayor es contigo. Entras en confianza poco a poco, mejor que nada con una tarea en común.
Te ven como alguien agradable y con tacto. Sonríes a tiempo, encuentras la palabra, suavizas lo incómodo. Quieren tu amistad y tu consejo. Pero escondes el desacuerdo, y la gente lo descubre demasiado tarde. Una frase honesta al principio salva más relaciones que una larga cortesía.
Te ven como alguien fuerte y algo misterioso. Hablas poco de ti y miras con atención, así que a unos les atrae y otros se ponen en guardia. La charla vacía te cansa. Pronto sabes en quién confiar. Dile a quien está a tu lado que tu silencio no siempre significa disgusto.
Te ven como alguien abierto y alegre. Hablas a lo grande, ríes fuerte y encuentras tema con cualquiera. De ti se contagia la fe en lo mejor. A veces toman tu franqueza por falta de tacto. Rara vez muestras tu lado serio, y a quienes tienes cerca les conviene conocerlo.
Te ven como alguien serio y adulto, a veces desde la infancia. Guardas distancia hasta entender con quién tratas. Te confían responsabilidades. Quien no te conoce cree que hay más frialdad de la que hay. Una broma y una pequeña confesión al principio cambian enseguida la impresión.
Te ven como alguien insólito y cordial. Tienes un trato sencillo, pero te quedas un poco al margen, como quien observa. Cuesta ponerte en un grupo. Hablas de igual a igual con cualquiera, sea cual sea su rango. Algunos toman tu independencia por indiferencia, así que dile a quien te importa que te importa.
Te ven como alguien suave y un poco soñador. Con gente distinta cambias, y cada quien está seguro de conocer tu verdadero yo. Te cuentan secretos y te piden ayuda. A menudo rellenan por ti lo que callas. Cuanto más claro digas lo que quieres y lo que no harás, más tranquilas serán tus relaciones.`).map(x=>x[0]),
mix:lines(`
Fuego por dentro y por fuera. Lo quieres todo rápido, brillante y ya. Te enciendes y enciendes a otros, y notas el cansancio cuando ya no quedan fuerzas. Planea las pausas con antelación.
Un carácter ardiente y un corazón que necesita apoyo. Corres hacia delante y a la vez compruebas si alcanzan el dinero, la energía y el tiempo. Cuando ambos lados se ponen de acuerdo, llevas ideas audaces hasta el final.
La acción te llama, y los sentimientos piden hablarlo. Las conversaciones te inspiran y reúnes gente rápido. Cuida que el trabajo no se disuelva en planes.
Valor por fuera, vulnerabilidad por dentro. Te lanzas a la batalla y luego revives cada palabra. La gente ve la fuerza y no la sensibilidad. Cuéntaselo a quien tenga tu confianza.
Construyes con cuidado, y el corazón quiere fiesta y riesgo. De ahí los saltos repentinos en una vida tranquila. Deja sitio a la aventura en la agenda y no tendrás que romperlo todo.
Tienes los dos pies en la tierra. Fiabilidad, paciencia y sentido común en el trabajo y en los sentimientos. Arriesgas demasiado poco más que demasiado a menudo. Prueba lo nuevo en pequeñas dosis.
Haces las cosas a fondo y quieres entender los sentimientos con la mente. Ves lo que funciona y sabes explicarlo. A quienes quieres a veces les falta un simple «estoy triste» sin análisis.
Alguien práctico con sentimientos profundos. Cuidas con hechos: arreglas, cocinas, pagas. Dentro hay todo un mar del que hablas poco. Sabes crear un lugar donde los demás están en calma.
Ideas y entusiasmo van juntos. Un pensamiento te enciende y quieres probarlo enseguida. Contigo nunca hay aburrimiento. El día más difícil es cuando la novedad terminó y el trabajo no.
La mente vuela hacia delante, y el corazón necesita costumbres. Los cambios te interesan, pero duermes bien solo cuando todo está en su sitio. Una vida diaria estable te da libertad para pensar con audacia.
Vives en la cabeza: comentas, comparas, buscas palabras. Entiendes fácilmente a los demás y sabes cultivar la amistad. El cuerpo y los sentimientos a veces se enteran los últimos, así que pregúntales aparte.
La mente quiere claridad, y los sentimientos llegan sin explicación. Puedes demostrar una cosa con lógica y desear otra con todo el corazón. No discutas contigo: dale al sentimiento una noche y decide por la mañana.
Sientes hondo y lo expresas con ardor. Defiendes a quienes quieres sin pensarlo dos veces. Tu ánimo es como el clima de montaña. El movimiento y la creatividad ponen esa fuerza al servicio de algo.
Tu sensibilidad pisa suelo firme. Entiendes a la gente y sabes ayudar de verdad. Confían fácilmente en ti. Lo principal es no juntar más preocupaciones ajenas de las que puedes cargar.
El corazón siente, y la mente busca enseguida un nombre. Sabes hablar de lo difícil con suavidad y precisión. A veces la explicación llega en lugar del sentimiento. No tengas prisa por entenderlo todo el primer día.
Vives de sentimiento e intuición. Sabes cosas de la gente que nunca dijeron. Pero tomas fácilmente lo suyo por tuyo y aplazas lo práctico. Te mantienen a flote el agua, el sueño y una rutina clara.`).map(x=>x[0]),
b:'Año, día y hora de nacimiento', b_p:'Aquí la fecha está desarmada. El año y la hora siguen el calendario chino, el día de la semana su planeta, el número del día su propio matiz. Es un complemento de la carta, no la sustituye.',
year:'Año', day:'Día', hour:'Hora', yr:(a,e)=>`Año: ${a}, elemento ${e}`, yrw:(y)=>`Año chino ${y}`, early:'El año chino empieza en enero o febrero, así que para tu fecha todavía vale el signo del año anterior.',
dy:(w,n)=>`${w}, día ${n}`, hr:(a)=>`Hora: ${a}`, hrw:(a,b)=>`De ${a} a ${b}`, nohour:'La hora de nacimiento no está indicada. Con ella tendrás también la hora china, el Ascendente y las doce casas.',
shift:'Si la hora no es exacta', shiftp:'El Ascendente cambia más o menos cada dos horas. Compara qué primera impresión se parece más a ti.', at:(t)=>`A las ${t}`, mshift:(a,b)=>`Ese día la Luna estuvo tanto ${a} como ${b}, así que la hora de nacimiento también importa para los sentimientos.`,
el:['Madera','Fuego','Tierra','Metal','Agua'],
elt:lines(`
La Madera añade crecimiento: aprendes toda la vida y sumas a otros con facilidad a una causa común.
El Fuego añade valor y velocidad: expresas abiertamente lo que otros esconden.
La Tierra añade paciencia y sentido común: dan ganas de apoyarse en ti.
El Metal añade firmeza: tienes principios y no te apresuras a ceder.
El Agua añade flexibilidad y olfato: encuentras un rodeo donde otros chocan con un muro.`).map(x=>x[0]),
an:['Rata','Buey','Tigre','Conejo','Dragón','Serpiente','Caballo','Cabra','Mono','Gallo','Perro','Cerdo'],
ant:lines(`
Mente rápida y habilidad para hallar una salida. Notas pronto las oportunidades y no te gusta quedarte sin reservas. Confías menos de lo que parece.
Paciencia y una fuerza que no hace ruido. Haces tu parte mientras otros discuten. La terquedad ayuda en el trabajo y estorba al reconciliarte.
Valentía y sentido de justicia. Defiendes a los débiles y soportas mal las órdenes. Primero el salto, luego el cálculo.
Tacto, gusto y cautela. Evitas las peleas y creas un ambiente acogedor. Detrás de la suavidad hay buen criterio, y rara vez falla.
Gran escala, orgullo y mucha energía. De ti se espera mucho, y tú esperas aún más. Tienes que darte el derecho a equivocarte.
Agudeza y reserva. Piensas hondo, hablas poco y lo recuerdas todo. Las decisiones las tomas a solas.
Movimiento, ligereza y amor por la libertad. Arrastras a los demás, pero los límites te cansan pronto. Las esperas largas son una tortura.
Bondad, imaginación y sentido de la belleza. Creas mejor cuando no te apuran. La aprobación de quienes quieres pesa mucho.
Inventiva y humor. Aprendes sobre la marcha y resuelves de forma insólita. El trabajo aburrido es lo primero que dejas.
Precisión, honestidad y amor por el orden. Dices lo que piensas y cuidas tu aspecto. Necesitas elogios, aunque pedirlos te incomoda.
Lealtad y sentido del deber. Pones a prueba a la gente mucho tiempo y luego estás del todo. Te preocupa lo que aún no ha ocurrido.
Generosidad y sinceridad. Crees en la gente y disfrutas de lo sencillo. Te cuesta decir que no, y hay quien lo aprovecha.`).map(x=>x[0]),
ht:lines(`
Noche profunda. Por dentro tienes más cautela que por fuera: lo notas todo y guardas un plan de reserva. Las mejores ideas llegan cuando todos duermen.
Antes del amanecer. Por dentro aguantas y resistes más de lo necesario. Permítete parar antes.
Primera luz. Por dentro vive un espíritu rebelde que no soporta que decidan por ti. La mañana suele traer decisión.
Amanecer. Por dentro buscas paz y belleza. La grosería te hiere más de lo que admites.
Plena mañana. Por dentro hay grandes sueños que no cuentas a cualquiera. Una vida pequeña te queda estrecha.
Final de la mañana. Por dentro lo sopesas todo y callas tus conclusiones. Tu intuición es más fina de lo que crees.
Mediodía. Por dentro hay impaciencia y sed de vida. Necesitas tener siempre algo bueno por delante.
Primera tarde. Por dentro hay más suavidad de la que se ve, y buscas a quien entienda sin palabras.
Tarde avanzada. Por dentro vive un espíritu bromista e inventor. El humor te ayuda en los momentos duros.
Anochecer. Por dentro te observas con severidad y quieres que todo esté bien hecho. Permítete algo de desorden, al menos el fin de semana.
Crepúsculo. Por dentro montas guardia: te preguntas si los tuyos están bien. De tu propia calma te acuerdas al final.
Noche. Por dentro hay confianza y calidez, y necesitas alegrías sencillas y gente honesta.`).map(x=>x[0]),
wd:lines(`
Domingo|El día del Sol. Necesitas mostrar quién eres y ver que lo que haces da calor a alguien.
Lunes|El día de la Luna. El ánimo dirige tu día más que la agenda, y tu instinto rara vez falla.
Martes|El día de Marte. Necesitas una meta y algo de resistencia; si no, la energía se vuelve irritación.
Miércoles|El día de Mercurio. Vives de palabras, preguntas y noticias, y aprendes rápido.
Jueves|El día de Júpiter. Tiendes a mirar más lejos y a creer que las cosas saldrán bien.
Viernes|El día de Venus. La belleza, el placer y las relaciones son para ti combustible, no pequeñeces.
Sábado|El día de Saturno. Te cargas de mucho y llegas con el tiempo, no con la suerte.`),
num:lines(`
Quieres decidir sin que te apunten la respuesta. Empezar te resulta más fácil que pedir.
Percibes a los demás y trabajas bien en pareja. Protégete de los caprichos ajenos.
Las palabras y las bromas te ayudan. Conviene terminar lo que empiezas.
Construyes con orden y cumples tu palabra. Los cambios bruscos te descolocan.
Necesitas impresiones nuevas. La libertad importa más que la comodidad.
Cuidas y creas belleza alrededor. No cargues con el deber de otros.
Cavas hondo y amas el silencio. No todo necesita una explicación racional.
Sabes manejar gente y dinero. La suavidad no estorba.
Te duele lo de mucha gente, incluso desconocida. Aprende a soltar a tiempo.
Unes valor e independencia. Importa tener un proyecto propio.
Captas lo sutil y a menudo sabes antes. Tus nervios necesitan descanso.
Hablas y escribes con expresión. El ánimo influye en el resultado.
Llevas las cosas al final con trabajo. El cambio es para ti un paso, no un desastre.
Tienes suerte en el movimiento y las ideas arriesgadas. Conserva el sentido de la medida.
Atraes ayuda y guardas el calor de la familia. Elige con libertad tus obligaciones.
Analizas y buscas un sentido. Mientras escuchas puede parecer que estás lejos.
Piensas en grande y sabes esperar. El orgullo a veces cierra una puerta.
Guías por el bien común. La gente necesita tu corazón, no solo el plan.
Consigues las cosas por tus medios. Una ayuda no borra tu mérito.
Sabes escuchar con sensibilidad y traer paz. No escondas tu opinión.
Te van el escenario, la compañía y la ligereza. A veces la sonrisa esconde inquietud.
Tienes fuerza para cosas grandes. No te aplastes con la escala.
Te llevas bien con la gente y cambias de planes rápido. El cuerpo necesita rutina.
Eres leal, y el hogar se apoya en ti. Pide cuidados a cambio.
Lo compruebas todo con experiencia y pensamiento. Los sentimientos también son una prueba.
Organizas bien y tienes buen corazón. El dinero llega con el orden.
Inspiras en silencio, con el ejemplo. Comparte las preocupaciones, no las guardes.
Guías con suavidad. Necesitas la libertad y también a alguien cerca.
Vives de sentimientos fuertes y presentimientos. Las tareas sencillas te devuelven a la tierra.
Sabes interesar y contar una historia. No disperses tus talentos.
Haces cosas sólidas y valoras a la gente fiable. Deja sitio a lo inesperado.`).map(x=>x[0]),
m:'Quién va contigo', m_p:'Es el retrato de una pareja sacado de tu carta. Sugiere el carácter que te complementa y no predice a una persona concreta.', m18:'Esta sección se abre a los 18 años.', m0:'Sin la hora de nacimiento no hay Descendente, así que el retrato usa Venus, Marte y la Luna. Añade la hora para que sea más exacto.',
who:'La persona que necesitas', close:'Qué los acerca', hard:'Dónde será difícil', whov:'Quién te atrae', in7:'Qué más forma parte del retrato', meet:'Dónde y cómo pueden conocerse', spark:'Qué enciende el interés', home:'Qué necesitas para estar en calma con alguien', dsc:'Descendente', rul7:(p)=>`regente de la casa 7: ${p}`,
f:'Alguien de otro país o de otro entorno', flv:['La carta no apunta a eso. Puedes conocer a alguien así sin ninguna señal.','Una insinuación leve: es posible, pero no es un tema principal de la carta.','Una señal visible: te va alguien de otro país, cultura o entorno.','Una señal fuerte: el tema de alguien de otro país o de un entorno muy distinto se repite varias veces en la carta.'], fn:'La escala muestra cuántas señales de este tipo hay en la carta. No es una probabilidad en porcentaje.', fr:{r79:'el regente de la casa 7 está en la 9, la casa de los países lejanos', r97:'el regente de la casa 9 está en la 7, la casa de la pareja', rr:'los regentes de las casas 7 y 9 están unidos', v9:'Venus en la casa 9', j7:'Júpiter en la casa 7', u7:'Urano en la casa 7', n7:'Nodo Norte en la casa 7', ds:'la casa 7 empieza en Sagitario', da:'la casa 7 empieza en Acuario', dp:'la casa 7 empieza en Piscis', vs:'Venus en Sagitario', va:'Venus en Acuario', vj:'Venus unida a Júpiter', vu:'Venus unida a Urano', r712:'el regente de la casa 7 está en la 12, la casa de los lugares extranjeros'},
type:lines(`
Una persona directa, valiente, viva, con opiniones y ocupaciones propias. Con ella no hay aburrimiento, llama antes que nadie y también hace las paces antes.|Una meta común, deporte, viajes, conversación honesta sin indirectas.|Genio vivo y ganas de decidir por los dos.
Una persona tranquila, fiable y con buen gusto. Sabe ganar, ahorrar y disfrutar de lo sencillo. El amor se ve en el contacto y en los hechos.|Buena comida, comodidad, fines de semana lentos, planes para la casa.|Terquedad y poco gusto por los cambios.
Una persona lista, conversadora y con humor. Sigue siendo interesante después de diez años, porque nunca deja de aprender.|Conversaciones largas, estudio, viajes cortos, bromas solo de los dos.|Inconstancia y bromas para evitar lo importante.
Una persona cariñosa y sensible, para quien la familia es algo real. Recuerda cómo te gusta el té y nota cuándo estás mal.|Hogar, noches en familia, conversaciones de confianza, recuerdos compartidos.|Ofensas calladas y un lazo muy fuerte con la familia.
Una persona brillante, generosa y con dignidad. Sabe conquistar, se enorgullece de ti y le gusta vivir con estilo.|Fiestas, creatividad, niños, elogios sinceros.|Orgullo y necesidad de estar en el centro.
Una persona atenta, modesta y capaz. Promete menos y hace más, se ocupa de los detalles.|Tareas comunes, costumbres sanas, ayuda diaria.|Críticas y ansiedad por pequeñeces.
Una persona amable, educada, que sabe llegar a acuerdos. La vida juntos es bonita y tranquila, y te pregunta qué quieres.|Arte, paseos, amistades en común, decisiones entre los dos.|Indecisión y ofensas sin decir.
Una persona profunda, fuerte y leal. Habla poco, siente mucho y no huye cuando es difícil.|Honestidad total, secretos compartidos, pruebas superadas en común.|Control, celos y larga memoria para las ofensas.
Una persona abierta, alegre, de mirada amplia. Ama el camino, el estudio y las charlas sobre el sentido, y hace la maleta rápido.|Viajes, idiomas, grandes planes, risas.|Poca fiabilidad y miedo a perder la libertad.
Una persona seria y madura en quien apoyarse. Conquista despacio, pero sus intenciones son claras.|Metas comunes, respeto, tiempo y promesas cumplidas.|Reserva en los sentimientos y el trabajo por delante.
Una persona insólita e independiente, con ideas propias. Primero la amistad, después el amor.|Libertad, amistades, ideas nuevas, nada de interrogatorios.|Distancia y decisiones repentinas.
Una persona suave, sensible y con imaginación. Entiende sin palabras, ama la música, el arte o ayudar a otros.|Silencio entre los dos, el mar, creatividad, compasión.|Vaguedad, evitar los problemas y querer salvar a todos.`),
p7:{sun:'Aquí el Sol: necesitas una pareja brillante con una causa propia, y a su lado entiendes mejor quién eres.', moon:'Aquí la Luna: lo que más importa es la cercanía emocional, el cuidado y la sensación de familia.', mercury:'Aquí Mercurio: la pareja es ante todo alguien con quien hablar, a menudo de espíritu joven o dedicado a la palabra, el estudio o el comercio.', venus:'Aquí Venus: una persona agradable con sentido de la belleza, y las relaciones son una de tus principales alegrías.', mars:'Aquí Marte: una pareja activa y apasionada. Hay muchas chispas, así que acuerden reglas honestas para las peleas.', jupiter:'Aquí Júpiter: una persona generosa que ensancha la vida. Puede haber otro país, estudios o fe de por medio.', saturn:'Aquí Saturno: una unión seria, a veces tardía o con diferencia de edad. El tiempo trabaja a tu favor.', uranus:'Aquí Urano: una persona insólita o un tipo de relación poco común. Ambos necesitan espacio propio.', neptune:'Aquí Neptuno: una persona romántica y creativa. Comprueba las promesas con hechos y no completes el cuadro con la imaginación.', pluto:'Aquí Plutón: una personalidad fuerte y una relación que te cambia. No luchen por el poder.', node:'Aquí el Nodo Norte: las relaciones y ser dos son para ti un gran tema de crecimiento.', chiron:'Aquí Quirón: a través de la pareja sale a la luz un viejo dolor, y con alguien cuidadoso se cura.', lilith:'Aquí Lilith: te atrae la gente rebelde. Distingue la fuerza de carácter de la grosería.'},
place:lines(`
Puede fijarse en ti primero. Se conocen donde empiezas algo nuevo y te muestras.
Por asuntos de dinero, compras, belleza, comida, valores en común.
Por mensajes, estudios, vecinos, hermanos y hermanas, un viaje corto.
Por la familia, el hogar, tu ciudad natal, amistades de tus padres.
En una fiesta, un concierto, una cita, en lo creativo, en el juego o cerca de niños.
En el trabajo, en el gimnasio, en el médico, en los asuntos de cada día.
Por amistades que los presentan, consultas, proyectos comunes. Pronto va en serio.
En un momento de giro, por dinero compartido, psicología o una conversación de confianza.
De viaje, en otro país, durante los estudios, por idiomas, fe o libros.
Por la carrera, el trabajo público, la dirección o gente conocida.
Entre amistades, en internet, en una comunidad de intereses.
En un lugar tranquilo: junto al agua, en un hospital, en un retiro, en el extranjero o lejos de las miradas.`).map(x=>x[0])
};
MORE.es = {
lab:{love:'En el amor',work:'En los asuntos',body:'Cuerpo y energía',exp:'Qué esperar',step:'Un paso pequeño',ask:'Pregunta del día',feel:'Cómo se siente',avoid:'Qué es mejor no hacer',q:'Pregúntate',num:'Este círculo',day:'Un día normal',easy:'Qué te gustará',hard:'Qué te cansará',how:'Cómo trabajas',howp:'Es tu estilo, elijas la profesión que elijas.',think:'Cómo piensas y decides',act:'Cómo sacas las cosas adelante',team:'Qué necesitas de la gente a tu alrededor',story:'Imagina esta historia',grow:'Cómo saber que estás creciendo',fear:'Qué te da miedo',try:'Por dónde empezar'},
sg:kRows(`
Hay ganas de chispa y palabras directas. Es fácil encenderse por una tontería e igual de fácil hacer las paces.|Salen bien las tareas cortas y las primeras llamadas. Divide en trozos todo lo largo y aburrido.|Hay mucha energía y busca salida: caminar rápido, deporte, limpieza. Protege la cabeza del calor y las prisas.
Hay ganas de calor, contacto y una noche tranquila. Hoy el cuidado vale más que las palabras.|Van bien el dinero, las compras y todo lo que se hace con las manos. Meter prisa a la gente no sirve.|Apetece comida rica y dormir más. Un paseo al aire libre te repone mejor que los dulces.
Hay ganas de charlar, bromear y aprender algo nuevo. El aburrimiento enfría antes que una pelea.|Buen día para mensajes, reuniones y estudio. La atención salta, así que anota los acuerdos.|La cabeza se cansa antes que el cuerpo. Haz una pausa sin teléfono, al menos media hora.
Hay ganas de cercanía y cuidado, y las ofensas se sienten más. Habla con suavidad y no pongas a prueba el amor con silencio.|Salen mejor los asuntos de casa y el trabajo con quien necesita apoyo. Aplaza las negociaciones duras.|El ánimo afecta al estómago y al sueño. Ayudan la comida caliente y acostarse pronto.
Hay ganas de admiración, gestos bonitos y fiesta. Hoy un elogio funciona mejor que un consejo.|Es hora de mostrar resultados, hablar en público, pedir un papel visible. La rutina menuda va peor.|La alegría da fuerzas: música, baile, sol. Cuida que la diversión no se coma el sueño.
El amor se ve en lo pequeño: quién cocinó, arregló, recordó. Contén la crítica, hiere más de lo normal.|Día excelente para el orden, los informes, las revisiones y los planes. No te atasques en lo perfecto.|El cuerpo pide rutina sencilla, agua y comida ligera. Buen momento para pedir una revisión médica.
Hay ganas de paz, belleza y tiempo en pareja. Cuesta decidir por los dos, así que di en voz alta lo que quieres.|Van bien las negociaciones, las reuniones y lo relacionado con la belleza. Las decisiones se alargan, así que pon un plazo.|Hay más energía en buena compañía y en un lugar bonito. No aceptes de más por cortesía.
Los sentimientos son más fuertes que de costumbre: atraen la profundidad, los celos, la verdad. No hagas pruebas, pregunta de frente.|Salen las tareas difíciles en las que hay que llegar al fondo. Mejor no entrar en luchas de poder.|La tensión se acumula por dentro. Ayudan el agua, una larga exhalación y una conversación honesta.
Hay ganas de libertad, risas y planes comunes. Las conversaciones pesadas van mejor en movimiento, durante un paseo.|Van bien el estudio, los viajes, las grandes ideas y la gente nueva de lejos. Revisa los detalles: hoy es fácil prometer de más.|El cuerpo pide movimiento y espacio. Cuesta más mantener la medida en la comida y los planes.
Los sentimientos son reservados pero fiables. Hoy el amor se ve en los hechos y las promesas cumplidas.|Día fuerte para el trabajo importante, los contratos y una charla con quien dirige. Empieza por lo más difícil.|Es fácil olvidar el descanso. Fija antes la hora de terminar y abriga la espalda.
Hay ganas de amistad, aire y espacio propio. Da libertad a la otra persona y pide la tuya.|Van bien las ideas nuevas, la tecnología y los encuentros con gente afín. El orden habitual puede cambiar de repente.|Los nervios están encendidos y el sueño es ligero. Menos pantallas por la noche y más pasos.
Hay ganas de ternura, música y comprensión sin palabras. No adivines por la otra persona, pregunta.|Va bien el trabajo creativo y todo lo que pide intuición. Revisa dos veces números y documentos.|Hay menos energía de lo normal, y el ánimo ajeno se te pega. Regálate silencio, agua y sueño.`),
hs:kRows(`
La atención viene hacia ti: notan cómo te ves y qué dices. El ánimo se lee en la cara y cuesta esconderlo.|Haz hoy una cosa solo para ti.|¿Qué quiero, si no le pregunto a nadie?
Pasan al frente el dinero, las cosas y la sensación de que alcanza. Es fácil comprar algo de más para animarse.|Mira en qué se fue el dinero esta semana, sin culparte.|¿Qué tiene de verdad valor para mí ahora?
El día está lleno de mensajes, trayectos cortos y charlas. Noticias de la familia o los vecinos pueden cambiar los planes.|Escribe a alguien con quien hace tiempo que no hablas.|¿Qué palabras estoy aplazando?
Te atraen el hogar, la familia y los recuerdos. Pueden subir viejos sentimientos: necesitan un poco de sitio.|Haz más acogedor un rincón de tu casa.|¿Dónde siento seguridad?
Se despiertan las ganas de jugar, enamorarse y crear. Los niños, las aficiones y las citas dan más fuerza que las obligaciones.|Dedica media hora a algo que te guste y no sirva para nada.|¿Cuándo fue la última vez que me divertí de verdad?
La atención va a las tareas, el trabajo y cómo te sientes. Las pequeñeces irritan, pero es fácil ordenarlas.|Cierra un pequeño asunto que lleva tiempo pendiente.|¿Qué costumbre me quita fuerzas?
Hoy lo principal ocurre entre tú y otra persona. Su reacción funciona como un espejo.|Pregunta a alguien cercano cómo fue su día y escucha hasta el final.|¿Qué espero de la otra persona, y se lo digo?
Suben sentimientos fuertes, los temas de la confianza, el dinero común y la intimidad. Se quiere todo o nada.|Suelta una vieja cuenta: una ofensa, una cosa o una deuda.|¿Qué retengo por miedo?
Hay ganas de salir de lo habitual: aprender algo, viajar, hablar del sentido. La rutina queda estrecha.|Lee o mira algo de un campo totalmente distinto.|¿En qué creo hoy?
Estás a la vista: el trabajo, la reputación y la opinión de quienes mandan importan más de lo normal. Tus actos se notarán.|Da un paso hacia una gran meta, aunque sea pequeño.|¿Por qué quiero que me conozcan?
Importan las amistades, los equipos y los planes de futuro. El apoyo puede llegar de quien no esperas.|Pide ayuda a alguien cercano u ofrécele la tuya.|¿Entre qué gente me resulta fácil ser yo?
Necesitas silencio y tiempo sin gente. La intuición es fuerte, pero hay menos energía para hablar.|Anota un sueño o un pensamiento que llegó por sí solo.|¿De qué me toca descansar?`),
life:kMap(`
jup|Se respira mejor: invitaciones, ideas, ganas de aprender y probar. Parece posible más que antes.|Es más fácil conocer gente y abrirse. La pareja quiere viajar y hacer planes comunes.|Tiempo de crecer: pedir, postularse, ampliar lo que haces, mostrarte más.|No lo agarres todo a la vez ni prometas más de lo que puedes.|¿Dónde me queda ya pequeña mi vida?
sat1|Quieres que te tomen en serio, y las reglas parecen injustas. A menudo parece que nadie entiende.|Los primeros sentimientos serios y los primeros rechazos. Enseñan la diferencia entre interés y respeto.|Aparece una pregunta: ¿qué sé hacer sin ayuda de los adultos?|No tomes el juicio de alguien por la verdad sobre ti.|¿Qué regla elijo yo, y no porque me obliguen?
ura1|Inquietud, aburrimiento de lo conocido y un valor repentino. Quieres ver quién eres sin lo que otros esperan.|Las relaciones empiezan y terminan de golpe. Atrae quien vive distinto a los demás.|Cambios frecuentes de estudios, trabajo o ciudad. Aquí los errores cuestan poco y dan mucha experiencia.|No quemes puentes solo por sentir libertad.|¿De qué me voy y hacia dónde?
sat2|Llega la lucidez: se ve qué funciona y qué se sostenía con esperanza. Puede haber cansancio y soledad, y después suelo firme.|Las relaciones se vuelven serias o terminan. Lo casual no aguanta, y lo auténtico recibe nombre y forma.|Se acabaron las pruebas. Quieres un trabajo del que responder con orgullo y condiciones dignas.|No elijas porque «ya toca» ni compares tu camino con el de otros.|¿Qué de mi vida elegí yo, y qué se quedó por costumbre?
nep|Niebla y cansancio de las metas viejas. A veces tristeza sin motivo, a veces un fuerte tirón hacia la creatividad y la búsqueda espiritual.|Es fácil ver un sueño en lugar de la persona real. Ayudan el tiempo y las preguntas sencillas.|Los éxitos de antes alegran menos. Quieres un trabajo con sentido.|No firmes lo importante con prisas ni huyas de las dificultades hacia el olvido.|¿Con qué sueño cuando nadie me juzga?
plu|Como si cambiaran los cimientos desde dentro. El control de siempre no funciona, y los viejos miedos suben para irse por fin.|Las relaciones se vuelven mucho más honestas o pierden fuerza. La lucha por el poder se nota enseguida.|Puede que quieras dejar un lugar donde solo aguantas. Aparece fuerza para empezar de cero.|No presiones a otros ni retengas lo que ya terminó.|¿Qué temo perder, y qué me da de verdad?
ura2|De pronto la propia vida queda estrecha. Despierta todo lo que se aplazó durante veinte años.|La pareja necesita aire y reglas nuevas. Quien no tiene pareja suele conocer a alguien muy distinto de los anteriores.|Quieres cambiar de trabajo, horario o forma de ganar dinero. La experiencia vieja servirá con una forma nueva.|No lo derribes todo en una semana. Prueba primero en pequeño.|Si pudiera empezar de nuevo, ¿qué se quedaría y qué no?
sat3|Se ve el precio de lo hecho: dónde salió bien y dónde cargas de más. Quieres honestidad, no aplausos.|Conversaciones sobre quién pone cuánto. El respeto pesa más que la pasión.|El pico de la responsabilidad. Conviene ceder parte de las tareas y dejar de demostrar.|No tomes el trabajo ajeno ni calles el cansancio.|¿Qué carga llevo solo porque todos se acostumbraron?
chi|Vuelven viejos sentimientos, pero sin la impotencia de antes. Te tratas con más cuidado.|Por fin se puede decir lo que dolió durante años. La cercanía crece de la honestidad, no de la fuerza.|Tu camino se vuelve valioso para otros: dan ganas de enseñar, apoyar y compartir.|No finjas que no pasó nada.|¿Qué me enseñó lo más difícil?
sat4|Cambia tu lugar en la vida: menos carrera, más elección. A veces da miedo perder el papel al que todos están acostumbrados.|Se valora a quien trae calma. La pareja vuelve a acordar cómo seguir viviendo.|Hora de decidir cuánto trabajar, para qué y a quién pasar la experiencia.|No pienses que lo nuevo ya no es para ti.|¿En qué quiero gastar mis mejores horas?
ura3|Vuelve a despertar la curiosidad. Las expectativas ajenas pierden poder, y eso da ligereza.|Hay ganas de amistad, aventuras en común y derecho a un espacio propio.|Van bien los proyectos propios, estudiar sin notas y las ocupaciones insólitas.|No renuncies al cambio solo porque no es costumbre.|¿Qué quiero probar hace tiempo sin dar explicaciones?
sat5|El ritmo baja y se ve lo principal. Hay que cuidar las fuerzas, pero hay menos ajetreo vacío.|El calor vive en lo sencillo: comer en compañía, llamar, sentarse cerca.|Se valoran los consejos y la mirada tranquila. Mejor una tarea a tu medida que cinco obligadas.|No te cierres a la gente ni sientas vergüenza de recibir ayuda.|¿Con quién me gusta estar en silencio?
ura4|Una extraña sensación de libertad: mucho ya no hay que demostrarlo. Vuelven el valor y el humor de la juventud.|Quienes te quieren desean oír tus historias. Al contarlas acercas a las generaciones.|El trabajo principal ahora es la memoria, las historias y transmitir lo que sabes.|No pienses que tu experiencia no le interesa a nadie.|¿Qué momento de mi vida quiero contar primero?
sat6|La vida se reúne en un cuadro completo donde cada pieza tiene su sitio.|Importan la presencia, el contacto y palabras sencillas de gratitud.|Se pueden elegir solo las cosas que dan paz.|No guardes una ofensa que se puede soltar.|¿Qué le agradezco a mi vida?`),
jup:['El primer círculo, hacia los 12 años: aparecen intereses propios y los primeros grandes sueños.','El segundo círculo, hacia los 24: el mundo se ensancha con el estudio, los viajes y la gente nueva.','El tercer círculo, hacia los 36: ya hay experiencia, y el crecimiento se vuelve consciente.','El cuarto círculo, hacia los 47: se puede crecer en una dirección nueva, con apoyo en todo lo vivido.','El quinto círculo, hacia los 59: llega el gusto por el sentido, los viajes y transmitir la experiencia.','El sexto círculo, hacia los 71: la alegría llega por la gente, la fe en lo bueno y la curiosidad.','El séptimo círculo, hacia los 83: un tiempo de generosidad y balances cálidos.'],
car:kRows(`
Mensajes, llamadas, formularios, historias sobre países y programas. En un día puedes ayudar a quien estudia y cerrar un acuerdo con una institución.|Ver cómo el sueño de alguien recibe un billete y una fecha.|Papeles, plazos, visados y respuestas que se esperan semanas.
Por la mañana miras números, de día inventas un tema, por la noche montas un video o un texto.|Respuesta rápida: se ve enseguida qué tocó a la gente.|Correcciones sin fin y la sensación de tener que estar siempre en línea.
Pocas conversaciones profundas, notas, silencio entre ellas. Escuchas mucho y aconsejas poco.|El momento en que una persona encuentra la respuesta por sí misma.|El dolor ajeno se queda contigo. Hacen falta límites, formación y apoyo propio.
Encuentros, pruebas, selección, sesiones de fotos, búsqueda constante de lo nuevo.|Una persona se mira al espejo y sonríe.|Caprichos ajenos, trabajo de pie y apuros de temporada.
Decisiones de la mañana a la noche: un cliente, el dinero, el equipo, una idea nueva.|Todo lo que salió bien es tuyo.|Sin días libres fijos, ingresos irregulares y nadie detrás de quien esconderse.
Tablas, informes, revisiones, conversaciones sobre riesgos.|Orden en los números y reglas claras para crecer.|Mucha responsabilidad por un pequeño error y pocas alegrías por azar.
Divides un problema en partes, pruebas una idea, la comentas con el equipo, lanzas una versión nueva.|Algo complejo por fin funciona y a la gente le resulta más fácil.|Muchas horas en la silla, estudio constante y averías urgentes.
Preparación, clase, preguntas, correcciones, otro intento de explicarlo más sencillo.|Los ojos en los que aparece la comprensión.|Repetir lo mismo y dar mucha energía.
Llamadas, reuniones, presentar a personas, negociaciones y eventos.|Cuando de una sola presentación nace algo grande.|Hay que sonreír incluso sin energía y acordarse de todos.
Ensayos, tomas, viajes, minutos de actuación de verdad.|Un público vivo o comentarios que dicen «esto habla de mí».|Esperas, rechazos, comparaciones con otros e ingresos irregulares.
Un plan, una reunión, control de plazos, nudos ajenos por desatar, un informe.|El equipo llegó a la meta y todo encajó.|Estás entre dos fuegos: arriba te apuran, abajo se retrasan.
Una cita tras otra, atención al detalle, notas, conversaciones con quien se siente mal.|Una persona mejora y lo ves enseguida.|Estudios largos, cansancio físico y ansiedad ajena.
Búsqueda de una imagen, bocetos, cambios, más bocetos, una presentación.|Las horas vuelan y al final hay una cosa.|El gusto ajeno en los cambios y el miedo a la hoja en blanco.
Lectura, cartas, debates, reuniones, espera de una decisión.|Lograste defender a quien no habría podido por su cuenta.|Es lento, hay mucho texto, y quien tiene razón no siempre gana.
Buscas fuentes, comparas, haces preguntas incómodas, escribes una conclusión.|Encontrar el detalle que cambia todo el cuadro.|Mucho tiempo sin resultado, mucha soledad y dudas.
Recibir gente, rutas, imprevistos, llamadas, cuidado de los detalles.|Los huéspedes se van felices y vuelven.|Trabajas cuando otros descansan y resuelves de noche problemas ajenos.
Entrenamientos, demostraciones, correcciones, ánimo, movimiento todo el día.|Alguien logró lo que ayer no podía.|Carga física, madrugones y dependencia de la temporada.
Visitas, medidas, selección, negociaciones, una obra o una muestra.|Unas paredes vacías se vuelven el hogar de alguien.|Tratos largos, clientes nerviosos y dinero que llega tarde.`),
think:kRows(`
Rápido y sobre la marcha. La primera decisión suele ser buena, pero revisa lo importante un día después.
Despacio y a fondo. Necesitas tiempo, pero luego es difícil desviarte.
Conversando y comparando. El pensamiento nace mientras hablas, así que busca con quién hablar.
Con el sentimiento y la memoria. Recuerdas el ambiente de una reunión mejor que los números.
A lo grande y con viveza. Explicas e inspiras bien, pero anota los detalles.
Con precisión y por pasos. Ves el error que a todos se les escapó. No te atasques en él.
Sopesando ambos lados. Oyes la verdad ajena, y para la tuya necesitas un plazo.
A fondo y comprobando. Percibes lo no dicho y llegas al centro.
En amplio, de la idea a los detalles. Ves el sentido del conjunto; los plazos déjalos al calendario.
De forma práctica, mirando el resultado. Preguntas para qué sirve y rara vez fallas un plazo.
De forma insólita. Encuentras una jugada que a nadie se le ocurrió, pero explícala paso a paso.
En imágenes y por intuición. Captas lo principal antes de poder demostrarlo. Anótalo para no perderlo.`).map(x=>x[0]),
act:kRows(`
Enseguida. Te importa empezar antes que los demás, y la rutina del final es mejor compartirla.
Sin prisa pero hasta el final. Cuesta ponerte en marcha y cuesta igual detenerte.
Con ligereza y en varios sitios a la vez. No tengas más de tres asuntos abiertos, o todo quedará a medias.
Por oleadas, según el ánimo. Cuando pones el corazón, tienes más fuerza que muchos.
A lo grande y a la vista. El elogio es tu combustible, así que muestra el trabajo mientras lo haces.
Con orden y según un plan. Haces un trabajo de calidad, pero empieza antes de que todo esté listo.
Mejor en compañía. Junto a alguien tienes más energía, y a solas tardas más en elegir.
En silencio y hasta la victoria. Sabes esperar el momento, pero recuerda que también se puede descansar.
Con ganas y por un propósito. Una meta aburrida mata la energía, una grande la crea.
Con constancia y a larga distancia. Subes escalón a escalón, solo no olvides celebrar.
A tirones y a tu manera. Cuanta más libertad en el método, mejor el resultado.
Con suavidad, rodeando los obstáculos. Sale mejor lo que inspira; que otra persona te recuerde los plazos.`).map(x=>x[0]),
team:kRows(`
Franqueza y velocidad. Te va mejor con quien dice las cosas como son y no las alarga.
Calma y constancia. Los cambios bruscos y los gritos te quitan pronto las fuerzas.
Conversación viva y humor. En un equipo mudo te apagas.
Confianza y cuidado. Necesitas saber que en un día difícil no te dejarán a solas.
Reconocimiento y calor. Un «buen trabajo» sincero te sostiene una semana.
Orden y reglas claras. Estás en calma cuando se sabe quién responde de qué.
Cortesía y acuerdo. Una pelea ajena no te deja trabajar, aunque no vaya contigo.
Honestidad y profundidad. Perdonas un error, pero no una mentira.
Libertad y fe en ti. El control minucioso mata las ganas de intentarlo.
Respeto y fiabilidad. Necesitas gente que cumpla su palabra.
Igualdad y aire. Estás bien donde se valoran las ideas y no los cargos.
Suavidad y comprensión. Necesitas pausas de la gente para no absorber su cansancio.`).map(x=>x[0]),
kar:kRows(`
Una persona que siempre iba por delante. Alrededor había peligro y velocidad, no había tiempo de pedir ayuda y sobrevivía quien decidía en un segundo.|Te enamoras rápido e igual de rápido lo decides todo por los dos. A veces a la otra persona le cuesta decir una palabra.|Te resulta más fácil hacerlo que explicarlo. Por eso sueles cargar con más de lo debido.|Mostrar debilidad y depender de alguien.|Preguntas «¿y tú qué querrías?» y esperas la respuesta.|Esta semana toma una decisión junto a alguien, no por tu cuenta.
Una persona con tierra, casa y despensas llenas. Todo se ganó con las manos y cada cosa recordaba el esfuerzo, así que perderla daba miedo.|Te apegas por mucho tiempo y puedes sostener una relación que ya no da calor.|Valoras la seguridad y a veces te quedas donde hacía tiempo que tocaba irse.|Quedarte sin nada.|Regalas o cierras algo y sientes alivio, no pérdida.|Da una cosa que no uses y fíjate en qué cambió.
Una persona que llevaba noticias, aprendía idiomas y conocía a todo el mundo en el mercado. Oía cien opiniones y rara vez daba la suya.|Encantas fácilmente con palabras y sales con una broma de los sentimientos serios.|Aprendes rápido y empiezas lo nuevo sin terminar lo viejo.|Elegir una cosa y perderte lo demás.|Dices «yo creo en esto» y no compruebas si todos están de acuerdo.|Elige un tema y no lo cambies durante un mes.
Una persona que sostenía el hogar y la familia. Todos venían a buscar calor, y su propia tristeza la escondía tras la cena y los cuidados.|Cuidas antes de que te lo pidan y te duele cuando no lo notan.|Tomas el papel de quien consuela a todos en lugar de pedir un ascenso.|Quedarte sin los tuyos.|Ocupas un lugar visible y no sientes culpa ante la familia.|Di en voz alta una meta tuya que no tenga que ver con quienes quieres.
Una persona a la que todos miraban. La querían por su brillo y se acostumbró: si en la sala hay silencio, el amor se acabó.|Sabes conquistar con estilo y esperas lo mismo. Sin atención los sentimientos se enfrían pronto.|Brillas en el papel principal, pero puedes perder interés por el trabajo común.|Que dejen de mirarte.|Te alegras del éxito ajeno tanto como del tuyo.|Haz algo bueno y no se lo cuentes a nadie.
Una persona que curaba, arreglaba y servía. El trabajo no se acababa nunca, y no esperaba elogios, porque siempre veía cómo se podía hacer mejor.|Muestras el amor ayudando y notas los defectos antes que las virtudes.|Se puede contar contigo, y se aprovechan. El descanso parece pereza.|Equivocarte y fallarle a alguien.|Dejas algo imperfecto y te vas a dormir en paz.|Durante una noche no arregles nada: ni a ti, ni a otros, ni la casa.
Una persona cuya vida pasó junto a alguien importante. Traía paz, suavizaba y entendía a los demás tan bien que olvidó sus propios deseos.|Te adaptas y adivinas, y luego te extraña que nadie te conozca de verdad.|Medias mejor que nadie, pero esperas a que decidan otros.|Quedarte sin pareja y sin aprobación.|Dices «quiero» sin la palabra «si».|Cada día elige una cosa sin consultar a nadie.
Una persona que vio pérdidas y conocía secretos ajenos. Sobrevivió por instinto y desde entonces nunca se relajó del todo.|Amas hondo y compruebas si el amor es firme. Detrás de los celos hay miedo.|Tienes fuerza en las crisis, y en tiempos tranquilos buscas la trampa.|Confiar y recibir un golpe.|Estás bien cuando todo es sencillo y no pasa nada.|Date algo sencillo: comida, un paseo, una manta suave.
Una persona de camino y de grandes verdades. Hablaba ante la gente, creía con ardor y se iba antes de que empezara lo aburrido.|Inspiras y prometes, pero la vida diaria te queda estrecha.|Ves la meta más allá del horizonte y no notas los detalles bajo los pies.|Quedarte en una vida pequeña.|Preguntas en lugar de explicar cómo debe ser.|Habla con alguien que piense distinto y solo escucha.
Una persona que respondía por todos. La respetaban y la temían un poco, y nadie sabía cuánto le pesaba.|Muestras el amor con hechos y callas los sentimientos mucho tiempo.|Logras mucho y sigues pensando que es poco.|Perder el control y el respeto.|Lloras o pides un abrazo, y el mundo no se cae.|Cuéntale a alguien cercano qué te preocupa, sin proponer una solución.
Una persona que pensaba distinto de todos. Creía en el futuro y en la causa común, y mantenía a los suyos a un brazo de distancia.|Haces amistad con facilidad, pero de los sentimientos fuertes te apartas y los miras desde fuera.|Inventas lo nuevo para todos, pero te da vergüenza firmarlo.|Volverte como los demás y perder la libertad.|Te permites querer atención y la disfrutas.|Muestra a la gente una cosa que haces con el alma.
Una persona de silencio: un monasterio, un hospital, un taller, el mar. Sentía el dolor ajeno como suyo y sabía desaparecer cuando el mundo hacía demasiado ruido.|Amas compadeciendo y perdonando, a veces a quien había que frenar.|Tienes una intuición fuerte, pero el orden y los plazos se te escapan.|La dureza del mundo y la necesidad de decir «no».|Tienes una rutina sencilla, y te sostiene en lugar de ahogarte.|Elige una cosa útil y hazla cada día a la misma hora.`)};
LIVE.es = {nav:'Tú en la vida real', p:'Aquí el carácter se ve en los hechos: cómo vives la tristeza, la rabia, las discusiones, el amor y el descanso. Lee y mira si te reconoces.', no:'Para saber cómo te ven quienes no te conocen hace falta la hora de nacimiento.',
 h:{sad:'Cuando sientes tristeza',angry:'Cuando te enfadas',argue:'Cuando discutes',love:'Cuando te enamoras',new:'Entre gente nueva',tired:'Cuando se acaban las fuerzas',duty:'Cuando hay que responder por todo',joy:'Cuando estás bien'},
 m:'Instrucciones para estar a tu lado', mp:'Muéstraselas a quienes quieres. A veces es más fácil dar a leer que explicar.', mh:{yes:'Cómo apoyarme',not:'Qué no hacer conmigo',like:'Cómo mostrarme amor'},
sad:lv(`
Tu tristeza se vuelve pronto irritación, y la gente cree que es enfado. En realidad te duele. Ayuda el movimiento: salir, caminar, hacer algo con las manos. En una hora ya ves una salida.
Callas y buscas consuelo: comida, una manta, una película conocida. Al principio hablar estorba, pero una presencia silenciosa cura. La tristeza se va despacio, y no sirve meterle prisa.
Empiezas a hablar mucho, a bromear o a mirar el teléfono con tal de no quedarte a solas con el sentimiento. Alivia ponerle nombre. Sirve alguien cercano, y también una hoja de papel.
Te cubre por completo, junto con los viejos recuerdos. Quieres esconderte y quieres que alguien venga sin que lo pidas. Díselo al menos a una persona: los demás no siempre ven que estás mal.
Aguantas la cara hasta el final, y luego el dolor es serio y largo. Lo que más hiere es la indiferencia. Una palabra cálida de alguien importante te levanta antes que diez consejos.
Buscas el error y sueles encontrarlo en ti. Luego te pones a limpiar o a trabajar para no sentir. Prueba primero a tener compasión contigo, y ordena después.
Sonríes y dices que todo está bien para no cargar a nadie. Dentro hay vacío. Necesitas a una persona tranquila con la que no haga falta sostener la sonrisa.
Te vas hacia lo hondo y cierras la puerta. Desde fuera solo se ve frialdad o silencio. El sentimiento es tan fuerte que da miedo contarlo. Contado a una persona leal, pierde la mitad del peso.
Finges que todo es maravilloso y haces un plan: un viaje, un curso, una meta nueva. Ayuda, pero por la noche la tristeza te alcanza. Dale media hora, no se comerá tu fe en lo bueno.
Te las arreglas en silencio y ves las lágrimas como debilidad. Hay más trabajo y menos sueño. Quienes te quieren se enteran al final. Dilo antes: nadie te respetará menos.
Te apartas y miras tu dolor como desde lejos, lo explicas con la mente. Parece que nada duele. El cuerpo suele saber la verdad: escucha el sueño y los hombros.
Absorbes el dolor propio y el ajeno, y por la noche ya no los distingues. Quieres dormir, llorar o perderte en la música. El silencio y el agua te devuelven a ti.`),
angry:lv(`
El estallido es instantáneo: la voz sube, las palabras se afilan, y a los diez minutos ya te ríes. Los demás necesitan más tiempo para enfriarse. Discúlpate por el tono, aunque en el fondo tengas razón.
Aguantas muchísimo y avisas con calma. Pero cuando se acaba la paciencia, no hay quien te mueva. Mejor decir lo pequeño enseguida que juntar para una gran tormenta.
Te enfadas con palabras: afiladas, rápidas, irónicas. Puedes dar en lo que más duele y olvidarlo al momento. Antes de enviar un mensaje, reléelo a los cinco minutos.
Te ofendes y te apartas, y la rabia sale de lado: un portazo, frío. Decirlo de frente cuesta. Empieza por «me duele porque» y pasará media tormenta.
Te enfadas en voz alta y se nota, sobre todo si tocan tu dignidad. Una burla en público se recuerda mucho tiempo. Pero un «perdona» sincero te derrite enseguida.
Te irritan las pequeñeces: migas, un retraso, el descuido de alguien. Detrás suele haber cansancio. Di claro que necesitas ayuda, no un orden perfecto.
Suavizas mucho tiempo y dices «no es nada». Luego de repente te enfrías o te vas. Un pequeño «esto no me gusta» hoy te salva de una gran ruptura mañana.
Tu rabia es callada y fuerte. Recuerdas quién hizo qué y sabes esperar. Para que no te envenene, sácala por el cuerpo y habla de ella el mismo día.
Explotas y dices toda la verdad sin envoltorio. Luego te asombra de verdad que la gente se ofenda. Di lo mismo un poco más bajo y sobre un solo caso, no sobre todo a la vez.
Te enfadas con reserva: voz pareja, frases cortas, mirada fría. Todos entienden sin palabras, pero nadie sabe qué hacer. Nombra un gesto que arreglaría las cosas.
Te alejas y dejas de responder, como si la persona no existiera. Para ti es una pausa, para la otra persona un castigo. Avisa: «necesito tiempo, esta noche lo hablamos».
Casi nunca te enfadas en voz alta: sientes cansancio, niebla o ganas de desaparecer. Eso es la rabia. Permítete un «no» claro y volverán las fuerzas.`),
argue:lv(`
Entras en la discusión de inmediato y a menudo interrumpes. Quieres hablar antes que nadie. Ganas con empuje, pero tus mejores argumentos llegan cuando primero escuchas hasta el final.
Te mantienes en tu sitio y repites lo mismo con voz tranquila. La presión solo te da más firmeza. Ponte una regla: encuentra al menos un punto en que la otra persona tenga razón.
Discutes por placer y cambias de bando con facilidad. La otra persona puede tomarse el juego en serio. Avisa cuando solo estás pensando en voz alta.
Oyes el tono, no las palabras. Si es frío, los argumentos ya no importan. Pide que te hablen con más suavidad y vuelve al tema cuando haya calma.
Hablas con seguridad y belleza, y es difícil llevarte la contraria. Admitir un error delante de todos cuesta. Hazlo una vez: ganarás respeto, no lo perderás.
Te agarras a datos, fechas y palabras exactas. En los detalles sueles tener razón, pero la persona quiere que la entiendan en lo principal. Empieza por ahí.
Ves ambos lados y buscas el medio. A veces dices que sí solo para terminar, y luego lo lamentas. Haz una pausa y vuelve con una opinión propia.
Callas, observas y haces una sola pregunta precisa que incomoda a todos. Sientes dónde está el punto débil. Úsalo para entender, no para herir.
Hablas en amplio: de la justicia, del sentido, de cómo funciona todo. La otra persona pierde el hilo. Vuelve a un solo ejemplo y te escucharán.
Traes experiencia, cifras y resultados. Los sentimientos te parecen de más, pero muchas veces la discusión va de ellos. Pregunta: «¿qué es lo que más te importa aquí?»
Traes una idea que nadie esperaba y discutes por principio. Cuanto más presionan, más te empeñas. Comprueba si discutes con la idea o con la persona.
La dureza te descoloca y olvidas lo que querías decir. La respuesta llega de noche. Puedes retomar la charla mañana o escribir una carta: es justo.`),
love:lv(`
Lo sabes enseguida y actúas: escribes, invitas, tomas de la mano. Te gusta conquistar. Lo más interesante empieza después, cuando hay que quedarse y seguir conociendo a la persona.
Observas mucho tiempo y luego te enamoras con firmeza. El amor es para ti contacto, comida, una casa común. No confundas la seguridad con la costumbre, y pon los sentimientos en palabras.
Primero te enganchan la mente y la risa. Se escriben hasta la noche, y eso ya es casi amor. Necesitas a alguien con quien el silencio no aburra y dentro de diez años haya de qué hablar.
Empiezas a cuidar antes de declararte. Recuerdas lo que le gusta y esperas la misma memoria. Necesitas sentir que no te van a dejar.
Te enamoras con estilo: regalos, atención, grandes palabras. Necesitas que alguien sienta orgullo de ti. Los días normales también son parte del amor: aprende a verlo ahí.
Te pones a prueba y pones a prueba a la otra persona mucho tiempo, notas los detalles y escondes la emoción tras las bromas. Muestras el amor ayudando. Dilo en voz alta: no todos saben leer entre líneas.
En pareja floreces y te adaptas pronto a la otra persona. Todo se vuelve bonito y común. Conserva una afición y una opinión propias: te hacen aún más interesante.
Te enamoras por entero y quieres saberlo todo de la persona. No hay medios tonos. Los celos hablan del miedo a perder más que de la persona. Pregunta de frente en lugar de comprobar.
Te enamoras de una persona y del camino que se abre con ella. Necesitas risas, libertad y planes comunes. Di de entrada que necesitas aire: no es señal de indiferencia.
No tienes prisa y observas si la persona cumple su palabra. Desde fuera parece que te da igual. En realidad decides en serio y para mucho tiempo. Un poco de calor al principio no te quitará fuerza.
Tu amor crece de la amistad. Valoras a una persona porque no se parece a nadie. Cuando hay demasiada cercanía, quieres apartarte. Dilo en lugar de desaparecer.
Te enamoras del alma y ves lo mejor de una persona, a veces más de lo que hay. Das ternura sin contarla. Mira los hechos: el amor no pide que rescates a nadie.`),
new:lv(`
Entras rápido y das el primer paso: saludas, propones, empiezas. Te ven como alguien valiente y directo. Algunos necesitan un par de minutos para acostumbrarse a tu velocidad.
Te quedas en calma y no tienes prisa por abrirte. A tu lado se está a gusto, como en una habitación cálida. Tardan en ver con cuánta terquedad sabes defender lo tuyo.
Encuentras tema con cualquiera y en diez minutos conoces a media sala. Te ven como alguien ligero e ingenioso. La profundidad no la muestras enseguida, pero está.
Primero miras alrededor: ¿aquí hay seguridad? Hablas bajo y preguntas por los demás más de lo que cuentas de ti. La gente siente el cuidado y confía pronto.
Se fijan en ti incluso cuando callas: postura, mirada, sonrisa. De ti esperan seguridad. Pocos adivinan cuánto te importa la aprobación.
Te comportas con modestia y lo notas todo: quién tiene cansancio, qué cuadro está torcido. Te ven como alguien inteligente y algo estricto. Una sonrisa al principio lo cambia todo.
Gustas enseguida: cortesía, gusto, saber escuchar. Contigo es fácil. Por eso cuesta saber qué piensas de verdad: dilo más a menudo.
Hablas poco y miras con atención. Sienten una fuerza y van con algo de cuidado. Quien no se asusta recibe una de las amistades más leales.
Traes ruido, risa e historias. Te ven como alguien abierto que nunca aburre. No todo el mundo está listo para tu honestidad desde el primer minuto.
Pareces mayor y más serio de lo que sientes por dentro. Te confían tareas enseguida, pero no se atreven a venir a charlar. Da el primer paso y verán tu humor callado.
Hablas con todos y no te pegas a nadie. Te ven como alguien insólito, un poco de otro lugar. Sienten curiosidad, pero dejas acercarse a pocos.
Te adaptas al ambiente de la sala, y cada quien ve en ti algo suyo. Te ven como alguien tierno y misterioso. Después de una reunión ruidosa necesitas silencio.`),
tired:lv(`
No notas el cansancio hasta que caes. La primera señal: todo alrededor parece demasiado lento. Te reponen un ejercicio corto y el sueño, no otra tarea más.
Cuesta más ponerse en marcha, y apetecen dulces y silencio. Te reponen la naturaleza, un masaje, la buena comida y un día sin prisa. No te riñas por ir despacio.
Los pensamientos saltan, las palabras se enredan, el sueño no llega. No te cansa el trabajo, sino el flujo de noticias. Medio día sin teléfono da más que un fin de semana con él.
Te vuelves más sensible y te ofendes por poco. Significa que el cuidado de otros se comió tus fuerzas. Te repondrán el hogar, el calor y alguien que cuide de ti.
El brillo se apaga: no quieres ni gente ni ropa bonita. Significa que hace tiempo das más de lo que recibes. Ayudan el sol, el juego y un poco de elogio.
Empiezas a buscar fallos y a rehacerlo todo. Lo primero que reacciona son el estómago y el sueño. Te reponen un orden sencillo del día y el permiso de hacer menos hoy.
No puedes elegir ni la cena. Te cansan las peleas ajenas y ceder siempre. Un lugar bonito, música y una noche sin peticiones te devuelven el equilibrio.
Te retiras a la sombra y no quieres ver a nadie. Las fuerzas se van en tensión y control. Ayudan el agua, dormir mucho y una conversación en la que no haga falta defenderse.
Desaparece la fe en lo bueno, y eso te pasa pocas veces. Te cansan la estrechez y las pequeñeces. Te devuelven fuerzas el camino, el aire, un libro nuevo y la risa con tus amistades.
Sigues trabajando a pura voluntad mientras el cuerpo pide parar: la espalda, los dientes, las rodillas. El descanso hay que ponerlo en la agenda como una reunión. El mundo no se caerá en un día libre.
Los nervios vibran, el sueño se vuelve ligero, la gente irrita. Te cansan las multitudes y las reglas. Te devuelven fuerzas la soledad, un paseo y algo hecho porque sí.
Te disuelves: olvidas, llegas tarde, duermes y no descansas. Te cansa el dolor ajeno. Te devuelven fuerzas el silencio, el mar o un baño y un límite claro: hoy no ayudo a nadie.`),
duty:lv(`
Temes mostrar debilidad, así que cargas y callas. La responsabilidad te enseña paciencia: no todo se resuelve de un tirón. Aquí pedir ayuda es más valiente que poder a solas.
Temes quedarte sin apoyo, así que ahorras y te agarras a lo seguro. La responsabilidad te enseña a distinguir lo necesario de lo que sobra. Tu valor no es igual a lo que posees.
Temes decir una tontería o no saber algo. La responsabilidad te enseña a hablar sencillo y a terminar una idea. Una pregunta no te hace menos inteligente.
Temes que nadie cuide de ti, así que sostienes a todos. La responsabilidad te enseña a ser apoyo también para ti. Un hogar cálido empieza por tu propia calma.
Temes que no te reconozcan y te exiges brillo. La responsabilidad te enseña a hacer lo importante sin público. La alegría también se puede poner en la agenda.
Temes equivocarte y revisas tres veces. La responsabilidad te enseña a soltar lo pequeño. Hecho a tiempo suele ser mejor que perfecto.
Temes cometer una injusticia o quedarte sin pareja. La responsabilidad te enseña acuerdos honestos en los que también estás tú. Di lo que necesitas antes de aceptar.
Temes confiar y perder el control. La responsabilidad te enseña a compartir: dinero, secretos, poder. Tu fuerza se queda contigo aunque abras la puerta.
Temes equivocarte en lo principal: la fe, la elección, el camino. La responsabilidad te enseña a comprobar las ideas con hechos. Se puede no saber la respuesta y seguir adelante.
Aprendes pronto qué significa «hay que» y te quejas poco. La responsabilidad te sienta bien, pero no debería ser toda la vida. Aprende a parar antes de que el cuerpo te obligue.
Temes no encajar en el grupo y temes igual volverte como todos. La responsabilidad te enseña a ser parte de un equipo sin dejar de ser tú. Tu gente existe, solo que es poca.
Temes ahogarte en el caos y el dolor ajeno. La responsabilidad te enseña límites y una rutina sencilla. Se puede ayudar sin sacrificarse.`),
joy:lv(`
Estás bien cuando algo empieza: un primer día, un camino nuevo, un reto. La suerte llega si decides antes que otros. El valor es tu talismán.
Estás bien cuando todo está tranquilo y sabe rico, y el dinero en su sitio. La suerte llega con paciencia y cosas bien hechas. No corras: lo tuyo está creciendo.
Estás bien entre charlas, noticias y bromas inteligentes. La suerte llega por gente nueva, estudios y un mensaje casual. Responde a la gente, aunque parezca una tontería.
Estás bien en casa, entre los tuyos, en una mesa grande. La suerte llega por la familia, el cuidado y los lugares donde te recuerdan. La generosidad con quienes quieres vuelve a ti.
Estás bien cuando puedes brillar, crear y alegrar a otros. La suerte llega si no te escondes. Muestra lo que hiciste, incluso cuando da un poco de miedo.
Estás bien cuando todo está en su sitio y ayudas de verdad a alguien. La suerte llega por la habilidad y la atención al detalle. Los pasos pequeños te llevan a lo grande.
Estás bien junto a alguien agradable en un lugar bonito. La suerte llega por tu pareja o tus socios y por saber llegar a acuerdos. Una presentación acertada cambia mucho.
Estás bien cuando llegas al fondo o vives algo auténtico. La suerte llega después de una crisis, donde otros ya se rindieron. Sabes hallar un tesoro bajo los escombros.
Estás bien en el camino, en un debate de ideas, entre gente de otros lugares. La suerte llega por los viajes, el estudio y la fe en lo mejor. Di «sí» a las invitaciones de lejos.
Estás bien cuando se ve el resultado de un largo trabajo. La suerte ama tu disciplina y llega más tarde, pero se queda. Celebra cada escalón, no solo la cima.
Estás bien entre amistades e ideas insólitas. La suerte llega por gente que también quiere cambiar el mundo. Habla de tus planes raros: alguien querrá unirse.
Estás bien junto al agua, en la música, en la bondad callada. La suerte llega como por azar cuando escuchas tu intuición. El bien hecho en silencio vuelve a ti.`),
yes:lv(`
Déjame decirlo todo y luego invítame a hacer algo.
Abrázame, dame de comer y no me apures para hablar.
Habla conmigo, hazme reír y hazme una pregunta.
Ven sin invitación y simplemente quédate cerca.
Di «¡qué bien lo haces!» y ponte de mi lado.
Haz por mí una tarea pequeña y di que puedo con esto.
Pregúntame qué quiero y espera la respuesta.
No me interrogues. Di que no te vas a ninguna parte.
Sácame al aire libre y recuérdame que todo está por delante.
Quítame parte del trabajo y no me des sermones.
Déjame un rato a solas y mándame algo gracioso.
Habla bajo, atenúa la luz y quédate conmigo.`),
not:lv(`
No alargues la respuesta ni me des órdenes.
No me empujes ni cambies los planes a última hora.
No me exijas promesas para siempre ni me obligues a estar en silencio.
No me hables con tono frío ni te rías de mis sentimientos.
No te burles de mí en público ni hagas como si no estuviera.
No digas «así vale» cuando para mí es importante.
No grites ni me obligues a elegir en este mismo segundo.
No me mientas ni en lo pequeño: lo notaré igual.
No me encierres en reglas ni controles cada paso.
No llegues tarde sin avisar ni hagas promesas vacías.
No juegues con mi compasión ni exijas un informe de dónde estoy.
No uses brusquedad conmigo ni digas que me lo invento todo.`),
like:lv(`
Sorpréndeme y da el primer paso.
Regálame tiempo a solas, una buena cena y un abrazo largo.
Escríbeme durante el día sin motivo y escucha mis historias.
Recuerda los detalles que menciono una sola vez.
Hazme un cumplido en voz alta y celebra mi éxito.
Ayúdame con algo y fíjate en cuánto hago.
Organiza una noche bonita y pregunta mi opinión.
Dime la verdad y elígeme cada vez.
Vámonos a algún sitio, aunque sea un día.
Cumple tu palabra y quédate cuando es difícil.
Respeta mi espacio y dame tu amistad.
Ten ternura, pon mi canción, cree en mi sueño.`)};
HEART.es = {nav:'Tú en el amor', p:'Toda la historia del amor, de la primera mirada a los largos años en compañía. Toca las escenas y mira qué te pasa en ese momento.',
 h:{flirt:'Cómo encantas',date:'Tu cita ideal',daily:'Cuando conviven',jeal:'Cuando sientes celos',peace:'Cómo haces las paces',fear:'Qué temes en el amor',part:'Cuando se termina',last:'Qué hará durar el amor'},
 m:'Dos pistas para el corazón', mh:{say:'Palabras que necesitas oír',ask:'Una pregunta que vale la pena hacerte'},
flirt:lv(`
Coqueteas con audacia: una mirada, una broma, un reto. Atrae que a tu lado todo ocurre ahora y no algún día. Si no hay respuesta inmediata, dale a la persona un día: quizá no alcanza tu ritmo.
Encantas con tu calma, tu voz y tu forma de disfrutar la vida. No persigues, dejas que se acerquen. Da una señal más clara: muchos no se atreven porque no ven tu interés.
Encantas conversando: bromeas, provocas, atrapas la idea al vuelo. Dan ganas de escribirte hasta la mañana. Muestra también tu lado serio, para que se entienda que no es solo un juego.
Encantas con calor: recuerdas, preguntas, cuidas. A tu lado hasta quien no te conoce se siente en casa. No te escondas tras el primer paso, o pensarán que lo imaginaron.
Encantas con luz: la sonrisa, el estilo, la generosidad, el don de convertir una noche en fiesta. Es difícil no verte. Deja sitio a la historia de la otra persona y querrá volver.
Encantas con la atención al detalle y un humor callado. No se te nota enseguida, pero se te recuerda mucho. No te busques defectos antes de la cita: ni los verán.
Encantas con ligereza, gusto y saber escuchar. A todos les parece conocerte de siempre. Por eso toman la cortesía por interés: distingue a quien de verdad te gusta.
Encantas con la mirada y el misterio. Hablas poco, pero la persona siente que la ven por dentro. Cuenta de ti algo sencillo, para que la atracción no se vuelva miedo.
Encantas con risa, ideas audaces e historias de lugares lejanos. Contigo la vida parece más ancha. Si la persona importa, fija enseguida la próxima cita, no la dejes al azar.
Encantas con reserva y con hechos detrás de las palabras. Primero te respetan, luego se enamoran. Permítete sonreír en la primera frase y la distancia desaparecerá.
Encantas porque no te pareces a nadie: una broma rara, opinión propia, nada de presión. Contigo es fácil ser natural. Di claro que esto es más que amistad, o la persona puede no adivinarlo.
Encantas con suavidad y una mirada soñadora. A la gente le parece que la entiendes sin palabras. Comprueba si ves a la persona o una historia bonita sobre ella.`),
date:lv(`
Algo con movimiento y emoción: karts, escalada, una escapada sin plan. Tres horas en una mesa te aburren. Conoces mejor a alguien cuando prueban algo por primera vez a la par.
Una cena rica, un lugar bonito, calor y nada de prisa. Te importan los aromas, la música y una silla cómoda. Un paseo por el parque con buena comida dice más que una fiesta ruidosa.
Un paseo por la ciudad donde el tema cambia en cada esquina: una exposición, una librería, café, un concierto casual. Lo importante es que la charla no se apague. Lleven un juego de preguntas, te gustará.
Cocinar en casa, ver una película antigua, sentarse junto al agua. Los sitios ruidosos no te dejan abrirte. Una buena cita se parece para ti a una noche en casa, aunque apenas se conozcan.
Teatro, un concierto, un restaurante bonito, un motivo para arreglarse. Te gusta cuando pensaron la noche justo para ti. Sorprender a tu vez también te da alegría.
Un taller, un mercado, un café pequeño sin multitud. Te relajas cuando hay algo para las manos y un plan claro. Fíjate en cómo habla con quien sirve la mesa: te lo dirá todo.
Una exposición, una copa de algo rico, vistas de la ciudad. Te importan la belleza y cómo se ven los dos. Elige el lugar tú al menos una vez, sin largas consultas: también gusta.
Un paseo nocturno, una película con misterio, una conversación honesta entre dos. Necesitas profundidad, no decorados. Basta una confesión de verdad para que recuerdes la noche siempre.
Un viaje espontáneo, comida de otro país, una excursión, un cielo estrellado. Te gusta no saber cómo acabará. La mejor señal: se ríen y ya planean el próximo camino.
Un buen lugar elegido de antemano y una persona puntual. Subir a una colina o ir a un museo te va más que una sorpresa. Quieres ver que se tomaron la cita en serio.
Algo insólito: un planetario, un festival, juegos de mesa con más gente, una charla. El romanticismo habitual te da risa. Te abres cuando a los dos los atrapa la misma idea rara.
Mar, música, cine, un paseo largo sin destino. Necesitas un lugar donde se pueda callar sin incomodidad. Acuerden la hora antes, para que el cuento no empiece tarde.`),
daily:lv(`
La casa es para ti un lugar del que salir. Resuelves rápido lo doméstico y te enciendes rápido por poco. Ayudan las tareas comunes con final claro: construido, hecho, a pasear.
Creas comodidad y costumbres: tu taza, tu lado de la cama, el desayuno del domingo. Necesitas paz y cercanía física. Hablen antes de los cambios en casa: lo repentino te hiere.
Necesitas hablar cada día, aunque sea de tonterías. El silencio en la cena te asusta más que una discusión. Acuerden un rato sin teléfonos y volverán a oírse.
Haces de la casa el corazón de la relación y sientes cualquier ánimo a través de la pared. Das mucho cuidado y esperas lo mismo. Pídelo con palabras: la otra persona de verdad puede no notarlo.
Traes a casa fiesta, calor y algo de teatro. Necesitas oír «gracias» y «qué bien te quedó». Sin atención te entristeces: dilo antes de ofenderte.
Mantienes la casa en orden y recuerdas qué se acabó y qué hay que arreglar. El amor es para ti algo hecho. Repartan las tareas y no rehagas lo que hizo la otra persona.
Necesitas paz y belleza: voz tranquila, flores frescas, decisiones entre los dos. Tras una pelea no puedes ni comer ni dormir. Aprende a discutir por lo pequeño para no juntar lo grande.
No dejas entrar a alguien en tu casa, sino en lo más hondo de tu vida. Necesitas lealtad y una puerta cerrada propia. Avisa cuando quieras silencio, para que no parezca frialdad.
Estás bien donde hay libertad y risa. Una casa con horario rígido te ahoga. Planeen viajes y conserva tus aficiones: así tendrás ganas de volver.
Sostienes con firmeza la casa, las facturas y los planes, pero hablas poco de sentimientos. La otra persona puede creer que te da igual. Cinco minutos de ternura al día no te quitarán fuerzas.
Necesitas espacio propio hasta en la pareja más feliz. Donde mejor vives es en una amistad entre dos que se eligieron. Empiecen un proyecto común: acerca antes que hablar de sentimientos.
Traes a casa ternura, música y compasión, y de las tareas te olvidas. El ánimo de la otra persona se vuelve tuyo. Necesitas reglas sencillas y un rincón donde reponerte a solas.`),
jeal:lv(`
Los celos se encienden al instante y vas enseguida a aclararlo. Una hora después no queda nada que arder. Respira diez veces antes de la primera pregunta y la conversación durará la mitad.
Tus celos son lentos y profundos, porque ves el amor como algo sólido. Empiezas a apretar más. Di «necesito seguridad»: es más honesto que vigilar en silencio.
Los celos viven en la cabeza: inventas diálogos y buscas pistas. Preguntas como en broma. Haz una sola pregunta directa y cree la respuesta, no tu versión.
No admites los celos, te ofendes y te apartas. En realidad quieres un abrazo. Dilo directamente y el miedo a perder pasará antes.
No te hiere el rival, sino la idea de que admiren más a otra persona. Subes el volumen o te vas con orgullo. Pide atención en lugar de ponerla a prueba.
Con celos empiezas a compararte y a encontrarte defectos. Luego la tomas con las pequeñeces. Recuerda que no te eligieron por no tener defectos.
Finges que todo va bien y pasas a una cortesía fría. Dentro hay un juicio en marcha. Di qué te hirió antes de que salga la sentencia.
Tus celos son fuertes y lo notan todo. Quieres comprobar, poner a prueba, saber la verdad a cualquier precio. Las comprobaciones destruyen la confianza antes que la traición: pregunta abiertamente.
Sientes celos pocas veces y te parecen una tontería. Pero si te mintieron, te vas de golpe. Di antes qué reglas te importan: la libertad también necesita un acuerdo.
No muestras los celos, solo más severidad y distancia. Por dentro decides si vale la pena invertir. Una frase honesta salvará lo que construiste mucho tiempo.
Dices que los celos están pasados de moda y de pronto te descubres sintiéndolos. Entonces apagas los sentimientos y te pierdes en tareas. Admitirlo no da vergüenza ni te quita libertad.
Sientes el cambio antes que los hechos y te atormentas con suposiciones. A veces el olfato acierta, a veces habla el miedo. Comprueba: ¿qué sabes con certeza y qué estás imaginando?`),
peace:lv(`
Haces las paces rápido y de frente: «venga, ya está, ven aquí». Los análisis largos te cansan. Asegúrate de que la otra persona también se calmó y pregunta qué quedó sin decir.
Necesitas tiempo para que las palabras se posen. Luego vuelves con un té, una cena o te sientas al lado sin más. Añade al gesto una frase, para que se entienda que es paz.
Haces las paces con una broma o un mensaje largo. Hablar te resulta más fácil que callar. Cuida que la broma no suene a excusa, y nombra de qué te arrepientes.
Esperas el primer paso y recuerdas cada palabra. Cuando alguien viene con calor, perdonas de todo corazón. Prueba una vez a dar tú ese paso: no te quita fuerza.
Disculparte te cuesta, pero lo haces con belleza y generosidad. Un regalo está bien, pero primero di un simple «lo siento, me equivoqué». Vale más que cualquier flor.
Desarmas la pelea punto por punto y propones cómo arreglarlo. Es útil, pero antes la otra persona necesita comprensión. Empieza por «veo que te dolió» y deja el plan para después.
Quieres tanto la paz que dices que sí a todo. Una semana después vuelve lo mismo. Haz las paces, pero deja sobre la mesa una petición tuya.
No perdonas enseguida, pero cuando perdonas es de verdad. Necesitas toda la verdad. No lleves una vieja pelea a la nueva: lo cerrado debe quedar cerrado.
Al día siguiente ya olvidaste la pelea y de verdad no recuerdas qué se dijo. La otra persona sí. Vuelve a una palabra dura tuya y retírala en voz alta.
Haces las paces con hechos: arreglas, vas, cumples una promesa. Casi no hay palabras. Di al menos: «me importas más que esta discusión».
Primero te vas a pensar y vuelves con una explicación tranquila. Es inteligente, pero frío. Añade lo que sientes, no solo lo que piensas.
Perdonas casi todo y haces las paces con lágrimas, un abrazo, una canción. A veces cargas con culpa ajena. Repártela con honestidad: qué parte es tuya y cuál no.`),
fear:lv(`
Temes perderte junto a alguien y volverte dependiente. Por eso muestras que puedes sin ayuda. La cercanía no te quitará la fuerza, la dejará descansar.
Temes quedarte sin apoyo: dinero, casa, un hombro leal. Por eso pones a prueba la fiabilidad mucho tiempo. Construye algo tuyo, y el amor será una elección, no un seguro.
Temes que no te entiendan o llegar a aburrir. Por eso hablas de todo menos de lo principal. Una confesión torpe acerca más que cien frases ingeniosas.
Temes que te dejen en tu momento más débil. Por eso cuidas y no pides cuidados. Deja que alguien te vea en un mal día.
Temes que quieran tu brillo y no a ti. Por eso escondes los fracasos. Muéstrale uno a alguien cercano y verás que se queda.
Temes no dar la talla en la pareja. Por eso te esfuerzas, ayudas, te corriges. El amor no es un examen, y no hay que repetirlo cada día.
Temes la soledad y también equivocarte al elegir. Por eso aplazas la decisión o aguantas de más. Una buena relación soporta la palabra «no»: compruébalo.
Temes la traición y perder el poder sobre ti. Por eso te abres gota a gota. La confianza no se puede recibir por adelantado, solo se puede dar poco a poco.
Temes que el amor te cierre caminos. Por eso dejas un pie fuera de la puerta. Con la persona adecuada hay más caminos, no menos.
Temes mostrar debilidad y depender de los sentimientos de alguien. Por eso eliges el trabajo y el deber. Pide hoy algo pequeño: es un buen ejercicio.
Temes que quieran cambiarte. Por eso guardas distancia y la llamas libertad. Di qué no va a cambiar en ti y mira quién está de acuerdo.
Temes el engaño y disolverte en la otra persona. Por eso o crees a ciegas o huyes. Agárrate a hechos sencillos: qué hace la persona, no qué promete.`),
part:lv(`
Te vas de golpe, con una sola decisión, y buscas enseguida algo que hacer. El dolor te alcanza un par de semanas después. No empieces algo nuevo solo para no sentir lo viejo.
Te aferras hasta el final y sueltas muy despacio. Duelen hasta las cosas y los recorridos de siempre. Cambia algo pequeño en casa, y al cuerpo le costará menos creer que la vida sigue.
Hablas mucho de lo que pasó, buscas una explicación, reescribes en la cabeza la última conversación. Así lo llevas. Un día deja que la historia se quede sin respuesta perfecta.
Vives la separación como perder un hogar. Guardas las fotos y esperas una llamada. Rodéate de los tuyos y no decidas nada de noche, cuando la memoria puede más que la razón.
Duelen el corazón y también el orgullo. Por fuera brillas todavía más, y por la noche te apagas. Dile la verdad a alguien cercano: estás mal, y es normal.
Buscas qué salió mal y escribes la lista de tus errores. La mitad no son tuyos. Cierra la lista y vuelve al sueño, la comida y lo sencillo.
Cuesta acostumbrarse al «yo» después de un largo «nosotros». Quieres encontrar pronto otra pareja. Pasa un tiempo contigo y la próxima elección será más certera.
Atraviesas la separación como el fuego: todo o nada. No te gusta volver atrás, pero observas de lejos. Deja de mirar, y tu fuerza volverá entera.
Dices que es para bien y te marchas a algún lugar. El camino de verdad cura. Solo regálate una noche honesta para despedirte antes de seguir volando.
No muestras el dolor a nadie y te entierras en el trabajo. Parece que todo está bajo control. La pena no será menor por no estar en la agenda: apártale un rato.
Te alejas rápido y propones conservar la amistad. Los sentimientos llegan más tarde, cuando ya nadie pregunta. Escríbelos en un papel, aunque nunca lo envíes.
Lloras, echas de menos y recuerdas solo lo bueno. Quieres volver y perdonarlo todo. Anota también los momentos difíciles, para que el corazón vea el cuadro completo.`),
last:lv(`
El amor se sostiene con novedad y honestidad. El error fácil de repetir: perder el interés cuando todo está en calma. Una vez al mes prueben algo por primera vez.
El amor se sostiene con rituales y contacto. El error: creer que la persona ya es tuya para siempre y dejar de conquistarla. Una vez por semana hagan una noche como al principio.
El amor se sostiene con conversación. El error: hablar de todo menos de lo que no te gusta. Una vez por semana pregúntense: «¿qué te faltó?»
El amor se sostiene con la sensación de hogar. El error: cuidar tanto que terminas haciendo de madre o de padre. Deja sitio al juego, al coqueteo y a las peticiones adultas.
El amor se sostiene con admiración. El error: esperarla y olvidarte de darla. Dile cada día a la persona qué te gusta de ella y recibirás lo mismo.
El amor se sostiene con ayuda mutua. El error: mejorar a la otra persona en lugar de disfrutarla. Por cada observación busca tres cosas que agradeces.
El amor se sostiene con igualdad. El error: ceder durante años y luego irte sin explicar. Di tus deseos mientras son pequeños, y decidan por turnos.
El amor se sostiene con confianza. El error: comprobar lo que ya está demostrado. Cuenta un secreto tuyo y no exijas otro a cambio.
El amor se sostiene con una meta común y libertad. El error: buscar lo mejor más allá del horizonte cuando está aquí. Planeen el próximo viaje antes de que termine este.
El amor se sostiene con lealtad y planes comunes. El error: dejar los sentimientos para el final, después de las tareas. Pongan en el calendario una noche para dos y no la muevan.
El amor se sostiene con amistad. El error: alejarte justo cuando más falta haces. Quédate en la habitación diez minutos más de lo que quisieras.
El amor se sostiene con ternura y un sueño común. El error: rescatar y aguantar con la esperanza de que la persona cambie. Ama a quien es ahora, o déjala ir con honestidad.`),
say:lv(`
«Vamos, voy contigo, ahora mismo.»
«No tengo prisa y no me voy a ninguna parte.»
«Cuéntame, de verdad me interesa.»
«Mi hogar eres tú.»
«Lo que haces me llena de orgullo.»
«Veo cuánto haces. Gracias.»
«Me importa lo que tú quieres.»
«Te elijo a ti. Y te digo la verdad.»
«Vámonos, allí ya veremos.»
«Puedes contar conmigo.»
«No cambies, me gustas tal como eres.»
«Te entiendo. No hace falta que expliques nada.»`),
ask:lv(`
¿Sé pedir ayuda, o solo arreglármelas?
¿Necesito a esta persona o la calma que me da?
¿Qué no he dicho todavía desde hace mucho?
¿De quién cuido para no pensar en mí?
¿Sigo siendo yo cuando nadie me mira?
¿Quién dijo que el amor hay que merecerlo?
¿Qué quiero, si no hay nadie a quien complacer?
¿Qué pasará si dejo de controlarlo todo?
¿De qué huyo cuando digo «necesito libertad»?
¿A quién puedo mostrarle mi cansancio?
¿A quién dejo acercarse, y por qué a tan pocos?
¿Amo a la persona o a quien podría llegar a ser?`)};
PURSE.es = {nav:'Tú y el dinero', p:'Cada quien tiene su propia relación con el dinero. Toca una situación y la hucha mostrará cómo te ocurre a ti.', note:'Aquí se habla de carácter y costumbres, no de consejos financieros. Las decisiones importantes sobre dinero tómalas con números y con un especialista.',
 h:{earn:'Cómo te llega el dinero',spend:'En qué gastas',save:'Cómo ahorras',want:'Cuando quieres comprar ya',low:'Cuando hay poco dinero',ask:'Cómo pedir más',luck:'Dónde tienes suerte',share:'El dinero y los tuyos'},
 m:'Dos ayudas para la cartera', mh:{rule:'Tu regla',week:'Pruébalo esta semana'},
earn:lv(`
El dinero llega cuando das el primer paso: proponer, tomar una tarea, postularte. Esperar mucho la decisión ajena apaga los ingresos. Te pagan mejor por la velocidad y el valor.
El dinero llega despacio y con seguridad, por algo que haces bien desde hace años. Necesitas condiciones claras. No bajes el precio: tu calidad vale más de lo que crees.
El dinero llega por palabras, contactos y varias ocupaciones a la vez. Una sola fuente te parece poca y aburrida. Anota cuál de ellas te da de comer de verdad y cuál solo te divierte.
El dinero llega por el cuidado: comida, hogar, niños, ayuda a la gente, un negocio familiar. Quien sintió el calor vuelve. No te avergüence cobrar por lo que haces con el alma.
El dinero llega cuando se te ve: un nombre, un escenario, creatividad, liderazgo. La gente paga por tu seguridad y tu luz. Habla más de tu trabajo: aquí la modestia sale cara.
El dinero llega por la precisión: encuentras errores, pones orden, haces algo útil. Te valoran, aunque no siempre en voz alta. Junta reseñas y resultados: ayudan a decir un precio.
El dinero llega a través de la gente: socios, clientes, proyectos bonitos, negociaciones. En pareja ganas con más facilidad que por tu cuenta. Acuerden las partes antes y por escrito.
El dinero llega donde a otros les da miedo o les cuesta: crisis, secretos, problemas ajenos. Sabes levantar lo caído. Cobra por la profundidad, no por las horas.
El dinero llega por el saber, los viajes, los idiomas y las grandes ideas. Tu fe contagia y la gente te sigue. Termina lo que prometes y volverán.
El dinero llega por la responsabilidad y crece con la edad. Construyes los ingresos como una escalera. Vigila que con las obligaciones crezca también el pago.
El dinero llega de forma insólita: tecnología nueva, horario propio, una idea que al principio parece rara. El trabajo de plantilla te paga menos. Busca a quien necesite justo tu mirada.
El dinero llega por la imaginación, la música, la ayuda, la intuición. A veces mucho, a veces nada. Necesitas a alguien o una tabla sencilla donde todo esté contado.`),
spend:lv(`
Gastas rápido: me gusta, luego es mío. Te encanta lo nuevo y lo llamativo. Algunas compras te aburren en una semana, así que guarda los recibos.
Pagas por la calidad: telas, comida, aromas, comodidad. Una cosa buena es mejor que cinco al azar. Cuida que lo acogedor no se coma todo el ahorro.
El dinero se va en pequeñeces: libros, aplicaciones, café con amistades, suscripciones. De una en una no se notan. Cuenta tus suscripciones una vez al mes: casi siempre sobra alguna.
Gastas en la casa y en los tuyos: regalos, comida, comodidad. Para ti compras al final, o para consolarte. Aparta una pequeña suma solo para tus alegrías.
Te gusta lo bonito y generoso: un regalo que impresiona, un buen restaurante, ropa que se nota. Escatimar te desagrada. Decide la suma antes de la fiesta, no después.
Comparas mucho, lees reseñas y te llevas lo útil. En la alegría te duele gastar. Permítete una cosa bonita e inútil al mes.
Gastas en belleza, ropa, encuentros y regalos. A veces compras para no quedarte atrás o no ofender. Pregúntate: ¿lo quiero, o quiero gustar?
O no gastas nada, o mucho de golpe en lo que te atrapó del todo. De las compras grandes no hablas. Cuéntaselo antes al menos a alguien cercano.
El dinero se va en billetes, cursos, experiencias. De un viaje nunca te arrepientes. Calcula el presupuesto con el regreso incluido: la última semana se olvida fácilmente.
Compras poco y para mucho tiempo: una herramienta, un buen abrigo, algo con sentido. El placer lo dejas para después. El después a veces no llega, así que date un gusto antes.
Pagas por lo insólito: aparatos, rarezas, ayuda a amistades e ideas. Lo que tienen todos no te interesa. Comprueba si todavía usas la última novedad.
Gastas según el ánimo y por compasión: música, belleza, un problema ajeno. Recuerdas vagamente cuánto se fue. Mira el saldo cada tres días, solo para saberlo.`),
save:lv(`
Ahorrar mucho tiempo te aburre, necesitas un reto. Ponte una meta corta para un mes y marca cada cien. La emoción hará lo que no puede la paciencia.
Ahorras para sentir tierra bajo los pies. Se te da bien, pero gastar lo guardado da miedo. Decide antes para qué es, y el dinero será alegría y no un muro.
Empiezas a ahorrar muchas veces y para muchas cosas. Ayudan una sola meta y un traspaso automático el día de cobro. Así no tienes que convencerte cada vez.
Guardas para tiempos difíciles y para la familia, a veces en secreto. Te calma. Añade también una meta luminosa, para no ahorrar solo por miedo.
Te resulta más fácil juntar para algo bonito y grande. Una simple cifra en la cuenta no te da calor. Ten a la vista la imagen del sueño y habla de ella.
Sabes economizar en todo y recuerdas los precios. El riesgo es gastar fuerzas en centavos. Cuenta tus tres mayores gastos: la reserva de verdad está ahí.
Ahorras mejor cuando son dos y todo es justo. A solas es fácil hacerte concesiones. Acuerda con alguien revisar las metas del otro una vez al mes.
Ahorras en silencio y muy en serio. Nadie sabe cuánto tienes. Importa que al menos una persona de confianza sepa dónde están los papeles.
Crees que llegará más dinero y te olvidas de la reserva. Suele llegar, pero no siempre a tiempo. Aparta una parte enseguida, antes de que aparezca un plan nuevo.
Tienes paciencia para años, y es tu punto fuerte. Construyes una reserva como una casa. No conviertas el ahorro en castigo, deja una línea para el descanso.
Los métodos de siempre no te van, pero un sistema propio te gusta. Inventa un juego: por ejemplo, apartar toda suma inesperada. Lo importante es no cambiar las reglas cada semana.
Los ahorros se van sin que lo notes. Mejor tenerlos aparte, donde no se llegue con un solo gesto. Ponle a la cuenta el nombre de tu sueño: así costará más tocarla.`),
want:lv(`
La mano va a la cartera antes que el pensamiento. Ayuda la regla de una noche: por la mañana desaparece la mitad de los deseos. Si lo quieres igual, es de verdad tuyo.
Es difícil convencerte, pero una cosa bonita y agradable al tacto gana. Sostenla, déjala en su sitio y da un paseo. Si la recuerdas en una semana, vuelve.
Te atrapan con palabras: descuento, novedad, último día. La curiosidad puede más que la necesidad. Intenta explicarle a alguien en un minuto para qué te hace falta.
Compras cuando sientes tristeza o ansiedad. La cosa promete calor. Primero come algo, llama a alguien cercano y luego vuelve a mirar el carrito.
Compras entre aplausos: quien vende te elogió, tus amistades se asombraron. Imagina la cosa en casa, cuando nadie mira. ¿Sigue gustándote? Entonces llévala.
Por una compra de más te enfadas contigo una semana. Por eso a veces renuncias hasta a lo necesario. Haz una lista para el mes y compra de ella con calma, sin juicio.
No puedes elegir y te llevas las dos. O aceptas porque da apuro decir que no. La frase «lo pienso y vuelvo» funciona en cualquier tienda.
Cuando quieres algo, lo quieres mucho, hasta pensarlo de noche. Es difícil detenerte. Comprueba qué hay detrás del deseo: la cosa o una victoria sobre ti.
Dices «se vive una sola vez», y a veces es verdad. Pero no cinco veces al mes. Ten una suma aparte para locuras y gástala sin culpa.
Te contienes, y luego te premias por un largo trabajo con una sola compra grande. El premio es justo. Elígelo antes, no en un momento de cansancio.
Compras la idea: con esta cosa la vida será distinta. Primero intenta que te la presten. Suele bastar una semana para que pase la curiosidad.
Entras en una tienda como en un sueño y sales con algo inesperado. Lleva una lista y dinero en efectivo. La belleza no se va a ninguna parte: también se puede solo mirar.`),
low:lv(`
Te enfadas y agarras enseguida cualquier trabajo. Es mejor que el pánico, pero comprueba que no te vendes barato. Una hora de plan salva una semana de fuerzas.
Hasta un pequeño agujero en la reserva te asusta. Te paralizas y recortas todo. Cuenta cuántas semanas puedes cubrir: una cifra exacta calma.
Repasas opciones y duermes mal. La buena noticia: opciones hay de verdad. Escribe cinco y empieza por la que se resuelve con una sola llamada.
El miedo por la casa y los tuyos te cubre por completo. Callas para no preocupar a nadie. Díselo a los tuyos: entre varios se resuelve mejor, y sentirás más calor.
Te da vergüenza y finges que todo es maravilloso. A veces hasta pagas por todos. Dile la verdad a una persona: la corona no se caerá.
Te culpas y anotas cada centavo. Llevar la cuenta es útil, culparte no. Divide la hoja: qué depende de ti y qué no.
Esperas a que alguien te ayude a decidir, y lo dejas pasar. Las cartas sin abrir asustan más que las abiertas. Ábrelas con alguien cercano, tomando un té.
En un momento difícil te recompones y ves con claridad. Pero crees que la ayuda es una deuda que ata. Pide consejo: no le da a nadie poder sobre ti.
Dices que todo se arreglará, y muchas veces aciertas. Pero no miras los números. Míralos una vez: tu fe tendrá en qué apoyarse.
Trabajas más y te niegas todo. La voluntad te alcanzará, la salud quizá no. Recorta primero los gastos, no el sueño.
Te apartas como si no te pasara a ti. La cabeza fría es una ventaja. Elige un día de la semana para mirar las facturas y no lo canceles.
Huyes al sueño, las series, las preocupaciones ajenas. En la oscuridad la ansiedad crece. Que una persona tranquila se siente a tu lado mientras haces cuentas.`),
ask:lv(`
Hablas de frente, sin largas introducciones. Es una fuerza, pero sin pruebas suena a ultimátum. Di la suma, un resultado, y calla.
Aguantas años y esperas que alguien lo note. No lo notarán. Fija una fecha para hablar, anota la suma y no la bajes en el primer minuto.
Sabes convencer, pero con los nervios hablas de más. La cifra se pierde entre bromas. Prepara tres frases y deja responder a la otra persona.
Te da apuro, como si pidieras amor. Separa las dos cosas: es el pago por un trabajo, no una nota para ti. Empieza con una carta, es más fácil.
Hablas con belleza y seguridad hasta que alguien duda. Entonces te ofendes. Lleva hechos: cuánto bien hizo tu trabajo en un año.
Tienes todos los números, pero enumeras primero los fallos. Empieza por lo que salió bien. Los fallos, que los busque la otra parte.
Aceptas de antemano por la otra persona: «entiendo, son tiempos difíciles». No decidas por ella. Di un precio un poco más alto del que quieres, y sonríe.
Notas cuánto están dispuestos a dar y sabes sostener una pausa. El silencio es tu mejor argumento. Solo no conviertas la charla en una amenaza de irte.
Pides mucho y con ligereza, y eso conquista. Pero olvidas los detalles. Acuerden una fecha y pide las condiciones por escrito.
Hablas de forma seca y al grano, y te respetan. Pero la suma que dices es modesta. Añade una quinta parte y mira qué pasa.
Propones otro enfoque: un porcentaje, horario libre, un intercambio. Es una jugada fuerte. Explica con palabras sencillas qué gana la otra parte.
Suavizas la petición hasta que no queda nada de ella. Escríbela antes y léela en voz alta. Una frase, una cifra, ninguna disculpa.`),
luck:lv(`
Tienes suerte en los comienzos: un primer encargo, un negocio nuevo, un mensaje audaz a alguien desconocido. La suerte ama tu velocidad. Se va cuando dudas mucho.
Tienes suerte en lo que crece despacio: casa, tierra, oficio, buena comida, clientes fijos. No persigas lo rápido. Tu suerte se parece a un jardín.
Tienes suerte a través de la gente y las noticias: una charla casual, un mensaje, un curso, una traducción. Cuenta a qué te dedicas. La persona indicada suele ser la amistad de una amistad.
Tienes suerte por la familia, el hogar y el cuidado. Ayudan los viejos lazos y los lugares de origen. Pide consejo a tus mayores: pueden tener una llave que no conoces.
Tienes suerte cuando te muestras: escenario, creatividad, niños, fiestas. Un talento escondido no trae ingresos. Enseña tu trabajo un paso antes de que parezca listo.
Tienes suerte en lo pequeño que se suma: habilidad, orden, un servicio útil. No hace falta esperar una suerte enorme, llega por partes. Que acudan a ti por la precisión.
Tienes suerte en compañía: un socio, una amistad, un buen intermediario. La suerte llega con acuerdos y cortesía. Elige a la gente con más cuidado que los proyectos.
Tienes suerte donde otros se rindieron: cosas viejas, deudas, asuntos enredados. Ves el valor bajo el polvo. Revisa los papeles dos veces.
Tienes suerte lejos de casa: otro país, un idioma, estudios, una gran idea. La suerte es generosa pero le gusta exagerar. Divide entre dos las promesas ajenas.
Tienes suerte tarde y por mucho tiempo: un cargo, una reputación, trabajo paciente. El dinero fácil no te llega, y es mejor así. Tu suerte viste ropa de trabajo.
Tienes suerte en lo nuevo y lo raro: tecnología, comunidades, amistades con ideas. La suerte llega de repente. Quédate cerca de quien mira más allá de hoy.
Tienes suerte cuando escuchas la intuición y ayudas sin calcular. Lo bueno vuelve, a veces en dinero. Pero firma un contrato aunque confíes en la persona.`),
share:lv(`
Pagas enseguida y no llevas la cuenta. Duele cuando nadie lo nota. Di de entrada cuándo invitas y cuándo se paga a medias.
El dinero común es para ti señal de confianza, así que no abres la cartera enseguida. En la familia necesitas una reserva propia. Explica que es por tranquilidad, no por desconfianza.
Hablas de dinero con facilidad, pero cambias los acuerdos sobre la marcha. Los tuyos se confunden. Anoten las decisiones en un solo lugar común.
A la familia le das hasta lo último y no dices cuánto te costó. Luego esperas en silencio las gracias. Ayuda solo con lo que puedas dar para siempre.
Te gusta invitar. Pedir ayuda te cuesta más que dar. Deja que los demás también sean generosos contigo.
Llevas la cuenta y ves dónde los tuyos gastan de más. Tus observaciones suenan a reproche. Ofrece ayuda una vez y espera a que te la pidan.
Suavizas las discusiones por dinero y pagas un poco más con tal de que haya paz. Se acumula. Habla del reparto justo antes de cansarte.
El dinero está unido para ti a la confianza y el poder. Un gasto escondido hiere como una traición. Acuerden la suma a partir de la cual deciden los dos.
Das con facilidad y con facilidad olvidas a quién. Reclamarlo da apuro. Considera un regalo lo que prestas a tus amistades, o no lo prestes.
Llevas los gastos comunes como un deber y te quejas poco. Los demás creen que no te pesa. Reparte la responsabilidad, no solo las facturas.
Te va la igualdad honesta: cada quien tiene lo suyo y hay un fondo común. Depender del dinero de alguien te duele. Revisen las reglas una vez al año, la gente cambia.
No puedes decir que no a quien pide. A veces ayudas a tu costa. Responde «tengo que pensarlo hasta mañana», y la mitad de las peticiones se resolverá sola.`),
rule:lv(`
Una noche entre el deseo y la compra.
Una parte de mis ahorros siempre va a la alegría.
Una meta, una cuenta, una fecha.
Primero la calma, después las compras.
Decido el presupuesto de la fiesta antes de la fiesta.
Primero cuento los grandes gastos, luego los centavos.
Todo acuerdo sobre dinero está escrito.
Al menos una persona conoce mis planes.
Primero aparto, luego sueño.
El descanso está en el presupuesto junto a las facturas.
Cambio las reglas una vez al año, no una vez por semana.
Miro el saldo incluso cuando da miedo.`),
week:lv(`
Escribe a una persona a la que podría servirle tu trabajo.
Encuentra en casa tres cosas que no necesitas y vende al menos una.
Cancela una suscripción que habías olvidado.
Habla de dinero con los tuyos con calma, en la cena.
Cuéntale a la gente qué haces bien.
Anota los tres mayores gastos del mes, nada más.
Di «lo pensaré» en lugar de aceptar enseguida.
Ordena una carpeta de documentos que siempre aplazas.
Calcula cuánto cuesta de verdad tu próximo viaje.
Compara cuánto vale una hora de tu trabajo ahora y hace un año.
Inventa una forma de ganar con lo que haces por placer.
Mira el saldo tres veces esta semana, sin pánico.`)};
KIN.es = {nav:'Tú y la familia', p:'La familia se queda con nosotros incluso cuando estamos lejos. Toca las escenas y mira qué llevas de casa y qué construyes a tu manera.', note:'Las familias son distintas, y la carta muestra cómo las percibes tú, no cómo era de verdad la gente. Si tu infancia está ligada a algo doloroso, es mejor hablarlo con alguien de confianza o con un especialista.',
 h:{child:'Tu infancia',mom:'La madre y el calor',dad:'El padre y el apoyo',sib:'Hermanos, hermanas y amistades de la infancia',table:'La fiesta familiar',bound:'Dónde está tu límite',kids:'Tú y los niños',nest:'La casa donde estás bien'},
 m:'Dos pistas para la familia', mh:{say:'Qué vale la pena decir a los tuyos',rite:'Una tradición que va contigo'},
child:lv(`
Pronto quieres hacerlo todo sin ayuda, respondes rápido y odias esperar. Los adultos nunca se aburren contigo, pero les cuesta seguirte. Tu niñez interior todavía quiere que la dejen probar.
Aprendes a tu ritmo: primero miras, luego haces, pero para siempre. Meterte prisa no sirve. Tu niñez interior todavía necesita tiempo, algo rico y una voz tranquila.
Mil preguntas al día, historias inventadas, charla hasta la noche. El silencio es para ti un castigo. Tu niñez interior todavía necesita que alguien responda a cada «¿por qué?».
Recuerdas voces, olores y cómo te miraba cada persona. Aprendes mejor de quien quieres. Tu niñez interior necesita oír que nadie está enfadado.
Montas espectáculos, diriges el juego y esperas aplausos. El elogio es para ti como el sol. Tu niñez interior todavía quiere que alguien diga: «¡mira qué maravilla!»
Haces preguntas precisas, pones las cosas en su sitio y temes hacerlo mal. A los adultos les asombra tu seriedad. Tu niñez interior necesita permiso para equivocarse y ensuciarse.
Pones paz entre adultos y niños y sientes la tensión en casa. Quieres que todos estén bien. Tu niñez interior necesita saber que las peleas ajenas no son culpa suya.
Notas lo que los adultos esconden y cavas hasta dar con la verdad. Hablas poco y entiendes mucho. Tu niñez interior necesita honestidad: mejor una verdad amarga que «te lo imaginaste».
Discutes, sueñas y corres más lejos de lo permitido. Las reglas hay que explicártelas. Tu niñez interior todavía necesita espacio y un adulto que crea en los grandes sueños.
Pareces mayor de lo que eres: escuchas a los adultos y cargas con sus preocupaciones. A veces no hay tiempo de jugar. Tu niñez interior necesita el derecho a simplemente hacer el tonto.
Piensas distinto a los demás y te das cuenta pronto. Tus amistades son poco comunes y tus preguntas todavía más. Tu niñez interior necesita oír que todo está bien contigo.
Vives a medias en un cuento: dibujas, sueñas, hablas con quien otros no ven. Una palabra dura se queda mucho tiempo. Tu niñez interior necesita ternura y un rincón tranquilo.`),
mom:lv(`
El calor está unido para ti a la acción: una madre rápida, fuerte, a veces de genio vivo, o así querrías verla. El amor llega a la carrera. Consuélate igual de sencillo: salir, hacer algo, sentirte mejor.
El calor huele para ti a comida y ropa limpia. Importan las manos, la voz y un orden conocido. Si hubo poco, puedes dártelo tú: una buena cena para ti también es cuidado.
El calor llega hablando: contar cómo fue el día y reír. Si en casa se habla más de lo que se abraza, una de las dos cosas te falta. Pide un abrazo en voz alta.
El lazo con tu madre es profundo, aunque haya distancia o no sea fácil. Su ánimo parece volverse el tuyo. Aprende a distinguir: ¿este sentimiento es mío o suyo?
El calor es para ti admiración: tu madre te mira y el mundo se ilumina. Si falta esa mirada, la buscas en otros. Empieza a notarte también sin público.
El amor llega como cuidado: gorro, sopa, deberes revisados. A veces con una observación de regalo. Intenta oír «te quiero» en «ponte la bufanda», y no una crítica.
El calor es para ti paz en casa. Aprendes pronto a no molestar, para que nadie se disguste. Ahora puedes decirle «no» a tu madre, y el amor se quedará.
El lazo es fuerte y guarda ternura, poder y secretos. No todo se dice en voz alta. Cuenta una verdad sobre ti: será un paso hacia ella.
El calor está en la risa, los viajes y la fe en ti. Una madre es más bien una amiga, una maestra o un sueño de tierras lejanas. Hay ganas de crecer y marcharse, y eso no es traición.
En casa hay poca ternura, pero en la familia te puedes apoyar. Aprendes pronto que no hay tiempo para llorar. Ahora puedes pedir calor sin ganártelo con hechos.
El calor llega de forma irregular: ahora cerca, ahora por su cuenta. Aprendes a arreglártelas. Pero necesitas cercanía igual que los demás, solo que con la puerta abierta.
Sientes a tu madre sin palabras y quieres salvarla, alegrarla, protegerla. Es un gran amor y una gran carga. Su vida le pertenece a ella, y tu ternura vale también sin rescates.`),
dad:lv(`
El apoyo es para ti valor. Un padre, o quien ocupó su lugar, enseña a actuar y a veces compite contigo. Ya no hace falta ganarle a nadie para que te respeten.
El apoyo es para ti seguridad: casa, trabajo, palabra cumplida. Importa que esté contento contigo. Comprueba si este es tu camino o solo el más conocido.
El apoyo es para ti inteligencia y conversación. Quieres que te hablen de igual a igual. Si un padre estuvo menos de lo que faltó, escríbele o escribe sobre él: a ti las palabras te curan.
El apoyo es para ti proteger a la familia. Te conmueve que una persona fuerte sea tierna. Permítete también tú una fuerza así: proteger, pero no esconderte.
El apoyo es para ti orgullo. Tienes muchas ganas de oír: «¡miren lo que sabe hacer!» Si esas palabras faltaron, dítelas: motivos tienes de sobra.
El apoyo es para ti saber hacer: arreglar, calcular, explicar. Los elogios son raros, por eso los recuerdas todos. Ser útil no es el único motivo para quererte.
El apoyo es para ti justicia y buenas maneras. Quieres que se escuche a las dos partes. Tu opinión, aunque incomode, no destruirá ese amor.
El apoyo es para ti una fuerza que se teme un poco. Entre ustedes puede haber una lucha por el derecho a decidir. Creces cuando dejas de demostrar y empiezas a elegir.
El apoyo es para ti sabiduría y amplitud. Quieres que te suelten y confíen. Toma de tu padre la mejor idea, y con lo demás discute sin miedo.
El apoyo es para ti deber y firmeza. Las exigencias son altas y la ternura se muestra poco. Suelta el examen: lo aprobaste hace tiempo.
El apoyo es para ti el derecho a ser tú. Un padre puede ser excéntrico, rebelde o una figura lejana. Solo tú decides qué tomar de eso, y es tu libertad.
El apoyo es inestable: una persona buena, soñadora o a menudo ausente. El retrato lo completas tú. Mira a la real, sin cuento y sin rencor.`),
sib:lv(`
Juegas a ganar, peleas y haces las paces en cinco minutos. La rivalidad te da fuerza. Con hermanos y hermanas ya adultos elige el mismo equipo, no la misma pista.
Compartir te cuesta: lo tuyo tiene que seguir siendo tuyo. Pero cuando regalas, es de verdad. Una pelea por las cosas suele ir de a quién quieren más.
Pullas, un idioma secreto, bromas comunes. Pelean con palabras. Llama a la persona con la que reías así en la infancia: el lazo vive mucho.
Proteges a los más pequeños o esperas que te protejan. Recuerdas las ofensas, pero en un apuro llegas enseguida. Habla con calma de la vieja herida: hace tiempo que quiere salir.
Inventas el juego y participan todos. Compartir la atención cuesta más que compartir los juguetes. Elogia en voz alta a un hermano, una hermana o una amistad, y volverá a ti.
Ayudas con los deberes, corriges a los demás y respondes del orden. Te cargan las tareas. Ahora puedes dejar de responder por todos, aunque tengas la costumbre.
Pones paz entre todos y hierves en silencio. Quieres igualdad hasta el último caramelo. Di qué es injusto sin esperar a que alguien lo note.
Contigo hay una alianza leal y una rivalidad peligrosa. Recuerdas quién contó el secreto. El perdón no borra la memoria, pero libera sitio.
Los mejores juegos están fuera, lejos de casa. Arrastras a los demás y te ríes del miedo. Un viaje en común los acercará más que una charla familiar.
Compites en silencio: quién hizo más, en quién se puede confiar. A menudo es a ti a quien dicen: «tú que tienes más juicio». Repartan el cuidado de los padres por igual y con antelación.
Las amistades son para ti tan familia como los parientes. Te quedas un poco al margen y sorprendes a todos. Una familia elegida también es familia: no pidas perdón por eso.
Cedes con tal de no pelear y luego lloras en la almohada. Es fácil herirte. Aprende a decir «esto es mío», aunque sea por una tontería.`),
table:lv(`
Traes movimiento a la fiesta: juegos, concursos, una salida espontánea. Cinco horas en la mesa te aburren. Encárgate de una idea viva y la noche se recordará.
Para ti la mesa es lo principal: recetas, mantel, el sabor justo. Creas la sensación de que el tiempo se detuvo. Pide a alguien que cocine contigo, para no pasar la noche en la cocina.
Eres el alma de la charla: historias, brindis, mensajes con quienes no pudieron venir. Sin ti hay más silencio. Dales la palabra también a los callados: tienen las mejores historias.
La fiesta es para ti fotos, viejas recetas y todos en la mesa. Notas enseguida una silla vacía. Recuerden a quienes ya no están: habrá más calor, no más tristeza.
Haces brillante la fiesta: un traje, velas, regalos con ingenio. Duele si nadie se asombra. Pide una foto en grupo y di qué te alegraría.
Recuerdas quién tiene alergia y quién se va cuándo. Todo lo invisible se apoya en ti. Deja un detalle imperfecto y siéntate a la mesa con los demás.
Cuidas que todos estén a gusto y sientas lejos a quienes se pelearon. La belleza de la mesa es obra tuya. Pero hoy no tienes que reconciliar a todos.
Prefieres un círculo pequeño y una conversación de verdad ya de noche. Las reuniones ruidosas cansan. Ve un rato y quédate con quien importa.
Invitas a vecinos, amistades y a quien no tiene con quién estar. Cuantos más, mejor. Prueben una fiesta en otra ciudad: será su propia historia.
Lo organizas todo antes y guardas el orden: aquí se hace así. Te relajas solo hacia el final. Entrega a alguien parte de la lista y disfruta de tu propia fiesta.
El guion de siempre te aburre. Fiesta en pijama, desayuno en lugar de cena, un regalo raro: eso va contigo. Propón una cosa insólita y deja el resto como siempre.
Creas el ambiente: música, luz, bondad. Sientes quién está triste y te sientas a su lado. Sal diez minutos cuando los sentimientos ajenos sean demasiados.`),
bound:lv(`
Cuesta decir que necesitas una pausa, así que aguantas y luego explotas. Tu límite es un «basta» corto justo al principio. La familia lo llevará mejor que una tormenta.
Lo que más duele son el dinero, la casa y las cosas. Temes quedarte sin apoyo y aceptas condiciones ajenas. Un apoyo tuyo, aunque pequeño, te da voz.
No te escuchan o te interrumpen, y callas. El límite empieza con una frase sencilla sin explicaciones. «Es mi decisión» no necesita pruebas.
Cargas con los sentimientos de toda la familia. Parece que si te apartas, todo se cae. Apártate una noche y verás: no se cayó.
Llevas el orgullo de la familia y no muestras que pesa. Te querrán también sin ese papel heroico. Renuncia a una cosa que haces solo por las apariencias.
Te critican, o te criticas con la voz de alguien de la familia. Averigua de quién es esa voz. Respóndele: «gracias, a partir de aquí decido yo».
Temes ofender y vives según el horario ajeno. En la justicia también cuentas tú. Di que no a algo pequeño una vez al mes, para que el músculo se fortalezca.
En la familia hay temas de los que no se habla, o un control vestido de cuidado. Te pesa. Puedes no contarlo todo y no guardar secretos ajenos contra tu voluntad.
Te dicen en qué creer y cómo vivir. Podrías discutir sin fin. Vive a tu manera con calma: convence más que cualquier discurso.
El deber va primero para ti, aunque nadie lo pida. Respondes por gente adulta. Devuélveles al menos una de sus responsabilidades.
Te alejas para respirar y luego sientes culpa. La distancia no significa falta de amor. Di cada cuánto te viene bien llamar y visitar, y cúmplelo.
Tus límites están borrosos: te duelen las enfermedades ajenas y vives sus problemas. Pregúntate: «¿me pidieron ayuda?» Si no, simplemente quédate cerca.`),
kids:lv(`
Con los niños armas un juego y te diviertes tanto como ellos. Enseñas a probar y a no temer. Deja ganar a veces a los más pequeños, y espera a que lleguen por su cuenta.
Das a los niños calma, comida rica y la sensación de que todo es seguro. Mimas con generosidad. Deja sitio también a los cambios: los niños crecen más rápido que las costumbres.
Respondes a todos los «¿por qué?» y lees con voces distintas. Contigo aprender es divertido. Cumple lo que prometes: los niños lo recuerdan palabra por palabra.
Contigo los niños están como en un nido: calor, comida, permiso para llorar. Los sientes sin palabras. Lo más difícil para ti es soltarlos, así que empieza por lo pequeño.
Crees en los niños y lo dices en voz alta con orgullo. A tu lado florecen. Muestra orgullo también cuando no les sale: eso importa más.
Enseñas cosas útiles y notas cada detalle. El cuidado es enorme, y la preocupación también. Deja que lo hagan torcido, pero sin tu ayuda.
Enseñas cortesía, belleza y el arte del acuerdo. Castigar no te gusta. Los niños están más tranquilos cuando un adulto amable tiene un «no» firme.
Ves a un niño por dentro y lo defiendes como nadie. Hablas con honestidad de lo difícil. Déjale el derecho a un pequeño secreto propio.
Llamas a los niños a la aventura y les cuentas del mundo grande. Contigo creen que todo es posible. Añade algo de orden: la cena y el sueño también son parte de la aventura.
Enseñas a cumplir la palabra y a terminar las cosas. Los niños te respetan y sienten apoyo. Abrázalos más a menudo sin motivo; las notas pueden esperar.
Hablas con los niños de igual a igual y amas sus rarezas. Contigo no tienen que fingir. Muestra también ternura: en la amistad también hay abrazos.
Inventas cuentos y curas con un beso. Los niños sienten tu bondad. Cuida que las reglas no cambien con el ánimo.`),
nest:lv(`
Necesitas una casa donde se pueda mover y hacer ruido: un rincón para el deporte, un balcón, una salida al aire. Un museo quieto no es para ti. Mueve hoy al menos una cosa.
Necesitas una casa con un sillón blando, la cocina llena y plantas. Las cosas importan al tacto tanto como a la vista. Compra una buena manta en lugar de tres corrientes.
Necesitas una casa con libros, buena conexión y sitio para visitas. El silencio te gusta solo un rato. Pon una mesita junto a la ventana donde puedas leer y escribir.
Necesitas una casa como un abrazo: luz suave, fotos, olor a comida. Sin un nido propio te falta el suelo. Incluso en un lugar provisional pon algo querido a la vista.
Necesitas una casa que dé orgullo: una pared viva, un espejo, luz, un sitio para la fiesta. Los rincones grises apagan el ánimo. Haz bonita al menos una pared.
Necesitas una casa donde cada cosa tenga su sitio. En el desorden no descansas. Ordena un estante, no la casa entera, y vete a dormir en paz.
Necesitas una casa bonita y en armonía: colores, flores, música. Una pelea estropea cualquier pared. Acuerden que el dormitorio sea un lugar sin discusiones.
Necesitas una casa con una puerta que se cierre. Ahí te quitas la armadura. Guarda un rincón donde nadie entre sin preguntar.
Necesitas una casa con vistas, un mapa en la pared y la maleta lista. Hasta en la comodidad sientes estrechez. Trae una cosa de cada viaje y la casa será tu atlas.
Necesitas una casa sólida, sencilla y tuya. Las paredes ajenas te ponen en tensión. Empieza por una mesa firme y orden en los papeles: ahí se apoya todo.
Necesitas una casa distinta a todas: una lámpara rara, reglas propias, amistades hasta tarde. Y seguro un lugar para estar a solas. Rompe una regla de decoración, te gustará.
Necesitas una casa junto al agua, o al menos con bañera, música y luz suave. Los ruidos duros no te dejan reponerte. Haz un rincón sin pantallas y sin noticias.`),
say:lv(`
«Perdón cuando estallo. Te quiero.»
«Contigo estoy en calma. Gracias por eso.»
«Cuéntame cómo eras a mi edad.»
«Recuerdo cómo cuidabas de mí.»
«Lo que haces me llena de orgullo.»
«Hiciste bien muchas cosas.»
«Dejemos de adivinar. Diré claro lo que quiero.»
«No te lo cuento todo, pero me importas.»
«Estoy lejos, pero te llevo conmigo.»
«A mí también me cuesta a veces. Quédate cerca.»
«Vivo a mi manera, y te sigo queriendo igual.»
«Ya no quiero salvarte. Solo quiero quererte.»`),
rite:lv(`
Una vez por estación hagan algo que nadie de la familia haya probado.
Cocinar una receta familiar el mismo domingo de cada mes.
Un chat común donde cada noche cada quien escribe algo bueno.
Un álbum que se hojea y se completa una vez al año.
Un día en que se celebra a alguien de la familia sin motivo.
Una carta para ustedes en Año Nuevo: qué salió bien y qué agradecen.
Una noche con la mesa bonita y sin teléfonos.
Una conversación honesta entre dos una vez al mes, sin tema fijo.
Un viaje a donde vivían los abuelos.
Plantar un árbol o hacer algo que dure más que ustedes.
Una fiesta que no tenga nadie más, con reglas propias.
Una noche con la música de tu infancia y de la de tus padres.`)};
MOOND.es = {h:'Luna del día', tap:'Toca la Luna, tiene algo que decirte', you:'Cómo resuena en ti este día', why:(a,b)=>`Hoy la Luna está ${a}, y cuando naciste estaba ${b}.`, task:'Una pequeña tarea', done:'Hecho', undo:'Deshacer', ok:'Hecho, la Luna lo recordará. Mañana habrá aquí una escena nueva.', later:'La tarea se abre ese día.', week:n=>`Hechas en los últimos siete días: ${n}`, weekp:'Cada día una tarea nueva. Se puede saltar, no se pierde nada.', was:'hecho', need:'Escribe tu fecha de nacimiento y la Luna te hablará a ti.',
s:`Té con la Luna|Hoy es mejor ir despacio. La mitad de la prisa nos la inventamos, y una taza de té lo muestra enseguida.|«Cinco minutos de silencio también son trabajo»|Toma un té o un café sin teléfono.|Haz una cosa el doble de despacio de lo normal.|Siéntate cinco minutos junto a la ventana y no decidas nada.
Bajo el paraguas|Los sentimientos son como la lluvia: llegan y pasan. No hay que repararlos, basta con esperar bajo un paraguas.|«Mojado no quiere decir malo»|Nombra lo que sientes con una palabra y escríbela.|Cuéntale a alguien con honestidad cómo estás.|Deja para mañana una decisión tomada en caliente.
Libro nocturno|Buen día para la curiosidad. Una idea nueva cambia más que diez viejas preocupaciones.|«Primero leo, luego me preocupo»|Lee cinco páginas de cualquier libro.|Averigua una cosa que hace tiempo quieres preguntar.|Anota una frase que ahora vaya contigo.
La carta|Alguien piensa en ti y también espera a que escribas. Hoy las palabras llegan con más facilidad.|«Escribe mientras te apetezca»|Escribe a una persona en la que piensas a menudo.|Da las gracias por algo que sueles dar por hecho.|Responde el mensaje que siempre aplazas.
El brote|Lo que crece, al principio casi no se ve. No desentierres la semilla para comprobarla.|«Riega y espera»|Da un paso hacia una meta, de diez minutos.|Riega una planta o cómprate una rama fresca.|Anota qué te salió bien en el último mes.
Música|El cuerpo entiende antes que la cabeza. Una canción acertada cambia la noche.|«Más alto, los vecinos lo entenderán»|Pon una canción que amas desde siempre.|Baila una canción en casa.|Manda a alguien una canción sin explicaciones.
La barca|No siempre hay que remar. A veces basta con levantar la cabeza y ver adónde lleva el agua.|«Floto, no me hundo»|Suelta una cosa que no controlas.|Da un paseo sin ruta.|Bebe agua y lávate la cara con agua fresca.
La vela|Un día para lo callado y lo importante. Baja la luz y el ruido y oirás lo que quieres.|«Menos luz, más claridad»|Pasa media hora por la noche sin pantalla.|Escribe un deseo que no le dirás a nadie.|Enciende una vela o atenúa la lámpara y respira con calma.
El espejo|Te miras con más severidad que los demás. Prueba con los ojos de quien te quiere.|«Me gusta lo que veo»|Dite algo bueno frente al espejo.|Ponte algo con lo que te sientas bien.|Escribe tres cualidades tuyas en las que apoyarte.
La escoba|Lo que sobra en la habitación ocupa sitio también en la cabeza. Un poco de orden trae un gran alivio.|«Tiro cosas sin juicio previo»|Ordena un estante o un bolso.|Borra veinte fotos que no necesitas.|Da una cosa que ya no te sirve.
La escalera a una estrella|Un gran deseo da miedo mientras no tiene un primer paso. Hoy solo necesitas ese.|«Un escalón cuenta»|Divide una gran meta en tres pasos.|Haz ahora el más pequeño de los pasos.|Cuéntale tu sueño a alguien que no se ría.
Baño de espuma|Las fuerzas vuelven por el cuerpo. Cuidarte no es un premio por el trabajo, es su condición.|«Hoy soy pura burbuja»|Date un baño caliente o una ducha larga.|Acuéstate media hora antes.|Masajéate los hombros y el cuello tres minutos.
El globo|De lejos un problema parece más pequeño. Elévate y mira qué hay alrededor.|«Desde arriba todo es más bonito»|Imagina qué dirás de esto dentro de un año y anótalo.|Toma otro camino.|Pide consejo a alguien que piense distinto.
El regalo|Dar es un placer cuando no es una obligación. Una pequeña generosidad vuelve por donde no la esperas.|«El lazo es obligatorio»|Hazle a alguien un pequeño regalo sin motivo.|Regálate algo que cueste menos que un café.|Elogia a una persona a la que casi nadie elogia.
La cámara|La belleza está cerca, pero hay que enfocarla. Hoy sal a cazar cosas buenas.|«Así, perfecto, sin moverse»|Fotografía un detalle bonito.|Encuentra en la calle algo de tu color favorito.|Mira una foto vieja y recuerda aquel día.
La olla|El cuidado empieza por la comida caliente. Un corazón hambriento discute, uno satisfecho llega a acuerdos.|«Primero la sopa, luego el drama»|Prepárate algo caliente y rico.|Come en la mesa, sin pantalla.|Recuerda un plato de la infancia y busca la receta.
Fiesta de la Luna llena|Todo está iluminado, también los sentimientos. Alégrate de lo que creció y hoy no te exijas más.|«Hoy brillo entera»|Escribe tres cosas por las que agradeces este mes.|Sal por la noche y encuentra la Luna en el cielo.|Celebra una victoria tuya, aunque sea pequeña.
La Luna duerme|La Luna no se ve, está descansando. Es hora de pedir un deseo en voz baja y no demostrar nada.|«Chis, los deseos en susurro»|Escribe un deseo para este mes.|Elige qué no vas a llevar más contigo.|Termina el día antes de lo habitual.`,
y:`Los sentimientos son más fuertes que de costumbre y te oyes mejor. Buen momento para empezar de nuevo.
Hay ganas de algo firme. Ocúpate de lo que te sostiene: comida, dinero, casa.
Los pensamientos corren y hay ganas de hablar. Llama a alguien con quien te sientas a gusto.
El día puede tocarte más hondo. No te apresures a responder y abrígate.
Es fácil alegrarse y gustar. Muestra lo que quieres de verdad.
Ves todos los detalles a la vez. Arregla uno, el resto puede esperar.
Los sentimientos ajenos parecen tuyos. Pregunta de frente en lugar de adivinar.
Todo parece más serio de lo que es. Date tiempo hasta la mañana.
Por dentro hay espacio y ganas de ir más lejos. Confía en ese deseo.
Prefieres guardar los sentimientos y trabajar. El trabajo irá bien, pero di algo cálido a los tuyos.
Quieres estar con quien te acepta como eres. Llama a tus amistades o permítete alguna rareza.
Hay menos fuerza pero la intuición es más fina. Descansa y escucha la primera impresión.`};
MD_Z.es = {q:'¿Dónde pasaste tu último cumpleaños?', p:'Elige la ciudad en la que estabas cuando empezó tu año personal; la hora está escrita bajo las fechas. De ella depende en qué áreas ocurre todo.', home:'En la ciudad natal', edit:'Cambiar ciudad', now:c=>`El año está calculado para: ${c}`, def:c=>`Por ahora está calculado para la ciudad natal: ${c}`};
TODAY.es = {nav:'Hoy', h:'Hoy', lit:n=>`iluminada al ${n}%`, moonIn:(s,t)=>`La Luna está ${s}${t ? ` hasta las ${t}` : ''}`, then:(s,t)=>`Desde las ${t} la Luna está ${s}`, prev:'Un día atrás', next:'Un día adelante', back:'Volver a hoy',
 ph:lines(`Luna nueva|La Luna no se ve. Un tiempo callado para empezar algo y elegir hacia dónde ir.
Luna creciente|Aparece una hoz fina. Da los primeros pasos pequeños.
Cuarto creciente|Se ve la mitad de la Luna. Hora de decidir y actuar, aunque haya obstáculos.
Gibosa creciente|La Luna está casi llena. Termina y mejora lo que empezaste.
Luna llena|La Luna se ve entera. Los sentimientos son más vivos y mucho se aclara. No discutas con cansancio.
Gibosa menguante|La luz disminuye. Comparte, agradece, salda deudas.
Cuarto menguante|Otra vez se ve la mitad. Bueno para soltar lo que sobra y poner orden.
Luna menguante|La Luna casi ha desaparecido. Descansa y no fuerces nada.`),
 sg:lines(`La gente va rápida y directa y lo quiere todo ya.|empezar, llamar, moverse|negociaciones largas
Hay ganas de calma, buena comida y comodidad.|compras, dinero, cuidado del cuerpo|cambios bruscos
Muchas charlas, noticias y asuntos pequeños.|reuniones, escribir, estudiar|trabajo que pide silencio
Los sentimientos están a flor de piel, la casa llama.|familia, hogar, una charla sincera|discusiones con los tuyos
Hay ganas de alegría, atención y fiesta.|una cita, creatividad, diversión|críticas e informes
Saltan a la vista los detalles y el desorden.|limpieza, salud, listas de tareas|sueños sin plan
Hay ganas de acuerdo y belleza.|una cita, un acuerdo, el aspecto|decidir por tu cuenta
Los sentimientos son hondos, todo se toma en serio.|una conversación importante, soltar lo que sobra|bromas sobre temas sensibles
Hay ganas de espacio, movimiento y sentido.|un viaje, estudio, grandes planes|papeleo aburrido
La gente está concentrada y reservada.|trabajo, metas, compromisos|esperar palabras tiernas
Hay ganas de libertad y novedad.|amistades, ideas insólitas, tecnología|límites rígidos
La percepción es fina, la energía más baja de lo normal.|descanso, música, ayudar a alguien|firmas importantes`),
 good:'Bueno para', later:'Mejor aplazar', me:'Cómo te toca este día', area:'Tema del día', areap:h=>`La Luna pasa ahora por tu área «${h}». La atención y el ánimo girarán alrededor de eso.`, acts:'Hora a hora', actsp:'La Luna toca uno por uno los puntos de tu carta. Las horas son aproximadas y valen un par de horas antes y después.', none:'Hoy no hay toques exactos. Un día parejo, sigue tu plan.', need:'Escribe tu fecha de nacimiento y aquí se verá cómo te toca el día.', nohour:'Sin la hora de nacimiento no se puede calcular el área del día.',
 a:{sun:['Más fuerza y seguridad. Muestra lo que sabes hacer.','Los deseos discuten con el ánimo. No te exijas de más.'],moon:['Por dentro hay calma, con los tuyos es fácil.','El ánimo salta. Primero come y descansa, luego decide.'],mercury:['Las palabras salen solas. Escribe y llama.','Es fácil entenderse mal. Vuelve a preguntar antes de responder.'],venus:['Horas agradables para el amor y la belleza.','Quieres más atención de la que recibes. Dilo de frente.'],mars:['Un golpe de energía. Atrévete con algo difícil.','Es fácil encenderse. Exhala y muévete.'],jupiter:['Suerte y generosidad. Pide y propón.','Hay ganas de prometer de más. Mide tus fuerzas.'],saturn:['El trabajo serio sale bien.','Puede haber tristeza o pesadez. Pasa en unas horas.'],asc:['La gente se acerca a ti, es fácil conocer a alguien.','Las palabras ajenas pican más. No te lo tomes todo como algo personal.']},
 cal:'Calendario lunar', calp:'Toca un día y la página lo mostrará.', pm:'Mes anterior', nm:'Mes siguiente', nw:'Luna nueva', fl:'Luna llena', nwp:h=>`Empieza algo nuevo en: ${h}.`, flp:h=>`Haz balance en: ${h}.`,
 merc:'Mercurio', on:(a,b)=>`Ahora está retrógrado: del ${a} al ${b}. Revisa mensajes, billetes y contratos, termina lo pendiente. Piensa dos veces las compras grandes y las firmas.`, off:(a,b)=>`Ahora avanza de frente, las conversaciones y los papeles van a su ritmo normal. El próximo período retrógrado: del ${a} al ${b}.`, mercp:'Retrógrado significa que desde la Tierra el planeta parece ir hacia atrás. En realidad no da la vuelta. Según la tradición, en ese tiempo hay más confusiones y retrasos.',
 more:'Los grandes temas del año', card:'Carta del Tarot para hoy', ai:'¿Qué me importa hoy?', honest:'La fase y la posición de la Luna se calculan con la astronomía. Los consejos vienen de la tradición astrológica.', q:'¿A qué presto atención hoy?|¿Es buen día para una conversación importante?|¿Cómo paso mejor esta noche?'};
PACKS.es.U.nav.today = TODAY.es.nav;
SOLAR.es = {nav:'Revolución solar', h:'Tu revolución solar', p:'La revolución solar es la carta de tu año personal. Se calcula para el minuto en que el Sol vuelve a donde estaba cuando naciste, y vale hasta tu próximo cumpleaños.',
at:(d,c)=>`El Sol volvió el ${d}, ${c}`, about:'El momento exacto no se conoce: sin la hora de nacimiento puede variar medio día.', left:n=>`Días hasta la próxima revolución solar: ${n}`, future:'La revolución solar aparece después del nacimiento: esa fecha aún no ha llegado.', age:'años al comienzo de este año personal',
city:'Dónde pasas tu cumpleaños', cityp:'Las casas de esta carta dependen de la ciudad. Ahora se usa la ciudad natal; si pasaste el último cumpleaños en otro lugar, elígelo.', cityon:c=>`La carta está calculada para: ${c}`, reset:'Volver a la ciudad natal', none:'No encontré esa ciudad.', wait:'Busco la ciudad…',
main:'Lo principal de este año', mood:'El ánimo del año', theme:'El tema principal', heart:'Sentimientos y hogar', arena:(h,t)=>`El Ascendente del año cae en tu casa natal ${h}. Por eso el año toca sobre todo este tema: ${t}.`, rul:(p,h,t)=>`Regente del año: ${p}. Está en la casa ${h}, así que la llave de muchas cosas es: ${t}.`,
where:'Qué ocurre en cada área', luck:'Dónde es más fácil y hay suerte', love:'Qué trae alegría', rel:'Amor y relaciones cercanas', relp:(t,l)=>`Este año las relaciones están unidas al tema: ${t}.${l ? ` En la casa de la pareja: ${l}, así que aquí pasa más de lo normal.` : ''}`, effort:'Dónde hace falta esfuerzo', drive:'Adónde va la energía', turn:'Dónde es posible un cambio', turnp:{uranus:'Urano está en un ángulo de la carta: al año le gustan los giros repentinos. No lo planees todo demasiado justo.', neptune:'Neptuno está en un ángulo de la carta: muchos sueños y poca claridad. Anota los acuerdos importantes.', pluto:'Plutón está en un ángulo de la carta: algo caduco se va y deja sitio a una decisión fuerte.'},
busy:'Los temas más cargados', busyp:(n,l)=>`planetas: ${n} (${l})`, months:'Tu año mes a mes', monthsp:'En un año el Sol recorre las doce casas de esta carta. Aquí se ve cuándo pasa al frente cada tema.', now:'ahora',
notime:'Sin la hora de nacimiento no se pueden calcular las casas, así que solo se ve el ánimo de la Luna. Añade la hora para abrir los temas del año y el plan mes a mes.', note:'La revolución solar muestra los temas y el ánimo de un año, no sucesos ya hechos.', ai:'Mirar más a fondo mi año', sun:'Sol', q:'¿En qué me puedo apoyar este año?|¿Qué mes es mejor para una decisión importante?|¿Qué es mejor aplazar este año?',
asc:lines(`
Un año de comienzos. Hay ganas de actuar, discutir, dar el primer paso. Bueno para abrir algo nuevo, malo para esperas largas.
Un año para afianzar. Importan el dinero, el cuerpo y un ritmo tranquilo. Lo que se hace sin prisa durará.
Un año de charlas y movimiento. Mucha gente, viajes, estudio. Cuida que la atención no se disperse.
Un año de hogar y sentimientos. Te atraen los tuyos, las raíces y lo acogedor. Cuida de ti y no guardes ofensas.
Un año en que se te ve. Bueno para mostrarte, crear, celebrar. También puedes pedir reconocimiento.
Un año de orden. La habilidad, las costumbres sanas y las tareas claras dan más que los planes ruidosos.
Un año de relaciones. Mucho se decide entre dos y por acuerdo. Aprende a decir enseguida lo que quieres.
Un año profundo. Lo superficial se cae, lo importante se vuelve más honesto. Date tiempo y busca a alguien de confianza.
Un año de camino y sentido. Viajes, estudio, ideas nuevas. Promete un poco menos de lo que quisieras.
Un año de metas serias. Hay más responsabilidad, y el resultado se ve. Pon el descanso en el plan.
Un año de libertad. Amistades nuevas, decisiones insólitas, ganas de vivir a tu manera. Avisa a los tuyos de los cambios.
Un año de silencio e intuición. Menos lucha, más creatividad y descanso. Los límites hacen más falta que nunca.`).map(x => x[0]),
moon:lines(`
Los sentimientos son ardientes y rápidos. La rabia sale mejor con el movimiento.
Te calman la casa, la comida y la naturaleza. Necesitas estabilidad.
El ánimo cambia a menudo, y hablar ayuda.
Mucha sensibilidad y atracción hacia la familia. Puedes pedir cuidados.
Hay ganas de calor, atención y fiesta.
La ansiedad se va cuando hay orden y rutina.
Importan la armonía y la belleza. No digas que sí solo para tener paz.
Los sentimientos son hondos, las medias tintas no bastan. No acumules en silencio.
El corazón necesita espacio: camino, estudio, esperanza.
Las emociones están bajo control, pero el cansancio se acumula. Habla de ello.
Necesitas más aire, amistades y libertad.
Sensibilidad intensa. Curan el sueño y el silencio.`).map(x => x[0]),
hs:lines(`
Cambias tú: imagen, carácter, dirección|Te lo tomas todo de forma personal y fuerte|Se te nota con facilidad, y las puertas se abren antes|Más responsabilidad por ti y menos excusas|Mucha fuerza personal, lo importante es no correr|Empieza algo tuyo y muéstrate.
Dinero, cosas y el sentido de tu valor|La calma depende de las reservas y la estabilidad|Puedes reforzar los ingresos y comprar con gusto lo que necesitas|El presupuesto pide orden y enseña a valorar lo tuyo|Ingresos activos y la tentación de gastar rápido|Ordena el dinero y las compras.
Estudio, comunicación, documentos, viajes cortos|Necesitas con quién hablar, o los pensamientos hacen ruido|Van bien los cursos, los textos, las negociaciones y los contactos nuevos|El estudio y los acuerdos piden paciencia|Lengua afilada y decisiones rápidas|Escribe, llama, estudia, arregla los papeles.
Hogar, familia, mudanza o reformas, raíces|El alma pide un lugar acogedor y a los tuyos|La casa da alegría, la familia apoya|Los asuntos de familia piden madurez y paciencia|La energía va a la casa, puede haber discusiones con la familia|Ocúpate de la casa y pasa tiempo con los tuyos.
Alegría, creatividad, enamoramiento, hijos|Hay ganas de jugar, amar y crear|Buen tiempo para la creatividad, las fiestas y el amor|La alegría hay que ponerla en la agenda, no llega sola|Pasión, juego, ganas de ganar|Descansa con gusto y crea.
Rutina, trabajo, costumbres, cuidado del cuerpo|El ánimo se nota enseguida en cómo te sientes|El trabajo va bien, los buenos hábitos arraigan|La carga crece, y sin rutina será duro|Empuje en el trabajo, cuidado con la sobrecarga|Pon en orden las tareas y los horarios.
Relaciones, pareja, contratos|Necesitas mucho a alguien cercano|Es más fácil conocerse, reconciliarse y acordar|Las relaciones pasan una prueba de seriedad|Chispas al hablar, aprende a discutir con honestidad|Quedar, conversar y llegar a acuerdos.
Cercanía, dinero común, cambios interiores|Los sentimientos van a lo hondo, lo viejo sube y suelta|El apoyo puede llegar por otros y por recursos comunes|Hay que ordenar las deudas, la confianza y los miedos|Deseos fuertes, evita la lucha por el control|Cierra los viejos asuntos, primero los de dinero.
Viajes, estudio, otra cultura, sentido|El corazón pide camino e ideas nuevas|Van bien los viajes, el estudio y los contactos con el extranjero|El saber cuesta esfuerzo y se queda contigo|Hay ganas de ponerse en marcha y defender tus ideas|Viaja, aprende, mira más lejos.
Carrera, meta, reputación|El trabajo y el reconocimiento influyen mucho en el ánimo|Pueden fijarse en ti y ofrecerte más|Gran responsabilidad, un resultado merecido|Empuje hacia la meta, cuidado al discutir con quien manda|Haz lo que importa para tu carrera y muestra resultados.
Amistades, comunidad, planes de futuro|Tu círculo te da calor|La ayuda llega por amistades y proyectos comunes|El círculo se vuelve más estrecho y más fiable|Energía en el equipo, puede haber discusiones con amistades|Ve a tus amistades y haz planes.
Descanso, cierres, trabajo interior|Necesitas silencio y tiempo sin gente|Un apoyo invisible, suerte en la soledad y la creatividad|Lo viejo pide un cierre, no cargues con todo por tu cuenta|Es mejor gastar las fuerzas en silencio, sin dispersarlas|Descansa, termina lo empezado y prepárate para lo nuevo.`)};
PACKS.es.U.nav.solar = SOLAR.es.nav;
KARMA.es = {nav:'Karma',h:'Karma y vida pasada',p:'La astrología lee la experiencia pasada en el Nodo Sur: lo que el alma parece saber ya y en lo que recae por costumbre. El Nodo Norte muestra dónde crecer.',
 past:'Quién pudiste ser',gift:'Qué trajiste contigo',habit:'La vieja costumbre',where:'Dónde se repite',to:'Dónde crecer ahora',lesson:'La lección principal',retro:'Asuntos pendientes',retroP:'En la tradición, un planeta retrógrado es un tema ya vivido al que se vuelve para terminarlo.',noretro:'No tienes planetas retrógrados: pocas colas viejas, los temas se abren en una página limpia.',twelve:'El cuarto secreto',twelveP:'La casa 12 guarda lo que se te oculta incluso a ti.',no12:'La casa 12 está vacía: hay poco peso escondido.',shadow:'Sombra',
 work:'En qué trabajar',workP:'Son las áreas con más tensión de la carta. No es un defecto, es el lugar donde más se nota el esfuerzo.',how:'Cómo se siente',tips:'Qué ayuda',why:'Por qué está en tu carta',calmT:'En la carta no hay un área de tensión fuerte. Aquí tienes un tema que vale la pena mantener en forma.',x:['movimiento retrógrado','un signo débil para el planeta','casa 12'],
 week:'Práctica de la semana',weekP:'Elige un tema, haz una pequeña tarea y marca los días.',note:'Qué noté',notePh:'Unas palabras para ti',old:'Semanas pasadas',days:n=>`Días marcados: ${n} de 7`,saved:'Las notas se guardan solo en este navegador.',ai:'Leer mi karma',
 care:'Una vida pasada no se puede comprobar: es una imagen que ayuda a pensar en ti. Los consejos aquí son de la vida diaria. Si hace tiempo que cuesta hablar, dormir, comer o manejar los sentimientos, puede ayudar un especialista: logopedia, psicología o medicina.',
 south:kRows(`
Una persona guerrera, pionera, que decidía por su cuenta|Valor y reacciones rápidas|Actuar por tu cuenta y no pedir ayuda
Una persona de la tierra, del oficio, que guardaba bienes|Paciencia y sentido del valor de las cosas|Aferrarte a lo conocido aunque te hunda
Una persona que escribía, comerciaba, hacía de puente, aprendía|Lengua suelta y curiosidad|Reunir opiniones en lugar de decidir
Una persona que guardaba el hogar, apoyo de la familia|Cuidado y memoria del corazón|Esconderte en la familia y el pasado, vivir sentimientos ajenos
Una persona de escenario, de mando, querida por la multitud|Encanto y generosidad|Esperar aplausos y ofenderte si no llegan
Una persona que curaba, servía, ayudaba, creaba con las manos|Precisión y el don de poner orden|Criticarte y trabajar en lugar de vivir
Una persona de pareja, de diplomacia, de justicia, al lado de alguien|Tacto y sentido de la belleza|Complacer y perderte en la pareja
Una persona que sanaba, aconsejaba en secreto, había vivido pérdidas|Fuerza en la crisis y olfato para la verdad|Tenerlo todo bajo control y esperar el golpe
Una persona en camino, que enseñaba y predicaba|Fe y mirada amplia|Dar lecciones, y huir cuando llega el aburrimiento
Una persona de gobierno, de autoridad, de deber|Resistencia y responsabilidad|Esconderte de los sentimientos tras el trabajo
Una persona rebelde, de ciencia, de un círculo secreto|Mente libre e ideas frescas|Guardar distancia, con todos y con nadie
Una persona de oración, de cuidado, de arte, de soledad|Compasión e imaginación|Disolverte en otros y escapar a los sueños`),
 house:kRows(`
En la forma en que te pones por delante y lo decides todo por tu cuenta.
En el dinero y las cosas: da miedo soltar lo reunido.
En las palabras y las discusiones, en los lazos con hermanos, hermanas y vecinos.
En la familia: vuelves al papel de la infancia o al de quien cuida.
En el romance y la creatividad: quieres estar en el centro.
En el trabajo y la salud: cargas con demasiado.
En las relaciones: la costumbre de vivir a través de la pareja.
En el dinero ajeno, los secretos y las pasiones fuertes.
En los estudios y las convicciones: la respuesta parece ya encontrada.
En la carrera y la posición: te mides por los logros.
Entre las amistades: te disuelves en el grupo.
En la soledad: la costumbre de esconderte cuando es difícil.`).map(x=>x[0]),
 rx:kMap(`
mercury|Alguna vez hubo que callar, o las palabras se volvieron en tu contra. Ahora aprendes a decir lo tuyo.
venus|Una historia de amor sin terminar. Aprendes a elegir a quien trae paz y a valorarte sin pruebas.
mars|La fuerza causó dolor alguna vez. Aprendes a enfadarte abiertamente y a actuar sin culpa.
jupiter|La fe se impuso o se perdió. Buscas un sentido propio, no uno ya hecho.
saturn|Un deber demasiado pesado. Aprendes disciplina sin castigarte.
uranus|La libertad costó cara. Aprendes a mostrar quién eres sin huir.
neptune|Un engaño o una fe ciega. Aprendes a soñar con los ojos abiertos.
pluto|El tema del poder y la pérdida. Aprendes a soltar el control.`),
 xii:kMap(`
sun|La costumbre de esconder tu luz y ayudar entre bastidores.
moon|Los sentimientos ajenos parecen tuyos; las lágrimas llegan sin motivo.
mercury|Pensamientos profundos que tardan en salir. Ayudan escribir y el silencio.
venus|Sentimientos secretos, amor a través del sacrificio. Aprendes a recibir además de dar.
mars|La rabia va hacia dentro. Necesita una salida segura: deporte, movimiento, una palabra directa.
jupiter|Una protección invisible: la ayuda llega en el último momento.
saturn|Un viejo miedo y una culpa sin causa. Se deshacen al decirlos en voz alta.
uranus|Revelaciones repentinas e inquietud antes de los cambios.
neptune|Intuición fuerte y sueños, pero hacen falta límites.
pluto|Una fuerza profunda y oculta. Se ve en la crisis.
chiron|Una herida de la que no se habla. De ella crece el don de sanar a otros.
lilith|Deseos prohibidos en los que da vergüenza hasta pensar.`),
 zone:kMap(`
mercury|Pensamientos y palabra|La idea está, pero las palabras no se juntan. Saltas de una cosa a otra, callas o entiendes después lo que querías decir.|Antes de una conversación importante escribe tres puntos y tenlos a la vista.|Empieza por la conclusión y luego explica: «quiero esto. Porque…».|Habla más despacio de lo que parece necesario, y haz una pausa en lugar de decir «eh».|Puedes decir: «dame un minuto para ordenar la idea». Es normal.|Cada día cuenta en voz alta, en un minuto, algo que leíste o viste.|Grábate un mensaje de voz, escúchalo y di lo mismo en la mitad de tiempo.|Cada mañana escribe a mano media página de pensamientos, sin corregir.
moon|Sentimientos|Llega como una ola, y cuesta decir qué pasó. Luego viene la vergüenza por la reacción, o el cansancio.|Nombra el sentimiento con una palabra y ponle una nota del 1 al 10.|Primero el cuerpo: agua, comida, sueño, una exhalación larga. Después la conversación.|No decidas cosas importantes en el momento más fuerte, déjalo para la mañana.|Dile de frente a alguien cercano: «solo necesito que te quedes aquí conmigo».|Cada noche anota un sentimiento del día y qué lo causó.|Cada día haz una cosa solo para tu calma, 10 minutos.|Una vez al día pregúntate «¿qué quiero ahora mismo?» y responde con honestidad.
venus|Amor y valor propio|Te conformas con menos, esperas que te quieran por tu esfuerzo o te atrae gente inalcanzable.|Antes de un «sí», date una pausa hasta mañana.|Haz una lista: qué tiene que haber en una relación y qué ya no aceptas.|Mira lo que la gente hace, no lo que promete.|Recibe un elogio con un simple «gracias».|Cada día escribe algo bueno de ti, que no sea ni el aspecto ni la utilidad.|Cada día di un pequeño «no» o «así no me viene bien».|Cada día regálate un pequeño placer sin motivo.
mars|Rabia y acción|Aguantas y luego explotas. O empiezas de golpe y lo dejas.|Habla a la primera pequeña señal de molestia.|La fórmula: «cuando haces esto, me enfado. En su lugar necesito: …».|Suelta la tensión por el cuerpo: caminar rápido, bailar, deporte.|Divide la tarea hasta un paso de diez minutos.|Cada día muévete 15 minutos hasta perder un poco el aliento.|Cada día termina una cosa pequeña.|Cada día di de frente y con calma una cosa que no te gusta.
sun|Confianza en ti|Parece que hay que ganarse el derecho a que te vean. Te comparas y te apagas ante la crítica.|Lleva una lista de lo hecho, no solo de los planes.|Muestra el trabajo cuando esté listo al 80 por ciento.|Divide la crítica en dos: lo útil y lo que es solo el humor de alguien.|Pide lo que quieres sin disculparte antes.|Cada noche escribe tres cosas que salieron bien.|Cada día muéstrate una vez: opina, comparte, propón.|Cada día dedica 20 minutos a algo que te encante y no les sirva a otros.
saturn|Miedo y presión|El juez interior dice que es poco y que es tarde. Aplazas por miedo a que no salga perfecto.|Fija un mínimo que puedas hacer hasta en un mal día.|Pregúntate: «¿le diría esto a alguien que quiero?» Si no, dilo de otra manera.|Pon el descanso en el calendario igual que el trabajo.|Pide ayuda antes de que sea insoportable.|Cada día dedica 10 minutos a lo que aplazas, y para cuando suene el reloj.|Cada día detecta una frase del juez interior y respóndele con calma.|Cada día descansa media hora sin teléfono y sin culpa.`)};
PACKS.es.U.nav.karma = KARMA.es.nav;
SYN.es = {nav:'En pareja', h:'En pareja', p:'Elige a dos personas. Las cartas muestran qué las atrae, dónde hay roce y cómo hablarse.', one:'Primera persona', two:'Segunda persona', add:'Añadir persona', need:'Hacen falta dos', needp:'Añade a otra persona con su fecha de nacimiento y aquí aparecerá la compatibilidad.',
 love:'Pareja', kin:'Amistad o familia', minor:'Una de las dos personas es menor de 18 años, así que la sección muestra amistad y parentesco, sin romance.', scales:['Atracción','Cercanía emocional','Conversación','Solidez','Roce'], than:n=>`más fuerte que en el ${n}% de las parejas al azar`, sc:'Las escalas comparan con miles de parejas al azar. No ponen nota a la relación: también las parejas felices pueden tener mucho roce, y deciden los hechos.',
 good:'Qué une', bad:'Dónde está el roce', none:'Aquí hay pocos vínculos exactos de este tipo.', tips:'Cómo hablarse', man:n=>`Instrucciones: ${n}`, calm:'Qué ayuda a calmarse', talk:'Cómo hablar', fight:'Cómo va una pelea', warm:'Cómo se siente el amor', notime:'Sin la hora de nacimiento la Luna puede variar hasta 7° y no hay Ascendente, así que toma el resultado con más holgura.', ai:'Leer esta relación más a fondo', wheel:'Planetas crema: {a}. Planetas rosas: {b}.', p1:'Primera persona', p2:'Segunda persona',
 txt: synMap(`
sun-sun|Hay reconocimiento mutuo y ganas de cosas parecidas.|Dos soles en una habitación: cada quien tiene su forma de mandar.
sun-moon|{a} da dirección, {b} da calor. Uno de los vínculos más estrechos que existen.|{a} va hacia la meta, mientras {b} espera atención para los sentimientos.
sun-mercury|{b} encuentra palabras para aquello que da vida a {a}.|{b} explica y corrige, y {a} oye una crítica.
sun-venus|{b} admira con sinceridad cómo es {a}.|Hay simpatía, pero los gustos y las costumbres discuten.
sun-mars|{b} enciende y empuja, y {a} actúa con más valor.|La competencia salta por poco: {b} presiona, {a} no cede.
sun-jupiter|{b} cree en lo que hace {a}, y de ahí crece todo.|En compañía es fácil prometer más de lo que se puede.
sun-saturn|{b} da apoyo y orden, {a} le pone vida.|{a} se siente en un examen, {b} siente el peso de la responsabilidad.
sun-uranus|{b} despierta el valor de ser uno mismo.|{b} está y luego desaparece, y {a} pierde el apoyo.
sun-neptune|{b} percibe con finura con qué sueña {a}.|Una de las dos personas ve una imagen, no a alguien real.
sun-pluto|{b} ve la profundidad y ayuda a cambiar.|Lucha por la influencia: {b} quiere saberlo todo, {a} se defiende.
moon-moon|Los ánimos coinciden sin palabras, la vida diaria encaja.|Una persona necesita hablar y la otra callar, justo al mismo tiempo.
moon-mercury|{b} sabe poner nombre a lo que siente {a}.|{b} analiza cuando {a} solo quiere comprensión.
moon-venus|La ternura, el cuidado y lo acogedor salen sin esfuerzo.|La ternura está, pero se muestra de formas distintas.
moon-mars|{b} protege, y {a} revive junto a esa fuerza.|{b} no nota su propia brusquedad, y {a} la recuerda semanas.
moon-jupiter|{b} levanta el ánimo, y {a} respira mejor.|Los sentimientos se inflan: la alegría y la ofensa superan su causa.
moon-saturn|{b} da una seguridad en la que {a} puede apoyarse.|{a} espera calor, y {b} da un consejo o calla.
moon-uranus|Se siente aire fresco: {b} libera de las viejas costumbres.|{b} cambia los planes, y a {a} le entra ansiedad.
moon-neptune|Casi telepatía: {b} nota cuándo {a} está mal.|Cosas sin decir: {a} imagina, {b} evita la respuesta.
moon-pluto|Una confianza en la que se puede contar lo más difícil.|Los sentimientos arrastran: celos, pruebas, miedo a perder.
mercury-mercury|Se piensa en el mismo idioma, y la charla no se acaba.|Las mismas palabras se entienden de forma distinta.
mercury-venus|{b} suaviza las esquinas, y hablar es un placer.|{b} evita el tema desagradable, y {a} quiere claridad.
mercury-mars|Las ideas se vuelven acción enseguida.|Una discusión estalla en un minuto: {b} responde antes de que {a} termine.
mercury-jupiter|Es interesante aprender y planear en compañía.|Los planes son enormes y los detalles se pierden.
mercury-saturn|{b} ayuda a llevar una idea hasta el resultado.|{a} comparte una idea, y {b} le encuentra enseguida un fallo.
mercury-uranus|Las conversaciones brillan, y la sorpresa es mutua.|Los temas saltan, los acuerdos se olvidan.
mercury-neptune|Se entienden las indirectas, la música y las imágenes.|Lo importante queda poco claro. Mejor escribir los acuerdos.
mercury-pluto|Las conversaciones llegan al fondo.|{b} interroga, {a} se cierra.
venus-venus|Gustos parecidos y una idea parecida del amor.|Los regalos, el dinero y el descanso significan cosas distintas para cada quien.
venus-mars|Fuerte atracción mutua: {b} da un paso, {a} responde.|Atrae e irrita a la vez: el ritmo es distinto.
venus-jupiter|Generosidad y fiesta; en compañía se está bien.|Es fácil pasarse con los gastos y las expectativas.
venus-saturn|Una fidelidad que se fortalece con los años.|{a} espera cariño, {b} teme mostrar sentimientos.
venus-uranus|Chispa a primera vista, nunca hay aburrimiento.|Ahora un destello, ahora una pausa: {b} protege su libertad.
venus-neptune|Romance, música, sensación de cuento.|Gafas de color de rosa: la decepción llega cuando aparece la persona real.
venus-pluto|El sentimiento es profundo y cambia a ambas partes.|Un imán y los celos en uno.
mars-mars|El mismo ritmo, y entre dos se mueven montañas.|Dos pies en el acelerador y nadie quiere ceder.
mars-jupiter|{b} cree en el éxito, {a} actúa. Un gran equipo.|La emoción gana al cálculo, y el riesgo se duplica.
mars-saturn|{a} pone la fuerza, {b} pone el plan.|{a} acelera, {b} frena.
mars-uranus|Estar cerca da ganas de probar cosas nuevas.|Estallidos, decisiones bruscas, portazos.
mars-neptune|{b} inspira, {a} lo hace realidad.|{a} actúa de frente, {b} se escabulle, y la rabia se acumula.
mars-pluto|Una fuerza común enorme, si la meta es la misma.|Lucha hasta la victoria. Conviene acordar antes las reglas de las peleas.
sun-asc|{a} gusta enseguida; a su lado se está bien.|La primera impresión discute con lo que hay dentro.
moon-asc|{a} cuida como en familia; se estuvo a gusto desde los primeros días.|{a} se toma demasiado a pecho el comportamiento ajeno.
mercury-asc|Empezó con una conversación, y la conversación lo sostiene.|{a} comenta cosas que nadie preguntó.
venus-asc|{a} ve la belleza de la otra persona y la dice.|Hay cumplidos, pero las formas de vivir encajan menos.
mars-asc|{a} actúa sobre la otra persona como una chispa.|{a} mete prisa y toca un nervio sin querer.
saturn-asc|{a} se queda al lado con firmeza.|Cuesta relajarse bajo una mirada que parece severa.`),
 tip:{sun:'Elógiense en voz alta. Repartan «quién manda» por áreas: cada quien tiene la suya.',moon:'Pregunten: «¿necesitas un consejo o solo que te escuche?» Eso quita la mitad de las ofensas.',mercury:'Repitan con sus palabras lo que oyeron antes de responder.',venus:'Cuéntense qué tres gestos cuentan como amor. Las listas serán distintas.',mars:'Acuerden una palabra de pausa: veinte minutos aparte, y luego siempre se vuelve a hablar.',saturn:'Cambien la crítica por una petición: qué hacer, cuándo y para qué.',uranus:'Planeen el tiempo libre de cada quien con el mismo cuidado que el tiempo en común.',neptune:'No adivinen. Escriban los acuerdos importantes.',pluto:'Sin pruebas y sin leer mensajes ajenos. Digan el miedo de frente.',jupiter:'Consúltenlo con la almohada antes de una gran promesa.',asc:'Hablen del hecho, no del carácter.'},
 moon:['movimiento y un honesto «siento rabia»','comida, silencio y un abrazo','una conversación, aunque sea de nada','el hogar y la sensación «me importas»','atención y elogio sincero','orden y ayuda con algo concreto','un tono suave y un lugar bonito','intimidad y confianza sin interrogatorios','risa, camino y una perspectiva nueva','un plan claro y tiempo en silencio','espacio y una charla sin presión','sueño, música y suavidad'],
 merc:['Breve y al grano. Las largas introducciones irritan.','Con ejemplos, cifras y tiempo para pensar.','Comenten las opciones en voz alta, bromeen, no exijan una decisión inmediata.','Primero el tono, luego las palabras. La suavidad se oye antes que el sentido.'],
 mars:['Se enciende rápido y se enfría rápido. Hay que dejar tiempo para respirar y no echar más argumentos.','Aguanta mucho, luego no hay quien lo mueva. Conviene sacar el tema antes de que se acumule.','Pelea con palabras y caza imprecisiones. Mejor quedarse en un solo tema.','Se va hacia la ofensa o el silencio. Conviene preguntar de frente qué dolió.'],
 ven:['Con admiración, iniciativa y gestos audaces.','Con seguridad, contacto y hechos.','Con conversación, atención y libertad.','Con ternura, cuidado y honestidad en los sentimientos.']};
PACKS.es.U.nav.pair = SYN.es.nav;
EASY.es = {
 car:'La app comparó 18 direcciones con tu carta y puso primero las más cercanas. Marca qué va contigo y qué no, y el orden cambiará.',
 orb:'Mapa de profesiones', orbp:'Tú estás en el centro. Cuanto más cerca está el círculo, mejor te va esa dirección según la carta. Toca cualquiera.', place:(n,a)=>`Lugar ${n} de ${a}`, roles:'Qué podrías hacer: ',
 kar:'No se trata de castigo ni de culpa. Es un relato sobre lo que te sale de forma natural, qué costumbre estorba y dónde conviene crecer. «Vida pasada» aquí es solo una imagen.',
 path:'Tu camino en cuatro pasos', steps:['Sabes hacerlo','Estorba','Dónde se ve','Dónde crecer'], stept:['Esto te sale de forma natural','Una vieja costumbre estorba','Aquí se repite','Aquí conviene crecer'], prev:'Atrás', next:'Adelante',
 retro:'El día en que naciste estos planetas parecían ir hacia atrás en el cielo. La tradición dice que esos temas no se resuelven a la primera, y se vuelve para terminarlos.', no:'El día en que naciste ningún planeta parecía ir hacia atrás. Según la tradición, eso significa pocos temas viejos sin cerrar.',
 twelve:'Hay una parte de la carta sobre lo que escondemos incluso de nosotros. Esto es lo que hay en la tuya.', no12:'La tuya está vacía: hay poco escondido.',
 zones:'Dónde es fácil y dónde cuesta', zonesp:'Cuanto más larga es la barra, más esfuerzo pide este lado de la vida. Toca cualquiera para ver consejos.', lev:['tranquilo','se nota','mucho esfuerzo'],
 year:(h,d)=>`Con cada cumpleaños empieza un nuevo tema del año. Ahora tu tema es: ${h}. Se queda contigo hasta el ${d}.`, three:['El año pasado','Ahora','El año que viene'],
 calm:'Ahora hay calma, sin grandes temas', weather:'El clima del año', weatherp:'Barra clara hacia arriba: apoyo. Barra escarlata hacia abajo: tiempo de esfuerzo. Toca un mes.', best:'Más apoyo: ', hard:'Más esfuerzo: ', nomon:'Este mes no hay grandes temas. Puedes vivir a tu ritmo.',
 kind:{help:'Apoyo',change:'Cambio',effort:'Esfuerzo'}, area:{sun:'Tú y tus metas',moon:'Sentimientos y hogar',mercury:'Pensamientos y conversaciones',venus:'Amor y dinero',mars:'Fuerza y acción',asc:'Tu imagen, nuevos comienzos, relaciones',mc:'El trabajo y tu nombre'},
 force:{jupiter:['Más oportunidades y gente dispuesta a ayudar.','Se quiere todo a la vez, y es fácil cargar de más.'],saturn:['El trabajo empieza a dar un resultado duradero.','La vida comprueba qué se sostiene aquí de verdad. Puede costar más de lo normal.'],uranus:['Llegan ideas frescas y sorpresas agradables.','Son posibles giros bruscos y ganas de cambiarlo todo.'],neptune:['Más sensibilidad, inspiración y coincidencias sutiles.','Todo está en la niebla: es fácil equivocarse o cansarse.'],pluto:['Llega la fuerza para cambiar algo de verdad.','Lo viejo se va, y soltarlo puede costar.']},
 span:(now,a,b,end)=>`${now ? 'Ocurre ahora' : 'Desde el '+a}${end ? ', dura más de un año' : now ? ', hasta el '+b : ' hasta el '+b}.`, peak:d=>` Más fuerte hacia el ${d}.`,
 why:'¿Por qué?', ang:{conj:'justo sobre el punto',sq:'en ángulo recto con el punto',opp:'frente al punto',tri:'en un ángulo suave con el punto'}, sky:(p,a,k,ar,now)=>`${now ? 'Ahora en el cielo' : 'En ese tiempo en el cielo'} ${p} pasa ${a} «${k}» de tu carta. Este punto trata de: ${ar}.`, trad:'El movimiento de los planetas se calcula con la astronomía, su significado es tradición.'};
SIMP.es = {mode:['Sencillo','Detallado'], modeL:'Cómo mostrar', tour:'Muéstrame paso a paso', back:'Atrás', next:'Adelante', of:(a,b)=>`Paso ${a} de ${b}`,
 t:{sky:['Es una foto del cielo',k=>`${k ? 'En el minuto' : 'El día'} en que naciste los planetas estaban exactamente así. Imagina que estás en el centro, en la Tierra, y miras alrededor.`],
  sun:['El Sol: eres tú','Muestra quién eres en el fondo y qué te da fuerza.'], moon:['La Luna: tus sentimientos','Muestra qué sientes por dentro y qué te calma.'],
  asc:['El Ascendente: la primera impresión','Es el signo que salía por el horizonte en el minuto del nacimiento. Así te ve quien no te conoce.'],
  signs:['El anillo de color: los signos','Son doce. El signo dice cómo actúa un planeta: rápido o lento, suave o brusco.'],
  houses:['Doce partes: las casas','La casa dice dónde ocurre: en la familia, en el trabajo, en el amor.',h=>`La mayoría de tus planetas está aquí: ${h}.`],
  lines:['Las líneas: vínculos entre planetas','Una línea clara ayuda: dos fuerzas se entienden. Una roja discute, pero hace crecer.','Tu vínculo más exacto: '],
  end:['Ahora puedes leer la rueda','El planeta dice «qué», el signo dice «cómo», la casa dice «dónde». Arma una frase con tres anillos o pasa a la lectura.']},
 build:'Armar una frase', read:'Leer mi carta',
 ph:'Tú en imágenes', pp:'Tres dibujos sencillos de tu carta. Toca las partes para saber más.',
 elh:'De qué está hecho tu carácter', el:['valor y acción','trabajo y fiabilidad','pensamientos y conversación','sentimientos e intuición'], here:'Aquí entran: ', noneEl:'Aquí está vacío.',
 moh:'Cómo actúas', mo:[['Empiezas','El primer paso sale fácil, terminar cuesta más.'],['Sostienes','No sueltas lo empezado, cambiar de planes cuesta más.'],['Te adaptas','Cambias de rumbo rápido, elegir una sola cosa cuesta más.']],
 hsh:'Adónde va tu energía', hsp:'Cuantos más planetas hay en un área, más sucesos y pensamientos contiene.', hs0:l=>`Sin planetas: ${l}. Es normal: esas áreas son más tranquilas.`,
 skh:'El cielo en el minuto de tu nacimiento', skh0:'El cielo en el día de tu nacimiento', skp:n=>`Así estaban los planetas${n ? ' para quien está en '+n : ''} y mira hacia el `, dirs:['norte','noreste','este','sureste','sur','suroeste','oeste','noroeste'], look:['sur','norte'],
 sk0:'La hora de nacimiento no se conoce, así que se muestra el mediodía.', ew:['Este','Oeste'], up:'Sobre el horizonte', down:'Bajo el horizonte', time:'Hora de ese día', play:'Mostrar 24 horas', stop:'Detener', reset:'Volver al nacimiento', noon:'Volver al mediodía',
 where:(n,up,d,a)=>`${n}: ${up ? 'sobre el horizonte' : 'bajo el horizonte'}, dirección: ${d}, ${up ? 'altura' : 'profundidad'} ${a}°.`,
 vis:'Se ve sin telescopio, si no hay nubes.', lit:'Es de día: el Sol brilla.', tele:'Solo se ve con telescopio.', day:'El cielo está demasiado claro, el planeta no se ve.', nearsun:'Está demasiado cerca del Sol para verlo.', low:'Desde este lugar no se ve: lo tapa la Tierra.', skt:'Toca un planeta.',
 bh:'Arma una frase', bp:'Gira los anillos: toca un planeta, un signo y una casa. Se colocan bajo la flecha y forman una frase.', bl:['Qué: planeta','Cómo: signo','Dónde: casa'], most:'sobre todo', mine:'Tomar de mi carta:', yes:'Así es en tu carta.', rnd:'Al azar',
 who:{sun:'Te expresas',moon:'Sientes',mercury:'Piensas y hablas',venus:'Amas',mars:'Actúas',jupiter:'Creces',saturn:'Maduras',uranus:'Cambias las reglas',neptune:'Sueñas',pluto:'Atraviesas lo difícil'},
 how:['rápido y con valor','con calma y a fondo','con ligereza y curiosidad','con cuidado y profundidad','con brillo y generosidad','con atención y precisión','con suavidad, pensando en los demás','con fuerza y hasta el final','a lo grande, con fe en lo mejor','con reserva y constancia','con libertad y a tu manera','con finura, por intuición'],
 wh:['en el primer encuentro con la gente','donde hay dinero y cosas','en las conversaciones y el estudio','en casa, entre los tuyos','en el amor y la creatividad','en el trabajo de cada día','junto a tu pareja','donde hacen falta cercanía y confianza','en el camino y lejos de casa','en la carrera, a la vista de todos','entre amistades','a solas'],
 why:'¿Por qué?', concl:'La conclusión: ', wp:'La rueda ilumina de dónde sale.', conf:n=>n>2?`Varios puntos de la carta lo confirman: ${n}. En astrología es una señal fuerte.`:n===2?'Dos puntos de la carta lo confirman.':'Un punto de la carta lo confirma. Mira si va contigo.', link:'Estos puntos están unidos', raw:'Para quien sabe: ', honest:'Las posiciones de los planetas se calculan con la astronomía. Sus significados son tradición, no ciencia.'};
EXP.es = {open:'Guardar la lectura', h:'Guardar la lectura', p:'Elige qué entra en el archivo.', parts:{chart:'Carta y posiciones de los planetas', me:'Retrato y fecha de nacimiento', mate:'Quién va contigo', more:'Otros temas de la lectura', solar:'Revolución solar del año'}, pdf:'Guardar PDF', copy:'Copiar el texto', work:'Preparo el archivo…', done:'El archivo está listo.', copied:'El texto está copiado. Pégalo en tus notas o en un mensaje.', manual:'La copia automática no funcionó. Selecciona el texto de abajo y cópialo.', nopdf:'Claude no permite guardar archivos aquí. Puedes copiar el texto.', wait:'Compruebo si se puede guardar el archivo…', declined:'Se canceló el guardado.', busy:'Ya hay una ventana de guardado abierta. Espera un poco e inténtalo de nuevo.', bad:c=>`El archivo no salió. Inténtalo de nuevo o copia el texto. Código: ${c}`, lib:'La parte del PDF no se cargó. Revisa internet o copia el texto.', none:'Marca al menos una sección.', close:'Cerrar', planets:'Posiciones de los planetas', asp:'Vínculos principales', priv:'El archivo contiene el nombre y la fecha de nacimiento. Envíalo solo a gente de confianza.'};
CHAT.es = {open:'Pregunta a la Luna',h:'Chat con la Luna',you:'Tú',ph:'Escribe tu pregunta',send:'Enviar',again:'Intentar de nuevo',clear:'Vaciar el chat',clear2:'¿Vaciarlo de verdad?',close:'Cerrar el chat',about:'Preguntar esto a la Luna',aboutq:x=>`Cuéntame más: ${x}. ¿Qué significa para mí en concreto?`,
 hi:'Veo tu carta entera. Pregunta sobre ti, el amor, el trabajo, las cartas o cómo usar la app.',hi0:'Puedo contarte cómo funciona todo. Para que las respuestas hablen de ti, primero escribe tu fecha de nacimiento en la pestaña «Carta».',
 wait:['Miro tu Luna','Reviso las casas','Busco vínculos entre planetas','Comparo con los tránsitos','Reúno la respuesta'],wait0:['Pienso en la pregunta','Reúno la respuesta'],slow:'Si Claude pide permiso, acéptalo.',
 q:{chart:'¿Qué es lo más raro de mi carta?|¿Cómo me ve la gente al conocerme?|¿Por dónde empiezo a leer la carta?',reading:'¿Cuál es mi principal conflicto interior?|¿Qué talento mío está subestimado?|¿Qué no noto de mí?',career:'¿Qué trabajo me daría dinero y sentido?|¿Me va mejor por mi cuenta o en equipo?|¿Qué me impide ganar más?',pair:'¿Por qué en el amor se repite el mismo guion?|¿Qué tipo de persona va conmigo?|¿Cómo me reconcilio más fácil tras una pelea?',karma:'¿Qué lección se me repite más?|¿Cómo dejo de vivir según una vieja costumbre?|¿Qué sé hacer ya desde que nací?',map:'¿Qué ciudad me va para trabajar?|¿Dónde descanso mejor?|¿Qué significan las líneas del mapa?',tarot:'¿Qué me dicen estas cartas?|¿Cómo se hace una buena pregunta a las cartas?|¿Qué carta está más cerca de mi carta natal?',time:'¿En qué me puedo apoyar los próximos tres meses?|¿Qué período es ahora el más importante?|¿Cuándo es mejor empezar algo nuevo?',basics:'Explícame el Ascendente de forma sencilla|¿En qué se diferencia una casa de un signo?|¿Qué es un planeta retrógrado?',today:TODAY.es.q,solar:SOLAR.es.q},
 q0:'¿Qué sabe hacer esta app?|¿Qué hago si no sé la hora de nacimiento?|¿Qué es una carta natal?',
 hist:'Historial', histh:'Preguntas anteriores', back:'Volver al chat', find:'Buscar una pregunta', none:'Aquí aparecerán tus preguntas y las respuestas de la Luna.', nofind:'Todavía no hay una pregunta así.', anew:'Preguntar de nuevo', del:'Borrar', wipe:'Borrar todo el historial', wipe2:'¿Borrarlo todo de verdad?', was:d=>`Esta pregunta ya se hizo${d ? ' el '+d : ''}. Aquí está aquella respuesta.`};
LIFE.es = {h:'Línea de la vida', p:'Es el camino desde el nacimiento hasta los 90 años. Los círculos son grandes períodos, cada uno con su sentido. Las fechas están calculadas para tu carta. Toca un círculo.', here:'Estás aquí', prev:'Antes', next:'Después', now:'Ocurre ahora', past:'Ya pasó', in:n=>n < 1 ? 'Muy pronto' : `Dentro de unos ${n} ${n===1?'año':'años'}`.replace('unos 1 año','un año, más o menos'), age:(a,b)=>a===b?`Edad: ${a}`:`Edad: ${a}–${b}`, about:d=>`hacia ${d}`, range:(a,b)=>`${a} – ${b}`, tip:'Qué ayuda', back:'Recuerda', backp:'¿Qué cambiaba entonces en tu vida? Así puedes ver si esta línea va contigo.', area:h=>`En tu carta toca sobre todo esta área: ${h}.`, end:'El camino está dibujado hasta los 90 años para todos. No dice cuánto vivirá una persona ni promete sucesos.', ai:'Leer mi línea de la vida', nxt:'Próxima parada: ', none:'En este camino ya no hay más paradas.',
 t:{jup:['Una ola de suerte','Más o menos cada doce años se abre un nuevo círculo: más oportunidades, gente y ganas de crecer.','Di que sí a lo nuevo, aprende, pide lo que quieres.'],
 sat1:['La prueba de la autonomía','Hay ganas de discutir las reglas y entender dónde terminan los padres y dónde empiezas tú.','Límites claros y respeto por la opinión propia.'],
 ura1:['El primer salto a la libertad','Quieres vivir a tu manera: mudarte, cambiar de estudios, de trabajo o de círculo.','Prueba lo nuevo, pero guarda un plan de reserva.'],
 sat2:['Crecer de verdad','El período más conocido: la vida comprueba en qué se apoya todo. Lo que no elegiste de verdad empieza a estorbar. Lo que elegiste con honestidad se vuelve más firme.','Decide de qué respondes y qué es hora de soltar.'],
 nep:['Tiempo de dudas y sueños','Las viejas metas se apagan, quieres sentido, y las respuestas no llegan enseguida.','No corras hacia decisiones bruscas. Haz sitio a la creatividad y al descanso.'],
 plu:['Un cambio profundo','Se va lo que hace tiempo caducó: papeles, miedos, la costumbre de controlarlo todo.','No te aferres al pasado y pide ayuda cuando pese.'],
 ura2:['A mitad del camino: quiero otra cosa','Lo que la gente llama crisis de la mediana edad. Despierta todo lo que se dejó para después.','Cambia una cosa a la vez. Recupera lo que querías hace tiempo.'],
 sat3:['Un balance honesto','Se ve qué se construyó y a qué precio. El trabajo y las relaciones piden una conversación sincera.','Quítate lo que sobra y corrige el rumbo.'],
 chi:['Una vieja herida se vuelve experiencia','Vuelven temas que dolían desde la juventud, pero ahora hay fuerza para entenderlos.','Habla de lo que callas hace tiempo. Tu experiencia puede ayudar a otros.'],
 sat4:['Crecer por segunda vez','El papel cambia: menos que demostrar, más elegir lo esencial.','Decide a qué darás tu tiempo y qué pasarás a otros.'],
 ura3:['Una nueva libertad','Otra vez hay ganas de renovarse, ya sin mirar las expectativas ajenas.','Empieza aquello para lo que antes no había tiempo.'],
 sat5:['El tiempo de la sabiduría','Importan más la calma, los seres queridos y cuidar las fuerzas.','Mantén una rutina sencilla y a la gente que da calor.'],
 ura4:['El círculo completo','Un punto raro: el planeta de la libertad recorrió todo el cielo y volvió a su lugar.','Mira atrás tu camino y cuenta tu historia.'],
 sat6:['El tercer círculo','La vida se reúne en un cuadro completo.','Anota lo que importa y compártelo.']}};
FAME.es = {h:'Cuándo llega el reconocimiento', p:'En astrología los tiempos se calculan de varias formas, y cada una puede señalar un año distinto. Por eso en un sitio te dicen «a los 23» y en otro «el año que viene». Aquí están todas las formas una al lado de la otra.',
 now:'Ahora', was:'Ya pasó', soon:'Por delante', age:n=>`${n} ${n===1?'año':'años'}`,
 best:(l,n)=>`La edad que más destaca: ${l}. Formas de cálculo que coinciden: ${n}.`, flat:'Ningún año destaca según varias formas a la vez. Es más probable que el reconocimiento llegue poco a poco.', notime:'Sin la hora de nacimiento solo se ve una parte de las señales. Añade la hora y la lista será más completa.',
 s:{ten:['Año de carrera y de tu nombre','El tema del año: el trabajo, la reputación y cómo te ve la gente. Buen momento para mostrar lo que sabes hacer.','Cálculo por edad: cada cumpleaños abre un tema nuevo, el círculo dura 12 años.'],
  ret:['Un nuevo círculo de suerte','Más oportunidades, gente útil y valor para pedir más.','Júpiter vuelve a donde estaba el día del nacimiento, más o menos cada 12 años.'],
  mc:['Se fijan en ti','Es más fácil recibir una propuesta, un ascenso, un elogio o un público.','Júpiter pasa por el punto más alto de tu carta, unido a la carrera.'],
  sun:['Confianza en ti','Resulta más fácil hacerte oír y creer que lo lograrás.','Júpiter pasa por el lugar donde estaba tu Sol.'],
  sat:['Un resultado merecido','Reconocimiento por un largo trabajo, junto con más responsabilidad.','Saturno pasa por el punto más alto de tu carta, más o menos cada 29 años.']},
 fromh:'De dónde sale todo esto', from:['Las posiciones de los planetas están calculadas con fórmulas astronómicas para tu fecha, hora y ciudad. Esa es la parte exacta.','El sentido («carrera», «suerte», «reconocimiento») viene de la tradición astrológica. No hay pruebas científicas de que esos plazos se cumplan.','Si la hora de nacimiento cambia aunque sea una hora, el punto más alto de la carta se mueve y parte de los plazos cambia.','Por eso mira los años como una pista de cuándo actuar con más valor. El reconocimiento viene de lo que haces y puede llegar cualquier año.']};
WHOLE.es = {h:'El cuadro completo', p:'Aquí está toda tu carta: dónde estaba cada planeta y qué significa para ti. Toca una línea para leer más.', in:'Si lo juntamos todo', main:'Lo que más tienes: ', act:'Cómo actúas: ', zone:'Adónde va más energía: ', less:'Qué falta: ', link:'El vínculo más exacto: ',
 gift:'El lado fuerte', cost:'El lado difícil', house:'Dónde se nota', back:'El día del nacimiento el planeta iba hacia atrás. Su fuerza se dirige más hacia dentro, por eso se muestra más tarde o sin que los demás lo noten.', nohouse:'Sin la hora de nacimiento no se pueden saber las casas, así que aquí solo están los signos. Añade la hora y las líneas serán más completas.',
 small:{asc:'La primera impresión que das', mc:'El trabajo por el que te conocen', node:'La dirección en la que creces', chiron:'El punto sensible del que crece un don', lilith:'Deseos difíciles de decir en voz alta'}};
GEOTXT.es = {nav:'Ciudades',h:'Tus ciudades',p:'Esto es astrocartografía. Las líneas muestran dónde en la Tierra, en el minuto en que naciste, los planetas salían, se ponían o estaban en su punto más alto o más bajo. Cuanto más cerca está una ciudad de la línea, más fuerte suena allí ese tema.',notime:'Para este mapa hace falta la hora exacta de nacimiento. Un error de una hora mueve las líneas 15 grados, más de mil kilómetros. Averigua la hora y añádela a los datos.',
 theme:{luck:'Suerte',love:'Amor',work:'Carrera',home:'Hogar y calma',hard:'Dónde cuesta más',all:'Todas las líneas'},lead:{luck:'Dónde podrías tener más suerte',love:'Dónde el amor es más fácil',work:'Dónde se fijarán en ti',home:'Dónde el alma está en calma',hard:'Dónde habrá más pruebas'},
 load:'Busco tus ciudades…',fail:'La lista de ciudades no se cargó. Revisa internet y abre la sección otra vez.',none:'Cerca de estas líneas no hay ciudades grandes: pasan por el océano o por lugares poco poblados.',km:n=>`a ${n} km de la línea`,check:'Comprueba cualquier ciudad',checkp:'Por ejemplo donde vives o adonde quieres ir.',ph:'Nombre de la ciudad',far:n=>`La línea más cercana está a ${n} km. La ciudad es neutral: no refuerza ningún planeta, y eso suele venir bien para una vida tranquila.`,rel:(a,m)=>`Si vives aquí, el Ascendente estará ${a} y el MC ${m}.`,near:'Pasan cerca',born:'Lugar de nacimiento',strong:'muy fuerte',mid:'se nota',weak:'débil',tap:'Toca una línea o una ciudad. Puedes ampliar y mover el mapa.',zoom:'Ampliar',unzoom:'Reducir',ai:'Leer mis ciudades',legend:'Línea continua: MC e IC. Línea de puntos: Ascendente y Descendente.',
 note:'Es una tradición, no un pronóstico: no hay pruebas de que las líneas influyan en la vida. Para mudarse importan más el trabajo, los documentos, el idioma, la seguridad y la gente. El mapa sirve como idea de adónde viajar y qué notar allí.',ang:{asc:'Ascendente',dsc:'Descendente',mc:'MC',ic:'IC'},
 txt:geoMap(`
sun|Se fijan en ti, es más fácil mostrar quién eres y empezar algo nuevo.|Aparecen personas brillantes, y a través de ellas te descubres.|Un lugar donde se ve tu talento. Bueno para el nombre y la carrera.|Sensación de raíces: aquí es fácil decir «estoy en casa».
moon|Los sentimientos están a flor de piel, la gente confía pronto en ti.|Te atraen personas que cuidan, las relaciones pronto se vuelven familia.|El público te quiere, va bien el trabajo con gente.|El lugar más hogareño: calma, memoria, familia.
mercury|La cabeza trabaja rápido, es fácil conocer gente y aprender.|Conversaciones interesantes, compañía para el trabajo y el estudio.|Carrera a través de la palabra, los textos, las ventas y los contactos.|Una casa con muchos libros, charlas y visitas.
venus|Gustas y te gustas. Belleza, ligereza, atención.|La línea más romántica: aquí es más fácil encontrar el amor.|Éxito a través del gusto, el encanto y la belleza.|Una casa bonita y acogedora, armonía con los tuyos.
mars|Mucha energía y valor, pero también más discusiones.|La pasión y las peleas van a la par, la gente te pone a prueba.|Empuje en la carrera y competencia. Bueno para los negocios y el deporte.|En casa cuesta relajarse, la energía necesita salida.
jupiter|Optimismo, ayuda de la gente y puertas nuevas.|Parejas generosas, contactos útiles, buenas alianzas.|Crecimiento, reconocimiento y gente que ayuda a subir.|Amplitud y calma, la vida se va arreglando poco a poco.
saturn|Seriedad y soledad, pero crece tu firmeza.|Relaciones puestas a prueba o sostenidas por el deber.|Trabajo largo y autoridad de verdad, sin victorias rápidas.|Puede haber frío y peso en el alma. Bueno para un trabajo concentrado.
uranus|Quieres cambiarlo todo: libertad, sorpresa, una imagen nueva.|Encuentros repentinos y despedidas igual de repentinas.|Trabajo insólito y giros bruscos en la carrera.|Cuesta asentarse, mudanzas frecuentes.
neptune|Inspiración y sueños, pero es fácil perderte.|Romance e ilusiones: comprueba a quién tienes delante.|Creatividad e imagen, pero metas borrosas.|Un lugar para el descanso, el mar y el silencio. En lo práctico hay niebla.
pluto|Un cambio profundo en ti, vivencias fuertes.|Relaciones que transforman, a veces con lucha por el poder.|Influencia y apuestas altas.|Suben viejos temas familiares. Profundo, pero no fácil.`)};
PACKS.es.U.nav.map = GEOTXT.es.nav;
GEOX.es = {reg:{eu:'Europa y el Mediterráneo', as:'Asia', am:'América', af:'África', oc:'Australia y Oceanía', all:'Todo el mundo'}, regL:'Dónde buscar', p:'Aquí solo hay ciudades a las que la gente suele mudarse o viajar. Elige una parte del mundo.', none:'En esta parte del mundo las líneas de este tipo están lejos de las ciudades. Estos son los mejores lugares de todo el mundo.', bad:'Cerca también pasa una línea difícil: ',
 ctry:'Comprueba un país', ctryp:'Por ejemplo Portugal o Marruecos. Verás qué temas refuerza cada ciudad.', pick:'Elige un país', calm:'No hay líneas fuertes cerca. Un lugar tranquilo y neutral.', good:'Ayuda en: ', hard:'Más difícil',
 whyh:'Por qué en otro sitio salían otras ciudades', why:['Una línea cruza todo el mundo. Un servicio muestra en ella Portugal y otro Tanzania, aunque la línea es la misma.','Cada servicio decide qué cuenta como suerte: solo Júpiter y Venus o también el Sol y la Luna, y hasta qué distancia actúa una línea.','La hora de nacimiento importa mucho. Una diferencia de 4 minutos mueve las líneas unos 100 kilómetros, y una hora las mueve más de mil.','Compara la fecha, la hora y la ciudad de nacimiento allí y aquí. Si son iguales, las líneas deberían casi coincidir, y solo cambiarán los consejos.'],
 honest:'La felicidad en una ciudad la hacen la gente, el trabajo y cómo vives allí. El mapa sugiere dónde mirar, pero no promete.'};
/* словари, которые живут внутри app.js */
LOCAL.es = {
WX:{del:'Eliminar',del2:'¿Eliminar de verdad?',open:'Toca el sol',hint:'Toca un planeta, un signo, una casa o una línea. Puedes girar la rueda con la mano, y el sol del centro pone en marcha la ruleta.',spin:'Girar la ruleta',won:'La ruleta eligió para ti',close:'Cerrar',prev:'Atrás',next:'Adelante',here:'Lo tuyo aquí: ',none:'Aquí no tienes planetas.',cusp:(s,r)=>`La casa empieza ${s}; su regente es ${r}.`,links:'Vínculos',soft:'Vínculo armonioso',hard:'Vínculo tenso',nolinks:'No hay vínculos exactos con la otra carta.'},
ASK:{load:'Conectando con Claude, tarda unos segundos.', off:'Claude no está disponible aquí ahora. Abre el enlace en un navegador normal (Chrome o Safari), inicia sesión en tu cuenta de Claude y recarga la página. Las demás secciones funcionan igual.', code:'Código del error', limit:'Tu cuenta de Claude llegó al límite de mensajes. Inténtalo más tarde, cuando se renueve.', login:'La sesión de Claude caducó. Inicia sesión de nuevo y recarga la página.', no:'En esta cuenta están desactivadas las respuestas de Claude en páginas.', refused:'La Luna no responde a esta pregunta. Prueba a hacerla de otra forma.', cut:'La respuesta era larga y se cortó. Pregunta una cosa a la vez.'},
TAP:'Toca una línea, una estrella o cualquier punto del mapa: se abre la ciudad grande más cercana. Puedes ampliar y mover el mapa.',
CITY_BAD:'No se pudo mostrar esta ciudad. Recarga la página e inténtalo de nuevo.',
/* испанские имена городов: английское имя = испанское */
cities:Object.fromEntries(`Lisbon=Lisboa|Porto=Oporto|Seville=Sevilla|Marrakesh=Marrakech|Tangier=Tánger|Fes=Fez|Tunis=Túnez|Sousse=Susa|Cairo=El Cairo|Alexandria=Alejandría|Paris=París|Nice=Niza|Marseille=Marsella|Bordeaux=Burdeos|Strasbourg=Estrasburgo|Rome=Roma|Milan=Milán|Florence=Florencia|Bologna=Bolonia|Naples=Nápoles|Turin=Turín|Venice=Venecia|Genoa=Génova|Padua=Padua|Valletta=La Valeta|London=Londres|Edinburgh=Edimburgo|Dublin=Dublín|Amsterdam=Ámsterdam|Rotterdam=Róterdam|Brussels=Bruselas|Antwerp=Amberes|Luxembourg=Luxemburgo|Berlin=Berlín|Munich=Múnich|Hamburg=Hamburgo|Cologne=Colonia|Köln=Colonia|Frankfurt am Main=Fráncfort|Zürich=Zúrich|Geneva=Ginebra|Basel=Basilea|Vienna=Viena|Salzburg=Salzburgo|Prague=Praga|Warsaw=Varsovia|Kraków=Cracovia|Wrocław=Breslavia|Ljubljana=Liubliana|Belgrade=Belgrado|Sofia=Sofía|Athens=Atenas|Thessaloníki=Salónica|Bucharest=Bucarest|Timişoara=Timișoara|Braşov=Brașov|Iaşi=Iași|Constanţa=Constanza|Chisinau=Chisináu|Kyiv=Kiev|Lviv=Leópolis|Odesa=Odesa|Vilnius=Vilna|Tallinn=Tallin|Stockholm=Estocolmo|Gothenburg=Gotemburgo|Copenhagen=Copenhague|Istanbul=Estambul|İzmir=Esmirna|Moscow=Moscú|Saint Petersburg=San Petersburgo|Sochi=Sochi|Yekaterinburg=Ekaterimburgo|Yerevan=Ereván|Baku=Bakú|Dubai=Dubái|Muscat=Mascate|Amman=Amán|Almaty=Almatý|Tashkent=Taskent|Samarkand=Samarcanda|Mumbai=Bombay|Bengaluru=Bangalore|Kathmandu=Katmandú|Singapore=Singapur|Jakarta=Yakarta|Beijing=Pekín|Shanghai=Shanghái|Guangzhou=Cantón|Seoul=Seúl|Tokyo=Tokio|Kyoto=Kioto|New York City=Nueva York|New York=Nueva York|New Orleans=Nueva Orleans|Philadelphia=Filadelfia|Montréal=Montreal|Mexico City=Ciudad de México|Havana=La Habana|Panama City=Ciudad de Panamá|Rio de Janeiro=Río de Janeiro|Cape Town=Ciudad del Cabo|Johannesburg=Johannesburgo|Nairobi=Nairobi|Zanzibar=Zanzíbar|Addis Ababa=Adís Abeba|Sydney=Sídney|The Hague=La Haya|Jerusalem=Jerusalén|Hanover=Hannover|Nuremberg=Núremberg|Dresden=Dresde`.split('|').map(x => x.split('=')))};
SECT.es = {nav:'Día o noche', p:'En el minuto en que naciste el Sol estaba en el cielo o ya bajo el horizonte. En la antigüedad la lectura empezaba por esta pregunta: las cartas de día y las de noche tienen ayudas distintas y dificultades distintas. Toca un papel bajo la imagen.',
 d:['Tu fuerza está a la vista','Estás mejor cuando todo es claro y abierto: la meta, las reglas, el resultado. La fuerza llega cuando actúas y se te ve.','Cuando no sepas qué hacer, no te lo guardes: cuéntaselo a alguien, enseña un borrador, empieza.'],
 n:['Tu fuerza está en el silencio','Sientes las cosas mejor de lo que las explicas. La fuerza llega entre los tuyos y donde no hay que demostrar nada.','No decidas lo importante a la carrera ni delante de todos. Quédate un rato a solas con la idea y deja que repose.'], sleep:'No se trata del sueño. Se puede amar la noche con una carta de día y madrugar con una de noche: aquí importa de dónde sacas la fuerza, no a qué hora.',
 day:'La tuya es una carta de día', night:'La tuya es una carta de noche', flip:'¿Y si fuera al revés?', back:'Volver a mi carta', other:'Así sería con un nacimiento en la otra mitad del día.', edge:'El Sol estaba muy cerca del horizonte. Si la hora de nacimiento no es exacta, todo puede ser al revés. Lee las dos versiones y elige aquella en la que te reconozcas.',
 no:'Para saber si la tuya es una carta de día o de noche hace falta la hora de nacimiento. Basta con una aproximada: mañana, día, tarde o noche.', yours:'En tu carta', from:'Es una tradición antigua, de unos dos mil años. Dónde estaba el Sol está calculado con exactitud, y el significado es una interpretación, no un hecho demostrado.',
 c:{light:'Luz principal', help:'Ayuda principal', soft:'Severidad amiga', test:'Maestro difícil'},
 t:{sun:['Te guía el Sol: una meta, tu nombre y un trabajo en el que crees. Cuando hay algo por lo que levantarse, lo demás se ordena por sí mismo.','Una vez por semana haz algo que te dé orgullo y muéstraselo a la gente.'],
  moon:['Te guía la Luna: los sentimientos, los tuyos y la sensación de hogar. Cuando por dentro hay calma, sale casi todo.','Primero sueño, comida y una charla cálida, luego las decisiones. Para ti no es un lujo, es la base.'],
  jupiter:['La ayuda llega por gente con más experiencia, el estudio, el camino y la fe en lo bueno. A menudo la puerta se abre en cuanto lo pides.','Pide de frente y acepta aprender. Tu suerte ama las preguntas valientes.'],
  venus:['La ayuda llega por el amor, la amistad, la belleza y el arte de llegar a acuerdos. La gente hace más por ti cuando está a gusto a tu lado.','Cuida las relaciones y rodéate de cosas bonitas. Una petición amable te da más que una discusión.'],
  saturn:['La disciplina trabaja a tu favor. Las reglas, los plazos y la paciencia al principio aburren, y luego dan un resultado sólido.','Ponte una sola regla sencilla y cúmplela un mes. A ti te cuesta menos que a muchos.'],
  mars:['El valor y la rabia trabajan a tu favor. Despiertan a tiempo, te protegen y te ayudan a terminar lo que empiezas.','Cuando te enfades, pregúntate qué quieres proteger y da un paso concreto.'],
  marsT:['Lo más difícil son la rabia, las prisas y las discusiones. Aquí es fácil quemarse, pero con el tiempo aparece un valor de verdad.','Haz una pausa antes de una respuesta dura y deja que el cuerpo se mueva. Primero exhala, luego habla.'],
  saturnT:['Lo más difícil son la soledad, la culpa y la idea «no me esfuerzo lo suficiente». Con el tiempo de ahí crece un gran apoyo interior.','No cargues con todo sin ayuda. Di tu miedo en voz alta a alguien cercano: enseguida se hace más pequeño.']}};
MIGHT.es = {nav:'Tu planeta más fuerte', p:'Cada planeta de la carta tiene su propia fuerza: uno habla alto, a otro casi no se le oye. Cuanto más alta es la columna, más fácil te sale lo suyo. Toca cualquier planeta.',
 best:'El más fuerte', quiet:'El más callado', rank:(n,a)=>`Puesto ${n} de ${a}`, how:'Cómo se nota', use:'Cómo aprovecharlo', low:'Cuando calla', help:'Qué lo despierta', why:'Por qué', none:'Nada lo refuerza ni lo estorba: el planeta trabaja de forma pareja.',
 notime:'Sin la hora de nacimiento solo se cuenta una parte de las señales. Añade la hora y los puestos pueden cambiar.', from:'Los puntos por signos vienen de una antigua tabla medieval. Para el lugar en la carta, el momento del día y el movimiento hacia atrás, los pesos están puestos en la app con las mismas reglas: en los libros no hay números únicos. Urano, Neptuno y Plutón no entran aquí: la vieja tabla se hizo antes de que se descubrieran. Un planeta callado no es malo, solo necesita más atención.',
 w:{dom:'está en su propio signo, como en casa', exa:'está en un signo de honor', tri:'está en su elemento', det:'está en un signo ajeno', fal:'está en el signo donde más le cuesta', ang:'ocupa el lugar más visible de la carta', good:'ocupa un buen lugar de la carta', dim:'está en una parte tranquila de la carta', hid:'está en la parte más oculta de la carta', sect:'trabaja en su momento del día', ret:'el día del nacimiento iba hacia atrás', sun:'está demasiado cerca del Sol, cuya luz lo tapa'},
 pl:{sun:['El don de brillar','Se fijan en ti y sabes lo que quieres. A tu lado los demás ganan seguridad.','Toma un papel en el que se vea tu nombre. Di «esto lo hice yo» sin vergüenza.','Cuesta entender qué quieres tú, y es fácil quedarse en la sombra.','Cada día una decisión solo para ti y una cosa por la que merezcas un elogio.'],
  moon:['El don de sentir','Captas pronto el ánimo de la gente y creas sensación de hogar. Acuden a ti por calor.','Confía en el primer sentimiento y elige gente con la que haya calma.','Los sentimientos llegan tarde o te cubren sin avisar.','Sueño, agua, comida caliente y la pregunta «¿qué siento ahora?» al menos una vez al día.'],
  mercury:['El don de pensar y hablar','Captas al vuelo, encuentras palabras y unes a la gente con las ideas.','Escribe, explica, negocia. Tu palabra abre puertas, y puedes cobrar por ella.','Los pensamientos se enredan y las palabras justas llegan después de la charla.','Anota los pensamientos y prepara tres frases antes de una reunión importante.'],
  venus:['El don de gustar y valorar','Atraes a la gente, sientes la belleza y sabes agradar.','Une el gusto y el trabajo, pide con suavidad, rodéate de cosas bonitas.','Cuesta creer que te quieren porque sí, y cuesta darte alegrías.','Un pequeño placer al día sin motivo y un simple «gracias» ante un elogio.'],
  mars:['El don de actuar','Empiezas rápido, defiendes lo tuyo y no temes lo difícil.','Toma asuntos con meta y plazo claros, dale movimiento al cuerpo.','La rabia se acumula en silencio, y empezar a veces es lo más duro.','Pasos cortos de diez minutos, deporte y un honesto «esto no me gusta».'],
  jupiter:['El don de ver en grande','Crees en lo bueno y la gente te sigue. Las oportunidades parecen llegar solas.','Estudia, viaja, pide más. Promete un poco menos de lo que quisieras.','Parece que la suerte es de otros, y soñar da apuro.','Fíjate cada día en un golpe de suerte y di «sí» a algo nuevo una vez al mes.'],
  saturn:['El don de cumplir la palabra','Se puede contar contigo. Sabes esperar y llegar a un resultado sólido.','Construye lo que está pensado para años. El tiempo trabaja a tu favor.','Los plazos pesan, el orden se sostiene mal o, al contrario, se vuelve castigo.','Una regla sencilla, un plazo y el descanso escrito en el calendario.']}};
LONG.es = {h:'Los capítulos de tu vida', p:'Aquí no se ven años sueltos, sino grandes tramos. Cada bloque es un capítulo que dura muchos años. Cuanto más alto es, más se ven en él tu trabajo y tu nombre. Toca un bloque.',
 here:'Ahora estás aquí', ages:(a,b)=>`Edad ${a}–${b}`, till:a=>`Desde los ${a} años`, theme:h=>`El área principal de este capítulo: ${h}.`,
 lv:{top:['Cumbre','En estos años se te ve mejor que nunca. Los grandes pasos, el reconocimiento y las decisiones importantes se juntan más a menudo aquí.','Sal a la luz: muestra tu trabajo, pide un papel mayor, di que sí a lo audaz.'], mid:['Subida','El trabajo crece, pero sin grandes ruidos. Aquí aparecen la gente adecuada y los giros importantes.','Refuerza lo que funciona y no temas cambiar de dirección si se te queda estrecha.'], calm:['Preparación','Es tiempo de aprender, probar y reunir fuerzas. Desde fuera se ve poco, y por dentro se forma la base.','No te compares con quien ahora está en la cumbre. Aprende, reúne experiencia, encuentra a tu gente.']},
 next:'Tramos fuertes dentro de los capítulos', nextp:'Cada capítulo se divide en partes más cortas. Estas son las más cercanas en las que tu trabajo y tu nombre pasan al frente:', no:'En los próximos quince años no hay tramos así, el crecimiento es parejo.', turn:d=>`Giro: ${d}. Aquí el camino suele cambiar de dirección, y es normal.`,
 s:['Tramo fuerte del capítulo','Un período largo en el que el trabajo y el nombre pasan al frente. Bueno para empezar algo grande.','Cálculo por capítulos de la vida, un antiguo método griego.'],
 edge:'El cálculo está cerca de un límite: si la hora de nacimiento falla aunque sea unos minutos, los capítulos pueden ser otros.', from:'Este método tiene unos mil novecientos años y lo describió Vetio Valente. Es sensible a la hora de nacimiento: una hora de error puede mover todos los capítulos. Ponlo a prueba con el pasado: si las cumbres coincidieron con tus años importantes, el cálculo va contigo. No hay pruebas de que sea exacto.', notime:'Para los capítulos de la vida hace falta la hora exacta de nacimiento.'};
}
