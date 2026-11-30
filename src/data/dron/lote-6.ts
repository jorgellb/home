import type { DronLocal } from './tipos';

export const DRON_6: Record<string, DronLocal> = {
  'bentarique': {
    subtitulo: 'Naranjos, granados y cauce del Andarax filmados con calma desde el aire',
    description: 'Grabación con dron en Bentarique: la vega de frutales del bajo Andarax, casas blancas y ladera seca en foto y vídeo aéreo para casas rurales y fincas.',
    entradilla: 'El término apenas suma 11 kilómetros cuadrados y el aire lo explica de un golpe: una mancha de frutales pegada al Andarax, el caserío blanco en el borde y, sin transición, laderas pardas. Una grabación con dron en Bentarique vive de ese choque entre huerta mojada y monte sediento.',
    planos: [
      { t: 'Cenital a la huerta', d: 'Cámara mirando al suelo y avance lento sobre los bancales: copas de naranjo, caminos de tierra, manchas de granado y la línea de la acequia dibujan un tablero irregular.' },
      { t: 'Salida del caserío', d: 'Arrancamos con las casas blancas llenando el cuadro y retrocedemos en ascenso, hacia el norte, hasta descubrir la vega completa, con la sierra de Gádor cerrando el sur.' },
      { t: 'Travelling del río', d: 'Recorrido lateral junto al Andarax, aguas abajo hacia Terque, con cañas y frutales a un lado y piedra desnuda al otro; sirve de arranque para cualquier pieza.' },
    ],
    negocios: [
      { t: 'Casas rurales de huerta', d: 'Quien alquila una casa entre frutales necesita que el huésped entienda dónde dormirá: a qué distancia queda el río, qué ve la terraza, cuánto silencio hay.', icono: 'casa' },
      { t: 'Fruta de venta directa', d: 'Un agricultor que vende naranjas o granadas por cajas enseña su parcela, el riego y el árbol cargado, y el comprador lejano deja de imaginar un almacén.', icono: 'hoja' },
      { t: 'Ayuntamiento y asociaciones', d: 'Vídeo corto del municipio para ferias, pregones y páginas oficiales, montado con el caserío, la iglesia y los senderos de la vega que usan los caminantes.', icono: 'edificio' },
    ],
    vuelo: 'En un pueblo de poco más de doscientos vecinos, un dron se oye y se comenta, así que avisamos antes a quien vive cerca del despegue y evitamos pasar sobre patios. Los riesgos reales están en la huerta: tendidos eléctricos entre parcelas, gente recogiendo fruta y ramas altas. El punto exacto se consulta en el mapa de ENAIRE y, con eso en la mano, se solicita lo que corresponda.',
    luz: 'El valle corre de oeste a este. Temprano, el sol rasante entra aguas arriba y separa cada hilera de frutales; al mediodía la ladera parda se aplana y conviene parar.',
    presupuesto: 'Huerta y caserío suelen caber en una sola sesión, porque entre ambos se va andando. Crece el trabajo cuando pides el azahar y además la cosecha, que son dos visitas, o cuando la misma grabación debe salir en piezas distintas para ficha de alojamiento, redes y feria. También cuenta conseguir acceso a fincas ajenas.',
    preguntas: [
      { q: '¿Cuándo conviene grabar la huerta de Bentarique desde el aire?', a: 'Depende de lo que vendas. Con el azahar de primavera hay verde tierno; en otoño, granadas y hojas que amarillean; en invierno, naranjas en el árbol. Dinos el producto y elegimos semana contigo, dejando otra fecha apuntada por si sopla viento.' },
      { q: '¿Un dronista trabaja cerca de las casas de un pueblo tan recogido?', a: 'Se decide sobre el plano: calles estrechas, vecinos y cables mandan. Muchas veces basta con despegar desde un bancal, con el visto bueno de su dueño, y encuadrar el caserío desde fuera. Antes revisamos la zona y tramitamos lo necesario.' },
    ],
  },

  'alhama-de-almeria': {
    subtitulo: 'Balcón sobre el valle, aguas termales y calles en pendiente, en foto y vídeo aéreo',
    description: 'Grabación con dron en Alhama de Almería para hoteles, clínicas, comercios y viviendas: el pueblo termal, la sierra de Gádor y el valle del Andarax.',
    entradilla: 'A 520 metros, el pueblo natal de Nicolás Salmerón se asoma al Andarax desde las primeras rampas de la sierra de Gádor. Desde arriba, Alhama de Almería se lee en tres capas: calles y plazas apretadas, bancales que bajan hacia la vega y, al fondo, lomas claras gastadas por el agua.',
    planos: [
      { t: 'Revelado del valle', d: 'La cámara sube por detrás de las últimas casas, mirando a una fachada encalada, y al superar las cubiertas descubre la vega del Andarax abierta hacia el norte.' },
      { t: 'Órbita al balneario', d: 'Círculo amplio alrededor del edificio termal, con separación suficiente para respetar a los bañistas y radio constante, hasta que la sierra releva al pueblo en el fondo.' },
      { t: 'Bancales en diagonal', d: 'Vuelo oblicuo sobre las terrazas de cultivo que escalonan la pendiente; los muros de piedra marcan líneas que la vista sigue, una tras otra, hasta el casco.' },
    ],
    negocios: [
      { t: 'Hoteles y salud termal', d: 'El cliente que busca descanso quiere ver entorno, accesos y aparcamiento antes de reservar; una toma aérea tranquila responde mejor que otro primer plano de piscina.', icono: 'salud' },
      { t: 'Viviendas en venta', d: 'Una inmobiliaria o un particular muestra la distancia al centro, la orientación de la terraza y las vistas al valle sin que el interesado conduzca hasta aquí.', icono: 'casa' },
      { t: 'Comercio y servicios comarcales', d: 'Talleres, clínicas o asesorías que atienden a los pueblos de la Alpujarra baja pueden situarse en el mapa con un plano aéreo de calle y entrada.', icono: 'tienda' },
    ],
    vuelo: 'Por estas calles vive y pasa bastante más gente que en los municipios vecinos, de modo que el casco exige otra disciplina: horas de poco tránsito, zona de despegue despejada y nadie debajo de la trayectoria. En torno a las instalaciones termales cuidamos además la intimidad de quien se baña. Miramos las coordenadas concretas en ENAIRE y dejamos pedidos o comunicados los trámites que salgan; si la sierra descuelga rachas, se espera.',
    luz: 'Orientado al norte y con Gádor a la espalda, el casco pierde sol pronto en invierno. Elegimos media mañana para fachadas y última hora para dorar las lomas de enfrente.',
    presupuesto: 'Un hotel con una sola terraza se resuelve distinto que una campaña municipal con plazas, manantial, senderos y mirador. Suman horas las escenas con figurantes, los interiores rodados con cámara en mano y las versiones subtituladas. Restan las decisiones tomadas antes: lista de planos aprobada, persona de contacto en el edificio y un día entre semana.',
    preguntas: [
      { q: '¿Podéis grabar el alojamiento mientras hay clientes en la piscina?', a: 'Preferimos no hacerlo. Planeamos la toma con la dirección, en un hueco sin bañistas o con personas que hayan aceptado salir, y filmamos desde un lateral. Así el vídeo aéreo queda limpio y nadie aparece sin saberlo.' },
      { q: 'Tengo una inmobiliaria en Alhama de Almería: ¿vídeo con dron o fotografía aérea?', a: 'Para el portal suelen bastar tres o cuatro fotos: parcela, entorno y vistas. El vídeo compensa en fincas con terreno, casas con panorámica o promociones. Cuéntanos cuántos inmuebles llevas y los agrupamos en una misma ruta de trabajo.' },
    ],
  },

  'alhabia': {
    subtitulo: 'Donde el Nacimiento busca al Andarax: parras, cítricos y colinas claras vistos desde el cielo',
    description: 'Piloto y grabación con dron en Alhabia: confluencia de ríos, parrales, cítricos y lomas del bajo Andarax en vídeo y fotografía aérea para tu empresa.',
    entradilla: 'Pocos sitios del bajo Andarax se entienden tan bien en planta como este. El río Nacimiento llega desde el norte, el Andarax desde el oeste, y entre ambos cauces quedan cultivos, casas y lomas arcillosas. Grabar Alhabia desde el aire es, sobre todo, contar un cruce de valles.',
    planos: [
      { t: 'Unión de los cauces', d: 'Cenital que gira despacio sobre su eje mientras los dos lechos pedregosos se juntan en el encuadre; funciona como mapa de apertura para explicar el territorio.' },
      { t: 'Hileras de parral', d: 'Seguimiento paralelo a las parras, a la velocidad de alguien que camina, para que postes, alambres y hojas pasen delante de la cámara con ritmo de tren.' },
      { t: 'Paralaje de lomas', d: 'Desplazamiento lateral con teleobjetivo: las colinas erosionadas se mueven más despacio que el pueblo y el relieve gana profundidad sin necesidad de acercarse a las viviendas.' },
    ],
    negocios: [
      { t: 'Uva y cítricos', d: 'Productores y comercializadoras enseñan parcela, poda y recolección a compradores de fuera; el plano aéreo demuestra superficie cultivada y orden, dos cosas que una caja cerrada calla.', icono: 'hoja' },
      { t: 'Talleres y almacenes', d: 'Una nave junto a la carretera gana con una toma de accesos, patio de carga y rutas de salida hacia los demás pueblos del valle.', icono: 'fabrica' },
      { t: 'Fiestas y cultura', d: 'Peñas, bandas y comisiones quieren recordar un día grande; se filma el ambiente desde fuera del gentío y se completa con cámara a pie de calle.', icono: 'estrella' },
    ],
    vuelo: 'El lecho de los ríos parece una pista abierta, pero por él cruzan líneas eléctricas, caminos agrícolas y, según la época, aves que descansan entre las cañas. Reconocemos a pie los obstáculos y marcamos un punto de regreso. Si en el parral hay cuadrillas, nos coordinamos con el encargado. El visor de ENAIRE dirá qué condicionantes tiene cada coordenada y de ahí salen las gestiones previas; sobre un gentío no pasamos.',
    luz: 'Al estar en el fondo, a 295 metros, el pueblo tarda en recibir el primer sol. Las lomas arcillosas piden tarde avanzada, cuando cada surco proyecta sombra y sale textura.',
    presupuesto: 'Cambia según lo que haya que explicar. Una parcela y su almacén forman un encargo compacto; seguir la uva desde el brote hasta el camión obliga a volver varias veces al año. Influyen el acceso a cada finca, los planos en movimiento con vehículo, la narración o los rótulos en otro idioma y cuántos formatos finales quieras.',
    preguntas: [
      { q: '¿Grabáis una campaña agrícola completa en Alhabia?', a: 'Sí, repartida en visitas. Acordamos contigo los momentos que importan, por ejemplo poda, hoja, racimo y corte, repetimos los mismos encuadres desde idéntico punto y al final montamos una pieza con el paso de las estaciones.' },
      { q: '¿Qué necesita un operador de drones para empezar a prepararlo?', a: 'Una ubicación en el mapa, el objetivo del vídeo y el permiso del propietario del terreno. Con ello estudiamos accesos, cables y requisitos de vuelo. A cualquier empresa de drones que compares, pídele registro de operador y póliza en vigor.' },
    ],
  },

  'alsodux': {
    subtitulo: 'Cortados, barrancos y un puñado de casas blancas para quien fotografía paisaje y silencio',
    description: 'Grabación con dron en Alsodux: barrancos, taludes de arcilla y río Nacimiento en tomas aéreas para turismo rural, producciones y proyectos de paisaje.',
    entradilla: 'Con poco más de un centenar de vecinos y 20 kilómetros cuadrados de término, lo que domina es el relieve: taludes claros, barranqueras que se ramifican y un hilo verde siguiendo al río Nacimiento. Alsodux, desde un dron, parece una isla de cal en mitad de tierra arrugada.',
    planos: [
      { t: 'Borde del cortado', d: 'Avanzamos pegados a la meseta, con tierra llenando media imagen, y al rebasar el filo la cámara cae hacia el barranco: vértigo sin necesidad de acelerar.' },
      { t: 'Cenital de cárcavas', d: 'Toma perpendicular al terreno en la que desaparece el horizonte; los surcos se ramifican como nervios de hoja y una persona caminando da la escala.' },
      { t: 'Llegada al pueblo', d: 'Aproximación frontal por encima del Nacimiento que arranca entre cañas y termina, ya en elevación suave, con las casas centradas contra la ladera.' },
    ],
    negocios: [
      { t: 'Alojamientos de retiro', d: 'Casas para escribir, descansar o teletrabajar venden aislamiento: un plano que se aleja hasta dejar el tejado diminuto entre lomas lo explica sin texto.', icono: 'sol' },
      { t: 'Productoras y fotógrafos', d: 'Equipos que buscan localización árida contratan un dronista para sus recursos aéreos y material de exploración antes de traer técnicos y actores.', icono: 'camara' },
      { t: 'Senderismo y geología', d: 'Guías, colegios y asociaciones muestran rutas, desniveles y formas del terreno; una secuencia aérea ayuda a preparar la salida y a valorar dificultad.', icono: 'globo' },
    ],
    vuelo: 'Entre paredes el aire hace cosas raras: calma arriba, rebufo abajo, y la señal de posición se debilita si el aparato queda encajonado. Por eso probamos primero en abierto, mantenemos contacto visual y no bajamos a grietas estrechas. En los cortados pueden criar rapaces, así que observamos antes de acercarnos y cambiamos de pared si hay actividad. El lugar concreto se revisa en ENAIRE y se cursa cuanto haga falta.',
    luz: 'Los taludes casi blancos queman la imagen a mediodía. Preferimos la primera hora o el final de la tarde, con filtros neutros, para conservar detalle en la arcilla y sombra en los barrancos.',
    presupuesto: 'Llegar a los mejores encuadres pide caminar con el equipo, y eso pesa más que los minutos de vuelo. Se nota también si necesitas exploración previa de localizaciones, amanecer y atardecer en jornadas diferentes o material en bruto con perfil de color plano para etalonarlo tú. El casco es pequeño y apenas añade tiempo.',
    preguntas: [
      { q: '¿Puedo contratar solo las tomas aéreas para mi documental?', a: 'Claro. Entregamos los clips ordenados por escena, con perfil de color acordado y nombre de archivo claro, y el montaje lo hace tu equipo. Conviene mandarnos guion o referencias para ajustar velocidad, óptica y sentido del movimiento.' },
      { q: '¿Hace falta permiso para filmar los barrancos de Alsodux?', a: 'Cada punto tiene su respuesta. Hay que comprobar el espacio aéreo, la propiedad del suelo y si alguna norma municipal afecta al rodaje. Lo estudiamos con las coordenadas que elijas y te contamos por escrito qué procede.' },
    ],
  },

  'terque': {
    subtitulo: 'Memoria de la uva del barco, fachadas nobles y vega, filmadas con movimientos lentos',
    description: 'Empresa de grabación con dron en Terque: casas de la época uvera, museos, vega y río en vídeo y foto aérea para turismo cultural, alojamientos y vecinos.',
    entradilla: 'La uva de embarque dejó en Terque casas de buena planta y, más tarde, museos que cuentan aquella vida. Eso se ve a pie; el aire añade lo que falta: cuánta vega la sostenía, por dónde corre el Andarax y qué cerca quedan Alhabia y Bentarique.',
    planos: [
      { t: 'Fachadas en travelling', d: 'Avance recto siguiendo una calle del casco, a primera hora y sin público, con las casas burguesas desfilando a un costado hasta desembocar en campo abierto.' },
      { t: 'Del balcón a la vega', d: 'Empezamos en un balcón de forja elegido contigo y retrocedemos elevándonos; primero aparece el tejado, luego el pueblo y finalmente los naranjos junto al río.' },
      { t: 'Arco sobre la ribera', d: 'Semicírculo de oeste a este que mantiene el caserío centrado mientras el fondo cambia: sierra, bancales, cauce y las lomas desnudas del otro lado.' },
    ],
    negocios: [
      { t: 'Museos y patrimonio', d: 'Una visita cultural se vende mejor si el viajero ve el pueblo entero antes de la vitrina; el plano aéreo abre la pieza y ordena el recorrido.', icono: 'edificio' },
      { t: 'Casas con historia', d: 'Propietarios de viviendas antiguas que las alquilan, rehabilitan o venden documentan cubiertas, patios y entorno con fotografías que una cámara de calle no alcanza.', icono: 'casa' },
      { t: 'Eventos y recreaciones', d: 'Jornadas, mercados de época o encuentros culturales necesitan un resumen breve; combinamos tomas desde fuera del recinto con planos cercanos de gente y objetos.', icono: 'estrella' },
    ],
    vuelo: 'Los tejados viejos mandan respeto: aleros, antenas, chimeneas y cables que cruzan de fachada a fachada. No metemos el aparato por callejones; trabajamos desde los bordes y cerramos el encuadre con la óptica larga. Cuando hay visitantes en la puerta de un museo, se espera o se cambia el orden. El mapa de ENAIRE marca las condiciones del sitio y, según indique, preparamos solicitud o aviso.',
    luz: 'Las cornisas y rejas piden sol de costado, que perfila el relieve. Hacemos el casco a media mañana y guardamos la vega para la tarde, con naranjos a contraluz.',
    presupuesto: 'Influye cuánto patrimonio quieras mostrar. Documentar una sola casa lleva poco; enlazar museos, calles, antiguos parrales y entrevistas convierte el dron en parte de un rodaje mayor. A eso se añaden documentación histórica, voz en off, fotografías de archivo que restaurar y el permiso de cada propietario cuando entramos en patios o azoteas.',
    preguntas: [
      { q: '¿Se pueden mezclar imágenes aéreas con el interior de un museo en Terque?', a: 'Sí, y suele quedar bien: la toma exterior sitúa y una cámara estabilizada recorre las salas. Necesitamos autorización del centro, horarios sin visitas y saber qué piezas no deben filmarse. El empalme entre ambas se planifica antes.' },
      { q: '¿Sirve la fotografía aérea para revisar una cubierta antigua?', a: 'Ayuda a ver tejas movidas, canalones o vegetación y a enseñárselo al arquitecto o al albañil, aunque no sustituye un informe técnico. Fotografiamos con detalle desde varios lados y entregamos las imágenes numeradas según un croquis.' },
    ],
  },

  'santa-cruz-de-marchena': {
    subtitulo: 'El valle del Nacimiento, olivares en pendiente y un casco tranquilo, grabados desde el aire',
    description: 'Grabación con dron en Santa Cruz de Marchena: valle del Nacimiento, olivos, almendros y casco blanco. Vídeo aéreo para fincas, aceite y turismo rural.',
    entradilla: 'Aguas arriba de Alsodux, el valle del Nacimiento se estrecha y el pueblo se acomoda entre el cauce y la ladera. Olivos, almendros y huertos forman franjas finas. La vista aérea de Santa Cruz de Marchena enseña esa costura verde que desde la carretera solo se intuye.',
    planos: [
      { t: 'Remonte del valle', d: 'Volamos río arriba, hacia el noroeste, manteniendo el cauce en el tercio inferior; las laderas se van cerrando y el pueblo asoma tras una curva.' },
      { t: 'Olivar en abanico', d: 'Giro corto alrededor de un olivo viejo que se abre en espiral, de tronco a copa y de copa a parcela, hasta contar toda la finca.' },
      { t: 'Tejados en descenso', d: 'Comenzamos con la ladera llena de luz y bajamos en línea recta hasta la altura de las azoteas, a distancia prudente, con el monte de respaldo.' },
    ],
    negocios: [
      { t: 'Aceite y almendra', d: 'Un productor pequeño enseña de dónde sale lo que envasa: pendiente, separación entre árboles, manera de recoger. Las tomas valen para web, etiqueta y ficha comercial.', icono: 'hoja' },
      { t: 'Rehabilitación rural', d: 'Constructores y dueños de casas antiguas registran el antes y el después con encuadres calcados, y el cambio de cubiertas y patios se comprende en segundos.', icono: 'equipo' },
      { t: 'Caminos y naturaleza', d: 'Guías de ruta, clubes de montaña o concejalías presentan un sendero mostrando su trazado real, los cruces con el río y el lugar donde conviene descansar.', icono: 'sol' },
    ],
    vuelo: 'El valle encajonado condiciona todo. Si la brisa sube por el cauce, el regreso gasta más batería de la prevista, así que reservamos margen y no apuramos distancias. Hay bancales con cables a media ladera y vecinos, perros o cabras donde menos se espera. Consultamos ENAIRE con la posición precisa del despegue, resolvemos lo que pida ese visor y avisamos a los propietarios de los olivares implicados.',
    luz: 'Las paredes recortan el día: el sol alcanza el fondo más tarde y se marcha antes que en la vega abierta. La franja central de la mañana es la más aprovechable.',
    presupuesto: 'Una parcela accesible en coche y el casco componen un trabajo sencillo. Se alarga si los olivares están dispersos por pistas, si hay que enlazar la escena con Alsodux o Alhabia, o si prefieres repetir en recolección. El montaje también decide: un clip corto para redes ocupa poco, mientras que una presentación con locución lleva bastante más mesa.',
    preguntas: [
      { q: '¿Qué aporta un vídeo con dron a un olivar tan pequeño?', a: 'Justamente enseña su tamaño como virtud: árboles contados, pendiente, trabajo a mano. Con dos o tres tomas aéreas y planos de cosecha a pie se arma una historia corta que el comprador reconoce en la botella.' },
      { q: '¿Atendéis Santa Cruz de Marchena aunque la oficina esté en Vera?', a: 'Sí, el equipo se desplaza con todo el material. Para aprovechar el viaje conviene cerrar antes la lista de planos y una fecha alternativa; el traslado queda reflejado en el documento que firmas y no aparece después.' },
    ],
  },

  'huecija': {
    subtitulo: 'Parrales, convento y ladera norte de Gádor contados con fotografía y vídeo aéreo',
    description: 'Vídeo y grabación con dron en Huécija: parrales, olivos y antiguo convento al pie de la sierra de Gádor. Piloto, permisos y montaje para tu negocio.',
    entradilla: 'Al pie de la cara norte de Gádor, Huécija queda un escalón por encima del río: 410 metros de altitud, con la vega de Bentarique abajo y la montaña encima. Desde el aire se aprecia la transición, de los parrales a los olivos y de ahí al monte pelado.',
    planos: [
      { t: 'Bajo y sobre la parra', d: 'Primero una cámara de mano avanza bajo el emparrado; después el dron toma el relevo justo por encima y la hoja se convierte en alfombra continua.' },
      { t: 'Órbita al convento', d: 'Vuelta completa y pausada en torno al conjunto del antiguo convento agustino, dejando que la sierra entre y salga del encuadre detrás de los tejados.' },
      { t: 'Subida a la sierra', d: 'El dron despega entre olivos, gana cota siguiendo la pendiente hacia el sur y voltea la cámara para mirar atrás: pueblo, vega y valle de un trazo.' },
    ],
    negocios: [
      { t: 'Viña y parral', d: 'Viticultores que venden uva de mesa o elaboran vino propio muestran un cultivo que sorprende fuera de Almería: hojas arriba, racimos colgando y sombra debajo.', icono: 'hoja' },
      { t: 'Hostelería de la zona', d: 'Un bar o restaurante con terraza enseña qué se contempla desde la mesa y cómo se llega, detalles decisivos para quien sube desde la capital.', icono: 'restaurante' },
      { t: 'Administración y cultura', d: 'Entidades que difunden la historia de la antigua taha de Marchena obtienen planos generales del conjunto monumental y su paisaje para paneles, exposiciones o audiovisuales.', icono: 'documento' },
    ],
    vuelo: 'La pendiente engaña: un aparato que mantiene altura respecto al despegue puede quedar muy cerca del suelo unos metros más al sur, y por eso planificamos la ruta con el relieve delante. Sobre el parral hay alambres finos, casi invisibles. Cerca del templo se respetan oficios y visitas. Tras mirar el enclave en ENAIRE sabemos qué comunicar o solicitar, y cuándo es mejor buscar otro emplazamiento.',
    luz: 'La montaña tapa el sol bajo de diciembre y la piedra queda fría. Entre abril y septiembre hay margen de sobra; el parral, en cambio, agradece cielo velado.',
    presupuesto: 'Grabar el convento y sus alrededores es un encargo concentrado. Seguir el ciclo de la parra, de la brotación al corte, ya supone regresar. Otros factores: si hacen falta tomas bajo el emparrado con estabilizador, si el material irá a un museo o a Instagram, y si incluyes Alicún o Terque en la misma salida.',
    preguntas: [
      { q: '¿Cómo se filma un parral si por arriba solo hay hojas?', a: 'Combinando niveles. El plano cenital enseña superficie y dibujo; uno oblicuo, al borde, deja ver racimos y postes; y a pie se recogen manos y luz filtrada. La mezcla da contexto y producto en menos de un minuto.' },
      { q: '¿Qué debería pedir a una empresa de drones antes de encargar algo en Huécija?', a: 'Registro de operador, seguro vigente, ejemplos de trabajo propio y un documento que detalle planos, entregas y qué ocurre si hay mal tiempo. Pregunta también quién pilota. Nosotros contestamos a esas cuestiones antes de fijar fecha.' },
    ],
  },

  'velez-rubio': {
    subtitulo: 'La gran iglesia barroca, el corredor de la A-92N y los campos velezanos desde el aire',
    description: 'Grabación con dron en Vélez-Rubio para empresas, ganaderías, comercios y turismo: iglesia de la Encarnación, campos y sierra en vídeo y foto aérea.',
    entradilla: 'Dos torres barrocas sobresalen de un mar de tejados, la A-92N pasa al lado y, al norte, el Maimón cierra la vista. Con 282 kilómetros cuadrados y pedanías repartidas, Vélez-Rubio da para piezas muy distintas: patrimonio, llanos cultivados, naves junto al corredor y sierra.',
    planos: [
      { t: 'Órbita a las torres', d: 'Recorrido circular alrededor de la Encarnación, con las dos torres alineándose y separándose; la cantería destaca sobre cubiertas de teja y campos al fondo.' },
      { t: 'Entrada por la A-92N', d: 'Desplazamiento lateral, a distancia segura del tráfico, que sigue el corredor hacia el este y coloca naves, accesos y pueblo dentro de un mismo relato.' },
      { t: 'Almendros en flor', d: 'Vuelo entre filas blancas y rosas a finales del invierno, alternando avance y subida, con la sierra todavía nevada si el año lo permite.' },
    ],
    negocios: [
      { t: 'Naves y logística', d: 'Empresas del corredor entre Granada y Murcia enseñan patio, muelles y salida a la autovía, información que un cliente lejano pregunta siempre por teléfono.', icono: 'fabrica' },
      { t: 'Ganadería y campo', d: 'Explotaciones extensivas documentan pastos, instalaciones y manejo para compradores, certificadoras o seguros, filmando al ganado desde lejos para que no se altere.', icono: 'hoja' },
      { t: 'Comercio y profesionales', d: 'Despachos, clínicas y tiendas que atienden a toda la comarca arrancan su vídeo corporativo situando la calle, el aparcamiento y el ambiente del centro.', icono: 'maletin' },
    ],
    vuelo: 'Parte del término entra en el Parque Natural Sierra María-Los Vélez, y la respuesta cambia según dónde se despegue: casco, campo o ladera protegida. Por eso estudiamos cada coordenada en ENAIRE y, si toca, consultamos al espacio protegido con antelación. En el centro pesan las calles con comercio y el entorno de la iglesia; junto a la autovía, no distraer a conductores. En primavera respetamos a las rapaces que crían.',
    luz: 'A 838 metros el aire suele estar limpio y el frío deja cielos duros. La fachada barroca la estudiamos con la carta solar; los campos, con sol bajo de febrero.',
    presupuesto: 'La separación entre escenas es lo que más mueve el encargo. Un despacho del centro se cubre desde una base; una ganadería con fincas apartadas o un recorrido que incluya El Espadín exige traslados y varias esperas. Cuentan asimismo los trámites ligados al parque, la nieve o la floración si las quieres en imagen y el número de idiomas.',
    preguntas: [
      { q: '¿Trabajáis en Vélez-Rubio para empresas con clientes en Murcia y Granada?', a: 'Sí, y el guion lo tiene en cuenta: primero se sitúa la empresa en el corredor, luego se ven instalaciones y equipo. Preparamos cortes por mercado, con rótulos o mapas diferentes, a partir del mismo rodaje.' },
      { q: '¿Un piloto de drones puede grabar la iglesia de la Encarnación?', a: 'Habrá que comprobarlo para la fecha concreta: está en pleno casco, con vecinos y tráfico alrededor. Según el resultado se plantea un vuelo desde un punto abierto, o se recurre a mástil y cámara de suelo para completar.' },
    ],
  },

  'velez-blanco': {
    subtitulo: 'Un castillo renacentista, pinares y llanos cerealistas para filmar con respeto y paciencia',
    description: 'Grabación con dron en Vélez-Blanco: castillo de los Fajardo, pinares y llanos de Topares en vídeo y foto aérea para hoteles, cultura y empresas rurales.',
    entradilla: 'El castillo de los Fajardo corona el caserío y marca la silueta desde kilómetros. Detrás hay 441 kilómetros cuadrados de pinar, barrancos y llanos cerealistas hacia Topares, una escala que caminando no se abarca. Vélez-Blanco pide un vuelo pausado y mucha preparación previa.',
    planos: [
      { t: 'Castillo en espiral', d: 'Espiral abierta que parte de los muros, gana radio en cada vuelta y acaba mostrando fortaleza, tejados y vega como piezas de una maqueta.' },
      { t: 'Pinar con niebla', d: 'Avance a media altura sobre las copas cuando la humedad se queda en el barranco; los troncos aparecen y se borran según entra el sol.' },
      { t: 'Llanos de Topares', d: 'Cenital que persigue un tractor o un rebaño, con permiso de su dueño, por parcelas de cereal donde la geometría sustituye al relieve.' },
    ],
    negocios: [
      { t: 'Hoteles y cultura', d: 'Quien vende una noche con vistas al castillo puede demostrarlo: ventana, terraza y fortaleza en la misma toma, grabada desde donde la normativa lo admita.', icono: 'estrella' },
      { t: 'Guías y naturaleza', d: 'Empresas de senderismo o interpretación muestran el paisaje protegido sin invadirlo, alternando vuelo donde quepa hacerlo con cámara al hombro en los tramos sensibles.', icono: 'globo' },
      { t: 'Cereal y ganado', d: 'Explotaciones de Topares, Derde o El Piar se presentan ante compradores de Caravaca o Lorca con imágenes de superficie, naves y caminos de acceso.', icono: 'hoja' },
    ],
    vuelo: 'Buena parte de este territorio pertenece al Parque Natural Sierra María-Los Vélez, y junto a abrigos con arte rupestre como los Letreros la cautela debe ser máxima. Antes de prometer un plano se revisa ENAIRE, se consulta a quien gestiona el espacio protegido y se acepta un no por respuesta. Rapaces en época de cría, viento de montaña y visitantes en la fortaleza deciden la hora; si no conviene volar, grabamos desde tierra.',
    luz: 'La piedra del castillo vira a miel cuando el sol cae, y ahí queremos estar. En invierno cuenta la helada: manos, baterías y ópticas requieren templarse antes de despegar.',
    presupuesto: 'Topares está lejos del casco, y juntar castillo, sierra y llanura en un solo día rara vez sale bien. Por eso repartimos por zonas. Los permisos ambientales, la espera de luz o de nieve y el acceso a fincas privadas añaden días; decidir pronto qué escenas son imprescindibles y cuáles pueden rodarse desde tierra los recorta.',
    preguntas: [
      { q: '¿Se puede grabar el castillo de Vélez-Blanco con dron?', a: 'No lo damos por hecho. Depende del punto de despegue, del monumento, del parque y de la gente que haya. Preparamos la consulta con plano y horario; mientras llega contestación, diseñamos una alternativa con teleobjetivo desde un mirador.' },
      { q: '¿Hacéis filmación aérea de una finca en Topares?', a: 'Es un escenario cómodo de encuadrar por sus llanuras, aunque conviene verificar límites del parque, líneas eléctricas y faenas en marcha. Envíanos la referencia catastral o un pin y te decimos qué planos vemos y qué gestiones tocan.' },
    ],
  },

  'maria': {
    subtitulo: 'Pinares, nieve y llanos altos al norte de la provincia, con foto y vídeo aéreo',
    description: 'Grabación con dron en María (Almería): pinares, nieve, ermita y campos altos de Los Vélez en vídeo y foto aérea, con permisos estudiados antes de volar.',
    entradilla: 'A casi 1.200 metros, el invierno blanquea de verdad. María mira a los llanos y tiene la sierra detrás, al sur, con pinar en la umbría y roca en lo alto. El dron permite leer esa frontera: campo abierto a un lado, bosque cerrado al otro.',
    planos: [
      { t: 'Ermita y umbría', d: 'Retroceso en línea desde la ermita de la Virgen de la Cabeza hasta incorporar el pinar entero; el edificio va quedando pequeño bajo la pared.' },
      { t: 'Rebaño en el llano', d: 'Acompañamiento lateral a las ovejas, de lejos y sin prisas, coordinado con el pastor; la luz rasa estira las patas en sombras muy largas.' },
      { t: 'Nieve sobre tejados', d: 'Ascenso vertical la mañana después de una nevada: chimeneas con humo, huellas en las calles y, al abrir, la sierra como telón blanco.' },
    ],
    negocios: [
      { t: 'Turismo de montaña', d: 'Alojamientos y guías que llenan en nieve y otoño necesitan imágenes de ambas estaciones, porque el huésped duda qué llevar hasta que ve el terreno.', icono: 'sol' },
      { t: 'Pastoreo y alimentación', d: 'Ganaderos y elaboradores cuentan el origen con el rebaño en su pasto, tomado a distancia para que los animales sigan comiendo tranquilos.', icono: 'hoja' },
      { t: 'Educación ambiental', d: 'Centros, asociaciones y campamentos explican el bosque, el jardín botánico de la Umbría o los ciclos del agua con secuencias aéreas pensadas para clase.', icono: 'documento' },
    ],
    vuelo: 'El Parque Natural Sierra María-Los Vélez abarca la montaña que domina el pueblo, así que el punto de partida es preguntar. Se coteja la coordenada en ENAIRE y se contacta con el espacio protegido si el encuadre lo roza; hay planos que se descartan. El frío reduce la autonomía de las baterías, la niebla entra deprisa y las rapaces tienen preferencia. Evitamos el pinar en temporada de cría y los senderos concurridos.',
    luz: 'Con la sierra al sur, la umbría vive en sombra muchas horas de invierno. Buscamos el mediodía para el bosque y el ocaso para los llanos, abiertos al noroeste.',
    presupuesto: 'Manda el calendario más que la distancia. Esperar nieve significa reservar varias fechas y estar pendientes del parte; combinarla con otoño son dos desplazamientos desde Vera. Un alojamiento junto al casco se rueda compacto, mientras que un proyecto sobre el bosque arrastra consultas ambientales, caminatas con mochila y más horas de selección.',
    preguntas: [
      { q: '¿Grabáis con nieve en María?', a: 'Cuando las carreteras y el tiempo lo permiten, sí. Dejamos el guion listo y vigilamos la previsión juntos; al caer la nevada decidimos. Se trabaja en ventanas cortas, con baterías calientes y evitando hielo en las hélices.' },
      { q: '¿Cómo influye el parque natural en una fotografía aérea?', a: 'Añade una consulta previa y, a veces, un cambio de encuadre. Muchos paisajes pueden contarse desde fuera del límite o a pie con óptica larga. Te explicamos qué opciones existen antes de que confirmes el encargo.' },
    ],
  },

  'chirivel': {
    subtitulo: 'Secano, rebaños y huella romana junto al corredor del altiplano, en vídeo aéreo',
    description: 'Grabación con dron en Chirivel: secano de almendro, ovejas, autovía y sierra a mil metros. Vídeo y fotografía aérea para ganaderías, quesos y empresas.',
    entradilla: 'Situado a más de mil metros, entre la sierra de María al norte y la de las Estancias al sur, Chirivel ocupa un pasillo natural por donde hoy circula la A-92N y antes hubo presencia romana. Desde arriba, la rambla y los almendros dibujan líneas paralelas hacia levante.',
    planos: [
      { t: 'Pasillo del altiplano', d: 'Avance frontal con la rambla como guía: almendros, parcelas de secano y las dos sierras escoltando el encuadre hasta que el corredor se pierde.' },
      { t: 'Rebaño al corral', d: 'Seguimiento en altura del ganado al volver por la tarde; la mancha clara se alarga por el camino y termina entrando, ordenada, en el corral.' },
      { t: 'Almendro a almendro', d: 'Travelling lateral por una fila, con teleobjetivo y fondo comprimido, que pasa de un árbol al siguiente hasta descubrir el pueblo entre ramas.' },
    ],
    negocios: [
      { t: 'Queso y embutido', d: 'Elaboradores artesanos abren su presentación con pasto y rebaño, siguen con obrador y acaban en producto; el aéreo aporta procedencia en cinco segundos.', icono: 'tienda' },
      { t: 'Ganaderías extensivas', d: 'Titulares con parcelas repartidas muestran cercados, abrevaderos y caminos a compradores o técnicos; conviene mucho cuando visitarlas lleva media jornada de todoterreno.', icono: 'hoja' },
      { t: 'Servicios de autovía', d: 'Restaurantes, talleres y hostales próximos a la A-92N enseñan desvío, aparcamiento para camión y distancia real, lo que busca quien conduce entre Baza y Lorca.', icono: 'restaurante' },
    ],
    vuelo: 'Una parte del municipio toca el Parque Natural Sierra María-Los Vélez, hacia el norte; la otra es secano abierto con la autovía atravesándolo. Cada mitad se estudia por separado en el visor de ENAIRE y los avisos salen de ahí. Al altiplano lo barre el aire, sobre todo pasado el mediodía, y el ganado se asusta del zumbido: despegamos lejos, probamos reacción y, ante la duda, aterrizamos.',
    luz: 'Sol limpio, sombras duras y heladas. El pasillo este-oeste regala amaneceres y puestas alineados con la rambla; a las doce el secano se ve plano y sin color.',
    presupuesto: 'El número de fincas marca la jornada, ya que entre parcelas ganaderas hay pistas lentas. Si además entra el obrador, se suma equipo de interior e iluminación. El almendro florido dura poco y obliga a moverse rápido; quien planifica con meses gana margen. El resto depende de versiones: feria, web, tienda y pantalla del punto de venta.',
    preguntas: [
      { q: '¿El dron asusta a las ovejas?', a: 'Puede inquietarlas si se acerca de golpe. Entramos desde lejos, de acuerdo con el pastor, y observamos cabezas y orejas; si el rebaño se agrupa nervioso, subimos y esperamos. Un par de pasadas lentas bastan para el montaje.' },
      { q: '¿Qué incluye un presupuesto de grabación con dron en Chirivel?', a: 'Preparación, estudio de la zona de vuelo, desplazamiento, rodaje, edición con música licenciada y las copias acordadas. Cada concepto va descrito en una propuesta cerrada por escrito, de modo que sepas qué recibes y qué quedaría fuera.' },
    ],
  },

  'taberno': {
    subtitulo: 'Lomas de almendro y olivo, cortijadas dispersas y cielos amplios para filmar sin prisa',
    description: 'Grabación con dron en Taberno: lomas de almendros, olivos, cortijos y aldeas como Santopétar. Vídeo y foto aérea para casas de campo, aceite y obras.',
    entradilla: 'Taberno se reparte. El núcleo principal, Santopétar, Los Llanos y muchos cortijos sueltos salpican lomas de almendro entre la sierra de las Estancias y las tierras bajas de Albox y Huércal-Overa. A ras de suelo cuesta orientarse; desde el aire, cada camino encuentra su casa.',
    planos: [
      { t: 'Camino al cortijo', d: 'Seguimos un vehículo por la pista de tierra, con la curva anticipando la llegada, y cerramos sobre la casa, su era y sus olivos.' },
      { t: 'Capas hacia el sur', d: 'Deslizamiento horizontal con óptica larga al amanecer: colinas superpuestas, cada una más azul que la anterior, hasta las tierras bajas del Almanzora.' },
      { t: 'Santopétar desde fuera', d: 'Semivuelta en torno a la aldea manteniendo distancia con las viviendas, para que almendros, calles y tejados se ordenen en un solo dibujo.' },
    ],
    negocios: [
      { t: 'Casas de campo', d: 'Propietarios e inmobiliarias que venden cortijos explican linderos, acceso asfaltado o de tierra, piscina y vecino más próximo, dudas de quien compra desde otro país.', icono: 'casa' },
      { t: 'Aceite y frutos secos', d: 'Cooperativas y pequeños agricultores enseñan secano en pendiente, recogida y patio de descarga; el contraste entre parcela y envase vende sin adornos.', icono: 'hoja' },
      { t: 'Reformas y piscinas', d: 'Quien levanta o rehabilita viviendas aisladas deja constancia de la obra por fases, siempre con la misma posición, y reúne un catálogo fácil de enseñar.', icono: 'equipo' },
    ],
    vuelo: 'Con casas tan separadas preocupa menos la multitud que el cable: acometidas que cuelgan de loma en loma hasta cada vivienda y cuesta ver contra el almendral. Caminamos la parcela antes de encender nada, hablamos con la casa contigua y evitamos enfocar piscinas ajenas. ENAIRE se consulta cortijo por cortijo, porque entre dos puede variar lo que haya que pedir. Con calor, el aire sube a bandazos: mejor temprano.',
    luz: 'A 704 metros y con lomas suaves, la luz baja lo es todo. Febrero pone flor al almendro; en verano, la última hora dora el rastrojo y alarga cada árbol.',
    presupuesto: 'Un cortijo con su terreno se resuelve sin cambiar de base. La cuenta de horas varía al sumar Santopétar, Los Llanos o varias fincas en venta, porque hay pistas y puertas que abrir. También si quieres interiores, plano de situación con rótulos o textos en inglés. Agrupar inmuebles vecinos aligera bastante.',
    preguntas: [
      { q: 'Vendo un cortijo en Taberno: ¿qué tomas aéreas necesito?', a: 'Una vertical con la parcela completa, otra oblicua que muestre casa y accesos, una tercera hacia las vistas y un vídeo breve de llegada. Los linderos se dibujan después como orientación; para medir hace falta un técnico.' },
      { q: '¿Grabáis también en las aldeas y casas sueltas?', a: 'Sí, es lo habitual en este municipio. Mándanos la ubicación exacta, avísanos del estado de la pista y dinos si hay perros o riego por aspersión. Con eso un dronista prepara despegue, ruta y consulta de vuelo.' },
    ],
  },
};
