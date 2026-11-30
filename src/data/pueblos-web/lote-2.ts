import type { WebLocal } from './tipos';

export const LOTE_2: Record<string, WebLocal> = {
  almeria: {
    subtitulo:
      'Creación de páginas web para despachos, clínicas, comercios de barrio y empresas vinculadas al puerto o la universidad.',
    description:
      'Diseño web en Almería capital para empresas y autónomos: páginas web propias, tiendas online y SEO por barrio y servicio. Hablas con quien programa.',
    profesional: [
      'Entre el Zapillo, la Rambla y el casco que baja desde la Alcazaba hay muchos negocios que ofrecen servicios parecidos a pocos minutos unos de otros. Un diseño web profesional en Almería tiene que resolver esa comparación: quién te atiende, en qué barrio estás, qué especialidad tienes y cómo se consigue cita. Un despacho de abogados y una tienda de ropa necesitan enseñar pruebas distintas; empezamos por ahí y dejamos los colores para después.',
      'También hacemos páginas web para autónomos de los núcleos que rodean la ciudad: el electricista de Retamar, la academia que vive de los estudiantes de La Cañada de San Urbano, el taller de El Alquián. A ellos les sirve poco un sitio de veinte secciones. Les conviene uno corto, con los servicios bien separados, la zona que cubren dicha con nombres de barrio y un teléfono que se marca con el pulgar.',
    ],
    estructuras: [
      {
        negocio: 'Despacho o asesoría del centro',
        icono: 'maletin',
        paginas: ['Especialidades', 'Equipo', 'Primera cita', 'Recursos', 'Contacto'],
        clave:
          'Cada especialidad va en su página, escrita por quien la ejerce. Quien busca un laboralista en la capital no lee un listado de veinte materias; quiere ver la suya y pedir hora.',
      },
      {
        negocio: 'Restaurante o bar de tapas',
        icono: 'restaurante',
        paginas: ['Carta', 'Reservas', 'Grupos', 'Cómo llegar', 'Carta en inglés'],
        clave:
          'La carta se publica como texto, nunca como PDF ni como foto: se lee en el móvil a pleno sol, se corrige en un minuto y Google entiende qué platos sirves.',
      },
      {
        negocio: 'Empresa proveedora del puerto',
        icono: 'ancla',
        paginas: ['Servicios', 'Sectores', 'Certificados', 'Quiénes somos', 'Pedir oferta'],
        clave:
          'Un transitario o un taller naval vende a profesionales que verifican antes de llamar. Certificados, maquinaria, horarios de operación y persona responsable pesan más que una portada espectacular.',
      },
    ],
    diferencia: [
      {
        t: 'Un interlocutor, sin departamento comercial',
        d: 'En una ciudad con tantas agencias es fácil que te venda una persona y te diseñe otra que no conoces. Aquí la primera llamada y el código los lleva la misma gente.',
      },
      {
        t: 'Textos pensados por barrios',
        d: 'Zapillo, Nueva Andalucía, Los Molinos o Retamar se buscan por su nombre. Decidimos contigo qué zonas merecen página y cuáles basta mencionar, sin fabricar cincuenta copias con el rótulo cambiado.',
      },
      {
        t: 'Accesibilidad revisada a mano',
        d: 'Si trabajas con la Universidad o con organismos públicos, te la pedirán. Contraste, navegación con teclado y formularios etiquetados se comprueban antes de publicar, y no después de una queja.',
      },
      {
        t: 'Las llaves son tuyas',
        d: 'Dominio, programación y textos quedan registrados a tu nombre desde el primer día. Si mañana cambias de proveedor en la ciudad, te llevas el sitio entero sin pedir permiso a nadie.',
      },
    ],
    desarrollo: [
      'Crear una página web en Almería empieza por una lista corta: qué vendes, a quién y qué quieres que haga esa persona al terminar de leer. Con eso dibujamos el mapa del sitio y una portada navegable, que corriges antes de que escribamos una línea de código. Si recibes pasajeros del ferry, cruceristas o estudiantes Erasmus, en ese mapa ya entran las versiones en inglés o francés, porque añadirlas al final sale peor.',
      'El material lo reunimos entre los dos: fotos del local y del equipo, tarifas si quieres publicarlas, dudas que te repiten por teléfono, reseñas que ya tengas en Google. Programamos sobre HTML ligero o WordPress según quién vaya a tocar el contenido, conectamos la agenda o el programa de gestión que uses y probamos en móviles de gama media. Con el material en la mano, calcula de dos a cuatro semanas.',
    ],
    plataformas: [
      {
        nombre: 'WordPress',
        caso: 'Para asesorías, academias y asociaciones de la capital que publican avisos o artículos y quieren editarlos sin llamarnos. Si solo vas a cambiar el horario dos veces al año, su mantenimiento no compensa.',
      },
      {
        nombre: 'Astro',
        caso: 'Encaja con clínicas, estudios de arquitectura y despachos con diez o quince páginas estables: carga muy rápido y apenas hay nada que actualizar. Se queda corta si tu equipo publica noticias a diario.',
      },
      {
        nombre: 'Shopify',
        caso: 'Útil para una tienda del centro que quiere vender en línea con existencias compartidas entre mostrador y web. No la elegiríamos para un mayorista con tarifas distintas por cada cliente.',
      },
      {
        nombre: 'App web a medida',
        caso: 'Para una academia con turnos y pagos, o una empresa de transporte que necesita área de clientes. Antes comprobamos que un programa ya hecho no lo resuelve, y a menudo lo resuelve.',
      },
    ],
    tienda: {
      parrafos: [
        'Una tienda online con sede en la capital parte con algo que no tienen los grandes portales: el cliente puede recoger en el mostrador, probarse y devolver sin hacer un paquete. Por eso, en los comercios del Paseo y calles cercanas, montamos primero la recogida en tienda y después los envíos.',
        'Hacia fuera encajan los productos con origen claro: tomate de la vega, aceite, cerámica, vino de la provincia. Las fichas llevan peso, conservación y plazos reales por destino, y el pago se prueba con pedidos de verdad antes de abrir. Si vas a mandar a Melilla, los trámites de aduana se explican en la propia ficha, para que nadie se lleve una sorpresa al recibir el paquete.',
      ],
      productos: ['Tomate raf', 'Aceite virgen', 'Cerámica', 'Moda del centro'],
      destinos: ['Madrid', 'Melilla', 'Granada'],
    },
    seo: {
      parrafos: [
        'El posicionamiento web en la capital tiene dos mapas. En uno compites con negocios que llevan años en Google y la palabra «Almería» a secas no basta: hay que afinar por especialidad, por barrio o por problema concreto. En el otro, el de las búsquedas hechas a pie cerca de la Alcazaba o del Mercado Central, manda la ficha de Google, con horario correcto y fotos recientes.',
        'Trabajamos los dos a la vez. La web reparte los temas para que ninguna página pise a otra, los títulos dicen servicio y zona, y los datos estructurados explican al buscador qué negocio eres. Luego miramos en Search Console con qué palabras te encuentra la gente de verdad. Con eso decidimos los siguientes textos: a veces es una página para El Toyo, otras una respuesta que tus clientes repiten.',
      ],
      busquedas: [
        'abogado laboralista almería centro',
        'clínica dental zapillo',
        'dónde tapear cerca de la alcazaba',
        'academia inglés nueva andalucía',
        'electricista retamar el toyo',
        'gestoría para autónomos almería',
      ],
    },
    cerca: [
      'La oficina la tenemos en Vera, a 70 kilómetros en línea recta, y en la capital no hay otra. Con los clientes de Almería trabajamos sobre todo por videollamada, compartiendo pantalla: tú ves el diseño, señalas y lo cambiamos delante de ti. A cambio de no tenernos en tu calle, tu diseñador web conoce la provincia y contesta en menos de cuatro horas laborables.',
      'Si ya tienes sitio, un rediseño suele empezar por salvar lo que funciona: las direcciones que reciben visitas, las reseñas enlazadas, los textos que explican bien. Cada página antigua se redirige a la nueva y, a partir de ahí, queda el mantenimiento: copias, actualizaciones, pequeños cambios de horario o de equipo. Puedes contratarlo con nosotros o aprender a llevarlo tú.',
    ],
    preguntas: [
      {
        q: '¿Qué necesito para crear una página web en Almería si todavía no tengo logotipo?',
        a: 'Puedes empezar sin él. Con el nombre, los servicios, unas fotos decentes del local y dos o tres competidores que te gusten o te espanten hay base para la primera propuesta. Si más adelante encargas el logotipo, los colores y la tipografía están definidos en un solo lugar del código y se sustituyen sin rehacer las páginas.',
      },
      {
        q: '¿Un diseñador web que no está en la capital puede entender mi negocio?',
        a: 'Sí, si pregunta bien. Estamos en la misma provincia y sabemos que no es igual vender en el Paseo que en Costacabana o en la vega de La Cañada. Antes de diseñar te pedimos que nos enseñes el local por vídeo, que nos cuentes quién llama y qué te preguntan, y leemos tus reseñas.',
      },
      {
        q: '¿Hacéis páginas web para autónomos que trabajan en varios pueblos del área metropolitana?',
        a: 'Sí. Si eres instalador, pintor o técnico, lo razonable es una sola web con los servicios como eje y una lista honesta de municipios: la capital, Huércal, Níjar o Roquetas. Solo hacemos página aparte de un municipio cuando hay algo propio que contar allí, por ejemplo trabajos terminados o condiciones de desplazamiento.',
      },
      {
        q: '¿Cómo elijo una empresa de diseño web en Almería sin entender de informática?',
        a: 'Pide cuatro cosas por escrito: a nombre de quién queda el dominio, qué incluye exactamente la propuesta cerrada, quién va a programar y cómo te marchas si no estás contento. Abre después en tu móvil dos webs que hayan hecho y mira si cargan deprisa y si encuentras el teléfono. Con eso descartas bastante.',
      },
      {
        q: '¿Se puede conectar la web con el programa de citas de mi clínica?',
        a: 'Depende del programa. Si ofrece un enlace o un módulo de reservas, se integra en la página de cada especialidad con tu diseño. Si permite conexión por API, la agenda puede mostrar huecos reales. Y si es un sistema cerrado, montamos un formulario que pide lo justo, sin datos de salud, y avisa a recepción.',
      },
    ],
  },

  'roquetas-de-mar': {
    subtitulo:
      'Desarrollo de páginas web para apartamentos turísticos, inmobiliarias, clínicas y empresas agrícolas con clientes de varios países.',
    description:
      'Diseño web en Roquetas de Mar: creamos páginas web en varios idiomas para hoteles, inmobiliarias, clínicas y agricultura, con reservas y SEO local.',
    profesional: [
      'Roquetas de Mar son varios pueblos en uno. La Urbanización y Aguadulce miran al turista y al propietario extranjero; El Parador y Campillo del Moro tienen vida de barrio todo el año; Cortijada de Marín y El Solanillo están entre invernaderos. El diseño web profesional empieza por saber en cuál de esos mundos cobras, porque cambian el idioma, el tono de las fotos y hasta la hora a la que te escriben.',
      'Con esa respuesta diseñamos para una empresa de apartamentos, para una clínica veterinaria o para el fontanero autónomo que arregla pisos de verano cuyos dueños viven en Bremen. Él necesita mandar presupuestos con fotos a quien no puede pasarse por allí; la clínica, que su vecino pida hora desde el sofá. Son dos páginas web pequeñas y muy distintas, que no caben en la misma plantilla.',
    ],
    estructuras: [
      {
        negocio: 'Apartamentos turísticos junto al mar',
        icono: 'sol',
        paginas: ['Apartamentos', 'Disponibilidad', 'La zona', 'Transporte', 'Reserva directa'],
        clave:
          'Precios y calendario se consultan sin registro ni correo previo. Quien compara desde fuera de España abandona en cuanto tiene que preguntar, y vuelve al portal donde ya tiene cuenta.',
      },
      {
        negocio: 'Inmobiliaria con comprador extranjero',
        icono: 'llave',
        paginas: ['Comprar', 'Alquilar', 'Vender tu piso', 'Guía de compra', 'Oficina'],
        clave:
          'La guía de compra, con NIE, notaría y gastos explicados en el idioma del comprador, da más conversación que otra galería de salones. Cada inmueble vendido se retira de verdad.',
      },
      {
        negocio: 'Empresa auxiliar de la agricultura',
        icono: 'hoja',
        paginas: ['Productos', 'Instalaciones', 'Fichas técnicas', 'Delegaciones', 'Asesoramiento'],
        clave:
          'Quien compra plástico, riego o semilla llega con una duda técnica y poco rato. La ficha descargable y el teléfono del comercial de su zona van antes que la historia de la empresa.',
      },
    ],
    diferencia: [
      {
        t: 'Idiomas con revisión humana',
        d: 'Una traducción automática suena rara en la Urbanización, donde el cliente alemán la lee en su lengua. Preparamos la estructura multilingüe y los textos pasan por alguien que hable de verdad ese idioma.',
      },
      {
        t: 'Reservar con mala cobertura',
        d: 'Cuando el paseo de Las Salinas se llena, la red móvil sufre. Comprimimos imágenes, limitamos scripts y comprobamos que una reserva se completa aunque la conexión vaya a trompicones.',
      },
      {
        t: 'Temporada alta sin obras',
        d: 'Los cambios grandes se programan de noviembre a febrero y en julio solo se tocan precios, horarios y avisos. Nadie debería estrenar una web con el hotel lleno si puede evitarlo.',
      },
      {
        t: 'Una propuesta que se entiende',
        d: 'Recibes por escrito qué páginas lleva, qué idiomas, quién aporta cada texto y qué queda fuera. Se firma cerrada y, si luego quieres irte, no hay permanencia que te ate.',
      },
    ],
    desarrollo: [
      'El inventario va por delante cuando se crea la página web de un negocio turístico: cuántas unidades alquilas, con qué programa sincronizas calendarios, qué políticas de cancelación aplicas y qué fotos son tuyas. Sin ese listado el motor de reservas se construye a ciegas. Después decidimos si integramos uno existente o basta un formulario con fechas, que para tres apartamentos suele ser suficiente.',
      'En una empresa que vende al campo del Poniente el desarrollo va por otro lado: catálogo filtrable, documentos, formulario que llega al comercial adecuado. En los dos casos primero te enseñamos el diseño en pantalla y hasta que no dices que sí nadie programa. El código sale limpio, con cada idioma en su dirección propia, y el panel te deja cambiar tarifas o existencias sin tocar el resto.',
    ],
    plataformas: [
      {
        nombre: 'WordPress',
        caso: 'Razonable para restaurantes de Aguadulce, escuelas de vela o clubes náuticos que actualizan menús, cursos y noticias en dos idiomas. Para un portal con cientos de pisos empieza a ir justo.',
      },
      {
        nombre: 'React y Next.js',
        caso: 'Indicado en buscadores de vivienda o de apartamentos con filtros, mapa y fechas que responden al instante. Para la web de una peluquería de El Parador sería matar moscas a cañonazos.',
      },
      {
        nombre: 'PrestaShop',
        caso: 'Da buen servicio a un almacén de suministro agrícola o náutico con catálogo muy largo y tarifas por cliente. Para vender doce artículos de recuerdo, su administración resulta pesada.',
      },
      {
        nombre: 'Node.js y Python',
        caso: 'Sirve para sincronizar calendarios de varios portales, avisar al personal de limpieza o volcar inventario. No sustituye a la página: trabaja detrás, y solo merece la pena con volumen.',
      },
    ],
    tienda: {
      parrafos: [
        'Montar una tienda online aquí tiene sentido en dos direcciones opuestas. Una mira al visitante que vuelve a su país y quiere repetir lo que compró en vacaciones; la otra, al agricultor del Poniente que prefiere encargar repuestos a las once de la noche y pasar a recogerlos por el almacén de camino a la finca.',
        'Cada una pide cosas distintas. Para el turista hacen falta pago con tarjetas extranjeras, gastos de envío por país y textos en su lengua; para el profesional, referencias exactas, existencias visibles, factura con sus datos y recompra en dos toques. Lo que no conviene es mezclar ambos públicos en la misma portada, porque ninguno de los dos se reconoce.',
      ],
      productos: ['Moda de baño', 'Náutica', 'Riego agrícola', 'Menaje de hogar'],
      destinos: ['Alemania', 'Reino Unido', 'El Ejido'],
    },
    seo: {
      parrafos: [
        'Quien reserva verano puede buscar sin la palabra Roquetas: escribe «Costa de Almería», «Aguadulce» o el nombre de la playa. Quien vive en El Parador teclea justo lo contrario, el oficio y su barrio. Un posicionamiento web sensato separa esos dos caminos desde el menú, con páginas para la estancia y páginas para el residente, de modo que Google no las confunda.',
        'Para las versiones extranjeras investigamos las búsquedas en cada idioma, porque un alemán no traduce las nuestras: piensa en otras palabras y compara otras cosas. Etiquetamos cada versión para que aparezca en el país correcto y cuidamos la ficha de Google, incluido el horario de invierno, el gran olvidado. Si tienes dos locales, uno en el puerto y otro en Aguadulce, cada cual lleva su ficha y su página.',
      ],
      busquedas: [
        'apartamento playa serena alquiler',
        'ferienwohnung aguadulce',
        'dentista el parador roquetas',
        'fontanero aguadulce urgente',
        'flats for sale roquetas de mar',
        'riego por goteo roquetas',
      ],
    },
    cerca: [
      'Si buscas una agencia de diseño web cerca, conviene que lo sepas de entrada: estamos en Vera, a unos 85 kilómetros en línea recta de Roquetas, en la otra punta de la costa almeriense. Por eso casi todo se hace por videollamada, en el hueco que deje la recepción o la cocina, y con un enlace donde ves avanzar tu página.',
      'Muchos negocios turísticos no necesitan empezar de cero. A veces el rediseño consiste en rehacer la portada, aligerar galerías, ordenar idiomas y recuperar un dominio que quedó a nombre de un antiguo informático. El mantenimiento posterior va por calendario: tarifas antes de Semana Santa, revisión de formularios en mayo y puesta al día técnica cuando cierra la temporada.',
    ],
    preguntas: [
      {
        q: '¿En qué meses es mejor encargar la web de unos apartamentos?',
        a: 'Lo cómodo es hablar entre octubre y enero. Así hay tiempo para fotografiar con calma, revisar textos en cada idioma y publicar cuando empiezan las búsquedas de primavera. El trabajo dura entre dos y cuatro semanas desde que tenemos el material, y el retraso, si lo hay, suele venir de unas fotos que se van dejando.',
      },
      {
        q: '¿Diseñáis webs para autónomos cuyos clientes son propietarios extranjeros?',
        a: 'Sí: mantenimiento de piscinas, reformas, limpieza, gestión de llaves. La clave está en que el propietario te lea en su idioma, vea trabajos hechos en urbanizaciones que reconozca y pueda mandarte fotos de la avería desde su casa. Una web de cinco páginas bien traducidas cubre eso mejor que un perfil en redes.',
      },
      {
        q: '¿Qué hace un diseñador web con mis fotos si son de móvil?',
        a: 'Las clasifica contigo. Muchas fotos de teléfono sirven si hay luz natural y el horizonte está recto; otras se descartan aunque te gusten, porque encogen la habitación. Te pasamos una lista de encuadres por estancia para repetir las que falten. Si el alojamiento lo merece, te diremos con franqueza que llames a un fotógrafo.',
      },
      {
        q: '¿Podéis desarrollar una web que muestre el catálogo agrícola en pantalla y en PDF?',
        a: 'Se puede, y el orden importa: primero los datos en una base única, después las dos salidas. Cada producto se edita una vez y de ahí nacen la ficha visible en el móvil y el documento descargable para el técnico. Así evitas el catálogo de hace tres campañas que aún circula por WhatsApp.',
      },
      {
        q: '¿Rediseñar la página hará que pierda lo que tengo en Google?',
        a: 'El riesgo existe cuando se borran direcciones sin avisar al buscador. Para reducirlo listamos las páginas que hoy reciben visitas, conservamos su contenido útil y redirigimos cada URL vieja a su equivalente. Tras publicar seguimos los errores en Search Console durante las semanas siguientes. Nadie serio puede asegurarte un puesto, ni antes ni después.',
      },
    ],
  },

  nijar: {
    subtitulo:
      'Hacemos páginas web para talleres de artesanía, alojamientos del Parque y empresas del campo bajo plástico.',
    description:
      'Diseño web en Níjar para artesanos, alojamientos del Cabo de Gata y empresas agrícolas. Páginas web y tiendas online hechas a medida y en varios idiomas.',
    profesional: [
      'En Níjar conviven economías que apenas se cruzan. En Campohermoso y San Isidro se madruga para el invernadero, la alhóndiga y el almacén; en la villa se cuecen piezas de barro y se tejen jarapas; en San José o Las Negras se vive de quien llega con la mochila. Un diseño web profesional que quisiera servir a las tres sería malo para todas, así que preguntamos primero cuál es la tuya.',
      'Trabajamos igual para una comercializadora con departamento de exportación que para el autónomo que tiene un taller mecánico en Pueblo Blanco o arregla cortijos. A la primera le pedirán certificados y fichas en inglés. Al segundo le llamará alguien a quien se le ha parado el coche en un camino de tierra, y su página web tiene que decir en una pantalla dónde está, hasta qué hora y si recoge con grúa.',
    ],
    estructuras: [
      {
        negocio: 'Taller de cerámica o jarapas',
        icono: 'estrella',
        paginas: ['El oficio', 'Piezas', 'Encargos', 'Visitar taller', 'Envíos'],
        clave:
          'Como cada pieza sale distinta, la tienda enseña la foto exacta de lo que se manda o avisa de la variación. Esa honestidad ahorra devoluciones y explica por qué cuesta lo que cuesta.',
      },
      {
        negocio: 'Casa o cortijo en el Parque',
        icono: 'casa',
        paginas: ['La casa', 'Calendario', 'Calas cercanas', 'Normas', 'Reservar'],
        clave:
          'Dilo todo: camino de tierra, placas solares, cobertura escasa. El huésped que reserva sabiendo eso llega contento, y la página de calas cercanas le resuelve buena parte de los mensajes.',
      },
      {
        negocio: 'Comercializadora de hortalizas',
        icono: 'hoja',
        paginas: ['Producto', 'Campañas', 'Certificaciones', 'Trazabilidad', 'Compradores'],
        clave:
          'El comprador europeo mira calendario de campaña, formatos y certificados vigentes. Si el documento está caducado o solo en español, pide lo mismo al almacén de al lado.',
      },
    ],
    diferencia: [
      {
        t: 'Sabemos dónde está cada núcleo',
        d: 'El término es enorme y mezcla costa, campo y sierra. No mandamos a un cliente de San Isidro a una página sobre playas ni a un senderista a una de plásticos agrícolas.',
      },
      {
        t: 'Fotografía antes que adornos',
        d: 'Un jarro esmaltado o una cala volcánica ya traen su propio color. Dejamos fondos tranquilos, tipografía sobria y sitio para la imagen; los efectos de moda envejecen antes que la pieza.',
      },
      {
        t: 'Webs que abren con poca señal',
        d: 'Entre Rodalquilar y Fernán Pérez hay tramos de campo abierto y la cobertura flojea. Las páginas pesan poco, el mapa carga solo si se pide y el teléfono queda a la vista.',
      },
      {
        t: 'Hablas con quien programa',
        d: 'Cuando dices que una jarapa de dos por tres no es una alfombra, quien lo escucha es la misma persona que va a escribir la ficha y el código. No hay recados por medio.',
      },
    ],
    desarrollo: [
      'Para desarrollar una página web en el Campo de Níjar pedimos material muy concreto. A una empresa hortícola: calendario de producto, certificados en vigor, fotos del manipulado y persona de contacto para exportación. A un artesano: medidas, técnica, tiempos de elaboración y una foto por pieza con luz lateral. A una casa rural: planos sencillos, normas, accesos y lo que el huésped pregunta siempre.',
      'Con eso en una carpeta compartida preparamos la estructura y los textos, y te mandamos el diseño completo para que lo corrijas. Cuando le das el visto bueno pasamos al código: HTML rápido, inglés y alemán en direcciones separadas si hacen falta, formularios que distinguen un encargo de una consulta. El conjunto suele llevar de dos a cuatro semanas si las fotos llegan al principio.',
    ],
    plataformas: [
      {
        nombre: 'WooCommerce',
        caso: 'Nuestra opción para un taller con catálogo de piezas únicas que además quiere contar procesos, ferias y encargos en el mismo sitio. Pide actualizaciones periódicas; si nadie las hará, mejor otra.',
      },
      {
        nombre: 'Astro',
        caso: 'Va bien en hoteles pequeños, guías de senderismo y restaurantes de cala: páginas estables que abren deprisa con mala cobertura. No trae panel de edición propio, así que lo añadimos cuando hace falta.',
      },
      {
        nombre: 'App web a medida',
        caso: 'Tiene lógica en una empresa de kayak con cupos, monitores y cambios por viento, o en una finca que registra partes de trabajo. Para dos salidas semanales sobra con un calendario compartido.',
      },
      {
        nombre: 'Shopify',
        caso: 'Interesa si vendes aceite o conservas con ritmo constante a varios países y no quieres saber nada de servidores. Con veinte piezas irrepetibles al año pagarías por funciones que no usarías.',
      },
    ],
    tienda: {
      parrafos: [
        'La artesanía de la villa viaja mejor de lo que parece si la ficha hace su trabajo: centímetros, peso, si el esmalte aguanta el lavavajillas, cuánto tarda un encargo y cómo se embala. Para el barro recomendamos calcular el porte por bulto y dejar claro qué ocurre si una pieza llega rota. En textil, una foto de la jarapa en el suelo de una casa ayuda más que diez sobre fondo blanco.',
        'Con producto agrícola cambia el reloj. Una caja de tomate sale en días contados y solo en campaña, de modo que la tienda online abre y cierra por fechas, acepta reservas y avisa por correo cuando empieza la recolección.',
      ],
      productos: ['Jarapas', 'Cerámica', 'Cestas esparto', 'Caja de tomate'],
      destinos: ['Barcelona', 'París', 'Berlín'],
    },
    seo: {
      parrafos: [
        'Casi nadie que vaya a dormir en Las Negras escribe Níjar en el buscador. Escribe el nombre del pueblo costero, el de la cala o «Cabo de Gata». Al revés, quien necesita una ferretería en Campohermoso pone Campohermoso. Por eso el posicionamiento web aquí se organiza por núcleos, y el nombre del municipio queda para la artesanía, donde sí funciona como apellido.',
        'El segundo trabajo es ordenar los idiomas y las temporadas. En invierno se planifican viajes y se compran regalos; en primavera se buscan rutas; en verano, mesas libres y aparcamiento cerca de la playa. Preparamos las páginas con esa antelación, enlazamos unas con otras y revisamos la ficha de Google de cada local, también el punto exacto del mapa, que en las casas diseminadas conviene comprobar a mano.',
      ],
      busquedas: [
        'dónde comprar jarapas en níjar',
        'casa rural las negras con perro',
        'kayak san josé cabo de gata',
        'taller mecánico campohermoso',
        'dentista san isidro de níjar',
        'vajilla cerámica hecha a mano',
      ],
    },
    cerca: [
      'Unos 43 kilómetros en línea recta separan Vera de la villa de Níjar, así que quedar es fácil: en tu taller o tu finca, en nuestra oficina o por videollamada, como prefieras. Para un negocio visual recomendamos al menos una visita; ver el horno, el telar o la terraza cambia lo que luego se escribe. Sede aquí no tenemos, y preferimos decirlo.',
      'De una web hecha hace años por un conocido miramos primero si merece un rediseño completo o una puesta a punto. Un taller puede ganar mucho solo con fotos nuevas y un formulario de encargos. Después, el mantenimiento: actualizar, guardar copias, abrir y cerrar campañas en la tienda, cambiar las normas de la casa cuando haga falta.',
    ],
    preguntas: [
      {
        q: '¿Cómo creo una página web para mi taller si nunca he vendido por internet?',
        a: 'Empieza pequeño. Elige entre diez y quince piezas que puedas repetir o reponer, fotografíalas igual y apunta medidas y peso con el embalaje puesto. Con eso abrimos un catálogo con pedido por formulario. Si al cabo de unos meses llegan ventas constantes, se le añade el cobro en línea sin cambiar de web.',
      },
      {
        q: '¿Vuestra empresa de diseño web trabaja con fincas y almacenes hortícolas?',
        a: 'Sí, y el encargo se parece poco a uno turístico. Pesa la parte documental: certificados, fichas de producto, política de calidad, ofertas de empleo para la campaña, contacto de exportación. La página se prepara al menos en español e inglés, y añadimos un apartado de trabajo en el idioma que hablen tus cuadrillas si te ayuda a contratar.',
      },
      {
        q: '¿Qué página web necesita un autónomo de Campohermoso o San Isidro?',
        a: 'Una que cargue rápido y responda a lo que le preguntan por teléfono: servicios, zona, horario, forma de pago y un par de fotos de trabajos reales. Con tres o cuatro páginas hay bastante para empezar. Si atiendes a vecinos que leen mejor en otro idioma, una página resumida en árabe o rumano puede tener sentido.',
      },
      {
        q: '¿Puedo publicar en la web fotos de playas del Parque?',
        a: 'Las tuyas, sí; las que encuentres en Google, no, porque tienen autor. Para drones y rodajes comerciales dentro del Parque Natural hay que informarse antes de los permisos que correspondan. Nosotros te decimos qué imágenes hacen falta y descartamos las de banco, que a veces enseñan calas que ni siquiera son de aquí.',
      },
      {
        q: '¿Se puede rediseñar la web sin cerrar la tienda online mientras tanto?',
        a: 'Se trabaja sobre una copia privada. Allí montamos el diseño nuevo, trasladamos productos, clientes y pedidos, y haces pruebas de compra reales. El cambio se publica en una franja tranquila, por ejemplo un lunes fuera de campaña, y la versión anterior queda guardada por si hubiera que volver. Los enlaces antiguos llevan a las fichas nuevas.',
      },
    ],
  },

  carboneras: {
    subtitulo:
      'Páginas web profesionales para restaurantes de pescado, centros de buceo y empresas que trabajan junto al puerto.',
    description:
      'Diseño web en Carboneras para restaurantes, alojamientos, buceo e industria. Creación de páginas web con reservas, SEO local y oficina cercana en Vera.',
    profesional: [
      'El pueblo vive de cara a la bahía, con la isla de San Andrés enfrente, la lonja a un lado y la industria un poco más allá. Esa mezcla se nota en el diseño web: a una empresa que da servicio al puerto industrial o a la desaladora la revisa un responsable de compras; a un hostal lo mira una pareja que duda entre Carboneras y Agua Amarga. Son lecturas distintas y piden páginas distintas.',
      'Un autónomo de aquí puede hacer varias cosas según el mes: cuida apartamentos en invierno, repara embarcaciones en primavera y no da abasto en julio. Su página web profesional tiene que ordenar esos oficios sin marear, decir cuál está abierto ahora y recoger avisos de Llano de Don Antonio, El Argamasón o Los Patricios, donde llegar lleva su tiempo y conviene saber de antemano qué ha pasado.',
    ],
    estructuras: [
      {
        negocio: 'Restaurante de pescado de lonja',
        icono: 'restaurante',
        paginas: ['Hoy en lonja', 'Carta', 'Arroces', 'Reservar mesa', 'Dónde estamos'],
        clave:
          'Un apartado corto con el pescado del día, editable desde el móvil en la cocina. Si nadie va a tocarlo, mejor no ponerlo: una pizarra de marzo en agosto espanta.',
      },
      {
        negocio: 'Centro de buceo o kayak',
        icono: 'ancla',
        paginas: ['Bautismos', 'Salidas', 'Cursos', 'Qué llevar', 'Reservar plaza'],
        clave:
          'Cada salida indica nivel, duración, edad mínima y qué pasa si entra levante. La política de viento, escrita antes de pagar, ahorra discusiones en el muelle con la mochila ya puesta.',
      },
      {
        negocio: 'Servicios para industria y puerto',
        icono: 'fabrica',
        paginas: ['Montajes', 'Equipos', 'Seguridad', 'Proyectos', 'Contacto técnico'],
        clave:
          'Quien contrata montaje o mantenimiento industrial comprueba prevención, maquinaria y trabajos parecidos. Esos documentos se descargan sin formulario, y el jefe de obra aparece con nombre y teléfono.',
      },
    ],
    diferencia: [
      {
        t: 'Contamos con el viento',
        d: 'Barcos, terrazas y kayaks dependen del parte. Dejamos un aviso en portada que enciendes desde el teléfono en un minuto, para no contestar veinte veces si hoy se sale.',
      },
      {
        t: 'Fotos del sitio, ninguna comprada',
        d: 'La Playa de los Muertos es de cantos y acantilado; una foto de arena fina delata a quien la pone. Usamos imágenes tuyas o hechas aquí, aunque haya que esperar un día claro.',
      },
      {
        t: 'Una web que también vale en enero',
        d: 'Fuera del verano quedan el vecino, la obra, la reparación, la comida del domingo. Preparamos portada de invierno y de verano, y cambiar de una a otra es pulsar un botón.',
      },
      {
        t: 'Sin ataduras después',
        d: 'El contrato no lleva permanencia y el dominio consta como tuyo. Si otro profesional del Levante quiere seguir donde lo dejamos, encontrará el código ordenado y las claves en tu poder.',
      },
    ],
    desarrollo: [
      'La creación de páginas web en Carboneras tiene un calendario natural: se piensa cuando baja el ritmo y se estrena antes de que suba. Primera reunión para elegir qué apartados hacen falta, recogida de cartas, tarifas, licencias y fotos, y una propuesta visual que revisas con calma en tu pantalla. Solo programamos lo aprobado. Desde que el material está completo, lo habitual son entre dos y cuatro semanas.',
      'Por dentro, el desarrollo se adapta al negocio. Un restaurante lleva carta con alérgenos y reserva por teléfono o formulario; un centro de actividades, cupos y señal; una empresa auxiliar, fichas de maquinaria y zona de documentación. Usamos pocas dependencias para que dentro de tres años siga abriendo, y dejamos anotado cómo se cambia un horario, porque quien lo haga estará friendo pescado.',
    ],
    plataformas: [
      {
        nombre: 'Astro',
        caso: 'Nuestra recomendación para hostales, casas de alquiler y marisquerías: pocas páginas, fotos grandes y carga inmediata aunque el visitante esté bajando a los Muertos. Con catálogos que cambian a diario se queda escasa.',
      },
      {
        nombre: 'WordPress',
        caso: 'Cómodo para asociaciones, clubes náuticos o alojamientos que publican rutas y noticias del Parque cada mes. A una empresa de soldadura con ocho páginas fijas solo le daría trabajo.',
      },
      {
        nombre: 'Node.js y Python',
        caso: 'Cuando un centro de buceo quiere cupos en vivo, cobro de señal y aviso por mensaje si se suspende la salida. Para apuntar plazas a mano en una temporada corta, es demasiado.',
      },
      {
        nombre: 'WooCommerce',
        caso: 'Si una pescadería o un obrador de salazones prepara cajas y quiere cobrarlas por adelantado con día de recogida. Para vender pescado fresco a distancia sin transporte refrigerado contratado, desaconsejamos empezar.',
      },
    ],
    tienda: {
      parrafos: [
        'Vender pescado por internet suena obvio en un puerto y es de lo más difícil: frío, plazos, normativa sanitaria y cajas que no pueden quedarse un sábado en un almacén. Antes de programar la tienda online repasamos contigo esa cadena; si no está resuelta, montamos pedidos con recogida en el puesto, que ya quitan colas en agosto.',
        'Otras ventas son más sencillas. Vales regalo para un bautismo de buceo, camisetas, conservas o salazones admiten una tienda pequeña, con pocas referencias y envío normal. La caducidad del bono, el cambio de fecha por mal tiempo y los días de preparación aparecen en la ficha, y el comprador recibe un correo que puede enseñar en el muelle.',
      ],
      productos: ['Bono de buceo', 'Conservas', 'Salazones', 'Camisetas'],
      destinos: ['Murcia', 'Granada', 'Valencia'],
    },
    seo: {
      parrafos: [
        'Al posicionar un negocio de Carboneras hay un rival raro: los propios lugares. «Playa de los Muertos» atrae a gente que quiere aparcar, bañarse y marcharse, y que aún no sabe dónde comer. Una página útil sobre cómo llegar, qué calzado llevar y qué hay cerca en coche puede presentarles tu restaurante sin disfrazarlo de guía turística. Mesa Roldán y la isla dan para otras dos.',
        'Luego están las búsquedas del residente y de la empresa, menos vistosas y más constantes: fontanero, taller náutico, montajes metálicos, gestoría. Para ellas cuidamos títulos claros, una página por servicio y la categoría exacta en Google. También vigilamos los nombres parecidos: hay otra Carboneras en la provincia de Cuenca, y el buscador necesita provincia, teléfono y mapa coherentes para no equivocarse.',
      ],
      busquedas: [
        'dónde comer pescado carboneras',
        'bautismo de buceo carboneras',
        'casa alquiler cerca los muertos',
        'apartamento carboneras con perro',
        'reparación barcos carboneras',
        'kayak isla de san andrés',
      ],
    },
    cerca: [
      'La agencia está en Vera, a unos 28 kilómetros en línea recta, y para alguien de Carboneras eso significa que una reunión cabe en una mañana. Puede ser en tu local, aquí en la oficina o por videollamada si estás con el barco. Te atiende la persona que va a diseñar tu página, y un correo tuyo no espera más de cuatro horas laborables.',
      'Rediseñar tiene sentido cuando la web no se lee en el móvil, nadie recuerda la contraseña o las fotos son de otro dueño. Rescatamos el dominio si es posible, conservamos las direcciones que Google conoce y limpiamos lo demás. El mantenimiento cubre seguridad, copias y cambios de temporada; conviene dedicar un rato cada primavera a repasar precios, cartas y horarios antes de abrir.',
    ],
    preguntas: [
      {
        q: '¿Merece la pena hacer una página web si ya lleno en agosto?',
        a: 'Agosto se llena con o sin web. La página trabaja en los bordes: el puente de mayo, la pareja que viene a andar en octubre, el grupo de buceo que reserva entre semana. También te quita mensajes, porque horarios, mascotas, aparcamiento y condiciones están escritos. Si solo abres dos meses y estás al completo, quizá baste una página única.',
      },
      {
        q: '¿Un diseñador web puede encargarse de la página de una empresa industrial del puerto?',
        a: 'Sí, siempre que alguien de la empresa nos explique el trabajo. Una mañana con el encargado aclara qué equipos movéis, qué normas cumplís y para quién. Con eso redactamos en lenguaje técnico correcto, sin adornos turísticos, y preparamos dossier descargable y versión en inglés si atendéis a buques o contratas extranjeras.',
      },
      {
        q: '¿Qué incluye el desarrollo web de un alojamiento pequeño?',
        a: 'Página de la casa con planos y fotos por estancia, calendario, normas, cómo llegar, alrededores y contacto o reserva. Se añaden aviso legal, cookies bien gestionadas y el número de registro turístico donde toca. Todo consta por escrito en la propuesta cerrada, de manera que sabes qué se entrega y qué sería un añadido.',
      },
      {
        q: '¿Puede la misma web servir para mi restaurante y mis apartamentos?',
        a: 'Puede, si comparten nombre y dirección y el huésped desayuna en tu terraza. Entonces hacemos un sitio con dos entradas claras y menús separados. Si son negocios con marca distinta, conviene cada uno en su dominio: las reseñas, las fichas de Google y las búsquedas de mesa y de cama no se parecen en nada.',
      },
      {
        q: '¿Quién actualiza la página web de un autónomo que está todo el día fuera?',
        a: 'Lo que cambia a menudo se deja en tu mano y se hace desde el teléfono: un aviso, un horario, una foto. Lo demás lo llevamos nosotros si contratas mantenimiento, y basta un mensaje con el cambio. No hace falta que aprendas a manejar un panel entero para anunciar que esta semana no sales a trabajar.',
      },
    ],
  },

  'huercal-de-almeria': {
    subtitulo:
      'Diseño de páginas web para clínicas, academias, talleres y empresas de servicios a un paso de la capital.',
    description:
      'Diseño web en Huércal de Almería: páginas web para clínicas, comercios, talleres y autónomos de La Fuensanta, La Gloria y el centro, con SEO local.',
    profesional: [
      'Quien vive en La Fuensanta-Villa Inés o en La Gloria puede hacer la vida entera sin pisar el centro de Almería, siempre que sepa lo que tiene a dos calles. Ahí entra el diseño web profesional: una consulta, una academia o un gimnasio del municipio debe parecer tan serio en pantalla como los de la ciudad, y además decir lo que la ciudad no puede decir, que queda al lado de casa.',
      'La otra mitad son empresas a las que interesa la salida a la A-7: reformas, instalaciones, reparto, talleres. Si eres un autónomo con furgoneta y te mueves por todo el Bajo Andarax, tu página web pide menos literatura y más orden: servicios, municipios, fotos de obra, plazos de respuesta y un formulario que pregunte lo justo para dar precio sin ir tres veces a mirar.',
    ],
    estructuras: [
      {
        negocio: 'Clínica dental o de fisioterapia',
        icono: 'salud',
        paginas: ['Tratamientos', 'Quién te trata', 'Pedir cita', 'Primera visita', 'Preguntas'],
        clave:
          'Fotos del equipo de verdad, con nombre y número de colegiado. En un municipio donde los pacientes se cruzan en el colegio, un modelo de banco de imágenes resta credibilidad.',
      },
      {
        negocio: 'Academia, guardería o extraescolares',
        icono: 'calendario',
        paginas: ['Cursos', 'Horarios', 'Profesores', 'Matrícula', 'Familias'],
        clave:
          'Los horarios van por edad y día, en una tabla que quepa en el móvil. La madre o el padre que espera en el coche decide en ese rato si apunta al niño.',
      },
      {
        negocio: 'Empresa de reformas e instalaciones',
        icono: 'casa',
        paginas: ['Cocinas', 'Baños', 'Climatización', 'Obras hechas', 'Pedir visita'],
        clave:
          'Las obras se enseñan con antes, después, metros y semanas de trabajo. El vecino de la misma urbanización reconoce el plano y llega a la llamada con media decisión tomada.',
      },
    ],
    diferencia: [
      {
        t: 'Miramos contra quién compites',
        d: 'Un dentista de aquí se mide con los de la ciudad. Antes de diseñar revisamos qué enseñan ellos y buscamos lo que tú haces mejor, sea horario, trato o cercanía.',
      },
      {
        t: 'Datos sensibles con cabeza',
        d: 'Clínicas, guarderías y asesorías manejan información delicada. Los formularios piden lo mínimo, viajan cifrados y dejan constancia del consentimiento, sin casillas marcadas de antemano ni letra escondida.',
      },
      {
        t: 'Pensada para las nueve de la noche',
        d: 'Las familias buscan academia o fisio con los niños acostados. El formulario admite peticiones fuera de horario y confirma al momento que han llegado, aunque contestes por la mañana.',
      },
      {
        t: 'Nada se programa a ciegas',
        d: 'Ves la portada y una página interior terminadas, en ordenador y en móvil, y opinas. Cuando das el sí, entonces se escribe código; antes solo hay lápiz y cambios.',
      },
    ],
    desarrollo: [
      'Desarrollar una página web para un negocio de proximidad consiste, sobre todo, en quitar pasos. Dibujamos el recorrido de un vecino desde que busca hasta que tiene cita y eliminamos lo que estorba: ventanas emergentes, menús de tres niveles, formularios de diez campos. En Huércal ese vecino está muchas veces con el teléfono en la mano, en la parada del autobús o saliendo del trabajo en la capital.',
      'Para arrancar necesitamos la lista real de servicios, las titulaciones del equipo, fotos del local por dentro y por fuera y acceso a tu ficha de Google. Con eso redactamos, diseñamos y programamos en un entorno de pruebas al que entras cuando quieras. Conectamos calendario, WhatsApp o el programa que ya uses, y repasamos la accesibilidad antes de abrirla al público. De dos a cuatro semanas, si nada falta.',
    ],
    plataformas: [
      {
        nombre: 'WordPress',
        caso: 'Buena base para academias y centros médicos que cambian horarios, profesores y artículos cada trimestre. Un cerrajero que nunca va a escribir una entrada no necesita cargar con sus actualizaciones.',
      },
      {
        nombre: 'Astro',
        caso: 'La elegimos para consultas, asesorías y reformistas de servicios fijos: velocidad en el teléfono y poco que vigilar. Deja de ser cómoda si hay que publicar novedades todos los días.',
      },
      {
        nombre: 'Shopify',
        caso: 'Para la papelería, la tienda de bebés o la de mascotas que quiere cobrar en línea y dejar la bolsa preparada. Si vendes casi todo por encargo y a medida, lo estudiamos antes.',
      },
      {
        nombre: 'App web a medida',
        caso: 'Reserva de pistas, bonos de entrenamiento o matrículas con hermanos en grupos distintos justifican programar algo propio. Si con un calendario compartido llegáis a todo, guardad ese presupuesto para otra cosa.',
      },
    ],
    tienda: {
      parrafos: [
        'En un municipio de veintiún kilómetros cuadrados el envío más lógico es ninguno: pedir desde casa y recoger de camino. Una tienda online para un comercio de Huércal puede empezar por ahí, con aviso cuando la bolsa está lista, reparto propio en franjas por La Gloria, El Carmen o Villa Inés y cobro al hacer el pedido.',
        'Para las empresas con almacén, la salida directa a la autovía permite pensar en toda la provincia. Entonces hay que fijar portes por peso, plazos por zona, entrega a pie de calle en el caso de muebles y un sistema de devolución claro. La tienda se conecta con el programa de facturación cuando este lo permite, para que el stock no dependa de que alguien se acuerde.',
      ],
      productos: ['Comida mascotas', 'Ropa infantil', 'Libros de texto', 'Muebles'],
      destinos: ['Almería', 'Viator', 'Níjar'],
    },
    seo: {
      parrafos: [
        'El nombre del pueblo trae un enredo: en la provincia también está Huércal-Overa, y muchas búsquedas dicen «Huércal» sin más. El posicionamiento web debe dejar claro a Google cuál es cuál, con dirección completa, código postal, municipios vecinos y textos que mencionen la cercanía a la capital. Así no recibes llamadas de alguien que vive en la otra punta y esperaba un taller a la vuelta de la esquina.',
        'Después viene elegir batallas. Contra la ciudad entera se compite mal con palabras genéricas; con «fisioterapia infantil», «ortodoncia invisible» o «carpintería de aluminio» más el nombre del municipio la cosa cambia, porque quien busca ya sabe lo que quiere. Una página por especialidad, reseñas contestadas con educación y datos iguales en todas partes forman la base, y se revisan con Search Console delante.',
      ],
      busquedas: [
        'dentista huércal de almería',
        'fisioterapeuta villa inés',
        'academia inglés la gloria huércal',
        'reformas baño huércal de almería',
        'taller chapa y pintura huércal',
        'psicólogo infantil bajo andarax',
      ],
    },
    cerca: [
      'De Vera a Huércal hay unos 65 kilómetros en línea recta, por la misma A-7 que pasa junto al municipio. Aun así, la mayor parte de las reuniones serán por videollamada, porque ahorra media jornada a los dos. Compartimos pantalla, anotamos los cambios y los ves aplicados en el entorno de pruebas. Oficina solo hay una, la nuestra de Vera.',
      'Un rediseño está justificado si la web actual tarda en abrir, esconde el teléfono o habla de un equipo que ya no trabaja contigo. Aprovechamos textos y direcciones con visitas y sustituimos el resto. Para después ofrecemos mantenimiento: actualizaciones, copias, altas y bajas de profesionales, nuevos horarios en septiembre. Si prefieres gestionarlo dentro, te enseñamos a hacerlo.',
    ],
    preguntas: [
      {
        q: '¿Qué empresa de diseño web me conviene, una de la capital o vosotros?',
        a: 'Pregunta a cada una quién hará el trabajo, cómo se entrega el código y cuánto tarda en contestar una incidencia. En nuestro caso: lo hacemos nosotros, te lo llevas entero y respondemos en menos de cuatro horas laborables. Si necesitas a alguien sentado en tu consulta cada semana, una agencia de la ciudad te encajará mejor.',
      },
      {
        q: '¿Cómo creo la página web de mi consulta sin descuidar la protección de datos?',
        a: 'Reduciendo lo que pides. Para dar cita basta nombre, teléfono y motivo general; el historial se habla en la consulta. Añadimos texto informativo junto al formulario, cookies que no se cargan hasta aceptar y envío cifrado. La parte jurídica, como el registro de tratamientos, debe validarla tu asesor, y adaptamos la web a lo que indique.',
      },
      {
        q: '¿Se puede hacer una página web para un autónomo que trabaja desde casa?',
        a: 'Claro. Un fisioterapeuta a domicilio, una ilustradora o un profesor particular no tienen por qué publicar su dirección. La web indica zona de trabajo y formas de contacto, y la ficha de Google puede configurarse como negocio que se desplaza. Reservamos una sección para acreditar formación y trabajos, que hace las veces de escaparate.',
      },
      {
        q: '¿Cuánto trabajo me va a dar a mí el desarrollo de la web?',
        a: 'Al principio, una conversación larga y una tarde para juntar fotos, titulaciones y servicios. Luego, dos revisiones: diseño y textos. Si escribir te cuesta, grabas notas de voz contestando a nuestras preguntas y redactamos a partir de ellas. Lo que no podemos inventar es el criterio profesional; los tratamientos los tienes que validar tú.',
      },
      {
        q: '¿Hay que rediseñar la web cuando abro un segundo local?',
        a: 'No siempre. Si la estructura se hizo bien, basta añadir la página del nuevo centro, con su equipo, horario y mapa, y crear otra ficha de Google. Sí conviene rehacerla cuando la portada habla de una sola dirección o las citas llegan todas al mismo buzón, porque los pacientes acaban en la puerta equivocada.',
      },
    ],
  },

  'san-juan-de-los-terreros': {
    subtitulo:
      'Crear una página web para apartamentos, chiringuitos y servicios que viven entre la playa y la segunda residencia.',
    description:
      'Diseño web en San Juan de los Terreros: páginas web para apartamentos, restaurantes y servicios de la costa de Pulpí. Reserva directa y oficina en Vera.',
    profesional: [
      'En Terreros cuenta más el mes que la calle. Un supermercado, una inmobiliaria o una heladería atienden a un pueblo pequeño en febrero y a otro muy distinto en agosto, con familias de Murcia y de Castilla. El diseño web profesional debe aguantar esas dos vidas con la misma página: información práctica para el residente y, llegado junio, lo que pregunta quien aparca con la sombrilla en el maletero.',
      'Hay autónomos que aquí trabajan con llaves ajenas: jardinería, limpieza, fontanería, piscinas, gestión de viviendas cuyos dueños viven en Lorca, Madrid o más lejos. Para ellos, una web profesional hace de parte de guardia. Explica qué revisan cuando el piso está cerrado, cómo informan al propietario y qué urgencias atienden, desde la playa de Mar Serena hasta las últimas casas camino de Águilas.',
    ],
    estructuras: [
      {
        negocio: 'Apartamentos para familias',
        icono: 'sol',
        paginas: ['El piso', 'Fechas libres', 'Con niños', 'Playas a pie', 'Hacer reserva'],
        clave:
          'Una página entera para quien viaja con críos: cuna, piscina, escaleras, minutos andando hasta la arena. Es lo que pregunta por teléfono cada familia y casi nadie lo escribe.',
      },
      {
        negocio: 'Chiringuito o restaurante de playa',
        icono: 'restaurante',
        paginas: ['La carta', 'Por encargo', 'Calendario', 'Mesas', 'Aparcar'],
        clave:
          'El horario manda: mes a mes, con los días de cierre y la última hora de cocina. Un viaje en balde desde Águilas se acaba pagando en reseñas.',
      },
      {
        negocio: 'Gestión de viviendas vacacionales',
        icono: 'llave',
        paginas: ['Propietarios', 'Qué incluye', 'Revisiones', 'Urgencias', 'Hablamos'],
        clave:
          'La portada habla al dueño, que está lejos y desconfía. Un ejemplo del informe de visita, con fotos y fecha, convence más que cualquier promesa de tranquilidad.',
      },
    ],
    diferencia: [
      {
        t: 'Somos de la misma costa',
        d: 'Entre Vera y Terreros hay un paseo en coche. Sabemos que el pueblo pertenece a Pulpí, que hace vida con Águilas y que el invierno lleva otro ritmo.',
      },
      {
        t: 'Reservas sin motor innecesario',
        d: 'Con un piso o dos no hace falta un sistema hotelero. Un calendario sincronizado y un formulario con fechas resuelven la reserva directa y se gestionan desde el sofá.',
      },
      {
        t: 'Información práctica por delante',
        d: 'Islas, calas, castillo, la geoda de Pulpí: el visitante quiere saber qué puede hacer y a qué distancia. Esa página la redactamos con datos comprobados, sin copiar folletos.',
      },
      {
        t: 'Sin centralita en pleno julio',
        d: 'Un cierre por obra, un plato agotado, un teléfono nuevo. Escribes directamente a quien hizo tu página y el arreglo no espera a que acabe la temporada.',
      },
    ],
    desarrollo: [
      'Hacer una página web para un negocio de la costa de Pulpí obliga a decidir pronto qué se reserva y qué se consulta. Un arroz para ocho se encarga; una hamaca, quizá; un apartamento, siempre con fechas. De esa lista salen los formularios, los avisos automáticos y el orden del menú. Te presentamos el diseño montado con tus fotos y, una vez conforme, pasa a programación.',
      'Necesitaremos imágenes hechas con buena luz, licencias o números de registro cuando proceda, tarifas por quincena y las normas de la casa. Programamos páginas ligeras, con un mapa que señala el acceso correcto entre calles parecidas, y versión en inglés o francés si recibes a esos huéspedes. Con todo reunido, unas dos a cuatro semanas; dejarlo para mayo aprieta a cualquiera.',
    ],
    plataformas: [
      {
        nombre: 'Astro',
        caso: 'Para dos apartamentos, una heladería o un hostal familiar: aparece al momento, casi no exige cuidados en invierno y aguanta los picos de agosto. Si cambias contenidos cada día, no.',
      },
      {
        nombre: 'WordPress',
        caso: 'Le va bien a una inmobiliaria local que sube y retira viviendas, o a un restaurante que renueva eventos. Dejarlo ocho meses sin actualizar es mala idea, así que pide mantenimiento.',
      },
      {
        nombre: 'React y Next.js',
        caso: 'Merece considerarse en una agencia con muchas viviendas, filtros por fecha, distancia a la playa y mascotas. Para un único piso con cochera sería gastar en carrocería.',
      },
      {
        nombre: 'App web a medida',
        caso: 'Una empresa que limpia y entrega llaves puede llevar turnos, incidencias y fotos en una herramienta propia. Con cuatro pisos, una hoja de cálculo compartida hace el mismo papel.',
      },
    ],
    tienda: {
      parrafos: [
        'Una tienda online en un pueblo de verano parece un capricho hasta que se mira el resto del año. La familia que estuvo en julio puede seguir comprando en noviembre aceite, conservas, hortaliza de la comarca o la camiseta que vio en el paseo. Para eso basta un catálogo corto, fotos limpias y envíos a la península bien calculados.',
        'En temporada sirve para otra cosa: apartar. Paellas por encargo, alquiler de tronas o material de playa, cestas de desayuno que esperan en el apartamento el día de llegada. Son pedidos con fecha y hora, así que la tienda pregunta cuándo, limita las unidades y cobra una señal. El negocio pequeño agradece saber el viernes lo que preparará el sábado.',
      ],
      productos: ['Kit de playa', 'Cesta desayuno', 'Conservas', 'Aceite'],
      destinos: ['Lorca', 'Murcia', 'Madrid'],
    },
    seo: {
      parrafos: [
        'Hay gente que escribe «Terreros», otra «San Juan de los Terreros» y otra «playa de Pulpí», y todas hablan del mismo sitio. El SEO local consiste en recoger esas tres formas en la web sin repetirlas como un loro, y en ligarlas con lo cercano: la geoda, Águilas, la isla Negra, el castillo. Cada una abre una puerta a quien todavía no ha elegido dónde quedarse.',
        'También hay una frontera que Google ve y el cliente no: a pocos kilómetros empieza Murcia. Si tu negocio atiende a vecinos de Águilas o Lorca, hay que decirlo con naturalidad en los textos y configurar el área de servicio en la ficha. El resto es constancia: horarios por temporada, fotos recientes y respuesta a cada reseña, incluidas las que llegan en pleno agosto.',
      ],
      busquedas: [
        'apartamento terreros primera línea',
        'chiringuito san juan terreros',
        'dónde comer cerca geoda de pulpí',
        'limpieza apartamentos terreros',
        'kayak isla de terreros',
        'casa con piscina terreros pulpí',
      ],
    },
    cerca: [
      'A unos 22 kilómetros en línea recta está Vera, y en ella nuestra oficina, la única que tenemos. Para un negocio de Terreros eso permite sentarse a la mesa cuando hace falta: en tu terraza antes de abrir, en nuestro despacho o por videollamada si el propietario vive fuera. El trato es con el diseñador web que firma el trabajo, desde el boceto hasta el último retoque.',
      'Si heredaste una web con fotos de otra década, el rediseño empieza por comprobar quién controla el dominio y el correo. Aclarado eso, se renueva la parte visible, se ordenan calendarios y se cuida que los enlaces guardados por tus huéspedes de siempre sigan llegando. El mantenimiento lo repartimos por estaciones: en primavera contenidos, en otoño copias, limpieza y puesta al día.',
    ],
    preguntas: [
      {
        q: '¿Puedo hacer una página web para un solo apartamento?',
        a: 'Sí, y conviene que sea proporcionada: una página larga o tres cortas, con fotos por estancia, fechas libres, normas, alrededores y contacto. Lo que la justifica es el huésped que repite y el que llega recomendado, que así reservan contigo sin pasar por un portal. Si lo alquilas dos semanas al año, te diremos que no hace falta.',
      },
      {
        q: '¿Para qué quiero un diseñador web en invierno si mi negocio es de playa?',
        a: 'Para lo que en verano no cabe: rehacer textos, clasificar las fotos de la temporada, mirar qué buscaron las visitas y dónde abandonaron, preparar tarifas e idiomas. También es el momento de pedir permisos para publicar imágenes de clientes. Así, al llegar Semana Santa, solo queda cambiar fechas y comprobar que los formularios llegan.',
      },
      {
        q: '¿Diseñáis la web si el dueño vive en Murcia o en el extranjero?',
        a: 'Sin problema. Las reuniones se hacen por vídeo, los textos se corrigen en un documento compartido y el diseño se aprueba con un enlace. Si alguien de confianza puede abrirnos la casa, quedamos con él para ver el lugar y tomar nota de accesos, vistas y mobiliario. Las decisiones siguen siendo tuyas, estés donde estés.',
      },
      {
        q: '¿Una web para autónomos sirve si casi todo me llega por recomendación?',
        a: 'Sirve para que la recomendación se pueda reenviar. El vecino pasa un enlace y el propietario de Madrid ve qué haces, qué zonas cubres y cómo trabajas cuando nadie vive en la casa. Cuatro apartados sencillos, fotos de trabajos y un formulario con dirección y problema bastan; no hace falta blog ni redes.',
      },
      {
        q: '¿Qué mantenimiento necesita una web que en invierno casi nadie visita?',
        a: 'El mismo de seguridad que una muy visitada: los ataques automáticos no entienden de temporada. Hablamos de actualizar, comprobar copias, renovar dominio y certificado y probar los formularios. Si eliges una web estática, esa lista se acorta mucho. En contenido basta con un cartel claro de cierre y la fecha en que vuelves a abrir.',
      },
    ],
  },

  benahadux: {
    subtitulo:
      'Desarrollo web para oficios, comercios de barrio y empresas a medio camino entre la ciudad y el Andarax.',
    description:
      'Diseño web en Benahadux para reformistas, comercios, clínicas y autónomos del Bajo Andarax. Páginas web claras, SEO local y propuesta cerrada por escrito.',
    profesional: [
      'Benahadux crece a base de calles nuevas, y cada casa recién estrenada trae una lista de encargos: toldos, cocina, rejas, pediatra, guardería. El diseño web profesional para una empresa del pueblo consiste en estar en esa lista con una cara reconocible. La familia que acaba de mudarse no conoce a nadie todavía, y se fía de lo que puede comprobar: nombre, fotos, opiniones y dirección.',
      'Para un autónomo el planteamiento es parecido con menos piezas. Un pintor, una peluquera a domicilio o un técnico de aire acondicionado de Benahadux trabajan también en Huércal, en Pechina y en la ciudad, y pasan el día fuera. La página web les coge el recado: qué necesitas, dónde, para cuándo, y dos fotos. Con eso devuelven la llamada sabiendo a qué van.',
    ],
    estructuras: [
      {
        negocio: 'Reformas, toldos y aluminio',
        icono: 'camara',
        paginas: ['Trabajos', 'Materiales', 'Zona', 'Fotos de obra', 'Presupuesto'],
        clave:
          'Galería por tipo de trabajo, con el material y la medida. Quien ve una pérgola en un adosado como el suyo pregunta directamente por esa y el presupuesto se afina solo.',
      },
      {
        negocio: 'Panadería o carnicería de barrio',
        icono: 'carrito',
        paginas: ['Obrador', 'Encargos', 'Horas', 'Fiestas', 'Dónde parar'],
        clave:
          'Los encargos cierran a una hora concreta y la web la respeta: pasada esa hora ofrece el día siguiente. Así el obrador recibe una lista limpia, sin audios ni notas sueltas.',
      },
      {
        negocio: 'Clínica veterinaria o de salud',
        icono: 'salud',
        paginas: ['Consultas', 'De urgencia', 'Pedir hora', 'Consejos', 'La clínica'],
        clave:
          'Horario y teléfono de urgencias en la primera pantalla, aunque la urgencia se derive a otro centro. Decir con claridad a quién llamar de noche se recuerda y se agradece.',
      },
    ],
    diferencia: [
      {
        t: 'Tamaño justo para el pueblo',
        d: 'Con menos de cinco mil vecinos, una web de treinta páginas es relleno. Proponemos las que vas a mantener vivas y te decimos cuáles sobran, aunque la propuesta salga más corta.',
      },
      {
        t: 'Formularios que ahorran viajes',
        d: 'Ir a medir a Rioja para un trabajo que no haces es perder la tarde. Preguntamos lo necesario para descartar: tipo de obra, medidas aproximadas, fotos y fecha.',
      },
      {
        t: 'Escrita como hablas',
        d: 'Te entrevistamos y conservamos tus palabras. Si dices «dejo la casa barrida», eso va en la página, porque al vecino le dice más que una frase sobre la excelencia.',
      },
      {
        t: 'Libre para irte',
        d: 'Ningún contrato te obliga a quedarte y el alta del dominio se hace con tus datos. El código se entrega completo, por si otro profesional tiene que continuar.',
      },
    ],
    desarrollo: [
      'Nuestra forma de crear páginas web para un negocio de Benahadux cabe en una hoja. Anotamos los trabajos que más te interesa recibir, descartamos los que ya no haces y apuntamos hasta dónde te desplazas por el valle. Esa hoja se convierte en el índice. Luego hacen falta fotos, aunque sean del móvil: fachada, furgoneta, equipo y seis u ocho trabajos terminados con buena luz.',
      'El paso siguiente es un diseño que se abre en tu teléfono como si ya existiera. Lo tocas, pides cambios y, conforme con él, se programa. Montamos páginas rápidas, sin plantillas infladas, con el botón de llamada fijo abajo y el formulario conectado a tu correo. El último día comprobamos juntos que todo llega. Si el material está listo, hablamos de dos a cuatro semanas.',
    ],
    plataformas: [
      {
        nombre: 'Astro',
        caso: 'Nuestra elección para electricistas, pintores o una clínica pequeña: siete u ocho páginas que apenas cambian y abren al instante. No sirve si quieres llevar tú un blog semanal sin ayuda.',
      },
      {
        nombre: 'WordPress',
        caso: 'Adecuado para una asociación, un club deportivo o una academia del pueblo que publica actividades y fotos con frecuencia. Un autónomo sin tiempo acabaría con avisos de actualización acumulados.',
      },
      {
        nombre: 'WooCommerce',
        caso: 'Una carnicería o un obrador puede tomar encargos con fecha de recogida y pago previo usando esta base. Si la compra media son dos barras, sigue siendo más práctico el mostrador.',
      },
      {
        nombre: 'PrestaShop',
        caso: 'Tiene sentido en un almacén de materiales o recambios con muchas referencias y cliente profesional del área metropolitana. Para un comercio de veinte artículos, su panel se hace cuesta arriba.',
      },
    ],
    tienda: {
      parrafos: [
        'No todo comercio de Benahadux necesita carrito. Si vendes pan, carne o fruta a vecinos que pasan a diario, una hoja de encargos con fecha y hora hace más que una tienda online completa, y se puede abrir solo en vísperas de fiestas, cuando el mostrador no da para apuntar.',
        'La tienda con todas las letras encaja en quien fabrica o almacena: toldos a medida, herrajes, recambios, naranjas del valle en caja. Ahí hay que resolver configuradores de medida, portes según volumen y fotos que enseñen el detalle. La construimos por fases, empezando por los artículos que ya vendes por teléfono, y añadimos el resto cuando los pedidos marchan sin sobresaltos.',
      ],
      productos: ['Naranjas', 'Toldos', 'Recambios', 'Dulces caseros'],
      destinos: ['Almería', 'Roquetas', 'Gádor'],
    },
    seo: {
      parrafos: [
        'Posicionar un negocio de un pueblo pegado a la ciudad tiene truco: quien busca desde Benahadux a veces ni escribe el nombre, porque el móvil ya sabe dónde está. Cuentan entonces la distancia, la categoría de la ficha y las reseñas. Por eso empezamos por el perfil de Google, con servicios escritos uno a uno, y por una dirección idéntica en web, directorios y redes.',
        'La web hace el trabajo que el mapa no puede: convencer y ampliar. Una página por oficio, con fotos de obras en el Bajo Andarax y explicación de materiales, responde a búsquedas más largas, de las que hace alguien que ya ha decidido contratar. Nombrar Huércal, Pechina, Rioja o Gádor es útil si de verdad vas; poner veinte municipios de relleno se nota.',
      ],
      busquedas: [
        'toldos a medida benahadux',
        'pintor de pisos bajo andarax',
        'veterinario cerca de benahadux',
        'electricista benahadux urgencias',
        'tartas por encargo benahadux',
        'pladur y reformas benahadux',
      ],
    },
    cerca: [
      'El estudio queda a unos 63 kilómetros en línea recta de Benahadux, en Vera. Dicho esto, un diseñador web cerca importa menos por la distancia que por lo que tarda en cogerte el teléfono. Nosotros damos respuesta en menos de cuatro horas laborables y hacemos las reuniones sobre todo por videollamada, buscando un hueco cuando hayas dejado la furgoneta.',
      '¿Te dejó hecha la web un familiar y nadie la ha vuelto a abrir? Seguramente compensa rediseñarla entera. Si es reciente, puede bastar con cambiar fotos, acortar textos y arreglar el formulario. Te decimos cuál de las dos cosas haríamos antes de presupuestar. Del mantenimiento nos ocupamos si quieres: seguridad, copias y esos cambios pequeños que siempre se dejan para mañana.',
    ],
    preguntas: [
      {
        q: '¿Con Instagram y WhatsApp no basta, o necesito también una página web?',
        a: 'Cumplen papeles distintos. Instagram enseña trabajos a quien ya te sigue; WhatsApp sirve para rematar. La página web recoge al que acaba de llegar al pueblo, busca un oficio y no te conoce de nada. Además es tuya: si una red cambia las normas o te bloquea la cuenta, tu teléfono y tus fotos siguen publicados.',
      },
      {
        q: '¿Un diseñador web puede escribir los textos por mí?',
        a: 'Puede redactarlos, pero no inventarlos. Te llamamos, preguntamos qué haces, qué rechazas, qué te dicen los clientes contentos y qué suele torcerse. De esa conversación sale un borrador que lees y corriges con confianza. Tardas menos que enfrentándote a una página en blanco y la web acaba sonando a ti.',
      },
      {
        q: '¿Qué páginas lleva la web de un electricista o un pintor autónomo?',
        a: 'Portada con zona y teléfono, una página por servicio importante, trabajos con fotos, quién eres y contacto. En un electricista separaríamos boletines, averías y aire acondicionado, porque cada cosa se busca aparte. En un pintor, interiores, fachadas y humedades. Si además haces comunidades, esa merece página aparte: la lee un administrador de fincas.',
      },
      {
        q: '¿Puede una agencia web de fuera montar la tienda de un comercio de barrio?',
        a: 'La tienda la llevas tú; nosotros montamos la herramienta y te enseñamos a usarla. Subir un producto, cambiar un precio o cerrar encargos no requiere conocimientos técnicos. Podemos quedar por videollamada para resolver dudas con los primeros pedidos, y cualquier problema de funcionamiento lo revisamos en remoto, sin que tengas que traer nada a Vera.',
      },
      {
        q: '¿Se puede crear la web por partes y ampliarla más adelante?',
        a: 'Es lo que aconsejamos a quien empieza. Primero lo imprescindible para que te encuentren y te llamen; a los pocos meses, con datos de qué páginas se leen, se decide si hace falta galería, tienda o más servicios. La base se programa pensando en crecer, de modo que ampliar no supone tirar lo anterior.',
      },
    ],
  },

  pechina: {
    subtitulo:
      'Diseñamos páginas web para alojamientos, ventas, terapeutas y negocios de la vega con historia que contar bien.',
    description:
      'Diseño web en Pechina: páginas web para turismo termal, bares, agricultura y autónomos de la vega del Andarax, con SEO local y estudio propio en Vera.',
    profesional: [
      'Pechina fue Bayyana antes de que Almería fuera ciudad, y los Baños de Sierra Alhamilla siguen siendo una razón para subir hasta aquí. Con ese pasado es fácil caer en una web de columnas y mosaicos. El diseño web profesional que hacemos para alojamientos, terapeutas o guías usa la historia en su sitio, como motivo de la visita, y deja el primer plano a lo que el cliente viene a contratar.',
      'Abajo, en la vega, la vida es otra: huertos, talleres, bares de almuerzo, gente que trabaja en la capital y compra al volver. Un autónomo de Pechina, sea fontanero, agricultor con venta directa o esteticista, no necesita hablar de termas para nada. Su web tiene que dejar claro qué hace y para quién, y caber en la pantalla de un móvil apoyado en el salpicadero.',
    ],
    estructuras: [
      {
        negocio: 'Alojamiento rural o termal',
        icono: 'sol',
        paginas: ['Estancias', 'Bienestar', 'Qué ver', 'Ver fechas', 'Cómo subir'],
        clave:
          'La carretera a los baños sube hacia la sierra: conviene explicar el acceso, el aparcamiento y los horarios de llegada. Y separar con claridad lo que ofreces tú de lo que ofrece el entorno.',
      },
      {
        negocio: 'Venta o bar de carretera',
        icono: 'restaurante',
        paginas: ['Menú del día', 'Raciones', 'Celebraciones', 'Horario', 'Encuéntranos'],
        clave:
          'El menú del día se cambia cada mañana desde el teléfono en menos de un minuto, con hora de caducidad. Si a las cinco sigue puesto, desaparece y queda la carta fija.',
      },
      {
        negocio: 'Finca con venta directa',
        icono: 'hoja',
        paginas: ['La finca', 'Temporada', 'Cajas', 'Puntos de venta', 'Pedir caja'],
        clave:
          'Un calendario visual de qué hay cada mes evita pedir naranjas en agosto. La caja se describe por kilos y variedad, y el punto de recogida se enseña en el mapa.',
      },
    ],
    diferencia: [
      {
        t: 'Historia sin exagerar',
        d: 'Bayyana da para titulares tentadores. Escribimos lo que está documentado, preguntamos a quien sabe y evitamos los superlativos, que un visitante informado detecta en la primera línea y que restan seriedad.',
      },
      {
        t: 'Salud dicha con prudencia',
        d: 'En termalismo y terapias hay frases que no deben publicarse porque prometen curar. Redactamos beneficios de forma responsable y te pedimos que un titulado los valide antes de subirlos.',
      },
      {
        t: 'Rutas, llegadas y aparcamiento',
        d: 'Del pueblo a los baños hay un buen tramo de subida. Ponemos indicaciones escritas, punto exacto en el mapa y consejos para quien llega en bici, con niños o con autocaravana.',
      },
      {
        t: 'Te responde quien lo hizo',
        d: 'Cuando escribas porque el menú no se actualiza, contestará la persona que programó esa función. En un negocio de pocas manos, no tener que explicar todo de nuevo es un descanso.',
      },
    ],
    desarrollo: [
      'Al construir la web de un negocio de Pechina separamos lo que cambia de lo que permanece. Permanecen la historia, la ubicación, el equipo; cambian el menú, la temporada de la huerta, las plazas libres. Lo primero se escribe una vez y bien. Lo segundo se lleva a un panel sencillo, con tres o cuatro campos, para que actualizar no dependa de acordarse de una contraseña rara.',
      'El material de partida es modesto: fotos de interior y exterior, lista de servicios, permisos o registros si alojas o elaboras alimentos y las preguntas que te hacen en la barra. Preparamos un prototipo para que lo recorras y lo discutas; sin tu conformidad no pasa al desarrollo. A partir de ahí, y con todo entregado, la página web ocupa entre dos y cuatro semanas de diseño y programación.',
    ],
    plataformas: [
      {
        nombre: 'WordPress',
        caso: 'Conviene a un alojamiento o centro de bienestar que publica talleres, paquetes y artículos sobre Sierra Alhamilla. Un bar con carta fija vivirá más tranquilo con algo más simple.',
      },
      {
        nombre: 'Astro',
        caso: 'Una venta, un guía o un taller de la vega obtienen páginas veloces y sin sustos de seguridad. Si el menú cambia cada día, le acoplamos un editor; si no, sobra.',
      },
      {
        nombre: 'WooCommerce',
        caso: 'Útil para la finca que vende cajas por temporada con días de reparto y para bonos de masaje o circuito. No lo usaríamos para reservar habitaciones: hay motores hechos para eso.',
      },
      {
        nombre: 'Node.js y Python',
        caso: 'Entra en juego si gestionas aforos por turno, confirmaciones automáticas o conexión con un programa de recepción. Con cinco citas al día, una agenda en línea corriente cumple.',
      },
    ],
    tienda: {
      parrafos: [
        'La huerta del Andarax se presta a la venta directa, con una condición: que la tienda online respete el ritmo del árbol. Montamos cajas por peso, con apertura y cierre de campaña, día fijo de reparto en la capital y recogida en la finca para los vecinos. El cliente elige fecha, paga y recibe un aviso; tú imprimes la lista la víspera y recoges solo lo vendido.',
        'Los negocios de bienestar venden otra cosa, tiempo. Un bono regalo para un masaje o un tratamiento se compra en minutos y se canjea semanas después, así que el código, la caducidad y las condiciones de cambio deben estar claros desde la ficha. Es una tienda pequeña, de pocas referencias, que da mejor resultado cuanto menos se complica.',
      ],
      productos: ['Caja naranjas', 'Bono masaje', 'Jabón natural', 'Mermelada'],
      destinos: ['Almería', 'Madrid', 'Murcia'],
    },
    seo: {
      parrafos: [
        'Muchas búsquedas sobre termas nombran la sierra y olvidan el pueblo: «baños de Sierra Alhamilla», «aguas termales Almería». Si tu alojamiento o tu consulta está en Pechina, la web debe establecer esa relación con textos propios y un mapa, sin hacerse pasar por el balneario. Un huésped que llega engañado deja una reseña mala; uno que encuentra una alternativa bien explicada, una reserva.',
        'Para el resto de oficios el posicionamiento web se juega en la vega. Pechina, Viator, Benahadux, Rioja y Huércal quedan tan juntos que el buscador mezcla resultados, y ayuda explicar servicio, horario y radio de trabajo. Cuidamos el perfil de empresa en Google, la coherencia de teléfono y dirección y unas pocas páginas hondas. Cinco buenas valen más que veinte calcadas.',
      ],
      busquedas: [
        'hotel cerca de sierra alhamilla',
        'menú del día pechina',
        'fontanero pechina y viator',
        'naranjas a domicilio almería',
        'masaje relajante vega andarax',
        'ruta bici sierra alhamilla',
      ],
    },
    cerca: [
      'Entre Vera y Pechina hay unos 63 kilómetros en línea recta, con Sierra Alhamilla de por medio. Nuestra agencia de diseño web está allí y no tiene delegaciones, por lo que trabajaremos sobre todo por videollamada y con documentos compartidos. Para conocer el lugar nos sirve muy bien un paseo grabado con el móvil: la entrada, la barra, la finca, el camino.',
      'Hay webs antiguas que se arreglan y otras que conviene rehacer. Lo vemos en una revisión previa: velocidad, móvil, textos, seguridad y quién tiene las claves. Si toca rediseño, migramos lo aprovechable y redirigimos lo que Google ya conoce. Después puedes dejarnos el mantenimiento o encargarte tú; en ambos casos te explicamos dónde están las copias y cómo se recuperan.',
    ],
    preguntas: [
      {
        q: '¿Cómo puedo crear una web para mi alojamiento sin que parezca un folleto antiguo?',
        a: 'Con fotos de personas y de estancias reales, textos cortos y una sola acción por pantalla. El folleto enumera; la web contesta: cuántas noches, qué incluye, cómo se llega, qué hay para cenar. La historia de Bayyana o de los baños ocupa su propia página, para quien quiera leerla, y la reserva siempre está a un toque.',
      },
      {
        q: '¿Os encargáis del desarrollo web de un bar pequeño con menú diario?',
        a: 'Sí, y lo más trabajado es la parte que no se ve. El menú se cambia desde el móvil con tres casillas, se publica a la hora que decidas y caduca solo. Delante queda una web sencilla con carta, horario, teléfono y mapa. Nada de PDF escaneados que obligan a ampliar con dos dedos.',
      },
      {
        q: '¿Qué diferencia hay entre una página web profesional y una hecha con un creador automático?',
        a: 'Un creador automático va bien para salir del paso y aprender. Se complica al querer cambiar de proveedor, afinar la velocidad o añadir algo que la plantilla no prevé. Un trabajo profesional parte de tu negocio, te entrega el código y se puede ampliar. Si dudas, empieza por lo primero y avísanos cuando se te quede estrecho.',
      },
      {
        q: '¿Podéis rediseñar mi web conservando el dominio y el correo?',
        a: 'Sí. El dominio no se toca y el correo se revisa antes de mover nada, porque es donde suelen aparecer los sustos. Anotamos la configuración actual, hacemos copia de los buzones si cambian de servidor y publicamos el nuevo diseño cuando todo está comprobado. Si el dominio figura a nombre de otro, te explicamos cómo recuperarlo.',
      },
      {
        q: '¿Una terapeuta autónoma necesita página web propia o le basta un directorio?',
        a: 'El directorio te pone al lado de otras veinte. La web propia te deja explicar tu enfoque, tu formación y cómo es la primera sesión, que es lo que inquieta a quien nunca ha ido. Lo sensato es combinar: una página tuya de cuatro o cinco apartados y, desde el directorio, un enlace hacia ella.',
      },
    ],
  },
};
