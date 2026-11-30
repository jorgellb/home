/* Textos de grabación con dron, lote 1: Almería metropolitana y parte del
   Levante (17 municipios). Escritos a mano; contrato en ./tipos. */
import type { DronLocal } from './tipos';

export const DRON_1: Record<string, DronLocal> = {
  'almeria': {
    subtitulo: 'Alcazaba, puerto y bahía filmados desde el aire por un piloto que prepara cada vuelo',
    description:
      'Grabación con dron en Almería: fotografía y vídeo aéreo de la Alcazaba, el puerto y el Zapillo, con el vuelo estudiado por la cercanía del aeropuerto.',
    entradilla:
      'Desde arriba, Almería se lee como una media luna: la Alcazaba y la Chanca a poniente, el puerto debajo, la Rambla bajando recta al mar y el Zapillo alargándose hacia levante. Detrás cierra la Sierra de Gádor y, al fondo de la bahía, asoma el cabo.',
    planos: [
      {
        t: 'Órbita a la Alcazaba',
        d: 'Media vuelta lenta a distancia prudente: primero los adarves recortados contra el cielo, luego la muralla de San Cristóbal y, al cerrar el arco, los ferris atracados en el muelle.',
      },
      {
        t: 'Travelling del Zapillo',
        d: 'Vuelo paralelo a la orilla del paseo, con los bloques a un lado y el agua al otro, hasta descubrir la estructura de hierro del Cable Inglés.',
      },
      {
        t: 'Cenital de la Rambla',
        d: 'El objetivo mira recto al suelo y sube despacio: copas de árboles, fuentes y pasos de peatones quedan convertidos en una cinta verde entre dos mitades de ciudad.',
      },
    ],
    negocios: [
      {
        t: 'Promotoras y arquitectos',
        d: 'Un solar en la Vega de Acá o un bloque recién terminado se entiende mejor cuando el plano enseña a cuántas calles quedan playa, estación y centro.',
        icono: 'edificio',
      },
      {
        t: 'Congresos, deporte y cultura',
        d: 'Regatas en la bahía, carreras populares por el paseo o jornadas en el campus de La Cañada: tomas aéreas de situación que se mezclan con cámara en tierra.',
        icono: 'equipo',
      },
      {
        t: 'Logística y agroindustria',
        d: 'Almacenes de la carretera de Níjar, operadores portuarios y comercializadoras que necesitan mostrar muelles de carga, superficie y accesos a un comprador que quizá nunca venga a verlos.',
        icono: 'fabrica',
      },
    ],
    vuelo:
      'El aeropuerto está a unos 8 km del centro, hacia levante, y más cerca todavía de El Alquián, Retamar o Costacabana. Por eso el primer paso es situar el punto exacto en el mapa de ENAIRE y coordinar lo que proceda antes de prometer una toma. En el extremo oriental manda el Parque Natural Cabo de Gata-Níjar; en el puerto y el centro pesan barcos, grúas, cables y peatones.',
    luz: 'La costa mira al sur y recibe sol casi todo el día. La Alcazaba gana volumen a primera hora; por la tarde, la Sierra de Gádor adelanta la sombra sobre el casco.',
    presupuesto:
      'En la capital pesa sobre todo el trámite: un punto próximo al aeropuerto, un recinto portuario o un monumento llevan más preparación que una nave aislada. También suma reunir en una jornada centro, Retamar y el pueblo de Cabo de Gata, filmar a dos horas distintas o pedir versiones verticales. Queda todo en una propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Se puede grabar con dron cerca del aeropuerto de Almería?',
        a: 'Depende del lugar concreto y de lo que responda quien gestiona ese espacio aéreo. Nos pasas la dirección, la miramos en ENAIRE y te decimos qué gestión toca. Si El Alquián o Costacabana no admiten el plano, buscamos otro encuadre o lo resolvemos a pie de calle.',
      },
      {
        q: '¿Qué debo pedir a una empresa de drones antes de contratarla en la capital?',
        a: 'Su registro como operador, la póliza de responsabilidad civil y una explicación sencilla de cómo piensa volar en tu calle o en tu recinto. Con edificios altos, gente y tráfico portuario alrededor, quien no pregunta dónde despegará ni a qué hora está improvisando.',
      },
    ],
  },

  'roquetas-de-mar': {
    subtitulo: 'Paseo marítimo, puerto, urbanizaciones e invernaderos vistos por un dron con montaje para cada formato',
    description:
      'Grabación con dron en Roquetas de Mar y Aguadulce: vídeo aéreo para hoteles, puertos, apartamentos e invernaderos, con planos pensados para móvil y web.',
    entradilla:
      'Una franja larga de playa, torres de apartamentos, dos puertos y, justo detrás, un tablero blanco de plástico que llega hasta el pie de la sierra. Roquetas de Mar cambia de cara en pocos kilómetros: Aguadulce pegada al monte, el Castillo de Santa Ana junto al mar y los humedales al suroeste.',
    planos: [
      {
        t: 'Arco en Santa Ana',
        d: 'Arranque bajo sobre la escollera, el castillo entra por la derecha y la cámara gira hasta juntar muros, faro y barcos amarrados del puerto en un mismo encuadre.',
      },
      {
        t: 'Frente de Aguadulce',
        d: 'Paralaje desde el agua: palmeras y toldos pasan deprisa en primer término mientras la pared de la Sierra de Gádor apenas se mueve detrás de los edificios.',
      },
      {
        t: 'Mar y plástico',
        d: 'Subida vertical en el borde de El Solanillo, con la cubierta blanca llenando el cuadro, hasta que aparece al sur una línea azul que explica dónde estás.',
      },
    ],
    negocios: [
      {
        t: 'Hoteles de la Urbanización',
        d: 'Piscina, jardines y distancia real a la arena en una toma de quince segundos, que sirve igual para la portada que para la ficha de un turoperador.',
        icono: 'sol',
      },
      {
        t: 'Náutica y escuelas de vela',
        d: 'Barcos saliendo de la bocana, clases de paddle y alquileres en Aguadulce, seguidos desde arriba con margen suficiente para no molestar a quien navega.',
        icono: 'ancla',
      },
      {
        t: 'Inmobiliarias con comprador extranjero',
        d: 'Fotografía aérea que sitúa el piso entre playa, supermercado y avenida, útil para propietarios que deciden desde otro país y conocen la zona por el mapa.',
        icono: 'casa',
      },
    ],
    vuelo:
      'Punta Entinas-Sabinar es Paraje y Reserva Natural y tiene aves todo el año, así que cualquier idea que se acerque a esa zona empieza preguntando al espacio protegido. Para el resto buscamos cada dirección exacta en el mapa de ENAIRE y gestionamos la respuesta que dé. En verano la playa se llena: conviene madrugar. El poniente levanta arena y, hacia Cortijada de Marín, los plásticos deslumbran.',
    luz: 'El litoral mira al este y al sureste, de modo que el amanecer entra de frente sobre hoteles y paseo. Por la tarde la sierra deja Aguadulce en sombra temprana.',
    presupuesto:
      'Aquí la cuenta depende de cuántos pueblos hay dentro del pueblo: Aguadulce, la Urbanización, El Parador y el campo son cuatro decorados con sus desplazamientos. Añaden trabajo la ocupación de la playa en temporada, un amanecer más un atardecer y los subtítulos en varios idiomas. Con esa lista preparamos una propuesta cerrada por escrito para Roquetas de Mar.',
    preguntas: [
      {
        q: '¿Cuándo conviene grabar un hotel de Roquetas de Mar con dron?',
        a: 'En primavera o a comienzos de otoño, con jardines cuidados, piscina abierta y poca gente alrededor. Si tiene que ser en julio, citamos al equipo al amanecer, pedimos que las hamacas estén colocadas y evitamos que el aparato pase sobre bañistas o terrazas ocupadas.',
      },
      {
        q: '¿Un dronista puede filmar en Punta Entinas-Sabinar?',
        a: 'Es un espacio protegido con fauna sensible, y la respuesta la da la administración que lo gestiona, caso por caso. Si el proyecto necesita ese paisaje, planteamos la solicitud con tiempo; si basta con sugerirlo, estudiamos una toma lejana desde el lado urbano.',
      },
    ],
  },

  'vicar': {
    subtitulo: 'Barrios, naves e invernaderos entre la sierra y la llanura, contados desde arriba con orden',
    description:
      'Grabación con dron en Vícar: piloto y fotografía aérea para almacenes, invernaderos, promociones y negocios de La Gangosa, Las Cabañuelas y la Puebla.',
    entradilla:
      'Pocos sitios de la provincia enseñan un corte tan limpio: arriba, barrancos pelados de la Sierra de Gádor; en medio, la autovía; abajo, barrios que crecieron por separado entre cubiertas blancas. Filmar Vícar consiste en unir La Gangosa, Las Cabañuelas y la Puebla en una imagen que los vecinos reconozcan.',
    planos: [
      {
        t: 'Revelado de La Envía',
        d: 'La cámara remonta una loma seca sin enseñar nada y, al coronarla, aparecen de golpe las casas y el verde recogidos al pie de la montaña.',
      },
      {
        t: 'Cuadrícula blanca',
        d: 'Avance cenital a ritmo constante sobre las bandas de los invernaderos de Llanos de Vícar: caminos, balsas y cubiertas dibujan un patrón que funciona como fondo de titulares.',
      },
      {
        t: 'De la nave al mar',
        d: 'Retroceso suave desde la fachada de un almacén junto a la autovía hasta que detrás caben tejados, plástico, la llanura entera y el Mediterráneo al fondo.',
      },
    ],
    negocios: [
      {
        t: 'Almacenes de confección',
        d: 'Un recorrido exterior que muestra patios de camiones, muelles y capacidad ayuda a la central hortofrutícola que recibe auditorías y compradores de media Europa.',
        icono: 'fabrica',
      },
      {
        t: 'Agricultores y montadores',
        d: 'Quien levanta estructuras, cambia plásticos o instala riego documenta el antes y el después de la finca con la misma altura y el mismo ángulo.',
        icono: 'hoja',
      },
      {
        t: 'Obra nueva de barrio',
        d: 'Bajos comerciales, adosados y bloques de La Gangosa o Las Cabañuelas, con fotos que sitúan colegio, centro de salud y salida a la autovía.',
        icono: 'edificio',
      },
    ],
    vuelo:
      'Las cubiertas de plástico devuelven el sol como espejos, así que la hora se elige para que no quemen la imagen ni cieguen al piloto. Hay líneas eléctricas cruzando parcelas, tráfico rápido en la autovía y viento que baja encajonado por los barrancos. De cada finca miramos las coordenadas en el mapa de ENAIRE y comunicamos o solicitamos lo necesario, además del permiso del propietario para despegar.',
    luz: 'Todo el término se inclina hacia el sur, con la sierra a la espalda. El sol bajo de invierno dibuja los barrancos; a mediodía los plásticos aplanan la escena y conviene esperar.',
    presupuesto:
      'Una sola nave se resuelve con una visita corta; retratar siete barrios sin un centro común, no. Influyen el número de paradas, si hay que coordinar carga y descarga para que el patio se vea en marcha, la repetición del mismo encuadre en varias fases de obra y los formatos finales. Lo detallamos en una propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Los reflejos de los invernaderos estropean el vídeo aéreo?',
        a: 'Pueden hacerlo si se graba con el sol alto y sin cuidado. Exponemos para las zonas claras, probamos el ángulo antes de la toma buena y elegimos primeras horas o cielos velados, que dejan ver textura en el plástico y detalle en los caminos de alrededor.',
      },
      {
        q: '¿Qué datos necesitáis para presupuestar una grabación con dron en Vícar?',
        a: 'La ubicación exacta, con barrio o polígono, para qué usarás el material y si hace falta que haya gente o camiones en movimiento. Con una captura del mapa y dos fotos del sitio ya podemos valorar accesos, cables cercanos y cuántas baterías pide la sesión.',
      },
    ],
  },

  'huercal-de-almeria': {
    subtitulo: 'Naves, urbanizaciones y vega a las puertas de la capital, con el espacio aéreo bien mirado',
    description:
      'Grabación con dron en Huércal de Almería: tomas aéreas de naves, viviendas y empresas al lado de la A-7, con el espacio aéreo revisado antes de volar.',
    entradilla:
      'Veintiún kilómetros cuadrados muy aprovechados: a un costado la vega del Andarax, al otro lomas secas y, entre ambas, La Fuensanta, La Gloria y las calles que ya tocan la ciudad. Un plano alto de Huércal de Almería explica en segundos lo que ningún mapa transmite: lo cerca que está todo.',
    planos: [
      {
        t: 'Seguimiento en la A-7',
        d: 'Una furgoneta rotulada sale del polígono, toma la vía de servicio y la cámara la acompaña en diagonal, sin cruzar nunca por encima del tráfico.',
      },
      {
        t: 'Ascenso en La Gloria',
        d: 'Comienza a la altura de un balcón y gana metros hasta enseñar la manzana completa, los parques vecinos y, de fondo, los perfiles de Sierra Alhamilla.',
      },
      {
        t: 'Borde de la vega',
        d: 'Travelling lateral por la línea donde acaban las casas y empiezan los bancales, con tejados a la izquierda, huerta a la derecha y el cauce ancho más allá.',
      },
    ],
    negocios: [
      {
        t: 'Talleres y distribuidoras',
        d: 'Empresas de polígono que enseñan patio, flota y acceso a la autovía para que el cliente de fuera sepa si su camión entra sin maniobras.',
        icono: 'fabrica',
      },
      {
        t: 'Clínicas, gimnasios y academias',
        d: 'Locales de barrio que cuentan dónde aparcar y a cuántos pasos queda cada urbanización, con un clip corto para la ficha de Google.',
        icono: 'salud',
      },
      {
        t: 'Promociones y fincas',
        d: 'Administradores y promotores que necesitan ver cubiertas, zonas comunes y fachadas, o comparar el avance de una obra mes a mes en Villa Inés.',
        icono: 'casa',
      },
    ],
    vuelo:
      'A unos 8 km, hacia el sureste, opera el aeropuerto de Almería, y esa cercanía condiciona cualquier salida. Antes de dar fecha situamos el punto exacto de despegue en el mapa de ENAIRE, leemos las restricciones que le afectan y coordinamos con quien corresponda; alguna toma puede quedar descartada. A pie de calle cuidamos que no haya niños ni terrazas debajo, y avisamos a la comunidad o al polígono.',
    luz: 'Abierto al sureste y resguardado por la sierra a poniente, el municipio tiene mañanas limpias. Las fachadas que dan a la autovía lucen mejor antes de comer; la vega, una hora antes del ocaso.',
    presupuesto:
      'Las distancias aquí son mínimas, de modo que varias localizaciones caben en una salida. Lo que mueve el trabajo es la gestión aérea por la proximidad del aeropuerto, la necesidad de despejar un aparcamiento o pedir permiso a una comunidad, las horas de montaje y si quieres repetir tomas durante una obra. Respondemos con propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Trabajáis como piloto de drones en polígonos de Huércal de Almería?',
        a: 'Sí. Solemos plantearlo fuera del horario de reparto, con el patio ordenado y una persona de la empresa a nuestro lado. Necesitamos saber quién comparte recinto contigo, porque las naves vecinas también salen en el encuadre y es mejor avisarlas.',
      },
      {
        q: '¿Qué pasa si el aeropuerto impide la toma que quiero?',
        a: 'Te lo decimos antes de firmar nada. A partir de ahí hay opciones: cambiar el lugar de despegue, bajar la ambición del movimiento, sustituirlo por fotografía aérea desde un punto permitido o resolver la escena con cámara en mano y estabilizador.',
      },
    ],
  },

  'nijar': {
    subtitulo: 'Calas, pueblos blancos y mar de invernaderos en un término enorme que exige planificar',
    description:
      'Grabación con dron en Níjar: vídeo y foto aérea de la villa, Campohermoso o San José, estudiando antes el Parque Natural y sus aves. Pide presupuesto.',
    entradilla:
      'Seiscientos kilómetros cuadrados dan para tres películas distintas. La villa trepa por la falda de Sierra Alhamilla, vigilada por su atalaya; el Campo de Níjar brilla con miles de cubiertas alrededor de Campohermoso y San Isidro; y la costa volcánica recorta Genoveses, Mónsul y las casas de San José.',
    planos: [
      {
        t: 'Ascenso a la atalaya',
        d: 'Se parte de los tejados de la villa, se sigue la cuesta y la torre corona el cuadro con la llanura blanca y el mar lejano a su espalda.',
      },
      {
        t: 'Curva de Genoveses',
        d: 'Si el Parque lo autoriza, un arco amplio y alto que sigue la ensenada, con las pitas en primer plano y el morro oscuro cerrando la playa.',
      },
      {
        t: 'Damero de Campohermoso',
        d: 'Cenital que gira muy despacio sobre balsas, pasillos y naves de manipulado, pensado para abrir un vídeo de exportación sin mostrar matrículas ni trabajadores.',
      },
    ],
    negocios: [
      {
        t: 'Alojamientos del litoral',
        d: 'Casas rurales y hostales de San José, Las Negras o Rodalquilar que quieren enseñar el entorno real, sin prometer una cala que está a media hora.',
        icono: 'sol',
      },
      {
        t: 'Productores y comercializadoras',
        d: 'Fincas y cooperativas del Campo de Níjar con visitas de compradores, que necesitan explicar superficie, agua y trazabilidad en un vídeo breve con rótulos en inglés.',
        icono: 'hoja',
      },
      {
        t: 'Talleres de cerámica y jarapas',
        d: 'Artesanos de la villa que combinan manos, torno y telar con una entrada aérea por las calles encaladas, para tienda en línea y redes.',
        icono: 'tienda',
      },
    ],
    vuelo:
      'Buena parte de la costa pertenece al Parque Natural Cabo de Gata-Níjar y al norte está el Paraje Natural Sierra Alhamilla: en ambos hay que consultar a la administración ambiental además de revisar el punto exacto en el mapa de ENAIRE. Algunas aves crían en los cantiles y conviene dejarlas tranquilas. El levante y el poniente entran con fuerza, y en las calas no se sobrevuela a quien está en la arena.',
    luz: 'Las calas miran sobre todo al sureste y se encienden temprano. La villa, orientada al sur, aguanta bien la tarde, cuando el relieve volcánico saca ocres que a mediodía desaparecen.',
    presupuesto:
      'El tamaño manda: ir de la villa a Las Negras y terminar en San Isidro son trayectos, baterías y luces diferentes. Rodar dentro del Parque pide trámites propios y margen de calendario; un invernadero, no tanto. También cuentan los subtítulos, las versiones cortas y las jornadas de reserva por viento. Todo consta en la propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Se puede volar un dron en las playas del Parque Natural?',
        a: 'No lo damos por hecho. Cada cala exige preguntar al Parque, revisar el espacio aéreo y esperar respuesta, y puede ser negativa. Por eso preparamos un plan alternativo en Níjar villa o en el interior, para que tu proyecto no dependa de una sola localización.',
      },
      {
        q: '¿Hacéis vídeo aéreo para fincas agrícolas de Campohermoso o San Isidro?',
        a: 'Sí, y conviene elegir bien la fecha: con cultivo en marcha y almacén abierto la historia se entiende mejor que con la tierra vacía. Coordinamos con el encargado accesos, cuadrillas y zonas que no deben aparecer por confidencialidad.',
      },
    ],
  },

  'pechina': {
    subtitulo: 'De los naranjos de la vega a los baños de la sierra en una misma secuencia aérea',
    description:
      'Grabación con dron en Pechina: fotografía y vídeo aéreo de la vega del Andarax y los Baños de Sierra Alhamilla, con estudio previo de cada vuelo.',
    entradilla:
      'Dos alturas separadas por un buen desnivel hacen la gracia de este término. Abajo, a 98 metros, Pechina y su mosaico de naranjos junto al Andarax; arriba, entre laderas áridas, los Baños de Sierra Alhamilla asomados al valle. El montaje une en diez segundos lo que por carretera son muchas curvas.',
    planos: [
      {
        t: 'Subida a los baños',
        d: 'Por la ladera desnuda, siguiendo de lejos la carretera, el aparato gana cota hasta que el balneario entra en cuadro y el valle se abre detrás.',
      },
      {
        t: 'Naranjos en hilera',
        d: 'Pasada baja y frontal entre parcelas de la vega, con las copas redondas acercándose a cámara y el campanario del pueblo como punto de fuga.',
      },
      {
        t: 'Giro sobre el casco',
        d: 'Órbita completa a la plaza y la iglesia, empezada mirando a Sierra Alhamilla y acabada frente a la Sierra de Gádor, para dejar claras las dos paredes del valle.',
      },
    ],
    negocios: [
      {
        t: 'Turismo termal y bienestar',
        d: 'Alojamientos, masajistas y guías que venden una tarde de agua caliente y silencio, y necesitan que se vea lo aislado del sitio.',
        icono: 'estrella',
      },
      {
        t: 'Citricultores con venta directa',
        d: 'Quien envía cajas de naranja muestra la parcela, el riego y la recogida, y evita que el comprador piense en un almacén sin tierra.',
        icono: 'hoja',
      },
      {
        t: 'Celebraciones en cortijos',
        d: 'Fincas de la vega con jardín y aparcamiento que reciben bodas y comidas, retratadas vacías y montadas para que la pareja imagine el día.',
        icono: 'restaurante',
      },
    ],
    vuelo:
      'Unos 10 km al sureste queda el aeropuerto de Almería, distancia que obliga a mirar con calma y a coordinar cuando proceda. Se suma el entorno del Paraje Natural Sierra Alhamilla en la subida a los baños. Localizamos en el mapa de ENAIRE la parcela exacta, preguntamos a quien gestione cada zona y buscamos un despegue apartado de huertos con gente, tendidos eléctricos y ganado.',
    luz: 'La sierra tapa el primer sol por el este y los naranjos despiertan tarde. A cambio, la última hora baña de frente la ladera de los baños con un tono cálido largo.',
    presupuesto:
      'Quedarse en la vega o subir a la sierra son dos encargos distintos, por trayecto, por luz y por las consultas ambientales que trae el segundo. Rodar una celebración añade horas de espera; una finca vacía, casi ninguna. Dinos también si quieres locución o música y en cuántos formatos. La respuesta llega como propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Necesita autorización grabar los Baños de Sierra Alhamilla con dron?',
        a: 'Se consulta en cada caso: el lugar está en el entorno de un espacio protegido y el complejo tiene sus responsables. Pedimos la conformidad de ambos, comprobamos el espacio aéreo y te contamos qué tomas salen adelante y cuáles conviene cambiar.',
      },
      {
        q: '¿Merece la pena la fotografía aérea para una finca pequeña de Pechina?',
        a: 'Si vendes en internet o alquilas el espacio, suele ayudar: una imagen situada responde dónde estás, cómo se entra y qué hay alrededor. Para una parcela reducida basta una sesión breve de foto, dejando el vídeo para cuando tengas algo que contar en movimiento.',
      },
    ],
  },

  'gador': {
    subtitulo: 'Cauce, cítricos y memoria minera al pie de la gran sierra, en tomas aéreas cuidadas',
    description:
      'Grabación con dron en Gádor: vídeo y foto aérea del valle del Andarax, los huertos de cítricos y el paisaje minero, con piloto, edición y presupuesto.',
    entradilla:
      'Gádor se recuesta entre el río y la montaña, y esa vecindad es la foto: una cinta de huertos verdes, los tejados apretados y, de pronto, laderas sin un árbol donde hubo minas. Al otro lado del Andarax empiezan cerros arcillosos, casi desérticos, que dan escala al valle.',
    planos: [
      {
        t: 'Río Andarax arriba',
        d: 'Seguimiento del cauce a contracorriente, con los naranjos a los dos lados y el caserío apareciendo tras un recodo; sirve de apertura para cualquier vídeo de la comarca.',
      },
      {
        t: 'Huella minera',
        d: 'Grúa ascendente junto a escombreras y muros viejos de la sierra, que arranca en la piedra y termina con el valle completo y el mar insinuado al sureste.',
      },
      {
        t: 'Vía y pueblo',
        d: 'Travelling paralelo a la línea del ferrocarril, a distancia, para encajar raíles, estación y calles en tres capas que se deslizan a velocidades distintas.',
      },
    ],
    negocios: [
      {
        t: 'Explotaciones de cítricos',
        d: 'Naranja y mandarina se venden mejor con procedencia visible: acequias, bancales y recolección desde lo alto, en piezas cortas para clientes que compran por caja.',
        icono: 'hoja',
      },
      {
        t: 'Industria y canteras',
        d: 'Plantas y movimientos de tierra que documentan avance, acopios o restauración de taludes con imágenes periódicas tomadas siempre desde las mismas coordenadas.',
        icono: 'fabrica',
      },
      {
        t: 'Casas rurales y cortijos',
        d: 'Propietarios de Paulenca o del río que alquilan por temporadas y quieren explicar el camino de llegada, la parcela y el silencio.',
        icono: 'casa',
      },
    ],
    vuelo:
      'El valle funciona como un pasillo y el aire se acelera a media tarde, sobre todo donde el cauce se estrecha; volar temprano evita sustos. Vigilamos líneas eléctricas que cruzan de ladera a ladera, la vía del tren y los regantes que trabajan entre árboles. Consultamos el punto exacto de Gádor en el mapa de ENAIRE y tramitamos lo que resulte antes de citarte.',
    luz: 'Con la montaña a poniente, la sombra cae pronto sobre las calles. La mejor ventana es la mañana, cuando el sol entra río arriba desde el sureste y separa hojas, tierra y piedra.',
    presupuesto:
      'Un huerto llano se graba en poco rato. Subir a las minas es otra cosa: pista, caminata con el equipo y menos margen de batería. Valoramos la distancia entre el casco y Paulenca, si el trabajo se repite por fases y qué edición quieres, desde fotos sueltas a un vídeo con entrevistas. La propuesta cerrada por escrito lo recoge.',
    preguntas: [
      {
        q: '¿Cuánta antelación necesita un piloto de drones para ir a Gádor?',
        a: 'Cuanta más, mejor: hay que revisar el espacio aéreo, hablar con los dueños del terreno y dejar una fecha alternativa por si el valle amanece ventoso. Si tu recolección dura pocos días, avísanos al empezar la campaña y ajustamos la visita a ese momento.',
      },
      {
        q: '¿Podéis hacer tomas aéreas de una cantera o una obra cada mes?',
        a: 'Sí, siempre que la dirección facultativa y el responsable de seguridad nos den acceso y normas. Guardamos el recorrido y la altura para que cada entrega sea comparable con la anterior, y montamos al final una secuencia que resume la evolución completa.',
      },
    ],
  },

  'rioja': {
    subtitulo: 'Un pueblo pequeño de la vega almeriense que merece imágenes propias tomadas desde arriba',
    description:
      'Grabación con dron en Rioja (Almería): fotografía y vídeo aéreo para huertos de naranjos, casas y comercios del Bajo Andarax. Propuesta por escrito.',
    entradilla:
      'Rioja cabe casi entera en un fotograma: la iglesia, unas cuantas calles, la alfombra de naranjos hasta el Andarax y lomas color barro por el norte. Esa escala juega a favor, porque con una secuencia corta se cuenta el municipio completo, desde el casco hasta las casas de Marraque.',
    planos: [
      {
        t: 'Torre y naranjos',
        d: 'Arranca pegado a las copas, sube en línea recta y la torre de la iglesia va saliendo poco a poco por encima del verde.',
      },
      {
        t: 'Barro y regadío',
        d: 'Cenital partido por la mitad: a un lado bancales cuadrados y húmedos, al otro cárcavas secas, y el límite avanzando despacio por el centro de la pantalla.',
      },
      {
        t: 'Cierre hacia poniente',
        d: 'Alejamiento marcha atrás desde la última calle, con la cámara vuelta al oeste: las casas menguan mientras la sierra conserva su tamaño y acaba dominando la imagen.',
      },
    ],
    negocios: [
      {
        t: 'Huertos familiares',
        d: 'Agricultores que sirven naranja a particulares y buscan una foto aérea de su parcela para la etiqueta, el perfil o la caja.',
        icono: 'hoja',
      },
      {
        t: 'Venta de casas y suelo',
        d: 'En anuncios de viviendas de pueblo o terreno rústico, una imagen situada orienta sobre linderos, camino y distancia a la carretera mejor que diez interiores.',
        icono: 'casa',
      },
      {
        t: 'Asociaciones y vida vecinal',
        d: 'Clubes, hermandades y colectivos que preparan un acto al aire libre y quieren guardar memoria sin colocar a nadie debajo del aparato.',
        icono: 'equipo',
      },
    ],
    vuelo:
      'Aunque parezca campo tranquilo, el aeropuerto de Almería está a unos 14 km por el sureste y el espacio aéreo de alrededor merece una consulta seria. Introducimos las coordenadas exactas en el mapa de ENAIRE y, si toca, coordinamos. Luego vienen los detalles pequeños: alambres entre postes, perros sueltos, vecinos en la azotea y remolinos de aire que salen de las ramblas secas.',
    luz: 'El sol se mete pronto detrás de la Sierra de Gádor; por eso la media tarde es buena hora, con las cárcavas del norte marcadas y los naranjos todavía iluminados.',
    presupuesto:
      'En un término tan recogido apenas hay traslados internos, así que el reparto del trabajo cambia: pesa más preparar bien el vuelo y montar que moverse. Suben las horas si se combina Marraque con el río, si la parcela está rodeada de terceros a quienes avisar o si pides varias piezas. Entregamos propuesta cerrada por escrito con cada partida.',
    preguntas: [
      {
        q: '¿Os desplazáis a Rioja para un encargo pequeño de vídeo con dron?',
        a: 'Sí, venimos desde Vera, a unos 62 km, y para trabajos breves intentamos agrupar la salida con otras del Bajo Andarax. Unas fotos de parcela o de fachada no necesitan gran despliegue: cuéntanos el uso previsto y decidimos si con media mañana alcanza.',
      },
      {
        q: '¿Puede salir mi vecino en las fotos aéreas de mi huerto?',
        a: 'Procuramos que no. Encuadramos tu parcela, evitamos patios y ventanas ajenas y, si alguna persona resulta reconocible, se recorta o se difumina en edición. Avisar antes a las casas de al lado ahorra sobresaltos cuando oigan el zumbido.',
      },
    ],
  },

  'benahadux': {
    subtitulo: 'Calles nuevas, vega y naves retratadas desde el aire para negocios que acaban de llegar',
    description:
      'Grabación con dron en Benahadux: piloto para promociones, naves y comercios entre la vega del Andarax y la capital. Vídeo aéreo, fotos y presupuesto.',
    entradilla:
      'Entre la vieja carretera, la vía y el lecho ancho del Andarax, Benahadux ha ido sumando hileras de adosados que desde arriba parecen peines. Al este quedan los huertos; al oeste, las primeras rampas de la Sierra de Gádor; al sur, la capital se adivina tras la última loma.',
    planos: [
      {
        t: 'Peines de adosados',
        d: 'Descenso en picado controlado que empieza con la manzana convertida en dibujo geométrico y acaba delante de una puerta, la de la vivienda piloto.',
      },
      {
        t: 'Cruce del Andarax',
        d: 'Traslado lateral sobre el cauce, con los cañaverales marcando la escala y los cultivos de ambas orillas entrando y saliendo de cuadro.',
      },
      {
        t: 'Anillo a El Chuche',
        d: 'Vuelta lenta alrededor de la pedanía, manteniéndola en el centro, mientras el fondo pasa de la huerta al cerro y del cerro a la ciudad lejana.',
      },
    ],
    negocios: [
      {
        t: 'Promotoras de adosados',
        d: 'Muestran la parcela desde arriba, el estado de la obra y la ruta al colegio, justo lo que pregunta una familia antes de pedir visita.',
        icono: 'edificio',
      },
      {
        t: 'Instaladores y reformas',
        d: 'Placas solares, toldos, piscinas o cubiertas nuevas: una toma aérea del trabajo acabado enseña lo que desde la acera nadie alcanza a ver.',
        icono: 'maletin',
      },
      {
        t: 'Comercio recién abierto',
        d: 'Panaderías, farmacias o gimnasios que presentan su local con un clip vertical donde se ve la calle, el aparcamiento y cómo se llega.',
        icono: 'tienda',
      },
    ],
    vuelo:
      'Con el aeropuerto de Almería a unos 12 km hacia el sureste, aquí el trámite aéreo va delante de la cámara. Marcamos en el mapa de ENAIRE el punto exacto, estudiamos qué afecta a ese vuelo y hacemos las comunicaciones que correspondan. Entre viviendas pareadas cuidamos la intimidad de patios y terrazas; cerca de la vía y de la carretera dejamos margen amplio.',
    luz: 'Valle orientado de norte a sur: sol lateral al amanecer por los huertos y sombra anticipada por la sierra. Para obra nueva funciona la media mañana, sin contrastes duros entre fachadas.',
    presupuesto:
      'Lo que más altera un encargo en este municipio es la repetición: filmar una promoción en solar, en obra y habitada supone tres visitas con idéntico recorrido. Cuentan asimismo la coordinación por el aeropuerto, los avisos a la comunidad, los rótulos sobre imagen y las piezas para redes. Alcance y condiciones van en una propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Sirve el vídeo con dron para vender una promoción en Benahadux?',
        a: 'Ayuda sobre todo a situarla: distancia a la salida hacia Almería, orientación de las parcelas y qué se construye al lado. Con un vuelo sobre el solar se pueden rotular calles y servicios, de modo que el comprador entiende el entorno antes de llamar.',
      },
      {
        q: '¿Qué empresa de drones responde si hay un percance con un coche o un tejado?',
        a: 'La que vuela, a través de su póliza de responsabilidad civil. Pídela vigente y con cobertura para la actividad antes de aceptar, seamos nosotros u otros. En calles estrechas acotamos además el despegue y esperamos a que no pase nadie.',
      },
    ],
  },

  'santa-fe-de-mondujar': {
    subtitulo: 'Los Millares, el viaducto y la huerta del Andarax con planos lentos y documentales',
    description:
      'Grabación con dron en Santa Fe de Mondújar: fotografía y vídeo aéreo de Los Millares, el viaducto y la vega, con cada permiso consultado por adelantado.',
    entradilla:
      'Sobre una meseta, entre el Andarax y una rambla profunda, se distinguen las líneas de Los Millares: murallas, tumbas circulares, el filo del barranco. Cerca, el viaducto del ferrocarril salva el valle y el caserío blanco se aprieta junto a los naranjos. Santa Fe de Mondújar pide cámara paciente.',
    planos: [
      {
        t: 'Planta de Los Millares',
        d: 'Cenital amplio y quieto, con la autorización del enclave, para que murallas y sepulturas se lean como en un dibujo de excavación antes de entrar en detalle.',
      },
      {
        t: 'Paso del viaducto',
        d: 'Paralaje a distancia de la estructura ferroviaria, sin cruzar la vía, dejando que los apoyos corran delante y las huertas aparezcan entre hueco y hueco.',
      },
      {
        t: 'Caserío y meseta',
        d: 'La toma nace en los tejados, gira sobre sí misma y descubre el borde del yacimiento, con el valle de por medio para recorrerlo con la mirada.',
      },
    ],
    negocios: [
      {
        t: 'Patrimonio y divulgación',
        d: 'Museos, editoriales, investigadores y productoras que necesitan imágenes documentales del poblado calcolítico con fecha, coordenadas y archivo sin retocar además de la versión montada.',
        icono: 'documento',
      },
      {
        t: 'Alojamiento y rutas',
        d: 'Casas del valle y guías de senderismo que enseñan en un minuto el recorrido entre el pueblo, el río y el barranco.',
        icono: 'sol',
      },
      {
        t: 'Regantes y huertos',
        d: 'Pequeños productores de Mondújar que cuentan acequias, bancales y cosecha a compradores de la capital, con fotos que caben en una ficha sencilla.',
        icono: 'hoja',
      },
    ],
    vuelo:
      'Un enclave arqueológico tiene gestor y normas propias, de modo que Los Millares se plantea con solicitud previa y sin tocar una piedra. Aparte se revisa la posición exacta en el mapa de ENAIRE y se pide lo que haga falta. El barranco crea corrientes ascendentes, puede haber rapaces planeando y la vía férrea impone distancia: se reconoce el lugar a pie antes de despegar.',
    luz: 'Para leer las estructuras del poblado hace falta sol rasante: primera hora o la última, antes de que la sierra, al suroeste, apague la meseta. A mediodía las piedras se confunden con la tierra.',
    presupuesto:
      'El yacimiento y el pueblo se presupuestan por separado, porque el primero depende de respuestas ajenas y de una hora de luz muy concreta. Contamos el acceso a pie con equipo, una segunda fecha de reserva, la entrega de fotogramas en bruto para estudio y los rótulos. Nada empieza sin propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Se puede grabar Los Millares con un dron?',
        a: 'Hace falta consultarlo con la administración que gestiona el enclave y detallar para qué se quiere el material. Si responden que sí, acordamos fecha, zona de despegue y visitas presentes; si no, trabajamos el paisaje de alrededor y el resto con cámara terrestre.',
      },
      {
        q: '¿Entregáis fotografía aérea útil para un estudio o una publicación?',
        a: 'Podemos dar los archivos originales junto a los editados, con la posición registrada y una lista de tomas. No sustituye a un levantamiento topográfico firmado por un técnico, pero sirve de base visual para memorias, paneles y artículos sobre el municipio.',
      },
    ],
  },

  'garrucha': {
    subtitulo: 'Puerto, paseo y mar de frente en planos aéreos que huelen a lonja',
    description:
      'Grabación con dron en Garrucha: vídeo aéreo del puerto, el paseo y la playa para restaurantes, náutica y alquiler turístico. Piloto a 8 km, en Vera.',
    entradilla:
      'Ocho kilómetros cuadrados y ningún rincón vacío. Desde el agua, Garrucha es una fila continua de terrazas, el muelle con los barcos de arrastre, la escollera y, al sur, el castillo bajo de la playa. Pocos puertos enseñan tan juntos el trabajo, el paseo y el baño.',
    planos: [
      {
        t: 'Entrada a puerto',
        d: 'Seguimiento de un pesquero que vuelve con gaviotas detrás, desde fuera de la bocana hasta el amarre, guardando distancia para no espantar aves ni estorbar la maniobra.',
      },
      {
        t: 'Paseo de punta a punta',
        d: 'Travelling sobre la orilla, siempre por el lado del agua, con sombrillas, palmeras y mesas desfilando hasta que el Castillo de Jesús Nazareno cierra la toma.',
      },
      {
        t: 'Amanecer en el muelle',
        d: 'Ascenso desde las redes extendidas hasta dejar el sol recién salido entre dos mástiles y el pueblo encendiéndose a la espalda del puerto.',
      },
    ],
    negocios: [
      {
        t: 'Marisquerías y terrazas',
        d: 'Un clip que empieza en el barco y acaba en el plato explica de dónde viene la gamba roja sin una sola frase de carta.',
        icono: 'restaurante',
      },
      {
        t: 'Náutica y pesca deportiva',
        d: 'Escuelas, chárteres y talleres que enseñan atraque, salidas y fondos claros, con tomas coordinadas con patrón y responsables del puerto.',
        icono: 'ancla',
      },
      {
        t: 'Alquiler de playa',
        d: 'Apartamentos del paseo que demuestran con una foto aérea cuántos metros separan el portal de la arena y dónde se aparca.',
        icono: 'casa',
      },
    ],
    vuelo:
      'Mesas, bañistas, barcos y un pueblo sin huecos: en Garrucha el reto es encontrar un despegue despejado, y se busca temprano, antes de que abran las terrazas. Verificamos el sitio exacto en el mapa de ENAIRE, pedimos conformidad a la autoridad del puerto cuando la toma lo exige y evitamos los días de levante fuerte. Las gaviotas se acercan al volver la flota; entonces se baja.',
    luz: 'Costa mirando al este: el sol sale del mar y da de lleno en la fachada marítima. Por la tarde cae por detrás de las casas y el paseo pierde color.',
    presupuesto:
      'La cercanía con Vera reduce traslados, así que pesa más lo que se quiere contar: salida y regreso de la flota son dos horas muy separadas, el servicio de cenas otra. En julio y agosto hay que madrugar por la gente. Vídeo de mesa, locución y recorte vertical se suman aparte, dentro de una propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Hace falta avisar al puerto de Garrucha para grabar con dron?',
        a: 'Si el recorrido entra en la zona portuaria, sí: hay un responsable con quien acordar hora y condiciones, además de la consulta aérea. También hablamos con la lonja o el patrón cuando salen trabajadores, para que nadie aparezca sin haberlo aceptado.',
      },
      {
        q: '¿Cuánto dura un vídeo aéreo para un restaurante del paseo?',
        a: 'Para redes suelen bastar entre quince y treinta segundos, con dos o tres tomas desde el aire y el resto en cocina y sala. En la web puede alargarse un poco. Un dronista solo no cuenta un plato: por eso mezclamos ambas cámaras.',
      },
    ],
  },

  'vera': {
    subtitulo: 'El estudio está aquí mismo: conocemos el casco, la costa y cómo sopla el viento',
    description:
      'Grabación con dron en Vera con estudio en la Ctra. de Ronda 82: piloto de drones, vídeo y fotografía aérea del casco, Vera Playa y sus empresas.',
    entradilla:
      'El centro de Vera, con la iglesia fortificada y la plaza de toros, está tierra adentro; Vera Playa se estira a la orilla, entre palmeras y piscinas. En medio queda una llanura de huertos y urbanizaciones, y encima el cerro del Espíritu Santo, buen balcón para entenderlo todo.',
    planos: [
      {
        t: 'Iglesia y plaza Mayor',
        d: 'Órbita contenida a las torres macizas de la Encarnación, con las calles del casco alrededor y el ruedo asomando al fondo en el último tercio.',
      },
      {
        t: 'Revelado de la playa',
        d: 'Vuelo bajo hacia levante por encima de un palmeral, que tapa el horizonte hasta que las últimas hojas se apartan y llega el azul.',
      },
      {
        t: 'Cerro, vega y mar',
        d: 'Desde la ladera del Espíritu Santo, panorámica de izquierda a derecha que enlaza Cuevas al norte, la costa enfrente y Sierra Cabrera al sur.',
      },
    ],
    negocios: [
      {
        t: 'Inmobiliarias de la costa',
        d: 'Dúplex, parcelas y apartamentos de Vera Playa fotografiados con su piscina y su camino al mar, cuidando no encuadrar a bañistas ni terrazas vecinas.',
        icono: 'casa',
      },
      {
        t: 'Empresas del polígono',
        d: 'Naves, concesionarios y almacenes cercanos a nuestra oficina que presentan instalaciones y equipo en un vídeo corporativo con apertura aérea.',
        icono: 'maletin',
      },
      {
        t: 'Deporte y eventos',
        d: 'Carreras, torneos y ferias al aire libre con plan de vuelo acordado con la organización, para resúmenes verticales que salen a redes.',
        icono: 'equipo',
      },
    ],
    vuelo:
      'Jugar en casa sirve para elegir: sabemos por qué camino se llega a cada loma y qué días el levante deja la costa imposible. Aun así, cada punto exacto se comprueba en el mapa de ENAIRE y se comunica lo que toque. En la zona naturista la privacidad va primero y no se vuela hacia la arena ocupada; junto a la desembocadura del Antas respetamos a las aves.',
    luz: 'Vera Playa recibe el amanecer de cara, con agua dorada y arena vacía. El casco, más alto y al oeste, prefiere la tarde, cuando la piedra de la iglesia toma color.',
    presupuesto:
      'Al tener la oficina en la Ctra. de Ronda 82 no hay viaje que contar, y podemos pasar a ver el sitio antes de presupuestar. Cambian el encargo la mezcla de casco y costa, un evento con horarios fijos, la edición en varios idiomas y las tomas a ras de suelo. Recibes propuesta cerrada por escrito, con alcance claro.',
    preguntas: [
      {
        q: '¿Puedo ir a vuestro estudio de Vera antes de decidirme por un piloto de drones?',
        a: 'Claro, estamos en la Ctra. de Ronda 82. Concertamos hora, te enseñamos con qué cámara trabaja el piloto y qué opciones de montaje hay, y podemos acercarnos contigo a la localización si está a mano. Trae el plano o el enlace del sitio.',
      },
      {
        q: '¿Se puede grabar con dron en la playa naturista de Vera?',
        a: 'Con gente en la arena no lo planteamos: la intimidad pesa más que cualquier plano. Para un complejo de la zona buscamos temporada baja o primeras luces, encuadramos instalaciones propias y acordamos con la propiedad qué se muestra. Después revisamos fotograma a fotograma.',
      },
    ],
  },

  'mojacar': {
    subtitulo: 'Casas blancas en lo alto y kilómetros de playa abajo, unidos por un buen movimiento',
    description:
      'Grabación con dron en Mojácar: vídeo y fotografía aérea del pueblo blanco, la playa y Macenas para hoteles, bodas y casas con vistas. Pide presupuesto.',
    entradilla:
      'Mojácar se entiende con distancia: un puñado de cubos encalados sobre un cerro, a 152 metros, con Sierra Cabrera detrás y el Mediterráneo a la vista. Abajo, la playa corre hacia el sur hasta la torre de Macenas y las ramblas solitarias de El Sopalmo.',
    planos: [
      {
        t: 'Cubos al atardecer',
        d: 'Acercamiento lentísimo desde la vega de Turre hacia el cerro, con las casas creciendo en el centro y la última claridad rozando las paredes de poniente.',
      },
      {
        t: 'Arco en Macenas',
        d: 'La torre vigía queda fija en el eje mientras la cámara la rodea a media altura, de la montaña seca a la rompiente y vuelta a la ladera.',
      },
      {
        t: 'Del mirador a la arena',
        d: 'Despegue vertical junto al caserío, giro hacia levante y descenso oblicuo que enlaza terrazas, curvas de la carretera, palmeras y línea de espuma.',
      },
    ],
    negocios: [
      {
        t: 'Hoteles y chiringuitos',
        d: 'Muestran terraza, hamacas y distancia al pueblo en una toma continua, lista para carteles de temporada, reservas directas y anuncios en otros idiomas.',
        icono: 'sol',
      },
      {
        t: 'Bodas y celebraciones',
        d: 'Parejas y organizadores que eligen el mar de fondo; el vuelo se programa antes de la llegada de invitados o con ellos apartados.',
        icono: 'estrella',
      },
      {
        t: 'Villas y casas con vistas',
        d: 'Agencias que venden una terraza y su horizonte: la fotografía aérea enseña orientación, parcela y vecinos, tres dudas fijas del comprador extranjero.',
        icono: 'casa',
      },
    ],
    vuelo:
      'El cerro recibe aire por los cuatro costados y a media altura aparecen rachas que en la plaza ni se notan. Las calles son angostas, con azoteas habitadas y visitantes mirando hacia arriba, de modo que preferimos despegar desde las afueras. Ubicamos el lugar exacto en el mapa de ENAIRE, preguntamos por lo que proceda y en verano dejamos la playa para antes de los primeros bañistas.',
    luz: 'Fachadas al este con sol de mañana, sierra dorada por la tarde y una hora azul larga en la que se encienden las ventanas del cerro. El mediodía quema la cal.',
    presupuesto:
      'Pueblo y playa piden horas opuestas, y ahí nace casi toda la diferencia: una jornada partida o dos visitas. Una boda obliga a respetar su guion; una villa, a preparar piscina y mobiliario. Influyen además las versiones por idioma, la foto interior y llegar hasta Macenas o El Sopalmo. Te lo pasamos como propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Se puede usar un dron en una boda en Mojácar?',
        a: 'Hay que estudiar la finca o la playa, hablar con el lugar y evitar pasar por encima de los invitados. Lo habitual es grabar el escenario montado antes de la ceremonia y reservar un momento de la pareja a solas, con el piloto a distancia.',
      },
      {
        q: '¿Qué época da mejores tomas aéreas del pueblo blanco?',
        a: 'De octubre a mayo el aire suele estar más limpio, hay menos coches y la playa queda despejada. En agosto también se trabaja, madrugando. Tras unas semanas de lluvia la sierra verdea y el contraste con la cal mejora mucho, así que dejamos fecha flexible.',
      },
    ],
  },

  'cuevas-del-almanzora': {
    subtitulo: 'Castillo, casas cueva, minas y costa en un término amplio que conviene recorrer por partes',
    description:
      'Grabación con dron en Cuevas del Almanzora: tomas aéreas del castillo, Villaricos, Sierra Almagrera y fincas de hortaliza. Piloto con estudio en Vera.',
    entradilla:
      'Desde el castillo del Marqués de los Vélez hasta la escollera de Villaricos hay un catálogo entero: casas cueva horadadas en el cerro, bancales de lechuga, el cauce del Almanzora y las chimeneas mineras de Sierra Almagrera frente al mar. Cuevas del Almanzora tiene 264 kilómetros cuadrados y pocos se parecen.',
    planos: [
      {
        t: 'Órbita al castillo',
        d: 'Tres cuartos de vuelta en torno a la fortaleza de los Vélez, lo bastante lejos para que quepan también la plaza, el casco y los campos llanos.',
      },
      {
        t: 'Chimenea de Almagrera',
        d: 'Subida por la ladera que usa una chimenea minera como eje vertical y, al rebasarla, suelta la mirada sobre el litoral de Villaricos.',
      },
      {
        t: 'Boca del Almanzora',
        d: 'Avance río abajo entre cañas y arena hasta la desembocadura, con Palomares a un costado, las casas de Villaricos al otro y el horizonte en medio.',
      },
    ],
    negocios: [
      {
        t: 'Hortícolas del campo',
        d: 'Firmas de lechuga y brócoli que enseñan extensión, riego y confección con tomas limpias para ferias, auditorías y clientes de exportación.',
        icono: 'hoja',
      },
      {
        t: 'Costa de Villaricos',
        d: 'Apartamentos, campings y centros de buceo de la costa, que muestran puerto, calas y fondo transparente en días de mar quieta.',
        icono: 'ancla',
      },
      {
        t: 'Cultura y patrimonio',
        d: 'Centros culturales, guías y asociaciones que documentan cuevas, castillo y restos mineros para exposiciones, rutas señalizadas o solicitudes de ayuda.',
        icono: 'camara',
      },
    ],
    vuelo:
      'Cada parte del término se vuela de una manera. En Sierra Almagrera el viento choca con la pared y sube, y hay pozos abiertos que obligan a mirar dónde se pisa; en el llano mandan cables y aspersores; en la costa, la gente. Llevamos el punto exacto al mapa de ENAIRE, vemos qué gestión pide y hablamos con la propiedad del suelo o del monumento.',
    luz: 'Villaricos amanece sobre el agua; el castillo, en el casco interior, luce más por la tarde. En Almagrera los tonos rojizos del mineral salen con sol bajo y se apagan pronto.',
    presupuesto:
      'Decidir si se rueda casco, campo, sierra o costa es la primera partida, porque juntar las cuatro supone varios traslados y luces distintas. Las pistas mineras alargan el acceso a pie. Añade tiempo una cosecha que no espera, y lo quita tener claro el guion. Después entran idiomas y duraciones, todo fijado en propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Es complicado grabar las minas de Sierra Almagrera con dron?',
        a: 'Más que difícil, laborioso: pistas de tierra, pozos sin cerrar, viento y parcelas con dueño. Hacemos una visita previa, elegimos un despegue firme y revisamos el espacio aéreo. Si la racha supera lo prudente, se cambia de día; una chimenea centenaria puede esperar.',
      },
      {
        q: '¿Cubrís con dron pedanías como Guazamara o El Martinete?',
        a: 'Sí, salimos desde Vera, a unos 6 km del casco de Cuevas del Almanzora, y llegamos a todas las pedanías. Si el encargo incluye Villaricos, empezamos allí al amanecer y dejamos Guazamara o el centro para después, según caiga la luz.',
      },
    ],
  },

  'pulpi': {
    subtitulo: 'Costa fronteriza, islas, campos de lechuga y sierra minera filmados por zonas y con calma',
    description:
      'Grabación con dron en Pulpí y San Juan de los Terreros: vídeo y fotografía aérea de costa, campo y entorno de la Geoda, con las islas protegidas en cuenta.',
    entradilla:
      'Arriba, el campo de Pulpí: rectángulos de lechuga y brócoli entre el casco, La Fuente y El Convoy, ya tocando Murcia. Abajo, San Juan de los Terreros, su castillo sobre el risco y dos islotes frente a la costa. Entre ambos, la sierra de Pilar de Jaravia esconde la Geoda.',
    planos: [
      {
        t: 'Castillo de Terreros',
        d: 'Aproximación de tierra a mar hasta la fortaleza, que queda en silueta sobre el acantilado con la bahía detrás y las islas al fondo, sin sobrevolarlas.',
      },
      {
        t: 'Rayas de lechuga',
        d: 'Cenital en avance: hileras verdes y moradas pasan como un tejido, entra un tractor por una esquina y la toma termina en el borde de la parcela.',
      },
      {
        t: 'Sierra de la Geoda',
        d: 'Grúa lenta sobre bocaminas y lomas de Pilar de Jaravia que va del suelo rojizo al paisaje abierto, para presentar la visita subterránea desde fuera.',
      },
    ],
    negocios: [
      {
        t: 'Exportadores de hortaliza',
        d: 'Compañías de hoja verde que quieren mostrar siembra, corte y almacén en una sola pieza, con datos rotulados y locución para compradores de fuera.',
        icono: 'hoja',
      },
      {
        t: 'Turismo en Terreros',
        d: 'Apartamentos, restaurantes y empresas de kayak que enseñan calas y paseo a un público que llega tanto de Almería como de Murcia.',
        icono: 'sol',
      },
      {
        t: 'Visitas y turismo geológico',
        d: 'Guías, tiendas y alojamientos ligados a la mina, que necesitan exteriores para explicar el camino antes de que el visitante baje.',
        icono: 'estrella',
      },
    ],
    vuelo:
      'La Isla de Terreros y la Isla Negra son Monumento Natural y refugio de aves marinas: no se plantean tomas sobre ellas sin consultar al órgano ambiental, y en época de cría se dejan en paz. Para campo y casco comprobamos dónde cae exactamente el despegue en el mapa de ENAIRE y hacemos las gestiones que salgan. Los aspersores mojan, las cuadrillas se mueven y el viento de costa engaña.',
    luz: 'Terreros mira al sureste, así que la arena se ilumina desde el primer minuto. El campo interior agradece el invierno: sol tendido, sombras entre surcos y rocío sobre las hojas.',
    presupuesto:
      'Entre el casco y la playa hay unos nueve kilómetros, y entre un encargo agrícola y uno turístico, otro mundo. Cambian el resultado el calendario de cultivo, las consultas si el encuadre se acerca a las islas, la afluencia de agosto y los idiomas del montaje. Con esos datos redactamos una propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Podéis grabar la Geoda de Pulpí con dron?',
        a: 'El interior de la mina no es lugar para un dron, y la visita tiene sus normas. Lo que hacemos son exteriores: sierra, accesos y pueblo, que se montan con imágenes subterráneas si la entidad gestora las facilita o autoriza otra cámara.',
      },
      {
        q: '¿Trabajáis también al otro lado, en Águilas o Lorca?',
        a: 'Nos movemos sin problema por la zona fronteriza, y a veces tiene sentido rodar las dos provincias en una salida. El operador de drones debe mirar cada punto por separado, porque cambian municipio, gestores y espacios naturales, aunque el paisaje parezca continuo.',
      },
    ],
  },

  'huercal-overa': {
    subtitulo: 'Torre, pedanías, granjas y polígonos repartidos por más de trescientos kilómetros cuadrados de interior',
    description:
      'Grabación con dron en Huércal-Overa: operador de drones para empresas, granjas, obras y pedanías. Fotografía y vídeo aéreo con montaje y propuesta escrita.',
    entradilla:
      'Lo primero que se aprecia al ganar altura es la extensión: 318 kilómetros cuadrados de almendros, ramblas, granjas y pedanías sueltas alrededor de un casco compacto, con la torre medieval vigilando desde su cerro. Al sureste asoma la Sierra de Almagro; al norte, las lomas que suben a Santa María de Nieva.',
    planos: [
      {
        t: 'Vigía del torreón',
        d: 'Giro ascendente en espiral alrededor de la torre del castillo, que va soltando el casco, la vega y, al final, la línea de sierras del fondo.',
      },
      {
        t: 'Ruta de pedanías',
        d: 'Encadenado de tres avances idénticos hacia El Saltador, Úrcal y La Atalaya, cortados al mismo ritmo para que se entienda que el servicio llega a todas.',
      },
      {
        t: 'Polígono y autovía',
        d: 'Barrido diagonal de la parcela industrial, con camiones entrando en el muelle, que acaba enseñando el enlace de la A-7 a pocos minutos.',
      },
    ],
    negocios: [
      {
        t: 'Ganadería e industria cárnica',
        d: 'Granjas, fábricas de pienso y mataderos que presentan naves y accesos sin alterar a los animales ni saltarse la bioseguridad de cada recinto.',
        icono: 'fabrica',
      },
      {
        t: 'Clínicas y servicios',
        d: 'Consultas, residencias y centros de formación de la comarca que explican dónde están, cómo se aparca y qué tienen alrededor.',
        icono: 'salud',
      },
      {
        t: 'Obra y maquinaria',
        d: 'Constructoras y alquiladores de equipos con tajos dispersos, que reúnen en un informe visual el estado de cada frente sin recorrerlos todos.',
        icono: 'maletin',
      },
    ],
    vuelo:
      'Que haya un hospital comarcal significa que pueden aparecer helicópteros, y eso se estudia antes que el encuadre. Después viene el resto: localizar el emplazamiento exacto en el mapa de ENAIRE, comunicar lo debido y acordar la entrada con granjas o fincas. Al aire libre, los cables de media tensión cruzan las ramblas y el poniente reseco sopla con ganas algunas tardes.',
    luz: 'A 280 metros y tierra adentro, el aire suele ser seco y la vista alcanza mucho. Las tardes de invierno doran el castillo; en verano, mejor antes de las diez.',
    presupuesto:
      'El mapa decide. Huércal-Overa tiene pedanías muy separadas, y tres localizaciones pueden comerse el día entero. Una granja exige protocolo de entrada; una obra, visitas repetidas; una clínica, apenas un rato. Cuenta además cuánta entrevista quieres y en qué formatos publicarás. Con todo ello sale la propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Cómo se graba una granja con dron sin estresar a los animales?',
        a: 'Con distancia, poco ruido y acercándose siempre de lado. Acordamos con el veterinario o el encargado las horas tranquilas, evitamos los patios ocupados y respetamos el vado sanitario y el calzado. Si un lote se inquieta, el aparato sube y se marcha.',
      },
      {
        q: '¿Qué piloto de drones conviene para varias obras en Huércal-Overa?',
        a: 'Uno que trabaje con el mismo método en todas: ruta guardada, nombre de archivo por frente y fecha, y un resumen que entienda la propiedad. Pregunta también por su registro, su seguro y si se coordinará con el responsable de prevención de cada tajo.',
      },
    ],
  },

  'los-gallardos': {
    subtitulo: 'Huertos, sierra de Bédar y cruce de caminos hacia la costa, con montaje en dos idiomas',
    description:
      'Grabación con dron en Los Gallardos y Alfaix: fotografía y vídeo aéreo de casas, fincas de cítricos y negocios junto a la A-7, en español e inglés.',
    entradilla:
      'Los Gallardos es un cruce visto desde el cielo: la autovía, las carreteras de Bédar, Turre y Mojácar, y en medio un pueblo bajo rodeado de naranjos. Hacia el noroeste se levanta la sierra de Bédar; al sur, junto al río Aguas, Alfaix guarda un verde inesperado.',
    planos: [
      {
        t: 'Verde de Alfaix',
        d: 'Recorrido por el río Aguas entre huertos y casas, a ritmo de paseo, que se eleva al final para oponer esa franja fresca a los cerros secos.',
      },
      {
        t: 'Casa y sierra',
        d: 'Retirada diagonal desde la piscina de una vivienda hasta abarcar parcela, camino, pueblo y el perfil de Bédar, todo en una toma de veinte segundos.',
      },
      {
        t: 'Cruce de caminos',
        d: 'Hiperlapse quieto y apartado de la calzada frente al nudo de carreteras: en cámara rápida los coches dibujan las direcciones por las que llegan clientes.',
      },
    ],
    negocios: [
      {
        t: 'Venta a residentes extranjeros',
        d: 'Agencias con compradores británicos que no visitan antes de filtrar, y agradecen ver acceso, vecinos y terreno en un vídeo subtitulado.',
        icono: 'casa',
      },
      {
        t: 'Fincas de cítricos',
        d: 'Productores que enseñan parcelas, balsa y recogida, con una foto anual desde idéntico lugar para comparar plantaciones jóvenes y árboles viejos.',
        icono: 'hoja',
      },
      {
        t: 'Piscinas, jardines y reformas',
        d: 'Autónomos de la comarca que trabajan en chalés dispersos y convierten la comparación aérea de cada parcela en su mejor carta de presentación.',
        icono: 'maletin',
      },
    ],
    vuelo:
      'Casas sueltas, perros, caballos y algún tendido entre parcelas: el entorno parece abierto, pero hay que mirar abajo. Situamos el punto exacto de la finca sobre el mapa de ENAIRE y resolvemos las gestiones antes de ir. Cerca de la autovía dejamos distancia para no distraer, y con viento del oeste esperamos a que amaine, porque baja acelerado desde la sierra de Bédar.',
    luz: 'El llano abre al este, hacia Garrucha, y clarea temprano. La sierra del noroeste recibe sol de mañana y se convierte en silueta por la tarde, cuando Alfaix queda más suave.',
    presupuesto:
      'Con once kilómetros hasta Vera, el traslado pesa poco. Importa si es una vivienda o varias en ruta, si hay que retirar coches y toldos antes de la toma, la cantidad de fotos retocadas y los subtítulos en inglés. Una finca en producción añade espera por la cosecha. Cada concepto figura en la propuesta cerrada por escrito.',
    preguntas: [
      {
        q: '¿Hacéis vídeos con dron en inglés para vender una casa en Los Gallardos?',
        a: 'Sí: rótulos, textos y locución se pueden preparar en inglés y en español a partir de las mismas imágenes. Lo útil es decidir antes qué datos verá el comprador, como orientación, accesos o distancia a la playa de Mojácar, y grabarlos a propósito.',
      },
      {
        q: '¿Hay que avisar a los vecinos antes de un vuelo en Alfaix?',
        a: 'Es lo sensato, sobre todo si hay caballos, niños o jardines pegados. Nosotros explicamos hora y duración, evitamos sobrevolar patios ajenos y mantenemos el aparato a la vista. Una empresa de drones seria te dirá también dónde piensa aterrizar si algo falla.',
      },
    ],
  },
};
