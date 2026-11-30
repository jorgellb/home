import type { DronLocal } from './tipos';

export const DRON_5: Record<string, DronLocal> = {
  'felix': {
    subtitulo: 'Un balcón de la Sierra de Gádor con el plástico del Poniente y el mar debajo',
    description: 'Grabación con dron en Félix: vídeo aéreo desde la Sierra de Gádor hasta el mar, con piloto, gestión de permisos y propuesta cerrada por escrito.',
    entradilla: 'Desde el aire se entiende por qué la gente sube a Félix: a 815 metros, las casas blancas se agarran a la caliza gris y, ladera abajo, la cuadrícula de invernaderos termina en la línea azul de Roquetas. Montaña seca arriba, plástico brillante en medio y agua al fondo, todo en un encuadre.',
    planos: [
      { t: 'Salto al Poniente', d: 'La cámara arranca pegada a los tejados, cruza el último muro del casco y, al pasar el borde, se encuentra de golpe con los invernaderos y el Mediterráneo.' },
      { t: 'Órbita a la ladera', d: 'Giro amplio alrededor del caserío a media altura, para que el fondo cambie de roca pelada a llanura cultivada y se note cuánto cuelga el pueblo.' },
      { t: 'Cenital de bancales', d: 'Vertical sobre las paratas de piedra que bajan en escalones, subiendo despacio hasta que los muros se convierten en un dibujo de curvas de nivel.' },
    ],
    negocios: [
      { t: 'Alojamientos de sierra', d: 'Casas rurales que venden silencio y horizonte: un vídeo que salga de la terraza y acabe en la costa explica la ubicación sin una línea de texto.', icono: 'casa' },
      { t: 'Firmas agrícolas del llano', d: 'Comercializadoras y semilleros que quieren mostrar su finca dentro del conjunto del campo pueden buscar aquí la toma general que abajo resulta imposible.', icono: 'hoja' },
      { t: 'Parcelas y casas con vistas', d: 'Quien vende o reforma una vivienda con panorámica necesita enseñar altura, accesos y orientación; la foto aérea oblicua resuelve las tres dudas del comprador.', icono: 'edificio' },
    ],
    vuelo: 'El borde de la sierra acelera el aire: con poniente fuerte o levante sostenido, la corriente remonta la ladera y zarandea cualquier aparato, así que miramos la previsión por franjas horarias. Cada punto se consulta en ENAIRE y se solicita o comunica lo que corresponda antes de despegar. Vigilamos tendidos en las curvas de subida, rapaces que aprovechan las térmicas y el reflejo del plástico, que quema las altas luces.',
    luz: 'La fachada mira al sur y recibe sol casi toda la jornada; preferimos la última hora, cuando la claridad rasante entra por el lado de Dalías y los plásticos dejan de deslumbrar.',
    presupuesto: 'Aquí pesa la calima. Si la toma debe llegar limpia hasta la costa, conviene reservar más de una fecha y esperar un día de aire seco. También cuenta si rodamos solo el casco o bajamos a la falda y a Vícar, porque son dos despegues separados, y cuántas versiones de montaje pides.',
    preguntas: [
      { q: '¿Se distinguirá el mar en un vídeo aéreo grabado en Félix?', a: 'Con atmósfera limpia, sí: el pueblo queda por encima de los ochocientos metros y la pendiente cae sin obstáculos hacia el sur. Con bruma, la costa se pierde. Por eso proponemos fecha según visibilidad, además de mirar lluvia y viento.' },
      { q: '¿Un piloto de drones puede cubrir Félix y Vícar en un solo encargo?', a: 'Es una combinación lógica, porque Vícar queda cuatro kilómetros al sur y comparte paisaje. Cada localización se estudia por separado en el mapa aéreo y puede tener condiciones distintas; la propuesta detalla qué se graba en cada una y en qué orden.' },
    ],
  },

  'enix': {
    subtitulo: 'Carreteras de montaña, pinos y ciclistas a la espalda de la costa del Poniente',
    description: 'Grabación con dron en Enix para rutas ciclistas, trail y turismo de sierra: seguimientos, fotografía aérea y montaje vertical en Sierra de Gádor.',
    entradilla: 'A Enix se llega por curvas que ganan altura entre lomas claras, manchas de pino y almendros dispersos, hasta un casco pequeño a 723 metros. Grabado en movimiento, el trayecto cuenta más que el destino, y a la vuelta aparece el Mediterráneo al sur, detrás de la última loma.',
    planos: [
      { t: 'Seguimiento en curvas', d: 'Vuelo lateral y adelantado respecto al ciclista, dejando que las horquillas entren y salgan de cuadro y que el desnivel se mida contra el valle.' },
      { t: 'Ascenso en el pinar', d: 'Empieza entre troncos, sube en vertical por un claro y sale sobre las copas justo cuando asoman las casas blancas y la cresta calcárea detrás.' },
      { t: 'Revelado hacia el sur', d: 'La cámara mira al suelo de la loma, avanza y levanta el ángulo poco a poco hasta que la costa ocupa el tercio superior del encuadre.' },
    ],
    negocios: [
      { t: 'Guías y clubes ciclistas', d: 'Grupos que organizan salidas desde Aguadulce o Roquetas y quieren una pieza corta con la subida, el perfil y el ambiente para captar inscripciones.', icono: 'equipo' },
      { t: 'Carreras de montaña', d: 'Organizadores de trail que necesitan mapa visual del recorrido, salida desde arriba y planos de los corredores en crestas donde no llega un cámara a pie.', icono: 'estrella' },
      { t: 'Bares y casas rurales', d: 'Negocios que viven del que para a reponer fuerzas: una toma que una carretera, terraza y monte les sirve de presentación en reservas y perfiles sociales.', icono: 'restaurante' },
    ],
    vuelo: 'Un seguimiento exige más preparación que una panorámica. Definimos tramo, puntos donde el observador ve el aparato y zonas donde no conviene pasar, siempre con los participantes avisados y el tráfico fuera de la trayectoria. El emplazamiento se revisa en la cartografía de ENAIRE y se tramita lo que salga de esa consulta. Preocupan las líneas eléctricas que saltan barrancos, las ramas de pino y las rachas que bajan de la cumbre.',
    luz: 'Por la mañana el sol entra desde el lado de Almería y dibuja cada revuelta; a mediodía el asfalto se aplana. En invierno esta vertiente sigue iluminada hasta bien entrada la tarde.',
    presupuesto: 'Grabar una ruta es otra cosa que grabar un sitio. El coste depende de los kilómetros que quieras mostrar, de si los deportistas repiten pasadas, de cuántos despegues hay que hacer para no perder de vista el aparato y de si añades una cámara en tierra. Un evento con dorsales requiere además coordinarse con la organización.',
    preguntas: [
      { q: '¿Puede un dronista seguir a un grupo de ciclistas subiendo a Enix?', a: 'Es viable si el grupo está informado, el tramo se ha estudiado y la consulta del espacio aéreo lo permite. Lo habitual es elegir dos o tres subidas cortas, repetirlas desde distintos ángulos y unirlas en montaje, en lugar de perseguir a alguien durante kilómetros de vía abierta.' },
      { q: '¿Qué datos hacen falta para presupuestar el vídeo aéreo de un trail?', a: 'El trazado en GPX, la hora de salida, los pasos que más te interesan y el uso final: resumen, promoción de la siguiente edición o piezas para patrocinadores. Con eso valoramos accesos, puntos de despegue y personal, y te contestamos con una propuesta detallada.' },
    ],
  },

  'balanegra': {
    subtitulo: 'Orilla abierta al suroeste, plástico hasta casi la arena y montaña cerrando el norte',
    description: 'Grabación con dron en Balanegra: playa, invernaderos y chiringuitos desde el aire. Piloto de drones, edición para redes y derechos de uso incluidos.',
    entradilla: 'En Balanegra el campo llega casi hasta la arena. Desde arriba se ve una franja fina de playa, el pueblo alargado, las techumbres blancas de los invernaderos y, hacia el norte, las primeras rampas camino de Berja. Son cuatro bandas paralelas que a ras de suelo nadie percibe.',
    planos: [
      { t: 'Travelling de orilla', d: 'Avance paralelo a la rompiente en dirección a Balerma, con la espuma a un lado y los plásticos al otro, como si la costa separara dos mares.' },
      { t: 'Ascenso en la arena', d: 'Parte de la textura de la playa a baja altura y sube recto hasta descubrir la trama de calles, balsas y techos que ocupa toda la llanura.' },
      { t: 'Contraluz al oeste', d: 'Con el sol cayendo hacia Adra, un desplazamiento lateral lento recorta sombrillas, barandillas o tejados contra el brillo del agua y cierra la pieza.' },
    ],
    negocios: [
      { t: 'Chiringuitos y restaurantes', d: 'Locales de playa que llenan en temporada: grabados antes de abrir, con mesas montadas y arena despejada, se ven limpios y sin bañistas en plano.', icono: 'restaurante' },
      { t: 'Productores de invernadero', d: 'Explotaciones familiares que necesitan enseñar superficie, balsa, nave de manipulado y accesos a un comprador extranjero que probablemente nunca pisará la finca.', icono: 'hoja' },
      { t: 'Vivienda de costa', d: 'Promotores y particulares que venden a pocos pasos del agua; la toma oblicua mide la distancia a la orilla con más claridad que cualquier croquis.', icono: 'edificio' },
    ],
    vuelo: 'El viento de poniente entra aquí sin freno y marca la agenda más que la lluvia. Revisamos previsión marina, comprobamos el lugar concreto en ENAIRE y pedimos o avisamos de lo necesario antes de montar el equipo. Con bañistas se trabaja a primera hora o fuera de temporada. Tierra adentro, los cables entre fincas y el destello de las cubiertas obligan a elegir bien el recorrido y la orientación de la cámara.',
    luz: 'La costa mira al suroeste, de modo que la tarde es suya: el agua se dora y las fachadas reciben sol frontal. El amanecer, más suave, sirve para rodar sin gente.',
    presupuesto: 'Rodar únicamente la fachada marítima es sencillo; sumar una finca interior añade desplazamiento, permiso del propietario y otra revisión de seguridad. En pleno verano la ventana útil se acorta por la afluencia, y eso puede obligar a dos madrugones. Decide también si quieres fotografía, vídeo o ambas cosas, y en qué idiomas irán los rótulos.',
    preguntas: [
      { q: '¿Cuándo conviene contratar tomas aéreas de la playa de Balanegra?', a: 'Fuera de julio y agosto se trabaja con más calma: hay menos público, el aire suele estar más transparente y los negocios pueden preparar su terraza. Si necesitas ambiente veraniego, se planifica al amanecer, con la orilla casi vacía y sin sobrevolar a nadie.' },
      { q: '¿Una empresa de drones puede grabar invernaderos en plena campaña?', a: 'Puede plantearse con la explotación funcionando, coordinando turnos con el encargado para que el personal sepa dónde se despega. El plástico devuelve mucha luz, así que hacen falta filtros y horas bajas; dentro de la nave se completa con cámara de mano.' },
    ],
  },

  'balerma': {
    subtitulo: 'Un núcleo marinero a cinco metros de altitud, con torre vigía y horizonte plano',
    description: 'Grabación con dron en Balerma (El Ejido): la playa, la torre vigía y el barrio marinero desde el aire, con vídeo 4K, foto y versiones para redes.',
    entradilla: 'Balerma está tan al nivel del mar que a pie apenas se ve la primera línea. Basta ganar un poco de altura para que aparezcan la torre vigía, la curva de la playa y las calles de un núcleo de pescadores rodeado de invernaderos, con El Ejido al noreste.',
    planos: [
      { t: 'Órbita a la torre', d: 'Círculo contenido en torno a la atalaya, con el agua, el caserío y los plásticos pasando por detrás en cada cuarto de vuelta.' },
      { t: 'Llegada desde el mar', d: 'Entrada baja sobre el agua hacia la playa, como quien vuelve de faenar, frenando justo antes de la primera hilera de casas.' },
      { t: 'Retirada en altura', d: 'Arranca con un detalle de la orilla y retrocede subiendo hasta que el pueblo queda como una isla de tejados entre lo azul y lo blanco.' },
    ],
    negocios: [
      { t: 'Cocina de pescado', d: 'Restaurantes y bares marineros que basan su carta en el producto del día: orilla, barra y plato contados en una pieza corta con apertura aérea.', icono: 'ancla' },
      { t: 'Apartamentos de veraneo', d: 'Propietarios que alquilan por semanas y deben demostrar la cercanía a la playa, el aparcamiento y la tranquilidad de la calle con tomas recientes.', icono: 'sol' },
      { t: 'Empresas auxiliares agrícolas', d: 'Talleres, viveros y almacenes de suministro instalados entre el pueblo y la carretera que quieren una vista general de sus naves para web y catálogos.', icono: 'fabrica' },
    ],
    vuelo: 'Todo es llano y abierto: pocas sorpresas de relieve y mucha brisa. El levante levanta arena y salitre que no perdonan a la óptica ni a los motores, por eso evitamos despegar desde la misma orilla. Antes consultamos la ubicación en ENAIRE Drones y gestionamos lo que pida. Respetamos a paseantes, pescadores de caña y gaviotas, y entre calles estrechas buscamos un punto alejado de ventanas y terrazas.',
    luz: 'Sin montes cercanos, el sol aparece y desaparece limpio sobre el horizonte. El alba llega por el lado de Almerimar y modela la torre; el ocaso se va hacia Adra.',
    presupuesto: 'Una sesión centrada en playa y torre se resuelve con poco traslado, ya que todo está a distancia de paseo. El alcance crece si quieres añadir la franja costera hacia Guardias Viejas, si la torre exige consultar con la administración que la cuida o si el restaurante pide además rodaje de cocina y de sala.',
    preguntas: [
      { q: '¿El vídeo con dron en Balerma lleva trámites distintos que en El Ejido?', a: 'Balerma pertenece al municipio de El Ejido, así que la parte municipal se habla con ese ayuntamiento cuando procede. El espacio aéreo, la costa y los bienes históricos van aparte: se miran según el punto exacto y te indicamos qué gestión asume cada cual.' },
      { q: '¿Cómo se hace fotografía aérea de un apartamento sin invadir a los vecinos?', a: 'Se elige un ángulo que muestre fachada, playa y calle sin entrar en patios ni terrazas ajenas, y se dispara cuando hay poco movimiento. Si aun así aparece una persona o una matrícula reconocible, se desenfoca o se descarta la imagen.' },
    ],
  },

  'laujar-de-andarax': {
    subtitulo: 'Del agua que nace bajo Sierra Nevada a las viñas que rodean el casco',
    description: 'Grabación con dron en Láujar de Andarax: bodegas, viñedos y el nacimiento del río desde el aire. Fotografía y vídeo aéreo con propuesta por escrito.',
    entradilla: 'Láujar reúne en poco espacio lo que un vídeo de turismo suele perseguir por separado: el nacimiento del Andarax, un casco con plaza, iglesia grande y fuentes, y viñedos a más de novecientos metros. Al norte cierra Sierra Nevada; al sur, Gádor. El río hace de guion.',
    planos: [
      { t: 'Río abajo', d: 'Seguimiento del agua desde la arboleda del nacimiento hacia las primeras huertas, a ritmo de paseo, entrando y saliendo del verde sin prisas.' },
      { t: 'Vuelta a la iglesia', d: 'Órbita cerrada al volumen de ladrillo del templo, con los tejados alrededor y la sierra deslizándose detrás a distinta velocidad que las casas.' },
      { t: 'Hileras de viña', d: 'Cenital alineado con los surcos que avanza, gira noventa grados y se eleva para mostrar las parcelas enteras junto a las últimas calles.' },
    ],
    negocios: [
      { t: 'Bodegas y enoturismo', d: 'Elaboradores que explican su vino por el terreno: altitud, suelo y viña en un minuto de imagen para la web, la feria y el importador.', icono: 'hoja' },
      { t: 'Hoteles y casas rurales', d: 'Alojamientos que pueden enseñar, sin mapas, la distancia real entre la habitación, la plaza, el sendero del río y la montaña nevada.', icono: 'casa' },
      { t: 'Alimentación artesana', d: 'Queserías, embutidos y conservas de la comarca que buscan un origen reconocible en su etiqueta y en los vídeos de la tienda en línea.', icono: 'tienda' },
    ],
    vuelo: 'Parte del término queda dentro del Parque Nacional y Natural Sierra Nevada, y eso condiciona cualquier plano hacia las cumbres: se consulta con el parque y se solicita autorización si la zona la exige, sin dar nada por hecho. El casco y las viñas se revisan aparte en ENAIRE. En la arboleda del nacimiento hay ramas, familias merendando y señal débil; preferimos días laborables y un observador junto al agua.',
    luz: 'El valle corre de oeste a este, así que las primeras y últimas horas peinan las viñas a contrapelo. A mediodía funciona el agua, cuando el sol atraviesa los árboles.',
    presupuesto: 'Lo normal es combinar río, bodega y casco, y cada pieza tiene su hora buena: tres momentos de luz alargan la jornada. Los trámites con el espacio protegido, si hacen falta, adelantan el calendario de preparación. Vendimia, hoja dorada o nieve son encargos distintos; un montaje por estaciones sale de varias visitas.',
    preguntas: [
      { q: '¿Se puede grabar con dron el nacimiento del Andarax?', a: 'Depende del punto y de su encaje en el espacio protegido de Sierra Nevada. Lo primero es situarlo en los mapas oficiales y preguntar al parque. Si la respuesta no acompaña, la secuencia se construye con cámara en tierra y se deja el vuelo para las viñas.' },
      { q: '¿Qué época elegir para un vídeo aéreo de bodega en Láujar?', a: 'Septiembre y octubre traen uva, cuadrillas y luego hojas amarillas; el invierno pone nieve detrás de cepas desnudas; mayo da el verde más vivo. Elige según lo que vendas: visita, añada o marca. Reservar con margen ayuda a acertar con la maduración.' },
    ],
  },

  'fondon': {
    subtitulo: 'Dos sierras enfrentadas, dos núcleos y una vega alargada entre viñas y acequias',
    description: 'Grabación con dron en Fondón y Fuente Victoria: viñas, vega y casas de pueblo entre dos sierras, con dronista, edición y derechos de uso para ti.',
    entradilla: 'El término de Fondón ocupa 92 kilómetros cuadrados y mira a dos montañas: Sierra Nevada por un lado, Gádor por el otro. Entre ambas, la vega del Andarax enlaza el casco principal con Fuente Victoria. Un travelling largo basta para entender que son dos pueblos y una franja verde compartida.',
    planos: [
      { t: 'De pueblo a pueblo', d: 'Travelling sostenido desde los tejados de Fuente Victoria hasta los de su hermano mayor, siguiendo la franja de huertas que cose los dos caseríos.' },
      { t: 'Eje entre sierras', d: 'Ascenso vertical con giro lento de cámara: empieza mirando las laderas de Gádor y termina encuadrando las cumbres que tiene enfrente, al norte.' },
      { t: 'Acequia y bancal', d: 'Pasada baja sobre los bancales regados, con el hilo del agua como guía, hasta topar con los muros de las primeras casas.' },
    ],
    negocios: [
      { t: 'Viticultores de la vega', d: 'Pequeñas bodegas y dueños de viña que necesitan imágenes propias para la botella, la ficha técnica y la visita guiada, sin recurrir a bancos de fotos.', icono: 'hoja' },
      { t: 'Rehabilitación de viviendas', d: 'Constructores y albañiles que documentan cubiertas, fachadas y patios a lo largo de la obra, y lo enseñan a propietarios que viven fuera.', icono: 'casa' },
      { t: 'Asociaciones y turismo local', d: 'Colectivos que promocionan senderos, patrimonio minero o gastronomía y quieren un archivo de tomas aéreas reutilizable durante varias temporadas en folletos, web y redes.', icono: 'globo' },
    ],
    vuelo: 'Hay que separar dos escenarios. Las cotas que entran en el Parque Nacional y Natural Sierra Nevada se tratan con su administración y pueden quedar fuera del plan; la vega y los cascos se cotejan punto a punto con la información de ENAIRE y se comunica lo preceptivo. En las calles vigilamos antenas, cables de fachada y chimeneas; en el campo, los riegos en marcha y el aire que encajona el valle.',
    luz: 'Al tener sierra a norte y a sur, el sol invernal tarda en asomar sobre Gádor. Merece la pena esperar a media mañana o jugar con la franja de sombra retirándose.',
    presupuesto: 'Cuenta cuántos núcleos entran en la pieza: Fondón a secas, o también Fuente Victoria y fincas sueltas. Mover el punto de despegue consume batería y tiempo. Un seguimiento de obra con visitas repetidas se plantea como serie, y un archivo de imágenes para varios socios necesita acordar por escrito quién usa qué y dónde.',
    preguntas: [
      { q: '¿Grabáis Fondón y Fuente Victoria en una misma sesión?', a: 'Se puede organizar así, porque comparten vega y el traslado entre ambos es corto. Conviene fijar qué edificios o parcelas son imprescindibles en cada uno; el resto del recorrido aéreo sirve de enlace y da continuidad al montaje final.' },
      { q: '¿Sirve un operador de drones para seguir la reforma de una casa?', a: 'Es un uso muy práctico: posiciones de cámara idénticas en cada visita para comparar tejado, muros y patio según avanza la obra. El propietario que vive lejos recibe fotos fechadas, y la empresa acaba con un antes y después bien ordenado.' },
    ],
  },

  'padules': {
    subtitulo: 'Un desfiladero del Andarax con pozas, paredes verticales y un caserío en lo alto',
    description: 'Grabación con dron en Padules: las Canales del Andarax, sus pozas y el pueblo desde el aire. Vídeo aéreo para turismo activo, alojamientos y bares.',
    entradilla: 'Padules tiene dos mitades que casi no se ven entre sí: el caserío, tendido en la ladera a 754 metros, y las Canales, la garganta que el Andarax ha abierto debajo. El aire permite unir ambas y dar escala a las paredes sin meter una cámara en el agua.',
    planos: [
      { t: 'Borde de la garganta', d: 'Avance horizontal sobre los bancales que termina cuando el suelo desaparece y la cámara inclina el ángulo hacia el fondo del tajo.' },
      { t: 'Cenital de pozas', d: 'Vertical quieta, casi una fotografía, con el agua verde entre piedra clara; una sola figura caminando por la orilla sirve para medir el tamaño.' },
      { t: 'Del agua al caserío', d: 'Retroceso ascendente con el cauce abajo y la roca llenando medio cuadro, hasta que las casas blancas aparecen por el borde superior.' },
    ],
    negocios: [
      { t: 'Turismo activo y guías', d: 'Empresas de senderismo, baño o actividades de agua que deben mostrar el acceso, la dificultad y el entorno antes de que el cliente reserve.', icono: 'equipo' },
      { t: 'Alojamientos junto al río', d: 'Casas y apartamentos de Padules, Almócita o Canjáyar que compiten en verano por el visitante de las pozas y necesitan enseñar su cercanía.', icono: 'casa' },
      { t: 'Gestión del destino', d: 'Quien ordena las visitas puede usar la toma aérea para señalar aparcamiento, senderos y zonas delicadas, además de promocionar el lugar con mesura.', icono: 'globo' },
    ],
    vuelo: 'Dentro de un tajo el posicionamiento por satélite se degrada y el viento hace remolinos, de modo que se vuela por encima del borde antes que entre paredes. En temporada de baño hay gente abajo y no la sobrevolamos. La parte alta del término está en el Parque Natural Sierra Nevada; el cauce se comprueba aparte en ENAIRE y, si hace falta, con el organismo competente. Cuidado también con aves que crían en la roca.',
    luz: 'Al fondo de las Canales el sol entra pocas horas, alrededor del mediodía, y ahí el agua se enciende. El pueblo, al contrario, agradece la mañana temprana, con sol de levante.',
    presupuesto: 'Dos decorados, dos horas opuestas: la garganta pide mediodía y el casco, sol bajo. Esa espera ocupa buena parte del rodaje. Influye además si se graba con o sin bañistas, si hacen falta figurantes para dar escala, el material que haya que bajar a pie y la cantidad de cortes verticales para redes.',
    preguntas: [
      { q: '¿Se pueden grabar las pozas de Padules en verano?', a: 'En esos meses hay bañistas y la prioridad es no pasar por encima. Se estudia una hora temprana, un encuadre alto y lateral o, si no cuadra, se deja para final de primavera, con buen caudal y poca gente. La decisión llega tras consultar el espacio aéreo.' },
      { q: '¿Qué equipo complementa al piloto de drones dentro de la garganta?', a: 'Donde no conviene volar trabaja una cámara estabilizada a pie, con planos a ras de agua que luego se empalman con los aéreos. Así el montaje mantiene el recorrido completo, desde la ladera hasta la poza, sin arriesgar el aparato entre paredes.' },
    ],
  },

  'almocita': {
    subtitulo: 'Doscientos vecinos, calles apretadas y una idea de pueblo que se cuenta desde arriba',
    description: 'Grabación con dron en Almócita: vídeo aéreo para proyectos rurales, energía, cultura y alojamientos de la Alpujarra, en horizontal y en vertical.',
    entradilla: 'Con 208 habitantes y un casco que cabe entero en un encuadre, Almócita es de los sitios donde la escala juega a favor. A un kilómetro tiene Padules y a otro Beires; los tres forman una escalera blanca en la solana que pide distancia para leerse.',
    planos: [
      { t: 'Escalera de pueblos', d: 'Paralaje lento con Padules abajo, este caserío en medio y Beires encima, dejando que la perspectiva los acerque y después los separe.' },
      { t: 'Plaza en un giro', d: 'Rotación cenital sobre el centro del casco, con sombras alargadas de fachadas y árboles como toda señal del paso de la mañana.' },
      { t: 'Del huerto al casco', d: 'Travelling que nace sobre las parcelas de cultivo, remonta un camino y acaba asomándose despacio a las cubiertas de las primeras casas.' },
    ],
    negocios: [
      { t: 'Energía y sostenibilidad', d: 'Instaladores, cooperativas y consultoras que documentan proyectos rurales y necesitan imágenes claras de cubiertas, parcelas y entorno para memorias y convocatorias.', icono: 'hoja' },
      { t: 'Cultura y encuentros', d: 'Organizadores de jornadas, residencias artísticas o conciertos que quieren apertura aérea del lugar y ambiente nocturno resuelto con cámaras de tierra.', icono: 'estrella' },
      { t: 'Casas para quedarse', d: 'Iniciativas de repoblación y propietarios que alquilan por temporadas largas: enseñar plaza, huertos, vecindario y carretera ayuda a decidir una mudanza.', icono: 'casa' },
    ],
    vuelo: 'En un pueblo tan pequeño cualquier zumbido lo oye todo el mundo, así que se avisa antes, se vuela poco rato y se evita la hora de la siesta. Las casas están juntas y hay cables cruzando calles; el despegue se busca a las afueras, en un ensanche. Se verifica la posición en ENAIRE y, para planos hacia arriba, si la zona alta del Parque Natural Sierra Nevada pide trámite propio.',
    luz: 'La pendiente da al mediodía solar y el casco queda despejado por levante: a primera hora las fachadas se encienden de lado y las callejas conservan sombra, un contraste que ayuda.',
    presupuesto: 'Por tamaño, el casco se cubre rápido; lo que cambia la propuesta es lo que lo rodea. Sumar Beires y Padules apenas añade camino y da una pieza comarcal. Un proyecto técnico con fotos repetibles, planos rotulados o entrevistas a vecinos requiere más preparación, y un acto al anochecer necesita equipo de tierra.',
    preguntas: [
      { q: '¿Merece la pena una empresa de drones para un pueblo de doscientos habitantes?', a: 'Precisamente ahí rinde mucho, porque con pocas tomas se cuenta el conjunto. Compartir encargo con Padules y Beires, que están casi al lado, reparte el esfuerzo y permite que cada localidad reciba su propia versión además del vídeo común.' },
      { q: '¿Se puede volar en Almócita durante un acto nocturno?', a: 'Con público en las calles no se plantea pasar por encima, y la noche añade exigencias. Suele funcionar mejor rodar el pueblo al atardecer, desde fuera del casco, y seguir el acto con cámaras en mano. Las dos partes se unen después en edición.' },
    ],
  },

  'beires': {
    subtitulo: 'Terrados de launa y cal a novecientos metros, con Sierra Nevada por techo',
    description: 'Grabación con dron en Beires: arquitectura alpujarreña, bancales y Sierra Nevada en vídeo y fotografía aérea, con respeto por vecinos y azoteas.',
    entradilla: 'En Beires lo interesante está en las cubiertas. Los terrados planos, las chimeneas y los recovecos entre casas, que a pie de calle no se ven, forman un puzle gris y blanco de unas pocas manzanas. Con 140 vecinos y 909 metros de altitud, detrás queda ladera y nada más.',
    planos: [
      { t: 'Puzle de terrados', d: 'Cenital muy lento que recorre cubierta a cubierta, deteniéndose en chimeneas y quiebros, hasta salir por arriba al primer bancal sin edificar.' },
      { t: 'Subida al barranco', d: 'Ascenso diagonal por el barranco vecino, con el pueblo encogiéndose abajo y la línea de cumbres ganando presencia en lo más alto.' },
      { t: 'Mirada al Andarax', d: 'Desde el límite superior del casco, la cámara gira hacia el sur y descubre Almócita a un kilómetro y el valle escalonado al fondo.' },
    ],
    negocios: [
      { t: 'Arquitectos y restauradores', d: 'Estudios que analizan vivienda popular y necesitan verticales limpias, detalles de cubierta y relación con el terreno antes de proyectar una intervención.', icono: 'documento' },
      { t: 'Casas de alquiler rural', d: 'Anfitriones de pocas habitaciones cuyo reclamo es el pueblo entero: vídeo pausado, sonido ambiente y una terraza situada en su paisaje.', icono: 'casa' },
      { t: 'Documental y fotografía', d: 'Autores, editoriales y talleres que trabajan sobre la Alpujarra y precisan planos de recurso sobrios, con color natural y sin efectos.', icono: 'camara' },
    ],
    vuelo: 'El municipio toca el Parque Nacional y Natural Sierra Nevada, con reglas propias: todo plano hacia la montaña se consulta antes con sus responsables. Sobre el caserío se mira la información de ENAIRE y se pide lo que indique. Volar encima de patios y azoteas es delicado aunque nadie se queje; hablamos con quien vive debajo, guardamos distancia y descartamos cualquier imagen donde se reconozca a alguien. Por la tarde baja aire frío del barranco.',
    luz: 'Para dar volumen a cubiertas planas hace falta sombra larga: la hora posterior al amanecer y la anterior al ocaso. El cielo cubierto, en cambio, respeta los blancos de cal.',
    presupuesto: 'Un encargo de arquitectura se mide por precisión: número de inmuebles, ángulos repetidos, entrega en alta resolución. Uno turístico, por ambiente y duración. En ambos casos suma el tiempo de hablar con los vecinos, la consulta al espacio protegido si se busca la cumbre y la posible nieve, que obliga a guardar fechas.',
    preguntas: [
      { q: '¿Vale la fotografía aérea para estudiar las cubiertas de launa?', a: 'Ayuda a ver grietas, encharcamientos, chimeneas y añadidos que desde la calle quedan ocultos, y sirve como registro previo a una reforma. No sustituye la inspección de un técnico, pero le da un punto de partida ordenado y fechado.' },
      { q: '¿Cómo respeta un dronista la intimidad en un casco tan cerrado como el de Beires?', a: 'Avisando con antelación, eligiendo horas tranquilas y encuadrando el conjunto antes que la casa. Los dueños de los inmuebles protagonistas dan su consentimiento; para el resto se evitan primeros planos de patios y, al editar, se retira lo que identifique a personas.' },
    ],
  },

  'canjayar': {
    subtitulo: 'Valle del Andarax, viñas en la solana y un pueblo de servicios bien situado',
    description: 'Grabación con dron en Canjáyar: bodegas, comercios y fincas del Andarax medio. Operador de drones, vídeo 4K, fotografía aérea y propuesta cerrada.',
    entradilla: 'Canjáyar hace de bisagra: a 618 metros, con la Alpujarra alta subiendo hacia Ohanes y el Andarax bajando camino de Rágol. Sus 1.139 vecinos y su trazado apiñado en torno a la torre de la iglesia dan un buen plano general, y las viñas que lo bordean ponen color.',
    planos: [
      { t: 'Torre y tejados', d: 'Órbita a media distancia con la torre parroquial fija en el centro y el resto de las casas rotando alrededor como un reloj.' },
      { t: 'Cauce arriba', d: 'Travelling frontal sobre el lecho del Andarax, en ocasiones seco, que levanta la mirada al llegar a la altura de las viñas.' },
      { t: 'Ohanes al fondo', d: 'Revelado por elevación: primero tejados, luego bancales y, unos trescientos metros más arriba, la mancha blanca del pueblo vecino en la ladera.' },
    ],
    negocios: [
      { t: 'Vino y visitas', d: 'Elaboradores que reciben público y quieren mostrar viña, sala y mesa en un recorrido sin cortes aparentes para su ficha de reserva.', icono: 'hoja' },
      { t: 'Comercios y servicios', d: 'Negocios que atienden a los pueblos de alrededor y desean explicar dónde están, cómo se llega y en qué zona trabajan.', icono: 'tienda' },
      { t: 'Fincas y cortijos', d: 'Propietarios e intermediarios que venden tierra de cultivo: contorno aproximado, caminos, agua y pendiente se comprenden en una sola imagen oblicua.', icono: 'maletin' },
    ],
    vuelo: 'El fondo del valle es cómodo para despegar, pero el aire se encauza entre laderas y cambia de sentido a media tarde. Los tendidos que cruzan el río son el obstáculo principal y se localizan a pie. Comprobamos en ENAIRE la parcela concreta y hacemos la gestión correspondiente; si el plano sube hacia la zona alta, entra en juego el Parque Natural Sierra Nevada. En viñas en labor se coordina con quien trabaja.',
    luz: 'Con la ladera abierta a mediodía y el río de oeste a este, las mañanas de otoño son agradecidas: el sol entra valle arriba y atraviesa las hojas de las parras.',
    presupuesto: 'Hay encargos de una hora de vuelo y otros de jornada completa. Marca la diferencia mezclar bodega, tienda y finca en una sola visita, la distancia hasta las parcelas, grabar interiores con equipo adicional y la necesidad de linderos dibujados en posproducción. Varios negocios del pueblo pueden agruparse y recibir cada uno su material.',
    preguntas: [
      { q: '¿Podemos compartir varios comercios de Canjáyar una grabación con dron?', a: 'Es una fórmula razonable en un pueblo de este tamaño: se planifica una visita común, se ruedan generales que valen para todos y planos propios de cada local. La propuesta separa conceptos, entregas y derechos, de modo que nadie asuma lo ajeno.' },
      { q: '¿Las imágenes aéreas de una finca sirven para fijar los lindes?', a: 'Sirven para orientar a un comprador y situar accesos, cultivos y construcciones. No tienen valor topográfico ni registral: para eso está el técnico con su levantamiento. Lo que sí podemos hacer es superponer en la imagen el contorno que nos facilites.' },
    ],
  },

  'ohanes': {
    subtitulo: 'Escalones de piedra y parra que bajan por la ladera desde casi mil metros',
    description: 'Grabación con dron en Ohanes: bancales, parrales y pueblo colgado en Sierra Nevada. Vídeo aéreo y foto para alojamientos, fincas y patrimonio local.',
    entradilla: 'Ohanes dio nombre a una uva de mesa que se embarcaba hacia medio mundo, y la ladera conserva el escenario: bancal sobre bancal, sostenidos por muros de piedra. Canjáyar queda tres kilómetros al sur y unos 340 metros más abajo, un desnivel que solo la altura deja medir.',
    planos: [
      { t: 'Peldaños de piedra', d: 'Cenital que desciende ladera abajo a velocidad constante, con los muros cruzando el cuadro como renglones, hasta perder de vista la última parcela.' },
      { t: 'Pueblo colgado', d: 'Órbita amplia desde el lado del vacío, para que detrás del caserío asome primero la sierra y después todo el valle soleado.' },
      { t: 'Parra en detalle', d: 'Acercamiento oblicuo a un parral, lento y sin remover las hojas, que se abre en retroceso hasta que cabe la ladera entera.' },
    ],
    negocios: [
      { t: 'Agricultura de bancal', d: 'Quienes recuperan parras, almendro u olivo en terrazas y necesitan contar el esfuerzo del cultivo para justificar su producto ante el comprador.', icono: 'hoja' },
      { t: 'Alojamientos con balcón', d: 'Casas y pequeños hoteles cuyo argumento es el valle a los pies: despertar, terraza y caminata en un vídeo de pocos planos.', icono: 'sol' },
      { t: 'Memoria y patrimonio', d: 'Asociaciones, editoriales o museos que investigan el pasado exportador de la uva y piden imágenes documentales con procedencia y fecha claras.', icono: 'documento' },
    ],
    vuelo: 'Despegar en pendiente es lo difícil: el terreno cae deprisa y la separación con el suelo cambia a cada metro, así que el recorrido se traza antes sobre el relieve. Monte arriba empieza el Parque Nacional y Natural Sierra Nevada, que se trata con su gestor; en lo demás se actúa según muestre ENAIRE para ese punto. Vigilamos rachas de ladera, ganado suelto y alambres de parral.',
    luz: 'Los muros necesitan sol lateral para marcarse. Recién amanecido, o en la última hora, cada escalón proyecta su línea; con luz alta la ladera parece lisa y pierde dibujo.',
    presupuesto: 'Si el motivo son los bancales, importa cuánta ladera hay que cubrir y desde cuántas cotas; la carretera obliga a subir y bajar entre despegues. Se añade el santuario de Tices cuando el encargo sale del pueblo, la consulta al parque y el trabajo de documentación o locución en piezas sobre la uva.',
    preguntas: [
      { q: '¿Se puede incluir el santuario de Tices en un vídeo de Ohanes?', a: 'Puede valorarse como segunda localización. Está apartado del casco, en plena sierra, y habría que revisar espacio aéreo, situación respecto al parque y permiso de quien lo custodia. Si alguna respuesta es negativa, se rueda a pie y se integra igual.' },
      { q: '¿Qué distingue a un buen piloto de drones en terreno con tanta pendiente?', a: 'Que prepara el vuelo sobre el relieve y no improvisa: calcula la separación con la ladera en cada tramo, prevé dónde aterrizar y conserva batería para la vuelta cuesta arriba. Pídele además registro de operador y póliza en vigor antes de contratar.' },
    ],
  },

  'paterna-del-rio': {
    subtitulo: 'Castaños, agua y casas en cuesta por encima de los mil cien metros',
    description: 'Grabación con dron en Paterna del Río: otoño de castaños, acequias y Alpujarra alta en vídeo aéreo para casas rurales, miel, aromáticas y senderos.',
    entradilla: 'Paterna vive del agua que baja y del color que cambia. A 1.193 metros, los castaños y la ribera pasan del verde al cobre mientras las cumbres se van blanqueando al norte. Remontando el barranco, una toma enlaza calle, huerto, bosque y sierra sin necesidad de corte.',
    planos: [
      { t: 'Copas de castaño', d: 'Cenital pausado sobre el arbolado en otoño, con un claro o un camino que rompa la mancha cobriza y devuelva la escala.' },
      { t: 'Barranco arriba', d: 'Avance siguiendo el curso del agua desde las últimas casas hacia la montaña, más alto que la ribera y sin entrar en la fronda.' },
      { t: 'Del humo a la nieve', d: 'Empieza en una chimenea encendida, abre el encuadre por encima de los tejados y acaba en la cuerda blanca de Sierra Nevada.' },
    ],
    negocios: [
      { t: 'Miel y aromáticas', d: 'Apicultores y destiladores que recogen romero, jara o lavanda y desean una imagen honesta del monte del que sale cada tarro.', icono: 'hoja' },
      { t: 'Escapadas de otoño', d: 'Casas rurales que llenan fines de semana fríos con chimenea y paseo: el color del bosque, grabado en su momento, vende la temporada siguiente.', icono: 'casa' },
      { t: 'Rutas y senderismo', d: 'Guías y clubes que preparan fichas de recorrido y quieren mostrar desnivel, firme y puntos de agua sin falsear la dificultad.', icono: 'globo' },
    ],
    vuelo: 'A esta altitud el aire es más fino y las baterías rinden menos con frío; se planean vuelos cortos y se regresa con reserva. El término participa del Parque Nacional y Natural Sierra Nevada, de manera que ribera alta y cumbres se preguntan primero al parque. Para el casco empezamos por ENAIRE y seguimos lo que marque. Colmenas, rebaños y ramas altas de castaño se rodean a distancia.',
    luz: 'Encajonado y alto, el pueblo pierde el sol pronto en otoño. La ventana buena va de media mañana a primera hora de la tarde, con las hojas a contraluz.',
    presupuesto: 'El calendario pesa más que los metros: la hoja cobriza dura poco y puede adelantarse o caer con una ventolera, así que se reservan fechas alternativas. Cambia también el trabajo si basta con el casco o hay que caminar con el equipo hasta el castañar, y si la nieve obliga a modificar accesos.',
    preguntas: [
      { q: '¿Cuándo grabar el otoño con dron en Paterna del Río?', a: 'Suele buscarse entre finales de octubre y noviembre, pero manda el año: lluvia, heladas y viento cambian el punto de color. Pedimos fotos recientes a alguien del lugar y fijamos la fecha con pocos días, dejando otra de repuesto por si el bosque se retrasa.' },
      { q: '¿Molestan las tomas aéreas a las colmenas o a los animales?', a: 'Procuramos que no: el despegue se hace lejos, se evita pasar cerca de colmenares y corrales y se pregunta al ganadero dónde tiene ese día el rebaño. Si una rapaz se acerca o da vueltas, se aterriza y se espera.' },
    ],
  },

  'bayarcal': {
    subtitulo: 'Alta montaña en la raya de Granada, con nieve en invierno y curvas al puerto',
    description: 'Grabación con dron en Bayárcal: nieve, carretera de la Ragua y Sierra Nevada. Vídeo aéreo para montaña, motor y alojamientos, con ayuda en los trámites.',
    entradilla: 'Bayárcal está a 1.258 metros, pegado a la provincia de Granada y mirando a un barranco profundo. El casco es compacto, de casas apretadas contra el frío, y por encima la carretera sigue hacia el puerto de la Ragua. Nieve, pinar y asfalto en zigzag: material de montaña de verdad.',
    planos: [
      { t: 'Zigzag a la Ragua', d: 'Seguimiento en altura de un coche que sube, anticipando cada horquilla y dejando que la carretera dibuje por sí sola la diagonal del cuadro.' },
      { t: 'Casco nevado', d: 'Órbita lenta tras una nevada, con los tejados blancos, el humo vertical y el barranco oscuro marcando detrás la profundidad del lugar.' },
      { t: 'La raya del barranco', d: 'Travelling lateral sobre el tajo que mira a Granada, con una vertiente en sombra y otra al sol para separar los dos lados.' },
    ],
    negocios: [
      { t: 'Refugios y albergues', d: 'Alojamientos de altura que reciben montañeros y grupos escolares: acceso, comedor, nieve y sendero de salida explicados en un recorrido de un minuto.', icono: 'casa' },
      { t: 'Guías de invierno', d: 'Monitores de raquetas, esquí de fondo o travesía que deben transmitir condiciones reales y seguridad antes que acrobacias a su futuro cliente.', icono: 'equipo' },
      { t: 'Anuncios de motor', d: 'Productoras que buscan puertos con curvas y poco tránsito necesitan localización previa, plan de carretera y planos aéreos compatibles con su rodaje.', icono: 'camara' },
    ],
    vuelo: 'Frío, nubes que entran en minutos y rachas de puerto: la previsión se consulta la víspera y otra vez al llegar, y se cancela sin discusión si no cuadra. El Parque Nacional y Natural Sierra Nevada abarca parte del municipio y sus normas van por delante de cualquier idea de guion. Revisamos ENAIRE, hablamos con el gestor del parque y con la carretera si hay vehículos. Las baterías viajan templadas.',
    luz: 'La nieve quema la exposición a mediodía. Rodamos con sol bajo, cuando las sombras azulean; ojo, porque la vertiente granadina, al oeste, recorta el final de la tarde.',
    presupuesto: 'Rodar con nieve supone guardar varias fechas y aceptar que el puerto decida. Suma lo siguiente: vehículo y conductor en cámara, control de tráfico si se necesita, trámites ambientales, baterías extra y dormir en la zona cuando el amanecer es imprescindible. Un plano de pueblo en verano, por comparación, se organiza con mucha menos estructura.',
    preguntas: [
      { q: '¿Qué pasa si reservo una grabación con nieve en Bayárcal y no nieva?', a: 'Se acuerda desde el inicio una horquilla de fechas y un criterio: cuánta nieve hace falta y dónde. Si no llega, se mueve el rodaje o se cambia el guion a pinar, barranco y carretera. Todo queda recogido en la propuesta antes de empezar.' },
      { q: '¿Puede una empresa de drones rodar un coche subiendo a la Ragua?', a: 'Es un rodaje que depende de varios permisos: espacio protegido, espacio aéreo y titular de la vía. Se presenta el plan con tramo, horario y personal, y la fecha se fija cuando hay respuesta. Conviene empezar la gestión con bastante antelación.' },
    ],
  },

  'alcolea': {
    subtitulo: 'Olivos, viñas y cruce de caminos donde la Alpujarra empieza a mirar hacia Adra',
    description: 'Grabación con dron en Alcolea: olivares, viñas y cruce de valles en la Alpujarra almeriense. Fotografía y vídeo aéreo para almazaras y negocios.',
    entradilla: 'Alcolea queda en un nudo: Paterna cinco kilómetros al norte, Láujar siete al este, Bayárcal al noroeste y Berja al sur, tras las lomas. Sus barrancos ya no van al Andarax, buscan la costa de Adra. Una toma alta enseña ese cruce y la mezcla de olivar, viña y almendro que lo rellena.',
    planos: [
      { t: 'Cuadros de olivar', d: 'Cenital con avance diagonal sobre los pies de olivo, que pasa de la línea ordenada de una parcela joven al desorden de otra antigua.' },
      { t: 'Cruce de valles', d: 'Panorámica aérea de trescientos sesenta grados, detenida sobre un punto alto, que va señalando por turnos la salida hacia cada pueblo vecino.' },
      { t: 'Cepa y cumbre', d: 'Paralaje de la viña en primer término contra Sierra Nevada, moviendo poco la cámara para que la montaña parezca crecer por detrás.' },
    ],
    negocios: [
      { t: 'Almazaras y aceite', d: 'Molinos y marcas pequeñas que quieren recoger la campaña completa, del vareo al depósito, con aperturas desde arriba y detalle a mano.', icono: 'fabrica' },
      { t: 'Bodegas de nueva generación', d: 'Elaboradores que recuperan viñas viejas y deben enseñar parcelas dispersas, cada una con su altura y su suelo, en un relato ordenado.', icono: 'hoja' },
      { t: 'Ventas y restaurantes', d: 'Casas de comida de paso entre la Alpujarra almeriense y la granadina que necesitan ser reconocidas desde la carretera y desde el móvil.', icono: 'restaurante' },
    ],
    vuelo: 'Campo abierto, pocas construcciones y lomas suaves facilitan tener siempre el aparato a la vista. Aun así se inspeccionan líneas eléctricas de riego, se acuerda con los agricultores dónde hay cuadrillas y se evita coincidir con tratamientos. La consulta previa en ENAIRE define si hay que comunicar algo; hacia las cotas superiores aparece el Parque Natural Sierra Nevada y se pregunta. El viento del norte, frío y racheado, es motivo de aplazamiento.',
    luz: 'Los olivos piden sol de costado para que la copa plateada se separe del suelo claro. Al caer la tarde, Gádor se enciende al sureste y el fondo gana relieve.',
    presupuesto: 'Las parcelas suelen estar repartidas, y ahí se va el tiempo: cuántas son, si hay camino para vehículo, si se graban en la misma época. Una campaña de aceite y una de vendimia son dos visitas. Restan complicación los puntos de despegue amplios; la añaden entrevistas, etiquetas animadas y versiones por mercado.',
    preguntas: [
      { q: '¿Hacéis vídeo aéreo de la recogida de aceituna en Alcolea?', a: 'Se puede preparar con la cuadrilla al tanto: el vuelo se mantiene apartado de personas y tractores, y el trabajo entre ramas se filma desde el suelo. Interesa elegir un par de horas con luz lateral y faena continua, sin interrumpir la jornada.' },
      { q: '¿Cómo pido presupuesto si mis viñas están en parcelas separadas?', a: 'Envíanos las referencias catastrales o un mapa marcado, con la época en que quieres grabar y para qué. Valoramos accesos, orden de visita y situación aérea de cada finca, y te proponemos agruparlas por cercanía para que la ruta tenga sentido.' },
    ],
  },

  'ragol': {
    subtitulo: 'Huerta de ribera en el Andarax, cerros secos alrededor y silencio de pueblo chico',
    description: 'Grabación con dron en Rágol: huertas de cítricos, curvas del Andarax y casas de pueblo en vídeo aéreo y foto, con edición lista para tu web y redes.',
    entradilla: 'Rágol ocupa un tramo bajo del Andarax, a 425 metros, donde la Alpujarra deja de ser alta. Visto desde el cielo manda el contraste: una cinta de naranjos y hortaliza pegada al cauce y, a los lados, cerros pardos casi desnudos. Con 297 vecinos, el casco es una pincelada blanca.',
    planos: [
      { t: 'Cinta verde', d: 'Travelling cenital que sigue la huerta como si fuera un río, con la tierra seca entrando a la vez por ambos bordes del encuadre.' },
      { t: 'Curvas del Andarax', d: 'Seguimiento alto del cauce aguas abajo, hacia Instinción, anticipando cada giro y terminando con los dos pueblos colocados en una larga diagonal.' },
      { t: 'Naranjo a naranjo', d: 'Vuelo bajo y lateral junto a la linde del huerto, paralelo a las filas, que sube justo al llegar a las tapias.' },
    ],
    negocios: [
      { t: 'Cítricos y huerta', d: 'Familias que venden naranja o verdura directa y quieren mostrar el árbol, el riego y la caja en una secuencia que quepa en una historia.', icono: 'hoja' },
      { t: 'Casas en venta', d: 'Dueños que viven fuera y ofrecen la vivienda heredada: tejado, patio, corral y cercanía del río, vistos con franqueza y sin rincones ocultos.', icono: 'edificio' },
      { t: 'Bares de carretera', d: 'Paradas para quien recorre el valle en moto o bici, con una toma que enseñe terraza, aparcamiento y montaña de fondo.', icono: 'restaurante' },
    ],
    vuelo: 'El valle aquí es estrecho y el eco amplifica el ruido, un motivo para volar en tandas breves y avisar a los hortelanos. Buscamos en ENAIRE el recinto exacto y dejamos cerrada cualquier comunicación antes de la visita. Los riesgos son domésticos: cables entre casas y huerto, mallas, cañaverales que ocultan a gente trabajando, aves de ribera si el río lleva agua. Con viento encañonado se busca otra fecha.',
    luz: 'Los cerros dan sombra pronto y el fondo del cauce se apaga antes que las cimas. A media mañana de invierno, las copas brillan y la ladera queda modelada.',
    presupuesto: 'Una huerta y el casco caben en media jornada; la cuenta crece al sumar Instinción e Íllar, a dos y cuatro kilómetros, o al pedir tres momentos del cultivo: azahar, fruto y poda. Si la pieza es para vender una casa, interiores y retoque de fotografías pueden pesar tanto como el vuelo.',
    preguntas: [
      { q: '¿Se nota en pantalla la diferencia entre huerta y secano en Rágol?', a: 'Muchísimo, y es su gancho visual. Un cenital a media altura separa el verde del pardo con una frontera limpia, sobre todo tras las lluvias de primavera. Para acentuarla basta con exponer bien y no saturar el color en edición.' },
      { q: '¿Me interesa vídeo o fotografía aérea para vender una casa de pueblo?', a: 'La foto es lo primero: portales y agencias trabajan con imágenes fijas, y tres o cuatro tomas oblicuas sitúan la vivienda. El vídeo ayuda cuando hay huerto, patio grande o comprador lejano. A menudo se hacen ambos aprovechando un despegue.' },
    ],
  },

  'instincion': {
    subtitulo: 'Arboleda de ribera, laderas de Gádor y un casco a medio camino del valle',
    description: 'Grabación con dron en Instinción: ribera del Andarax, laderas de Gádor y turismo al aire libre. Piloto, fotografía aérea y vídeo montado a medida.',
    entradilla: 'Instinción se reparte entre el río y la montaña: 33 kilómetros cuadrados con la arboleda del Andarax en lo bajo y la Sierra de Gádor cerrando el sur. Con Rágol dos kilómetros al oeste e Íllar otros dos al sureste, la cámara alinea tres caseríos en el mismo tramo de valle.',
    planos: [
      { t: 'Techo de la ribera', d: 'Cenital sobre la arboleda que deja ver el agua a intervalos, como un hilo que se esconde y reaparece entre las copas.' },
      { t: 'Río, casco, sierra', d: 'Ascenso escalonado con tres pausas, una por cada capa del paisaje, hasta que las laderas altas llenan todo el fondo del cuadro.' },
      { t: 'Tres pueblos en fila', d: 'Travelling valle arriba con teleobjetivo, que comprime las distancias y superpone Íllar, el caserío central y Rágol en una toma casi plana.' },
    ],
    negocios: [
      { t: 'Campings y ocio verde', d: 'Espacios de acampada, merenderos o albergues que deben mostrar sombra, parcelas y acceso al río antes de abrir reservas cada primavera.', icono: 'sol' },
      { t: 'Fiestas y asociaciones', d: 'Comisiones, bandas y clubes que quieren guardar memoria de sus actos con aperturas aéreas rodadas aparte, sin público debajo del aparato.', icono: 'estrella' },
      { t: 'Obras y riegos', d: 'Comunidades de regantes y contratistas que documentan balsas, acequias, caminos o muros con vistas generales, al empezar y al terminar cada actuación.', icono: 'fabrica' },
    ],
    vuelo: 'Bajo los árboles la conexión se pierde y las ramas finas apenas se ven en pantalla; por eso el aparato va por encima del dosel, con alguien mirando desde el cauce. A los campistas se les avisa y el espacio se despeja antes. La comprobación en ENAIRE se hace con las coordenadas del punto, y de ahí salen los pasos que toquen. En época de nidos, la ribera se graba desde más lejos.',
    luz: 'A la ribera le va la luz difusa: cielo velado o alba temprana, que reparten sombras entre hojas. Las laderas, al contrario, piden la última claridad llegando desde Canjáyar.',
    presupuesto: 'Lo condiciona el uso. Un camping quiere piezas nuevas cada temporada y conviene plantearlo por entregas; una comunidad de regantes pide imágenes técnicas, siempre desde idéntica posición; una asociación, un resumen emotivo con música. Subir a Gádor en busca de la toma alta añade pista, tiempo y otra comprobación del entorno.',
    preguntas: [
      { q: '¿Podéis grabar un camping de la zona con clientes dentro?', a: 'Es preferible hacerlo al inicio de temporada o en día flojo, con unas pocas personas avisadas que firman su consentimiento de imagen. Así se ve vida sin sobrevolar a desconocidos. Si el recinto está lleno, nos limitamos a generales desde fuera.' },
      { q: '¿Una filmación aérea ayuda a documentar acequias y balsas en Instinción?', a: 'Ayuda como apoyo visual: permite comparar el estado previo a la obra, durante y al terminar, y explicarlo en una junta sin palabrería. Para mediciones o certificaciones hace falta un técnico; la imagen desde el aire acompaña su informe.' },
    ],
  },

  'illar': {
    subtitulo: 'Bancales de viña y naranjo en la cara umbría de la Sierra de Gádor',
    description: 'Grabación con dron en Íllar: naranjos, viña en terrazas y bajo Andarax en vídeo aéreo. Fotografía, montaje y presupuesto por escrito para tu negocio.',
    entradilla: 'Íllar se asienta en la falda norte de Gádor, con el Andarax delante y Bentarique dos kilómetros al este. Su término es corto, 19 kilómetros cuadrados, y muy trabajado: terrazas, naranjos y parras en poco espacio. Grabado con calma, parece una maqueta de valle agrícola.',
    planos: [
      { t: 'Abanico de terrazas', d: 'Órbita parcial que barre los bancales como un abanico, de la parcela más alta a la que roza el cauce del Andarax.' },
      { t: 'Cruce del río', d: 'Travelling transversal que sale del casco, salta el lecho y descubre las huertas de la orilla contraria con los cerros por fondo.' },
      { t: 'Rama y horizonte', d: 'Comienza con hojas de naranjo muy cerca, se aparta de lado y revela al elevarse la vega entera, con Alsodux hacia el noreste.' },
    ],
    negocios: [
      { t: 'Viñas y pequeños lagares', d: 'Productores que trabajan terrazas y desean explicar orientación, riego y vendimia con imágenes propias en etiqueta, página web y catas para grupos.', icono: 'hoja' },
      { t: 'Naranja por internet', d: 'Agricultores del bajo Andarax que despachan cajas a domicilio y necesitan fotos del árbol y del valle para acompañar cada envío.', icono: 'tienda' },
      { t: 'Cortijos y celebraciones', d: 'Fincas que acogen bodas pequeñas o comidas de empresa y quieren mostrar explanada, acceso, sombra y capacidad de aparcamiento desde lo alto.', icono: 'estrella' },
    ],
    vuelo: 'Umbría, vega y caserío están tan juntos que el trayecto se diseña para no cruzar varias veces sobre las mismas casas. Con la parcela localizada en ENAIRE, gestionamos lo pertinente y avisamos a los dueños de los huertos colindantes. Hay que contar con redes, postes de parral y cables bajos. Cuando sopla aire de la sierra, el rebufo tras la ladera descoloca el encuadre y toca esperar.',
    luz: 'Por caer hacia el norte, en diciembre el sol se esconde tras Gádor antes de lo esperado; entre abril y septiembre, las tardes largas regalan claridad rasante sobre cada muro.',
    presupuesto: 'Término pequeño, desplazamientos cortos: la variable son las épocas. Azahar, vendimia y naranja madura no coinciden, y un vídeo anual reúne varias visitas. Una boda en finca añade coordinación con otros proveedores y entrega distinta. Si se amplía a Huécija, Bentarique o Instinción, se reordena la ruta para ir siempre con la luz.',
    preguntas: [
      { q: '¿Se puede contratar un dronista para una boda en una finca de Íllar?', a: 'Se estudia con la finca y la pareja. Lo sensato es grabar el lugar antes de que lleguen los invitados, y más tarde una escena preparada con los novios, sin pasar sobre la gente. Fecha, punto y espacio aéreo se revisan al aceptar.' },
      { q: '¿Cuántas visitas pide un vídeo aéreo que muestre todo el año agrícola?', a: 'Tres suelen bastar: flor en primavera, uva al acabar el verano y naranja en invierno. Se repite un par de encuadres idénticos para que el paso de las estaciones se vea en el mismo sitio, y entre visitas puedes ir publicando avances.' },
    ],
  },
};
