import type { DronLocal } from './tipos';

export const DRON_2: Record<string, DronLocal> = {
  turre: {
    subtitulo: 'Vídeo y foto aérea entre la vega del Aguas y la cara norte de Sierra Cabrera',
    description:
      'Grabación con dron en Turre: casco blanco, río Aguas y Sierra Cabrera. Vídeo y foto aérea para villas, alojamientos y obras, con propuesta cerrada.',
    entradilla:
      'A 53 metros de altitud, el casco blanco queda apretado entre la vega del río Aguas y una sierra que sube de golpe por el sur. Cuanto más asciende el dron, más se entiende el sitio: huertas, cortijos dispersos, urbanizaciones en ladera y, cuatro kilómetros al este, el cerro de Mojácar.',
    planos: [
      {
        t: 'Ascenso sobre el casco',
        d: 'Subida lenta desde los tejados hasta que Sierra Cabrera llena el fondo; abre bien un vídeo y sitúa al espectador en unos segundos, antes de bajar a la calle.',
      },
      {
        t: 'Vega del Aguas',
        d: 'Travelling lateral siguiendo el cauce y sus parcelas, con olivos y frutales pasando en primer término y el pueblo deslizándose detrás a otra velocidad.',
      },
      {
        t: 'Cortijo Grande',
        d: 'Revelado desde una loma: la cámara avanza pegada al monte, lo supera y descubre las casas repartidas por el valle, con sus piscinas y sus caminos.',
      },
    ],
    negocios: [
      {
        t: 'Inmobiliarias y villas',
        d: 'Quien compra desde fuera pregunta por los vecinos, el camino y la distancia al mar; un vídeo aéreo de la finca contesta a las tres cosas.',
        icono: 'casa',
      },
      {
        t: 'Alojamientos en la sierra',
        d: 'Casas rurales y hoteles pequeños de Sierra Cabrera que quieren enseñar el entorno y la entrada exacta, porque el acceso cuesta explicarlo por escrito.',
        icono: 'sol',
      },
      {
        t: 'Constructores y jardineros',
        d: 'Reformas, piscinas y jardines terminados se lucen mejor en picado: la foto enseña el conjunto de una parcela que a pie no cabe en el objetivo.',
        icono: 'equipo',
      },
    ],
    vuelo:
      'Entre el pueblo y Sierra Cabrera el aire cambia: abajo puede estar quieto y en los collados soplar con ganas, así que el orden de las tomas se decide según el parte. Revisamos cada coordenada en ENAIRE y tramitamos lo que pida. En Cortijo Grande hay viviendas muy repartidas y tendidos entre parcelas; avisar a los residentes y encuadrar sin meterse en jardines ajenos forma parte del trabajo.',
    luz: 'Las laderas que dan al pueblo son umbría: en invierno apenas las roza el sol y en verano cogen relieve a primera y última hora. El casco luce por la mañana.',
    presupuesto:
      'Una finca junto al casco se resuelve en una salida corta. Si además quieres Cortijo Grande, un cortijo del otro lado del Aguas y la bajada hacia Mojácar, hay que mover el equipo varias veces y se nota. También cuenta la lengua: rotular dos versiones, española e inglesa, añade horas de montaje, no de vuelo.',
    preguntas: [
      {
        q: '¿Puede un piloto de drones grabar mi casa en Cortijo Grande sin que salgan las de alrededor?',
        a: 'Se busca desde el plan de tomas. Elegimos eje, distancia y focal para que tu parcela ocupe el cuadro, y en montaje se recorta o difumina lo que identifique a terceros. Si una piscina ajena resulta inevitable, mejor hablarlo con su dueño.',
      },
      {
        q: '¿Qué se ve en una fotografía aérea de Turre además del pueblo?',
        a: 'Depende de hacia dónde apunte la cámara. Al sur aparece Sierra Cabrera; hacia levante, Mojácar y, con aire limpio, puede asomar el mar; por el noroeste, los llanos de Los Gallardos. Tres encuadres bien escogidos bastan para contarlo.',
      },
    ],
  },

  bedar: {
    subtitulo: 'Tomas aéreas de un pueblo minero colgado sobre el Levante, con la costa al fondo',
    description:
      'Grabación con dron en Bédar: caserío blanco a 404 metros, antiguas minas de hierro y vistas al mar. Vídeo y fotografía aérea para casas y estudios.',
    entradilla:
      'Bédar se mira de frente: un caserío blanco a 404 metros, encajado en la ladera de su sierra y abierto hacia la llanura y el mar. Detrás quedan barrancos, pistas y restos de la minería del hierro que a ras de suelo parecen sueltos y en altura forman un recorrido.',
    planos: [
      {
        t: 'Revelado del caserío',
        d: 'La cámara trepa por el barranco con la pendiente tapando el cuadro y, al coronar, aparecen las casas blancas escalonadas y la línea del mar detrás.',
      },
      {
        t: 'Órbita a las tolvas',
        d: 'Giro alrededor de un antiguo cargadero de mineral, lo bastante cerca para leer la piedra y lo bastante abierto para entender cómo bajaba el hierro.',
      },
      {
        t: 'Paralaje hacia el mar',
        d: 'Desplazamiento de lado con una terraza cerca y la costa lejos; la diferencia de velocidad entre ambas explica la altura mejor que cualquier rótulo.',
      },
    ],
    negocios: [
      {
        t: 'Casas rurales y retiros',
        d: 'Alojamientos que venden altura y calma: una secuencia de la terraza a la costa les ahorra describir el paisaje con adjetivos en cada plataforma.',
        icono: 'hoja',
      },
      {
        t: 'Artistas y talleres',
        d: 'Pintores, ceramistas o escritores afincados aquí que buscan una pieza breve donde estudio y paisaje aparezcan juntos, para una exposición o su página personal.',
        icono: 'estrella',
      },
      {
        t: 'Rutas y patrimonio minero',
        d: 'Guías y asociaciones que enseñan las viejas explotaciones pueden mostrar el trazado completo, de los pozos a los cargaderos, antes de echar a andar.',
        icono: 'documento',
      },
    ],
    vuelo:
      'El viento manda en un balcón como este. Cuando entra de levante choca con la pendiente y sube, y el poniente cae a rachas por los barrancos; en ambos casos preferimos aguardar a forzar el plano. Los muros y las bocas mineras pueden estar inestables, de modo que el despegue se busca en firme y lejos de ellos. Consultamos el mapa de ENAIRE para cada paraje y gestionamos lo que indique.',
    luz: 'El sol sale por el lado del mar y golpea de lleno las fachadas; a media tarde la sierra empieza a taparlo. Quien quiera blancos cálidos tendrá que madrugar.',
    presupuesto:
      'El caserío cabe en una visita breve. Añadir El Pinar y las antiguas explotaciones obliga a ir por pistas y a cargar material a pie, y eso pesa más que los minutos de batería. Si buscas a la vez el alba sobre la costa y el ocaso en la sierra, son dos turnos con una pausa larga en medio.',
    preguntas: [
      {
        q: '¿Qué hace falta para filmar con dron las antiguas minas de Bédar?',
        a: 'Saber de quién es el terreno y contar con su conformidad, además de mirar qué dice la cartografía aeronáutica en ese punto. Hacemos las dos averiguaciones antes de fijar fecha y elegimos un despegue apartado de pozos, taludes y senderistas.',
      },
      {
        q: '¿Sale el mar en el vídeo aéreo aunque el pueblo esté en la sierra?',
        a: 'Con buena atmósfera, sí: el terreno cae hacia Mojácar, a unos trece kilómetros, y la mirada baja con él. La calima estival lo borra; después de una lluvia o con poniente seco, la raya del horizonte se dibuja mucho mejor.',
      },
    ],
  },

  antas: {
    subtitulo: 'Filmación aérea de naranjos, hortalizas y un cerro volcánico a cuatro kilómetros de nuestra oficina',
    description:
      'Grabación con dron en Antas: fincas de cítricos, Cabezo María y la vega. Vídeo aéreo para agricultura, almacenes y reformas, con presupuesto por escrito.',
    entradilla:
      'Naranjos en cuadrícula, hortaliza al aire libre, balsas y caminos rectos: lo que desde la carretera es una mancha verde, visto en cenital resulta un mapa de trabajo. Alrededor asoman El Real, Aljariz y el cono oscuro del Cabezo María, y más allá el terreno se arruga camino de la sierra.',
    planos: [
      {
        t: 'Cenital de naranjos',
        d: 'Cámara vertical avanzando hilera a hilera, con un tractor o una cuadrilla como referencia de escala, para que se entiendan el marco de plantación y el riego.',
      },
      {
        t: 'Órbita al Cabezo María',
        d: 'Vuelta amplia al cerro volcánico y su ermita, a media altura, dejando que la llanura de cultivos gire detrás y dé la medida del cono.',
      },
      {
        t: 'Camino a El Real',
        d: 'Seguimiento de un vehículo por una pista agrícola entre ambos núcleos, que acaba elevándose para reunir los dos en un solo encuadre.',
      },
    ],
    negocios: [
      {
        t: 'Fincas y comercializadoras',
        d: 'Productores de naranja y hortaliza que enseñan al comprador lejano las parcelas, la balsa, el almacén y la cuadrilla en marcha, aunque nunca pise la comarca.',
        icono: 'hoja',
      },
      {
        t: 'Almacenes y transportistas',
        d: 'Naves, muelles y camiones ganan claridad en una toma alta: se aprecian la maniobra, el patio y lo cerca que queda la autovía.',
        icono: 'fabrica',
      },
      {
        t: 'Instaladores y reformistas',
        d: 'Goteo, cubiertas, depósitos: trabajos que nadie ve desde la calle y que con un par de imágenes tomadas en altura convencen al siguiente cliente.',
        icono: 'edificio',
      },
    ],
    vuelo:
      'Sobre cultivos los obstáculos son discretos: líneas de media tensión, cables de teléfono entre cortijos, mallas y plásticos que devuelven destellos. Antes de despegar recorremos la parcela a pie y preguntamos si hay tratamientos o riegos programados. El entorno de El Argar pide un paso más, hablar con quien custodia el yacimiento. Y en cada finca se abre ENAIRE, porque dos parcelas del mismo dueño pueden tener condiciones distintas.',
    luz: 'Los naranjos piden sol bajo y lateral, que separa las hileras con su propia sombra; a mediodía el verde se aplasta. Azahar y fruta colorean meses diferentes.',
    presupuesto:
      'Lo que más pesa es el calendario del campo. Una finca suelta junto al casco se graba de una vez; documentar plantación, recolección y almacén requiere volver en varias épocas. Entre El Real, Aljariz y Los Llanos del Mayor hay poca distancia, así que agrupar parcelas sale a cuenta frente a encargos sueltos.',
    preguntas: [
      {
        q: '¿Conviene grabar una finca de naranjos de Antas con fruta o con azahar?',
        a: 'Con fruta si el vídeo va a un comprador, porque enseña carga y color; con azahar si hablas de origen o de marca, aunque desde arriba la flor apenas destaca y habría que combinarla con planos a ras. También pueden hacerse ambas visitas.',
      },
      {
        q: '¿Se puede pedir una foto aérea de El Argar para un proyecto cultural?',
        a: 'Puedes plantearla, pero la respuesta no depende de nosotros: al ser un yacimiento, primero hay que dirigirse a la administración que lo protege. Te ayudamos a explicar las tomas y, si no sale adelante, buscamos un encuadre desde fuera.',
      },
    ],
  },

  carboneras: {
    subtitulo: 'Vídeo aéreo de playa, puerto e industria, dentro y fuera de un parque natural',
    description:
      'Grabación con dron en Carboneras: isla de San Andrés, puerto y Mesa Roldán, con los trámites del parque bien mirados. Vídeo y foto aérea de empresa.',
    entradilla:
      'Una fachada marítima larga, mirando al este, con la isla de San Andrés delante del paseo y las casas blancas detrás. Hacia el sur la costa se endurece: muelles industriales, acantilado y la mole de Mesa Roldán con su faro. En pocos kilómetros el paisaje pasa de las sombrillas a las grúas.',
    planos: [
      {
        t: 'Isla de San Andrés',
        d: 'Travelling paralelo al paseo con la isla entrando despacio por un lado, barcas fondeadas en primer término y el horizonte partiendo el cuadro.',
      },
      {
        t: 'Faro de Mesa Roldán',
        d: 'Si el parque lo autoriza, subida pegada al perfil de la meseta hasta descubrir el faro y la torre, con el acantilado cayendo al agua.',
      },
      {
        t: 'Regreso de la flota',
        d: 'Seguimiento de un pesquero que entra en puerto, a distancia de respeto, usando la estela como línea guía hasta que el barco alcanza el muelle.',
      },
    ],
    negocios: [
      {
        t: 'Hostales y restaurantes',
        d: 'Negocios del paseo que quieren mostrar a qué distancia real están del agua y lo distinta que es la playa en mayo y en agosto.',
        icono: 'restaurante',
      },
      {
        t: 'Servicios al puerto',
        d: 'Talleres náuticos, montadores o mantenimiento industrial: una vista general del recinto, con el visto bueno de su responsable, vale de carta técnica ante compras.',
        icono: 'ancla',
      },
      {
        t: 'Kayak, buceo y rutas',
        d: 'Empresas de actividades que necesitan imágenes propias de esta costa, tomadas con los trámites hechos, en vez de clips anónimos bajados de internet.',
        icono: 'sol',
      },
    ],
    vuelo:
      'Parte de esta costa pertenece al Parque Natural Cabo de Gata-Níjar, y eso se mira antes que la cámara: se consulta ENAIRE, se pregunta al órgano gestor del espacio y se acepta lo que conteste, también un no. Puerto e infraestructuras industriales tienen titular propio al que avisar. En verano hay bañistas; en época de cría, aves en los cortados; casi siempre, levante o poniente con carácter.',
    luz: 'Costa orientada al este: el amanecer sale del agua y perfila la isla de San Andrés a contraluz. Por la tarde, las sierras dejan pronto en sombra las calas.',
    presupuesto:
      'Aquí el papeleo puede ocupar más que la grabación. Una toma del casco y otra de Mesa Roldán se preparan por caminos diferentes, y conviene encargarlas con margen. Además suman el desplazamiento desde Vera, a unos veintiocho kilómetros, las esperas por viento y los núcleos del interior, como El Argamasón o El Llano de Don Antonio.',
    preguntas: [
      {
        q: '¿Dejan volar un dron en la Playa de los Muertos?',
        a: 'No podemos prometerlo. Está en un espacio natural protegido y la decisión corresponde a quien lo gestiona, según fecha, finalidad y fauna presente. Preparamos la consulta con las tomas previstas y, si la niegan, proponemos otro tramo de costa.',
      },
      {
        q: '¿Una empresa de drones puede grabar dentro del puerto o de una planta industrial de Carboneras?',
        a: 'Se puede plantear, y quien manda en el recinto tiene la última palabra. Lo normal es que pidan plan de trabajo, póliza vigente e identificación del operador; exígelos tú también a cualquier proveedor. Después ajustamos el horario a las maniobras para no estorbar.',
      },
    ],
  },

  'san-juan-de-los-terreros': {
    subtitulo: 'Imagen aérea para calas, apartamentos y un castillo que mira a dos islotes volcánicos',
    description:
      'Grabación con dron en San Juan de los Terreros: calas, castillo y apartamentos frente a los islotes. Vídeo aéreo para inmobiliarias y turismo.',
    entradilla:
      'El último tramo de litoral almeriense antes de Murcia alterna calas cortas, bloques de apartamentos y lomas ocres. Sobre un promontorio queda el castillo, una batería del siglo XVIII, y enfrente emergen Isla de Terreros e Isla Negra. En una sola pasada se ve qué playa le pilla cerca a cada urbanización.',
    planos: [
      {
        t: 'Órbita al castillo',
        d: 'Media vuelta alrededor de la fortaleza costera, empezando por el lado de tierra y acabando con el mar abierto, los islotes y la bahía detrás.',
      },
      {
        t: 'Calas en hilera',
        d: 'Travelling por fuera de la línea de baño, lejos de la gente, encadenando una cala tras otra como quien pasa las páginas de un catálogo.',
      },
      {
        t: 'Isla Negra a lo lejos',
        d: 'Descenso con teleobjetivo desde tierra firme, sin acercarse al monumento natural: la cámara baja y el islote se esconde tras el primer edificio del paseo.',
      },
    ],
    negocios: [
      {
        t: 'Inmobiliarias de costa',
        d: 'Venden segundas residencias a familias de Murcia, Madrid o Castilla que deciden por vídeo: orientación de la terraza, metros hasta la arena y aparcamiento.',
        icono: 'casa',
      },
      {
        t: 'Comunidades de propietarios',
        d: 'Fachadas, cubiertas y piscinas documentadas en invierno, cuando casi nadie ocupa los pisos y un desperfecto se revisa con calma antes de la temporada.',
        icono: 'edificio',
      },
      {
        t: 'Hoteles y hostelería',
        d: 'Concentran el año en pocas semanas, así que les interesa grabar un verano para anunciarse el siguiente, cuando las familias todavía comparan destinos.',
        icono: 'sol',
      },
    ],
    vuelo:
      'Los dos islotes son Monumento Natural y en ellos crían aves marinas, por lo que cualquier toma cercana se plantea antes a la administración ambiental y se adapta a la nidificación. El resto del litoral se revisa punto por punto en ENAIRE. Julio y agosto llenan la arena; preferimos mayo, septiembre o muy temprano. Con levante flota una bruma salina que empaña los objetivos y aconseja aplazar.',
    luz: 'Amanece sobre el agua y las calas se iluminan de frente. Después de comer, las lomas del interior van ganando terreno y los apartamentos, vistos desde el mar, quedan a contraluz.',
    presupuesto:
      'Retratar una vivienda con su playa ocupa poco. Cambia cuando el encargo incluye varias promociones entre Mar Serena y el límite con Águilas, o cuando quieres el mismo encuadre vacío en febrero y lleno en agosto. Contar con los islotes exige consultas previas. También suman las piezas verticales para anuncios de alquiler.',
    preguntas: [
      {
        q: '¿Cuándo es mejor encargar fotografía aérea de un apartamento en Terreros?',
        a: 'A finales de primavera: el mar ya tiene color, la piscina comunitaria está llena y todavía cabe un coche en la calle. En pleno agosto hay demasiada gente para encuadrar con comodidad, y en enero el edificio parece cerrado.',
      },
      {
        q: '¿Puede el dronista acercarse a la Isla Negra para mi vídeo?',
        a: 'De entrada trabajamos desde la costa con la focal larga. Es un espacio protegido donde hay aves, y una aproximación necesitaría consulta y respuesta favorable. El teleobjetivo la trae cerca sin molestar a nadie, y al espectador le basta.',
      },
    ],
  },

  villaricos: {
    subtitulo: 'Tomas aéreas donde el Almanzora se encuentra con el mar y con la vieja Baria',
    description:
      'Grabación con dron en Villaricos: desembocadura del Almanzora, torre costera, puerto y Sierra Almagrera. Vídeo y foto aérea para náutica y hostelería.',
    entradilla:
      'Junto a la boca del Almanzora, las casas se apiñan entre el puerto, la torre costera y las primeras lomas de Sierra Almagrera. Al lado duerme Baria, la ciudad fenicia. Un recorrido bien trazado hila agua, arqueología y ruina minera en un par de minutos de imagen.',
    planos: [
      {
        t: 'Boca del Almanzora',
        d: 'Avance frontal del mar hacia el cauce, con la barra de arena atravesando el cuadro y la vega de Cuevas abriéndose poco a poco al fondo.',
      },
      {
        t: 'Órbita a la torre',
        d: 'Giro corto en torno a la torre vigía, con el caserío por un lado y las olas por el otro, pensado para un arranque de ocho segundos.',
      },
      {
        t: 'Cenital del puerto',
        d: 'Picado vertical sobre las barcas amarradas, inmóvil unos instantes, hasta que una embarcación toma la bocana y la cámara se va con ella.',
      },
    ],
    negocios: [
      {
        t: 'Náutica y pesca',
        d: 'Escuelas, amarres y salidas en barco que enseñan la ruta a mar abierto, el abrigo del muelle y las calas a las que se llega navegando.',
        icono: 'ancla',
      },
      {
        t: 'Arrocerías y chiringuitos',
        d: 'Comedores con terraza junto al agua, a los que quince segundos de vídeo aéreo sitúan para quien baja a comer desde Vera o Cuevas.',
        icono: 'restaurante',
      },
      {
        t: 'Cultura y arqueología',
        d: 'Museos, editoriales y universidades que explican dónde estaba Baria respecto al río y la costa, con material acordado con los responsables del enclave.',
        icono: 'documento',
      },
    ],
    vuelo:
      'La desembocadura reúne agua, cañas y aves que descansan o anidan; si las vemos inquietas, nos apartamos. El enclave arqueológico depende de la administración cultural y con ella se trata cualquier plano próximo. Hacia Sierra Almagrera quedan chimeneas, pozos y muros viejos que obligan a escoger bien dónde apoyar el equipo. Todo empieza, eso sí, por comprobar el lugar en ENAIRE y cursar los avisos que salgan de ahí.',
    luz: 'Cara al este, con la sierra guardando el flanco norte. A primera hora el mar brilla en plata y la torre se recorta; hacia la puesta se encienden los ocres mineros.',
    presupuesto:
      'Puerto, torre y playa están a un paseo, y de ahí sale una grabación compacta. Crece al entrar en Sierra Almagrera, por las pistas y el rato de búsqueda, y cuando el guion incluye la necrópolis, porque hay que aguardar contestación. Necesitar mar en calma para los planos de barco puede comerse más de una jornada.',
    preguntas: [
      {
        q: '¿Se puede hacer una filmación aérea de las ruinas de Baria?',
        a: 'Hace falta tratarlo con quien gestiona el enclave, contar para qué es y qué imágenes quieres. Mientras llega la respuesta, el río, la torre y el frente marítimo permiten explicar la posición de la ciudad antigua sin arrimarse a las tumbas.',
      },
      {
        q: '¿Necesito alquilar un segundo barco para que un piloto de drones siga mi velero?',
        a: 'Normalmente no. Desde la orilla se acompaña bien la salida mientras el velero se mantenga a la vista. Si el recorrido continúa hasta las calas del norte, se divide en tramos y vamos cambiando el punto de despegue por tierra.',
      },
    ],
  },

  zurgena: {
    subtitulo: 'Fotografía y vídeo aéreo en un municipio partido por el Almanzora y hecho de barriadas',
    description:
      'Grabación con dron en Zurgena y La Alfoquía: río Almanzora, antigua estación, almendros y casas de campo. Vídeo aéreo con propuesta cerrada por escrito.',
    entradilla:
      'Dos núcleos se miran con el Almanzora de por medio: Zurgena, la menor, y La Alfoquía, nacida alrededor del ferrocarril y con más del doble de vecinos. El resto son barriadas entre almendros y lomas blandas. Con la cámara en alto se entiende por fin quién queda a cada lado del cauce.',
    planos: [
      {
        t: 'Cruce del Almanzora',
        d: 'Travelling recto de orilla a orilla: sale de los tejados del pueblo viejo, pasa sobre el lecho del río y llega a La Alfoquía.',
      },
      {
        t: 'Vieja estación',
        d: 'Descenso oblicuo hacia el edificio ferroviario, siguiendo la línea que dejó la vía, hasta parar a la altura del alero con las casas detrás.',
      },
      {
        t: 'Lomas de El Cucador',
        d: 'Panorámica en lenta rotación que recorre casas sueltas, bancales de almendro y caminos de tierra hasta cerrar el círculo en el mismo punto donde empezó.',
      },
    ],
    negocios: [
      {
        t: 'Venta de casas rurales',
        d: 'Agencias con compradores británicos o alemanes que necesitan situar la vivienda: camino de acceso, linderos y kilómetros de la barriada a La Alfoquía.',
        icono: 'casa',
      },
      {
        t: 'Albañiles y piscineros',
        d: 'Oficios de una o dos personas que se presentan con obras acabadas; en la toma alta se ven porche, muro y piscina en su sitio.',
        icono: 'equipo',
      },
      {
        t: 'Productores de almendra',
        d: 'Fincas que quieren enseñar la floración, el riego o la recogida mecanizada, y usar ese material en envases, ferias y fichas comerciales.',
        icono: 'hoja',
      },
    ],
    vuelo:
      'El cauce parece un buen pasillo, pero en él hay caminos, paseantes y pasos de carretera que vigilar. Fuera, lo delicado son los tendidos que unen barriadas: delgados y difíciles de distinguir a contraluz. Se buscan sobre el terreno, igual que se abre ENAIRE para El Cucador, Los Carasoles o donde toque, y se solicita lo que haga falta. A la casa contigua se le avisa en su idioma.',
    luz: 'El valle corre más o menos de poniente a levante, de modo que las dos puntas del día lo recorren a lo largo y marcan cada loma. En verano, madruga.',
    presupuesto:
      'Lo primero es aclarar dónde, porque el nombre del municipio cubre seis sitios. Una casa de barriada supone una localización; un vídeo general con los dos cascos, Los Llanos y El Palacés, media docena de paradas. Influyen la flor del almendro, que no espera, y los subtítulos si la pieza va en dos lenguas.',
    preguntas: [
      {
        q: '¿Trabajáis con dron en La Alfoquía o solo en el pueblo de Zurgena?',
        a: 'En todo el término, con la misma preparación para cada sitio. La Alfoquía interesa por la antigua estación y el comercio; el pueblo, por su caserío. Dinos la barriada al pedir presupuesto y miramos qué condiciones tiene ese lugar en concreto.',
      },
      {
        q: '¿Cuándo florecen los almendros para un vídeo aéreo?',
        a: 'Por lo general entre finales de enero y febrero, aunque cada invierno la mueve. Lo sensato es reservar un intervalo flexible y que el dueño de la finca avise cuando abran las yemas, porque un golpe de aire las desnuda pronto.',
      },
    ],
  },

  arboleas: {
    subtitulo: 'Vídeo aéreo para villas, barriadas y negocios bilingües en el valle del Almanzora',
    description:
      'Grabación con dron en Arboleas: villas, barriadas como Limaria o La Perla y Torre del Reloj. Fotografía y vídeo aéreo rotulado en español o inglés.',
    entradilla:
      'Arboleas es una constelación: un casco compacto con su Torre del Reloj y, alrededor, barriadas y villas salpicadas entre lomas secas, cítricos y almendros. Cada piscina pone una mancha azul en la tierra clara. El lecho del Almanzora cose el conjunto y ayuda a orientarse a quien lo ve por primera vez.',
    planos: [
      {
        t: 'Torre del Reloj',
        d: 'Ascenso vertical junto a la torre que rebasa las tejas y termina mostrando el valle entero, con las calles encogidas abajo y el río al lado.',
      },
      {
        t: 'Mirador de Limaria',
        d: 'Salida hacia atrás desde la barriada: la cámara retrocede sobre la pendiente y van entrando por orden la barandilla, las casas y el valle.',
      },
      {
        t: 'Entrada a la villa',
        d: 'Aproximación oblicua y sin cortes, de la verja a la piscina, para que el comprador recorra la parcela como si llegara andando.',
      },
    ],
    negocios: [
      {
        t: 'Inmobiliarias bilingües',
        d: 'Cuando quien compra está en Leeds o en Bristol, el vídeo aéreo adelanta la primera visita: accesos, linderos y qué hay al otro lado.',
        icono: 'globo',
      },
      {
        t: 'Mantenimiento de villas',
        d: 'Jardineros, piscineros y cuidadores de casas cerradas que mandan al dueño una prueba visual de cómo están cubierta, paneles y parcela tras el invierno.',
        icono: 'casa',
      },
      {
        t: 'Bares, viveros y tiendas',
        d: 'Locales repartidos por las barriadas que quieren explicar cómo se llega y dónde se aparca con una secuencia corta y rótulos en dos idiomas.',
        icono: 'tienda',
      },
    ],
    vuelo:
      'Volar entre villas consiste sobre todo en no molestar. Se acuerda la hora con el propietario, se llama a las puertas de al lado y se evita apuntar a patios ajenos, siesta incluida. Hay cables aéreos en los caminos de Los Carrascos o El Prado y palmeras altas donde menos se esperan. Las coordenadas se consultan en ENAIRE y, si requieren trámite, se hace antes de concretar día.',
    luz: 'Las piscinas lucen con sol alto, las fachadas con sol bajo: por eso una villa pide dos pasadas. Las orientadas al sur aguantan bien las mañanas de invierno.',
    presupuesto:
      'La unidad de medida es la casa. Varias villas de un mismo anunciante en barriadas próximas se organizan en ruta y el esfuerzo por vivienda baja; una suelta en Los Higuerales obliga a ir solo para ella. Narración en inglés, rótulos dobles y versión corta para portales se detallan aparte en la propuesta.',
    preguntas: [
      {
        q: '¿Podéis entregar en inglés el vídeo aéreo de mi villa de Arboleas?',
        a: 'Sí, con rótulos y locución en inglés si la quieres, y otra edición en español a partir del mismo material. Lo eficaz es decidirlo antes de grabar, porque cambia el orden de los planos y la duración de cada uno.',
      },
      {
        q: '¿Un operador de drones puede revisar el tejado de una casa vacía?',
        a: 'Puede fotografiarlo de cerca y mandarte las imágenes fechadas, con permiso del propietario. Sirve para detectar tejas movidas, óxido o suciedad en placas solares. No sustituye el dictamen de un técnico, pero evita sacar la escalera para salir de dudas.',
      },
    ],
  },

  partaloa: {
    subtitulo: 'Grabación aérea de almendros, lomas ocres y barriadas pequeñas al pie de Las Estancias',
    description:
      'Grabación con dron en Partaloa: almendros, lomas ocres y barriadas como La Piedra Amarilla. Vídeo y foto aérea para casas rurales, fincas y ganado.',
    entradilla:
      'Poca gente y mucho terreno: algo más de ochocientos vecinos en cincuenta y tres kilómetros cuadrados de lomas, ramblas secas y almendros. Lo llamativo al elevarse es la textura, bancales y surcos que dibujan curvas alrededor de La Piedra Amarilla, El Cerro Gordo y el caserío principal, a 544 metros.',
    planos: [
      {
        t: 'Curvas de los bancales',
        d: 'Cenital en avance diagonal sobre las terrazas de almendro; el dibujo se desplaza por la pantalla y solo al final entra un cortijo que da escala.',
      },
      {
        t: 'La Piedra Amarilla',
        d: 'Órbita abierta a la barriada cuando el sol declina, dejando que las casas y el monte intercambien posiciones mientras gira el plano.',
      },
      {
        t: 'Rebaño en la loma',
        d: 'Seguimiento lateral y lejano de las ovejas, con el motor lo bastante apartado para no espantarlas y el pastor marcando el ritmo.',
      },
    ],
    negocios: [
      {
        t: 'Casas rurales aisladas',
        d: 'Su argumento es que no hay nadie cerca, algo imposible de fotografiar desde el porche y muy fácil de contar en cuanto la cámara gana altura.',
        icono: 'sol',
      },
      {
        t: 'Fincas de almendra',
        d: 'Agricultores que registran plantaciones nuevas, árboles perdidos o terrazas arregladas para un comprador, un perito o un expediente que pide documentación gráfica.',
        icono: 'documento',
      },
      {
        t: 'Explotaciones ganaderas',
        d: 'Quien vende cordero, leche o queso puede enseñar el pasto del que salen, con imágenes tranquilas grabadas al paso de los animales.',
        icono: 'hoja',
      },
    ],
    vuelo:
      'Con tan poca población, lo que complica un vuelo son los animales y el acceso. Perros sueltos, ganado que se asusta y rapaces que defienden su cortado aconsejan mantener distancias y preguntar al pastor. Se pide permiso al dueño del bancal desde el que se despega y se localizan los postes eléctricos de los cortijos. ENAIRE se consulta con coordenadas, porque hay fincas que carecen de dirección clara.',
    luz: 'A 544 metros el aire llega limpio muchas mañanas frías. La tierra ocre se vuelve naranja con el sol acostado y pierde relieve a las doce, salvo que haya nubes sueltas.',
    presupuesto:
      'Son encargos pequeños y algo alejados de Vera, unos treinta y seis kilómetros, así que compensa juntar: tu casa y la finca de un conocido en el mismo viaje. Suma horas todo lo que dependa de animales o de flor. Resta que apenas haya tráfico ni gente a la que esperar para despejar el encuadre.',
    preguntas: [
      {
        q: '¿Merece la pena llamar a un dronista para una casa rural pequeña en Partaloa?',
        a: 'Si recibes huéspedes que no conocen la zona, sí: un clip de treinta segundos les muestra el camino, la soledad y el paisaje. Puedes empezar con pocas tomas y fotografías fijas, y ampliar en otra estación cuando cambie el campo.',
      },
      {
        q: '¿El ruido del dron asusta a las ovejas?',
        a: 'Puede inquietarlas si aparece de golpe y bajo. Se despega lejos, se gana altura antes de aproximarse y se observa cómo reaccionan; a la primera carrera, nos retiramos. El pastor decide, y a menudo el plano largo queda mejor.',
      },
    ],
  },

  cantoria: {
    subtitulo: 'Vídeo industrial y fotografía aérea entre patios de tablas, vía verde y palacio',
    description:
      'Grabación con dron en Cantoria: fábricas de mármol, vía verde y pedanía de Almanzora. Vídeo y fotografía aérea para piedra, logística y casas de campo.',
    entradilla:
      'Tableros apilados por tonos, puentes grúa, camiones en fila: la piedra ya transformada dibuja en Cantoria patios que parecen muestrarios. A la vez, el término conserva el trazado del antiguo ferrocarril, el palacio de Almanzora y un rosario de pedanías, de La Hoya a Arroyo Albánchez, pegadas a la huerta.',
    planos: [
      {
        t: 'Patio de tablas',
        d: 'Cenital muy lento sobre bloques y tableros ordenados por color, con una carretilla cruzando de lado a lado como la aguja de un reloj.',
      },
      {
        t: 'Vía verde a ras',
        d: 'Seguimiento de un ciclista por el antiguo camino del tren, primero detrás, luego en paralelo, y final en altura con el valle completo.',
      },
      {
        t: 'Palacio de Almanzora',
        d: 'Revelado desde la vega: huertos en primer término y, al elevarse, la planta del palacio con sus dos alas abrazando el patio.',
      },
    ],
    negocios: [
      {
        t: 'Fábricas de tabla',
        d: 'Quien compra contenedores quiere ver capacidad: metros de nave, existencias en patio, muelle de carga y orden. Eso cabe en un minuto de vídeo aéreo.',
        icono: 'fabrica',
      },
      {
        t: 'Logística de la piedra',
        d: 'Transportistas y cargadores que mueven bloques pesados y quieren mostrar maniobra, estiba y salida a carretera con la claridad de un esquema.',
        icono: 'globo',
      },
      {
        t: 'Casas en pedanías',
        d: 'Viviendas y alojamientos de Las Casicas, La Hojilla o Marchal, difíciles de ubicar en un anuncio hasta que una foto alta señala río, camino y pueblo.',
        icono: 'casa',
      },
    ],
    vuelo:
      'Un patio de mármol en marcha tiene grúas que se mueven, polvo de corte y superficies blancas que deslumbran al sensor. Por eso se trabaja con el encargado al lado, zonas acotadas y en huecos sin carga. En la vía verde pasan familias y bicicletas, y el palacio, muy deteriorado, se filma guardando las distancias. ENAIRE se comprueba por separado para la fábrica y para cada pedanía.',
    luz: 'El blanco quema: a pleno sol las tablas pierden veta. Mejor un cielo velado o bien temprano, cuando la sombra de cada pila ayuda a separar los tonos.',
    presupuesto:
      'En fábrica manda la producción: grabar en marcha exige coordinarse con turnos, y pararla no interesa a nadie. Suman los interiores con cámara de mano, varias naves o un montaje para feria internacional. Si añades Almanzora, La Hoya y la vía verde, el trabajo pasa de una sola parada a una ruta por el término.',
    preguntas: [
      {
        q: '¿Se puede grabar con dron una fábrica de mármol de Cantoria sin parar la producción?',
        a: 'Se organiza por zonas, dejando despejada una en cada toma. El encargado nos señala grúas, rutas de carretilla y horas flojas, y el plan se ciñe a ellas. Las escenas con operarios se ruedan aparte, con casco, chaleco y cámara en mano.',
      },
      {
        q: '¿Qué incluye un vídeo aéreo pensado para importadores de piedra?',
        a: 'Conviene una general de la empresa, existencias por color, corte, carga y un cierre con la ubicación. Sin locución, o con rótulos traducidos, para que circule en varios países. Las fotos fijas del patio completan la ficha de cada variedad.',
      },
    ],
  },

  fines: {
    subtitulo: 'Cámara aérea para talleres de corte, maquinaria y naves en un término que se cruza enseguida',
    description:
      'Grabación con dron en Fines: talleres de mármol, naves y parcelas de La Cuesta del Pino. Vídeo y foto aérea para industria, obra y empresas familiares.',
    entradilla:
      'Fines mide poco más de veinte kilómetros cuadrados y los aprovecha: la mayoría vive en un mismo casco, rodeado de naves donde la piedra se corta, se pule y se empaqueta. Sube la cámara y verás talleres, huerta junto al Almanzora y los cortes claros de Macael en la sierra, al suroeste.',
    planos: [
      {
        t: 'Calle de talleres',
        d: 'Travelling oblicuo por una hilera de naves, a la altura de las cubiertas, con portones abiertos que dejan ver discos, mesas y encimeras apoyadas.',
      },
      {
        t: 'Excavadora en obra',
        d: 'Picado que rota sobre su eje a un lado del desmonte, pendiente del brazo de la máquina, para distinguir de un vistazo lo movido y lo pendiente.',
      },
      {
        t: 'Pueblo y canteras',
        d: 'Retroceso ascendente desde las afueras hasta juntar en el mismo cuadro casco, río y, en la distancia, la sierra blanqueada de donde baja la piedra.',
      },
    ],
    negocios: [
      {
        t: 'Marmolistas a medida',
        d: 'Talleres de encimeras y peldaños que tratan con parejas en plena reforma: la imagen aérea da tamaño al negocio y los planos cortos, confianza.',
        icono: 'fabrica',
      },
      {
        t: 'Movimiento de tierras',
        d: 'Empresas familiares con excavadoras y camiones que documentan un desmonte antes, durante y después, y adjuntan esas fotografías a la siguiente oferta.',
        icono: 'edificio',
      },
      {
        t: 'Alquiler de maquinaria',
        d: 'Un patio lleno de máquinas explica por sí mismo lo disponible; filmado en picado y renovado cada cierto tiempo, ahorra descripciones y llamadas.',
        icono: 'equipo',
      },
    ],
    vuelo:
      'Las naves están pegadas y comparten calles con camiones, de modo que el perímetro de seguridad se pacta también con el taller vecino. Vigilamos antenas, extractores, cubiertas de chapa que confunden la brújula del aparato y corrientes que salen de los callejones. Vista la zona en ENAIRE y hechas las gestiones que correspondan, se elige un rato de poco tráfico, como la pausa del almuerzo.',
    luz: 'Las cubiertas claras rebotan mucho sol, así que esquivamos el mediodía. Al caer la tarde, con la claridad entrando por Olula, los volúmenes de las naves se separan.',
    presupuesto:
      'Que el término sea corto favorece: del taller a la obra apenas se conduce. Lo que aumenta el trabajo es repetir, como en un seguimiento con visitas periódicas al mismo punto, o rodar dentro de la nave y enlazarlo con lo aéreo. Una parcela en La Cuesta del Pino va como localización aparte.',
    preguntas: [
      {
        q: '¿Cada cuánto conviene fotografiar una obra desde el aire en Fines?',
        a: 'Depende del ritmo: en un desmonte basta con el terreno original, un momento intermedio y el acabado; en una nave, una toma por fase. Repetimos posición y encuadre para que las imágenes se puedan comparar de verdad entre sí.',
      },
      {
        q: '¿Una empresa de drones necesita ver el taller antes de dar presupuesto?',
        a: 'A veces basta con la ubicación y unas fotos del móvil. Si hay edificios colindantes, líneas eléctricas o quieres planos interiores, preferimos pasar a mirar. De esa visita sale la lista de tomas que luego figura en la propuesta.',
      },
    ],
  },

  'olula-del-rio': {
    subtitulo: 'Filmación aérea para almacenes de piedra, espacios de arte y comercio a pie de río',
    description:
      'Grabación con dron en Olula del Río: almacenes de mármol, espacios de arte y vega. Fotografía y vídeo aéreo para piedra, comercio, salud y cultura.',
    entradilla:
      'Junto al cauce del Almanzora, el casco es denso para lo que se estila en la comarca: bloques, tiendas, almacenes de tabla y, frente a un museo, la gran cabeza de mármol de Antonio López. Basta elevarse un poco para tener a mano Macael, a dos kilómetros por el sur, y Fines a levante.',
    planos: [
      {
        t: 'Mujer del Almanzora',
        d: 'Órbita a la altura de los ojos de la escultura, muy lenta, con los edificios del museo alrededor y el cielo limpiando el perfil de mármol.',
      },
      {
        t: 'Almacén por colores',
        d: 'Cenital descendente sobre tablas clasificadas, de lo blanco a lo oscuro, que se frena justo cuando la veta de una pieza ocupa la pantalla entera.',
      },
      {
        t: 'Río y fachadas',
        d: 'Recorrido a lo largo del cauce con la primera línea de edificios pasando a un lado, útil para coser los planos de varios negocios en una pieza.',
      },
    ],
    negocios: [
      {
        t: 'Comerciales de la piedra',
        d: 'Salas de muestras y almacenes que negocian con interioristas e importadores; lo aéreo presenta el volumen y deja a la web el detalle de acabados.',
        icono: 'maletin',
      },
      {
        t: 'Clínicas, academias y tiendas',
        d: 'Negocios con clientes de Macael, Fines o Purchena a los que un plano alto de la manzana ayuda a encontrar la puerta y dónde dejar el coche.',
        icono: 'salud',
      },
      {
        t: 'Museos y actos culturales',
        d: 'Exposiciones, inauguraciones y conciertos que agradecen una cabecera del edificio, grabada sin público y combinada después con cámara a pie de sala.',
        icono: 'estrella',
      },
    ],
    vuelo:
      'Un casco apretado pide prudencia: calles con peatones, colegios con horario, azoteas habitadas y grúas de almacén. Preferimos domingos temprano o ratos sin movimiento, despegando de un solar o de la ribera cuando su titular lo consiente. A los responsables de la escultura y de los museos se les explica qué uso tendrán las imágenes. Y toda localización se contrasta en ENAIRE, con las comunicaciones pertinentes por delante.',
    luz: 'La cabeza blanca cambia con el ángulo: sol lateral para modelar las facciones, nubes finas para que aparezca la veta. El cauce, en cambio, agradece el final del día.',
    presupuesto:
      'Grabar trama urbana lleva más preparación que una finca, y eso es lo primero que se valora. A continuación, el número de sedes: oficina, almacén y nave pueden estar en puntas opuestas, o una de ellas en Huitar Mayor. Una pieza con arte exige acordar usos de imagen; las ediciones en inglés o italiano son montaje.',
    preguntas: [
      {
        q: '¿Puedo usar la escultura de Antonio López en un vídeo de empresa hecho con dron?',
        a: 'Consúltalo antes con sus titulares. Que esté al aire libre no aclara por sí solo un uso publicitario, y preferimos que lo tengas confirmado. Si dudas, la dejamos como fondo lejano o montamos una edición en la que no aparezca.',
      },
      {
        q: '¿Hacéis fotografía aérea en el centro urbano de Olula del Río?',
        a: 'Se estudia caso por caso: qué calle, qué horario, cuánta gente y qué marca la cartografía oficial. Cuando el centro no resulta viable, queda la opción de trabajar desde las afueras con focal larga. Te lo contamos antes de que firmes.',
      },
    ],
  },

  purchena: {
    subtitulo: 'Planos aéreos del cerro, la vega y las calles de una cabeza de partido',
    description:
      'Grabación con dron en Purchena: cerro del castillo, casco histórico y vega. Vídeo y foto aérea para despachos, actos culturales, casas y alojamientos.',
    entradilla:
      'El caserío trepa por la falda de un cerro coronado por los restos de la alcazaba y se asoma a la vega del Almanzora. A 555 metros, con los Filabres al sur y la comarca alta alrededor, Purchena se lee en capas: huerta, tejados, roca, torre. Cada una pide su propia altura.',
    planos: [
      {
        t: 'Torre del Agua',
        d: 'Órbita alta y amplia en torno a la torre y los muros del cerro, con los tejados girando debajo y la sierra cerrando la escena.',
      },
      {
        t: 'De la huerta al cerro',
        d: 'Grúa ascendente que nace entre olivos y bancales, pasa ante las fachadas y se detiene al asomar la cima con su ermita.',
      },
      {
        t: 'Calles en fuga',
        d: 'Avance sobre el eje del casco al amanecer, con las calles todavía vacías y los tejados en sombra marcando líneas hasta la plazoleta de la iglesia.',
      },
    ],
    negocios: [
      {
        t: 'Despachos y asesorías',
        d: 'Abogados, procuradores y gestores a los que acude gente de Sierro, Suflí o Urrácal: una cabecera aérea sitúa el pueblo y da empaque a la presentación.',
        icono: 'maletin',
      },
      {
        t: 'Recreaciones y cultura',
        d: 'Organizadores de actos como los Juegos Moriscos que necesitan planos generales previos, sin público, para abrir el resumen filmado después a pie de calle.',
        icono: 'camara',
      },
      {
        t: 'Casas con historia',
        d: 'Viviendas rehabilitadas del casco y alojamientos pequeños que ganan contexto cuando su tejado aparece junto al cerro, la plaza y la vega.',
        icono: 'casa',
      },
    ],
    vuelo:
      'Los cerros con ruinas suelen tener racha arriba y pájaros en los huecos; por eso la aproximación se hace despacio y por fuera. Al tratarse de patrimonio, se habla con el ayuntamiento antes de rodar los muros de cerca. En el casco hay calles angostas donde se pierde señal si se baja demasiado. Cada punto se mira en ENAIRE y se comunica lo que proceda, con la lista de tomas delante.',
    luz: 'El cerro domina la vega y recibe sol casi todo el día. Con la última claridad, la que llega del lado de Suflí, las ruinas se dibujan mejor que a las doce.',
    presupuesto:
      'Un vídeo del pueblo se concentra en cerro, casco y vega, separados por minutos a pie. Sube la dedicación si el cliente trabaja también en Laroya, Somontín o Urrácal y quiere esos pueblos en pantalla, porque cada uno requiere su comprobación. Un acto con público añade cámaras en tierra y un plan alternativo.',
    preguntas: [
      {
        q: '¿Se pueden hacer tomas aéreas durante un acto con público en Purchena?',
        a: 'Encima de la gente lo descartamos como punto de partida. Lo razonable es grabar antes el escenario vacío y los alrededores, y cubrir el acto con cámaras en tierra. Si el organizador plantea otra cosa, se estudia con la administración competente.',
      },
      {
        q: '¿Qué presupuesto necesita un despacho que solo quiere una cabecera con dron?',
        a: 'Uno corto: dos o tres planos del pueblo y del edificio, montados en pocos segundos. Cuéntanos la dirección y dónde se verá la pieza, y te enviamos una propuesta cerrada que separa lo incluido de lo que quedaría fuera.',
      },
    ],
  },

  oria: {
    subtitulo: 'Vídeo y fotografía aérea a mil metros, entre almendros, ganado y cortijadas dispersas',
    description:
      'Grabación con dron en Oria: basílica, sierra, cortijadas y ganado a más de mil metros. Vídeo y fotografía aérea para queserías, fincas y turismo rural.',
    entradilla:
      'Más de mil metros de altitud y un término de 235 kilómetros cuadrados por el que se reparten La Rambla de Oria, Los Cerricos, El Ogarite o El Margen. El casco se arracima en torno a su basílica y a los restos del castillo; fuera, almendro, pasto y monte bajo la Sierra de las Estancias.',
    planos: [
      {
        t: 'Basílica y tejados',
        d: 'Espiral alrededor de la basílica de las Mercedes que abre el radio en cada vuelta hasta abarcar el casco y los restos del castillo.',
      },
      {
        t: 'Nieve en el almendral',
        d: 'Cenital sobre troncos oscuros y suelo blanco, si ese invierno nieva, con las huellas del ganado como guía del movimiento por el cuadro.',
      },
      {
        t: 'De cortijo en cortijo',
        d: 'Persecución pausada de un todoterreno por pistas entre Los Cerricos y El Margen, condensada en una secuencia donde la luz va cambiando.',
      },
    ],
    negocios: [
      {
        t: 'Embutidos y quesos',
        d: 'Obradores que venden origen: el vídeo empieza en el pasto a mil metros, acompaña al rebaño y entra en la sala de curación con cámara de mano.',
        icono: 'restaurante',
      },
      {
        t: 'Fincas y ganaderías',
        d: 'Explotaciones extensas cuyo tamaño no se aprecia en la puerta; imágenes altas de lindes, balsas y cercados valen para vender, arrendar o justificar mejoras.',
        icono: 'hoja',
      },
      {
        t: 'Turismo de interior',
        d: 'Casas de aldea y rutas que se anuncian con frío, cielo y chimenea, y que precisan un material de invierno y otro de primavera.',
        icono: 'sol',
      },
    ],
    vuelo:
      'La altitud se nota: las baterías rinden menos con frío, el aire es más fino y las rachas llegan sin obstáculos. Llevamos recambio y acortamos las tomas cuando el termómetro baja. En el monte hay rapaces, cazadores en temporada y ganado suelto con perros, así que se pregunta en cada finca. ENAIRE se consulta paraje por paraje, pues de La Rambla de Oria a El Negro hay mucho término.',
    luz: 'Cielo transparente y sombras duras en invierno. El pueblo está en ladera de solana, así que la mañana entra limpia; el ocaso llega frío y pronto tras los cerros.',
    presupuesto:
      'Aquí pesa sobre todo el camino. Son cuarenta y seis kilómetros desde Vera y luego pistas lentas entre pedanías, de modo que un encargo con tres cortijadas ocupa lo que en la costa darían seis sitios. La nieve o la flor obligan a estar pendientes del tiempo y a guardar fechas de reserva.',
    preguntas: [
      {
        q: '¿Tiene sentido un vídeo con dron en Oria en pleno invierno?',
        a: 'Mucho, con precauciones. El frío recorta la autonomía y la niebla o el hielo tumban cualquier plan, pero los días despejados dejan un aire limpísimo. Fijamos una fecha y otra de repuesto, y miramos el parte la víspera para decidir.',
      },
      {
        q: '¿Ayuda la fotografía aérea a vender una finca de muchas hectáreas?',
        a: 'Bastante, porque una propiedad grande se juzga mal desde el camino. Combinamos una general con los lindes señalados en edición y detalles de agua, accesos y edificaciones. Los límites los marca tu documentación catastral: la foto ilustra y no mide.',
      },
    ],
  },

  albox: {
    subtitulo: 'Fotografía y vídeo aéreo para comercio, naves y hasta el santuario de la sierra',
    description:
      'Grabación con dron en Albox: mercado del martes, rambla, naves y santuario del Saliente. Vídeo aéreo para tiendas, instaladores e inmobiliarias.',
    entradilla:
      'Una rambla ancha parte el casco, y a ambos lados se extienden barrios, comercios y naves hasta donde empiezan los almendros. Albox es término grande, 168 kilómetros cuadrados: arriba, en la Sierra de las Estancias, espera el santuario del Saliente; más cerca, La Aljambra, El Cañico y Locaiba, con casas de campo sueltas.',
    planos: [
      {
        t: 'Eje de la rambla',
        d: 'Travelling centrado en el cauce, con las dos mitades del pueblo casi simétricas y las calles abriéndose a izquierda y derecha como un peine.',
      },
      {
        t: 'Santuario del Saliente',
        d: 'Revelado frontal: la cámara remonta la ladera del monte Roel, asoma el santuario y sigue subiendo hasta que la sierra llena el resto.',
      },
      {
        t: 'Nave al ocaso',
        d: 'Arco suave alrededor de una empresa con la fachada encendida y los últimos coches saliendo del aparcamiento, buen cierre para un vídeo corporativo.',
      },
    ],
    negocios: [
      {
        t: 'Tiendas y mercado',
        d: 'El martes hay ambiente y el resto de la semana toca recordarlo: imágenes generales del centro, sin caras reconocibles, para anunciar el comercio local.',
        icono: 'tienda',
      },
      {
        t: 'Placas solares y tejados',
        d: 'Instaladores que trabajan en La Aljambra o El Cañico y enseñan cubierta, orientación de los paneles y remates, justo lo que desde abajo se escapa.',
        icono: 'edificio',
      },
      {
        t: 'Inmobiliarias de campo',
        d: 'Necesitan explicar lo cerca que queda del centro una casa en Locaiba o Las Labores; un mapa animado con planos reales lo resuelve.',
        icono: 'casa',
      },
    ],
    vuelo:
      'Día de mercado, día sin dron sobre la gente: ese plano se hace temprano, durante el montaje, o desde lejos. La rambla canaliza viento y en las barriadas abundan los cables entre postes. El Saliente está en plena sierra, con un tiempo distinto al del pueblo y peregrinos en determinadas épocas, así que se habla con quien lo cuida. Previamente se revisa ENAIRE y se cursa lo que pida.',
    luz: 'La rambla baja de norte a sur, de modo que a mediodía sus dos márgenes reciben una luz pareja. Al santuario le sienta la tarde, con el valle ya en sombra.',
    presupuesto:
      'Centro, naves y barriadas se combinan bien en un recorrido. El santuario es harina de otro costal: queda lejos del casco y pide su propia salida, con espera de luz y consulta previa. Para un comercio, todo depende de cuántas versiones quieras: pantalla del local, vertical para redes y quizá otra de Navidad.',
    preguntas: [
      {
        q: '¿Se puede grabar el mercado de los martes de Albox desde el aire?',
        a: 'Por encima de los puestos llenos no es buena idea. Proponemos el montaje al alba, una vista lejana con teleobjetivo y el bullicio con cámara en mano. Mezclado, el espectador percibe el mercado entero y nadie tiene un aparato encima.',
      },
      {
        q: '¿Cómo pido presupuesto de dron para varias instalaciones solares?',
        a: 'Mándanos una lista con la ubicación de cada tejado, si el dueño está avisado y qué quieres enseñar. Ordenamos las paradas por cercanía, revisamos una a una las condiciones del lugar y te devolvemos una propuesta cerrada por el conjunto.',
      },
    ],
  },

  macael: {
    subtitulo: 'Cámara aérea en el anfiteatro blanco de las canteras y los talleres que las rodean',
    description:
      'Grabación con dron en Macael: canteras, bancos de mármol y obra en piedra. Vídeo y fotografía aérea industrial coordinada con la dirección de cantera.',
    entradilla:
      'La sierra parece tallada a escuadra: bancos blancos, rampas y plazas de cantera que bajan por la ladera hacia el casco de Macael. Para entender una explotación hacen falta escala y orden, y ahí sirve un vuelo planificado: frente, pista, bloque, camión y, cerrando el horizonte, los Filabres.',
    planos: [
      {
        t: 'Bancos de cantera',
        d: 'Ascenso vertical pegado al frente, escalón a escalón, con una pala cargadora abajo que empieza enorme y termina del tamaño de un juguete.',
      },
      {
        t: 'Bloque en la pista',
        d: 'Seguimiento de un camión cargado por las curvas de la explotación, desde detrás y en picado, coordinado por radio con quien dirige el tráfico.',
      },
      {
        t: 'Blanco en cenital',
        d: 'Plano vertical y abstracto sobre la plaza de cantera, sin horizonte, donde solo las líneas de corte y las sombras ordenan la imagen.',
      },
    ],
    negocios: [
      {
        t: 'Canteras y extractoras',
        d: 'Empresas que demuestran frente propio, variedades y volumen a arquitectos y distribuidores, con imágenes que aclaran si extraen, elaboran o revenden la piedra.',
        icono: 'fabrica',
      },
      {
        t: 'Tallistas y escultores',
        d: 'Artesanos cuya obra se entiende mejor colocada: fuentes, fachadas o plazas filmadas en su emplazamiento, con la cantera de origen como arranque.',
        icono: 'estrella',
      },
      {
        t: 'Estudios de arquitectura',
        d: 'Proyectistas que presentan un edificio en blanco Macael y quieren contar el viaje completo del material, de la ladera a la obra terminada.',
        icono: 'documento',
      },
    ],
    vuelo:
      'En una cantera activa se entra con la dirección al tanto: horarios de voladura, hilo diamantado trabajando, maquinaria y zonas vetadas. Llevamos casco y chaleco, y nadie despega hasta recibir el aviso. El polvo ensucia sensores, la piedra clara engaña a la exposición y en verano el aire caliente sube por los frentes. Lo que diga ENAIRE para esa ladera se atiende antes que el guion.',
    luz: 'El mármol pide sol inclinado y filtro: con la luz de las doce los bancos se funden en una mancha. Salen mejor recién amanecido o bajo una capa de nubes altas.',
    presupuesto:
      'Dentro de una explotación manda el plan de seguridad: acreditaciones, acompañante y ventanas de trabajo que alargan cualquier plano. Comparar el estado del frente a lo largo del año requiere visitas repetidas. En cambio, si cantera y taller son del mismo grupo, un solo desplazamiento da material para la web, la feria y el catálogo.',
    preguntas: [
      {
        q: '¿Qué necesita una empresa de drones para entrar en una cantera de Macael?',
        a: 'El visto bueno de la explotación y una reunión breve con quien lleva la prevención. Ahí se fijan accesos, equipos de protección, canal de radio y tomas posibles. Pide además a cualquier proveedor su registro de operador y el seguro en vigor.',
      },
      {
        q: '¿Sirve un vídeo aéreo de cantera para convencer a un arquitecto?',
        a: 'Ayuda a mostrar de dónde sale el material, cómo se selecciona y en qué volumen se trabaja. Nosotros lo montamos junto a primeros planos de veta a pie de bloque, porque el tono se aprecia de cerca y la dimensión, desde lejos.',
      },
    ],
  },

  albanchez: {
    subtitulo: 'Tomas aéreas de un valle corto de los Filabres, con olivos, huertos y almendro en flor',
    description:
      'Grabación con dron en Albánchez: valle de huertos, olivos y almendros en los Filabres. Vídeo y fotografía aérea de cortijos, huertas y senderos.',
    entradilla:
      'Casas blancas reunidas en torno a la iglesia de la Encarnación, un río que casi siempre es rambla y laderas de olivo y almendro a cada mano. Albánchez ocupa un pliegue de los Filabres y su agua baja al norte, hacia Cantoria. La cámara sigue ese hilo verde entre montes pardos.',
    planos: [
      {
        t: 'Hilo verde del valle',
        d: 'Vuelo de acompañamiento aguas abajo, con los huertos serpenteando en el centro y las pendientes secas cerrando la imagen por las dos bandas.',
      },
      {
        t: 'Flor en las laderas',
        d: 'Subida casi paralela al suelo por un almendral en flor, hasta que la cresta deja pasar el cielo y el plano por fin respira.',
      },
      {
        t: 'Torre de la iglesia',
        d: 'Paralaje corto con el campanario cerca y los montes de Líjar detrás, hecho temprano, cuando aún no hay coches que distraigan en las calles.',
      },
    ],
    negocios: [
      {
        t: 'Casas rurales y cortijos',
        d: 'Alojamientos que necesitan explicar una carretera de montaña y lo que espera al final: huerta, fresco nocturno y senderos que salen de la puerta.',
        icono: 'casa',
      },
      {
        t: 'Huerta y olivar',
        d: 'Productores de aceite, cítricos o almendra que retratan bancales y acequias para contar una cosecha pequeña a clientes que compran directamente.',
        icono: 'hoja',
      },
      {
        t: 'Clubes de senderismo',
        d: 'Quien organiza rutas hacia Cóbdar o Líjar puede enseñar desnivel, sombra y puntos de descanso con un repaso aéreo de la senda.',
        icono: 'equipo',
      },
    ],
    vuelo:
      'En un valle cerrado la señal se corta al doblar una loma, de manera que elegimos despegues altos y movimientos breves. Al atardecer corre brisa pendiente abajo. Puede haber líneas que crucen de monte a monte, casi invisibles, y vecinos mayores a los que se avisa para que el zumbido no los sobresalte. El mapa de ENAIRE se abre para el casco y otra vez para cada cortijo, y se pide lo que toque.',
    luz: 'El monte recorta las horas: el fondo del valle despierta tarde y se apaga pronto. En las horas centrales hay margen, y la cresta conserva el último dorado.',
    presupuesto:
      'Con seis centenares escasos de vecinos en el núcleo y treinta y cinco kilómetros cuadrados, un vídeo del pueblo se cubre con pocas posiciones. Lo alargan la floración, corta y caprichosa, y las sendas a las que se llega andando con el equipo al hombro. Incluir Líjar, Cóbdar o Cantoria en la ruta reparte el viaje.',
    preguntas: [
      {
        q: '¿Cuánto dura la flor del almendro en Albánchez para grabarla con dron?',
        a: 'Unas pocas semanas repartidas por altura: primero las laderas bajas y soleadas, después las umbrías. La lluvia o un vendaval la acortan sin avisar. Por eso acordamos un margen de días y te pedimos una foto del campo antes de salir.',
      },
      {
        q: '¿Pueden varios negocios pequeños encargar juntos la fotografía aérea del pueblo?',
        a: 'Es una buena fórmula. Se graba el valle una vez y cada casa, bar o finca recibe una edición con sus propias tomas. Conviene que alguien haga de interlocutor y que el reparto y los usos consten por escrito.',
      },
    ],
  },
};
