/* Contenido local de /diseno-web/<pueblo>/: Huércal-Overa y Valle del Almanzora. */
import type { WebLocal } from './tipos';

export const LOTE_4: Record<string, WebLocal> = {
  'huercal-overa': {
    subtitulo:
      'Creación de páginas web para clínicas, gestorías, talleres y almacenes que atienden a media comarca.',
    description:
      'Diseño web en Huércal-Overa para comercios, clínicas y empresas que venden a otras. Creamos páginas web con catálogo, citas y petición de ofertas.',
    profesional: [
      'En Huércal-Overa conviven el comercio de calle, las consultas privadas y empresas de ganadería, metal o transporte que apenas venden de mostrador. Un diseño web profesional empieza por separar esos públicos: el paciente que pide hora, la clienta que mira si abres por la tarde y el jefe de compras que necesita saber qué fabricas y en qué plazos sirves. Mezclarlos en una portada única deja a los tres a medias.',
      'Los autónomos tienen otra necesidad. Un electricista que vive en San Francisco, una fontanera de Úrcal o quien lleva reformas en La Atalaya trabajan repartidos por un término municipal muy extenso, y su página web debe decir a qué pedanías van, qué avisos cogen y por dónde se les localiza. Con cuatro o cinco páginas pensadas para eso, un profesional que trabaja solo da la seguridad de una empresa asentada.',
    ],
    estructuras: [
      {
        negocio: 'Consulta o clínica privada',
        icono: 'salud',
        paginas: ['Especialidades', 'Equipo', 'Pedir cita', 'Cómo llegar', 'Preguntas'],
        clave:
          'Muchos pacientes vendrán de Pulpí, Zurgena o la costa, así que cada especialidad lleva página propia con preparación previa, duración y aparcamiento. La cita se pide sin contar nada delicado en un formulario abierto.',
      },
      {
        negocio: 'Suministros agrícolas y ganaderos',
        icono: 'hoja',
        paginas: ['Catálogo', 'Marcas', 'Reparto', 'Hoja de pedido', 'Contacto'],
        clave:
          'Un ganadero de Santa María de Nieva no compra un saco suelto: repite pedido. Hay que decidir si la web enseña tarifas a cualquiera o las abre cuando el cliente entra con su clave.',
      },
      {
        negocio: 'Carpintería metálica para empresas',
        icono: 'fabrica',
        paginas: ['Qué fabricamos', 'Trabajos', 'Maquinaria', 'Pedir oferta', 'Empresa'],
        clave:
          'Aquí manda la página de capacidades: medidas máximas, materiales, tratamientos y maquinaria. La petición de oferta admite un plano adjunto, porque el comprador industrial pregunta con el croquis delante.',
      },
    ],
    diferencia: [
      {
        t: 'Experiencia con industria del municipio',
        d: 'Hicimos la web de una empresa de metal de Huércal-Overa que vende a otras empresas. Sabemos qué mira un jefe de compras antes de llamar y por qué una foto de nave convence más que un eslogan.',
      },
      {
        t: 'Pedanías tratadas una a una',
        d: 'No cerramos la frase con «y alrededores». Si atiendes El Saltador, Los Menas o Molineta, lo explicamos con tiempos y condiciones reales, para que nadie llame pidiendo lo que no haces.',
      },
      {
        t: 'Informática y web, misma casa',
        d: 'En una gestoría la web depende del correo, la agenda y la red. Como también damos soporte informático, no hay dos proveedores echándose la culpa cuando deja de llegar un formulario.',
      },
      {
        t: 'Lo entregado es tuyo',
        d: 'El dominio se registra con los datos de tu empresa y recibes código y textos. Si mañana prefieres un proveedor de Lorca o de Almería, te llevas la web entera sin pedir favores.',
      },
    ],
    desarrollo: [
      'Crear una página web para un negocio huercalense arranca con una conversación sobre quién cruza la puerta: vecinos, gente de la raya de Murcia, profesionales de otros pueblos. De ahí sale un mapa de páginas corto y, después, un diseño en pantalla con tus textos reales, sin relleno en latín. Hasta que das el visto bueno a ese diseño, en móvil y en ordenador, no escribimos una línea de código.',
      'El material lo reunimos juntos: fotos del local o de la nave, lista de servicios con su nombre técnico y su nombre de calle, horarios partidos y datos fiscales. Con eso, diseño y desarrollo llevan entre dos y cuatro semanas. Programamos formularios que distinguen una urgencia de una petición de oferta y los dirigimos a la persona adecuada, algo que agradecen las empresas con almacén, taller y oficina por separado.',
    ],
    plataformas: [
      {
        nombre: 'WordPress',
        caso: 'Para la gestoría o el despacho que publica avisos de plazos y quiere cambiarlos desde su mesa. No lo pondríamos a un taller que jamás va a escribir una noticia: sería mantenimiento sin provecho.',
      },
      {
        nombre: 'Astro',
        caso: 'Encaja en la empresa de metal o de transporte que necesita fichas rápidas y pocas actualizaciones. Si tu comercio cambia ofertas cada semana sin ayuda de nadie, echarás en falta un gestor.',
      },
      {
        nombre: 'Shopify',
        caso: 'Pensada para una tienda de moda o de menaje del centro que quiere cobrar y enviar sin administrar servidores. Para un almacén con tarifas por granja y entregas en palé resulta rígida.',
      },
      {
        nombre: 'Node.js y Python',
        caso: 'Útil cuando el programa del almacén ya guarda existencias y hay que mostrarlas en la web o pasar pedidos al repartidor. Para una peluquería o un bar es matar moscas a cañonazos.',
      },
    ],
    tienda: {
      parrafos: [
        'Quien tiene tienda en el centro de Huércal-Overa ya recibe a compradores de Pulpí, de Zurgena o del otro lado de la raya murciana. Vender por internet sirve para que esa misma clientela repita sin coger el coche: ve qué talla queda, paga con tarjeta o Bizum y elige entre recoger en el local o recibirlo.',
        'En suministros para el campo la cosa cambia. Funciona mejor un catálogo con pedido previo, cantidades por caja o saco y entrega en la explotación el día que pasa el camión. Montamos la tienda online con tus familias de producto y dejamos las fichas preparadas para que añadas referencias sin llamarnos.',
      ],
      productos: ['Ropa de trabajo', 'Menaje', 'Recambios agro', 'Embutido local'],
      destinos: ['Lorca', 'Almería', 'Murcia'],
    },
    seo: {
      parrafos: [
        'Quien viene al hospital La Inmaculada o a hacer papeles suele mirar en el móvil qué más puede resolver en el mismo viaje. Escribe lo que necesita seguido de «Huércal-Overa», porque en su pueblo no lo hay. El trabajo de posicionamiento web consiste en tener una página por cada cosa que vendes, con esa búsqueda contestada entera: qué haces, para quién, cómo se pide y dónde se aparca.',
        'Para las empresas que venden a otras el mapa pesa menos y mandan las búsquedas de producto: perfil, medida, normativa, aplicación. Ahí escribimos textos técnicos revisados por ti. Enlazamos unas páginas con otras, cuidamos títulos y datos estructurados, y medimos de dónde vino cada formulario, de modo que con el tiempo sabes qué servicio merece más esfuerzo y cuál solo trae curiosos.',
      ],
      busquedas: [
        'fisioterapeuta huércal-overa',
        'gestoría en huércal-overa',
        'estructuras metálicas levante',
        'pienso a domicilio huércal-overa',
        'tienda de ropa huércal overa',
        'veterinario de ganado almería',
      ],
    },
    cerca: [
      'Nuestra mesa de trabajo está en Vera, a 17 km en línea recta, y entre las dos localidades la autovía hace el resto. Si buscas una agencia de diseño web cerca de Huércal-Overa, podemos vernos en tu local, en Vera o por videollamada, y quien se sienta contigo es quien luego dibuja y programa. No hay comercial de por medio.',
      'También cogemos webs que ya existen: hechas hace años, con teléfonos viejos, sin versión móvil o con un proveedor que dejó de contestar. En un rediseño conservamos las direcciones que Google conoce y redirigimos las demás. Después, el mantenimiento cubre copias, actualizaciones y retoques, como un nuevo especialista en la clínica o una línea de producto en el almacén.',
    ],
    preguntas: [
      {
        q: '¿Podéis crear una página web para un autónomo que trabaja por las pedanías?',
        a: 'Sí, y suele ser más sencilla de lo que imaginas. Una portada clara, los trabajos que haces, las zonas que cubres, desde El Saltador hasta Úrcal, y un botón de llamada siempre visible. Añadimos un formulario con foto adjunta para que el cliente enseñe la avería y tú decidas si vas.',
      },
      {
        q: '¿Una empresa de diseño web puede conectar mi programa de almacén con la web?',
        a: 'Depende de si el programa permite exportar datos o tiene conexión documentada. Lo primero es mirarlo contigo y con quien lo mantiene. Si se puede, mostramos existencias o recogemos pedidos; si no, montamos una importación periódica desde una hoja de cálculo, que para muchos almacenes es suficiente.',
      },
      {
        q: '¿Qué hacéis si mi tienda atiende también a clientes de Lorca y Puerto Lumbreras?',
        a: 'Explicamos cómo llegar desde la autovía, dónde se aparca y qué merece la pena reservar antes de venir. No inventamos una dirección en Murcia ni páginas huecas con el nombre de cada ciudad: redactamos contenido que responde a quien hace ese trayecto y dejamos claras las entregas al otro lado.',
      },
      {
        q: '¿Cada cuánto conviene rediseñar la web de una clínica o una gestoría?',
        a: 'No hay un calendario fijo. La señal es que los pacientes preguntan por teléfono lo que la web debería contestar, que los profesionales ya no coinciden o que en el móvil hay que ampliar para leer. Si la base es buena, a veces bastan textos, fotos y un orden distinto.',
      },
      {
        q: '¿Quién contesta si un día dejan de entrar los formularios?',
        a: 'La misma persona que los programó. Escribes o llamas y tienes respuesta en menos de 4 horas laborables, sin centralita. Comprobamos correo, dominio y web y, como además damos soporte informático en Huércal-Overa, podemos revisar también el ordenador donde los recibes, que a veces es el verdadero culpable.',
      },
    ],
  },

  albox: {
    subtitulo:
      'Creamos páginas web para tiendas, restaurantes y oficios que atienden al valle en español e inglés.',
    description:
      'Diseño web en Albox para tiendas, hostelería y oficios: páginas web en español e inglés, catálogo o tienda online y una ficha de Google bien trabajada.',
    profesional: [
      'El martes Albox se llena y el resto de la semana la venta se juega en el teléfono de quien vive en Cantoria, en Arboleas o en un cortijo de Locaiba y decide desde casa a qué tienda acercarse. El diseño web profesional para un comercio albojense resuelve esa duda en una pantalla: qué vendes, si lo tienes, hasta qué hora abres y cómo se aparta un artículo sin hacer el viaje en balde.',
      'Con los autónomos pasa algo parecido, aunque su escaparate sea la furgoneta. Quien pone placas solares, limpia piscinas o arregla tejados entre La Aljambra y El Cañico recibe consultas en dos lenguas y a deshora. Su página web profesional ordena esas peticiones, enseña trabajos terminados y pide los tres datos que ahorran un desplazamiento inútil: ubicación, fotos y urgencia. Lo demás se habla luego por teléfono.',
    ],
    estructuras: [
      {
        negocio: 'Tienda de ropa y calzado',
        icono: 'tienda',
        paginas: ['Novedades', 'Mujer', 'Hombre', 'Tallas', 'La tienda'],
        clave:
          'La web funciona como probador previo: se reserva el número o la talla y se recoge al venir el martes. Por eso la disponibilidad real pesa más que un catálogo enorme sin actualizar.',
      },
      {
        negocio: 'Restaurante camino del Saliente',
        icono: 'restaurante',
        paginas: ['Carta', 'Menú grupos', 'Reservas', 'El santuario', 'Cómo llegar'],
        clave:
          'Quien sube al santuario busca mesa para un grupo y no conoce la carretera. Carta legible, aforo, menú cerrado para celebraciones y un mapa fiable van en la portada, sin PDF de por medio.',
      },
      {
        negocio: 'Reformas para residentes extranjeros',
        icono: 'llave',
        paginas: ['Projects', 'Services', 'Kitchens', 'Get a quote', 'About us'],
        clave:
          'La versión inglesa no puede ser un apéndice. Decidimos qué idioma abre según tu clientela y describimos licencias, plazos y forma de pago con las palabras que usaría un constructor británico.',
      },
    ],
    diferencia: [
      {
        t: 'Inglés escrito para vecinos',
        d: 'Tu clientela británica vive aquí y conoce el pueblo de sobra. Redactamos para residentes, con el vocabulario de una casa en el campo, en vez de frases de folleto turístico pasadas por el traductor.',
      },
      {
        t: 'Pensamos en semana de mercado',
        d: 'Un comercio que los martes no tiene manos no va a atender un chat. Diseñamos reservas y consultas que se acumulan ordenadas y se responden con calma al cerrar la caja.',
      },
      {
        t: 'Fotos de tu escaparate real',
        d: 'Preferimos diez imágenes de tu local, de la mercancía y de quien atiende que un banco de fotos. Te damos una guía para hacerlas con el móvil y descartamos las que no valen.',
      },
      {
        t: 'Una propuesta que se entiende',
        d: 'Recibes por escrito qué páginas entran, qué queda fuera y qué tienes que aportar. Si más adelante quieres añadir tienda online u otro idioma, se plantea aparte y lo decides entonces.',
      },
    ],
    desarrollo: [
      'Para hacer una página web en Albox pedimos lo que ya tienes en el mostrador: tarifas impresas, la libreta de encargos, las preguntas que se repiten por WhatsApp. Con ese material dibujamos la estructura y probamos recorridos concretos, por ejemplo el de una pareja inglesa que necesita un veterinario o el de una familia de Olula que busca un traje. Si el camino se atasca, se corrige en el boceto.',
      'La creación técnica viene luego. Programamos cada idioma en su propia dirección, para que Google los reconozca, con botones y textos redactados por separado. Comprimimos fotos, evitamos efectos que frenen un móvil con poca cobertura en Saliente Bajo y dejamos un panel donde cambiar horarios o productos. Contando desde que tenemos todo lo necesario, lo normal son de dos a cuatro semanas.',
    ],
    plataformas: [
      {
        nombre: 'Shopify',
        caso: 'Buena elección para una zapatería o una tienda textil que quiere caja física y venta por internet con el mismo inventario. Si solo piensas colgar veinte fotos, tendrás un montón de funciones sin tocar.',
      },
      {
        nombre: 'PrestaShop',
        caso: 'La vemos en una ferretería o un almacén de materiales con miles de referencias, variantes y marcas. Exige alguien que la atienda, así que no la recomendamos a un comercio de dos personas.',
      },
      {
        nombre: 'WordPress',
        caso: 'Cómodo para inmobiliarias y gestorías que publican en dos idiomas y quieren escribir ellas mismas. Con un restaurante de carta corta sobra casi todo lo que trae y hay que vigilarlo igual.',
      },
      {
        nombre: 'App web a medida',
        caso: 'Cuando una floristería o un taller vive de encargos con fecha, señal y recogida, una pequeña aplicación sustituye a la libreta. Para enseñar servicios y recibir llamadas no hace falta tanto.',
      },
    ],
    tienda: {
      parrafos: [
        'Un comercio de Albox conoce bien a su público, pero a muchos los ve una vez por semana. La tienda online alarga esa relación: el cliente que te compró el martes repone desde casa, y quien no pudo venir encarga para recogerlo en el próximo mercado. Esa recogida programada reduce portes y encaja con gente que ya hace el viaje.',
        'A partir de ahí se puede enviar más lejos lo que aguanta el transporte, como calzado, ropa de cama o piezas de cerámica. Preparamos fichas con medidas y composición, pago seguro, cambios de talla y una versión inglesa del proceso de compra, porque un aviso mal traducido al pagar espanta a cualquiera.',
      ],
      productos: ['Calzado', 'Ropa de cama', 'Cerámica', 'Ferretería'],
      destinos: ['Almanzora', 'Baza', 'Vélez-Rubio'],
    },
    seo: {
      parrafos: [
        'En este valle una misma necesidad se teclea de dos formas. El vecino busca «dentista Albox»; la residente inglesa, «dentist near Albox» o el nombre de la avería con «Almanzora». El posicionamiento web que planteamos trabaja ambas series por separado, con páginas propias y una ficha de Google cuyas categorías, fotos y horarios coinciden con lo que la web cuenta.',
        'También importa quién viene de alrededor. Cantoria, Fines o Arboleas mandan compradores que añaden el pueblo de destino a su búsqueda, y a ellos les ayuda que nombres el aparcamiento, la rambla o la plaza como referencia además de la calle. Hacemos SEO local corrigiendo direcciones antiguas que circulan por directorios, enlazando servicios entre sí y revisando cada cierto tiempo qué consultas acaban en llamada.',
      ],
      busquedas: [
        'zapatería en albox',
        'english speaking dentist albox',
        'dónde comer cerca del saliente',
        'builder albox almanzora',
        'gestoría albox trámite nie',
        'ferretería abierta en albox',
      ],
    },
    cerca: [
      'Somos un estudio de Vera y desde allí trabajamos para Albox, a 29 km en línea recta. A efectos prácticos tienes una agencia web a la que puedes visitar, con la que hablar por videollamada o que se acerca a tu negocio si hay que ver el género. Solo evitamos una cosa: citarte en martes, que bastante tienes ese día.',
      'Si tu web actual la hizo un conocido y ya no hay quien la actualice, la revisamos antes de proponer nada. Puede bastar con un rediseño de portada y textos, o puede que el gestor esté tan viejo que compense empezar otra vez. El mantenimiento posterior incluye seguridad, copias y cambios de temporada: horario de agosto, rebajas o un festivo que cae en martes.',
    ],
    preguntas: [
      {
        q: '¿Un puesto del mercado de Albox necesita página web propia?',
        a: 'Si vendes en varios mercados le sacarás partido: una página con los pueblos y días donde paras, tus productos y un contacto para encargos. Así el cliente que te perdió el martes sabe dónde encontrarte. Para una sola parada semanal puede bastar la ficha de Google, y te lo diremos.',
      },
      {
        q: '¿Buscáis vosotros el dominio o tiene que comprarlo el cliente?',
        a: 'Te ayudamos a elegirlo y lo registramos con tus datos, de manera que el titular eres tú desde el primer día. Comprobamos que el nombre no choque con otro negocio de la comarca y valoramos si interesa una variante fácil de deletrear por teléfono a un cliente inglés.',
      },
      {
        q: '¿Cómo trabaja un diseñador web con un comercio que no tiene textos ni fotos?',
        a: 'Empezamos con una entrevista en la tienda, grabada si te parece bien, y de ahí redactamos. Para las imágenes te pasamos una lista de encuadres que puedes hacer con tu teléfono. Lo que no hacemos es llenar páginas de frases vacías: si falta información de un servicio, lo dejamos fuera hasta tenerla.',
      },
      {
        q: '¿Se puede rediseñar mi web sin perder las visitas que ya tiene?',
        a: 'Ese es el primer cuidado. Hacemos inventario de las direcciones actuales, vemos cuáles reciben visitas y mantenemos o redirigimos cada una. También se guardan los textos que funcionan. Nadie puede prometer que el buscador no se mueva, pero un cambio hecho con esa lista en la mano evita la mayoría de sustos.',
      },
      {
        q: '¿Qué desarrollo necesita una tienda que quiere ofrecer cita previa?',
        a: 'El que pida tu plantilla: cuántas personas atienden y si cada servicio dura lo mismo. Con una óptica o una tienda de trajes montamos un calendario con huecos, aviso por correo y margen para cancelar. Si el volumen es pequeño, un formulario con dos franjas a elegir cumple y da menos trabajo.',
      },
    ],
  },

  'olula-del-rio': {
    subtitulo:
      'Desarrollo de páginas web para distribuidoras de piedra, clínicas, comercios y hostelería con público de fuera.',
    description:
      'Diseño web en Olula del Río: páginas web en varios idiomas para empresas que venden mármol fuera y webs claras para clínicas, comercios y servicios.',
    profesional: [
      'A las empresas de la piedra de Olula del Río les toca a menudo la parte de negociar: oficinas comerciales, almacenes de tabla, gente que habla con un interiorista por la mañana y con un importador por la tarde. Para ellas el diseño web profesional funciona como una sala de muestras abierta de noche, con colecciones ordenadas por color, existencias, acabados y una persona concreta que responde en el idioma del comprador.',
      'El pueblo vive además de puertas adentro. Con Macael, Fines y Purchena al lado, sus clínicas, academias, talleres y tiendas atienden a vecinos que se mueven a diario por trabajo. El asesor autónomo o la fisioterapeuta con consulta propia necesitan una web de empresa pequeña: pocas páginas, trato cercano, cita sencilla y un horario que sirva a quien sale del turno de fábrica y todavía tiene que recoger a los críos.',
    ],
    estructuras: [
      {
        negocio: 'Distribuidora de piedra natural',
        icono: 'globo',
        paginas: ['Colecciones', 'Existencias', 'Acabados', 'Envíos', 'Contact sales'],
        clave:
          'Hay que decidir qué se enseña del almacén. Lo habitual es publicar tabla con foto, medidas y lote, y reservar las condiciones para quien pide cotización con destino y cantidad.',
      },
      {
        negocio: 'Clínica dental o fisioterapia',
        icono: 'salud',
        paginas: ['Tratamientos', 'Urgencias', 'El equipo', 'Pedir cita', 'Dónde estamos'],
        clave:
          'El paciente llega desde varios pueblos y encaja la visita entre turnos. La agenda online, el aparcamiento y la duración de cada tratamiento van antes que la historia del centro.',
      },
      {
        negocio: 'Cafetería para visitantes del museo',
        icono: 'restaurante',
        paginas: ['Desayunos', 'Comidas', 'Visita cultural', 'Grupos', 'Reservar'],
        clave:
          'El Museo Casa Ibáñez y el Centro Pérez Siquier traen público que viene expresamente. La web une mesa y visita: horarios compatibles, menú para grupos e indicaciones desde cada centro.',
      },
    ],
    diferencia: [
      {
        t: 'Idiomas con su propio mercado',
        d: 'Antes de traducir preguntamos a qué países vendes y cómo entregas. Una página para un almacenista francés y otra para un estudio de Londres no llevan las mismas medidas, fotos ni documentos.',
      },
      {
        t: 'Fichas hechas con tus comerciales',
        d: 'Nos sentamos con quien coge el teléfono para saber qué le preguntan siempre: espesores, resbaladicidad, lotes disponibles. Cada respuesta acaba en la ficha y recorta correos de ida y vuelta.',
      },
      {
        t: 'El comercio pequeño también cuenta',
        d: 'Una óptica o una academia de Olula no necesita el despliegue de una exportadora. Proponemos lo justo, lo dejamos escrito y sigue atendiéndote quien habló contigo en la primera llamada.',
      },
      {
        t: 'Imagen a la altura de la piedra',
        d: 'La veta se pierde con una foto mal comprimida. Servimos imágenes nítidas en formatos ligeros, con zoom sobre la tabla, sin obligar al visitante a descargar un archivo pesado para verla.',
      },
    ],
    desarrollo: [
      'El desarrollo de una página web para una marmolera olulense se parece a montar un almacén: primero las estanterías, luego el género. Definimos qué es una colección, qué es un formato y qué es una tabla concreta, y sobre ese esquema se programa el catálogo. Así, cuando entra material nuevo, alguien de tu oficina lo da de alta una vez y aparece en todas las versiones de idioma.',
      'Necesitamos una hoja con referencias, fotografías con luz uniforme, fichas técnicas y la lista de países con los que ya trabajas. Para un comercio o una consulta el material es mucho más corto: servicios, horario, equipo y un puñado de fotos. En ambos casos ves el diseño completo y lo apruebas antes de programar. Diseño y código suman de dos a cuatro semanas si la documentación está lista.',
    ],
    plataformas: [
      {
        nombre: 'React y Next.js',
        caso: 'Para un catálogo de piedra con filtros por color, acabado y espesor, varios idiomas y muchas imágenes. Una asesoría con seis páginas no notaría la diferencia y cargaría con un cuidado innecesario.',
      },
      {
        nombre: 'Node.js y Python',
        caso: 'Si tu programa de gestión ya controla lotes y tablas, un servicio propio los lleva a la web cada noche. Sin inventario informatizado, conviene arreglar eso antes de programar nada.',
      },
      {
        nombre: 'WordPress',
        caso: 'La opción sensata para clínicas, academias o asociaciones culturales que anuncian actividades. Como catálogo de tabla con existencias cambiantes acaba lleno de complementos difíciles de cuidar y de actualizar.',
      },
      {
        nombre: 'WooCommerce',
        caso: 'Vale para vender muestras, láminas o pequeños objetos con pocos modelos y envío sencillo. Si lo que sale por la puerta es un contenedor, el carrito estorba: ahí hace falta cotización.',
      },
    ],
    tienda: {
      parrafos: [
        'Nadie compra un contenedor de mármol con tarjeta, pero un arquitecto sí compra una caja de muestras. Esa es la tienda online con más sentido para una firma de piedra en Olula del Río: kits por gama, pago inmediato, envío en bultos pequeños y un aviso al comercial para que llame cuando la muestra haya llegado.',
        'Al lado caben mesas auxiliares, lavabos o libros y láminas para quien visita la localidad por sus museos. Separamos en el diseño la compra directa de la solicitud profesional, con pesos y embalajes calculados, para que un particular de Bilbao y un almacenista de Burdeos no acaben en el mismo formulario.',
      ],
      productos: ['Kit de muestras', 'Mesa auxiliar', 'Lavabo', 'Láminas'],
      destinos: ['Madrid', 'Bilbao', 'Burdeos'],
    },
    seo: {
      parrafos: [
        'Un importador no escribe el nombre de tu pueblo: escribe material, espesor y país. En cambio, quien ya oyó hablar de Olula del Río busca proveedor por localidad. El SEO para estas empresas atiende los dos caminos con páginas de producto en cada idioma, títulos que usan la jerga del sector y datos estructurados que dicen qué vendes y desde dónde sale la mercancía.',
        'Para el comercio y la salud el terreno es el mapa. Compites con Macael, con Albox y con la costumbre de ir a Almería, de modo que la página debe dar motivos: especialidad, cita rápida, aparcamiento. Cuidamos la ficha de Google, hacemos que los datos coincidan en todas partes y escribimos sobre servicios concretos, desde ortodoncia hasta clases de apoyo, sin rellenar por rellenar.',
      ],
      busquedas: [
        'white marble slabs spain',
        'almacén de mármol olula del río',
        'dentista olula del río',
        'qué ver en olula del río',
        'marbre blanc espagne fournisseur',
        'academia de inglés olula',
      ],
    },
    cerca: [
      'Entre Vera, donde trabajamos, y Olula hay 40 km en línea recta. La distancia da para una primera reunión en tu oficina o en la nuestra, viendo el almacén si hace falta, y para seguir por videollamada con el equipo comercial delante. Buscar un diseñador web cerca tiene aquí esa ventaja: conoce el valle y sabe distinguir una tabla de una plaqueta.',
      'Una web que sigue igual que cuando se imprimió el último catálogo enseña, casi seguro, material que ya no trabajas. Un rediseño empieza depurando: qué referencias se retiran, qué idiomas se mantienen vivos y qué fotos hay que repetir. Luego ofrecemos mantenimiento con actualizaciones, copias y altas de producto, sin permanencia: si deja de hacerte falta, se termina.',
    ],
    preguntas: [
      {
        q: '¿Qué diferencia la página web de un distribuidor de la de una cantera?',
        a: 'El distribuidor vende disponibilidad: qué hay hoy en el almacén, en qué medidas y cuándo puede salir. La cantera vende origen y volumen. Por eso la primera se organiza por existencias y la segunda por material. Si haces ambas cosas, separamos recorridos y dejamos que el visitante elija al entrar.',
      },
      {
        q: '¿Crear la página web de una clínica en Olula exige algo especial?',
        a: 'Sobre todo cuidado con los datos. Un formulario de cita no debería pedir síntomas ni historiales, y hay que explicar quién guarda la información. Además conviene mostrar titulación y número de colegiado, evitar promesas de resultado y permitir cambiar la hora desde el móvil sin tener que llamar.',
      },
      {
        q: '¿Vuestra empresa de diseño web trabaja con nuestro fotógrafo o traductor?',
        a: 'Sin problema. Si ya tienes personas de confianza, coordinamos con ellas formatos, encuadres y glosario de términos, para que pulido, apomazado o envejecido se digan igual en toda la web. Si no las tienes, lo planteamos en la propuesta y decides si se incluye o lo gestionas aparte.',
      },
      {
        q: '¿Se puede rediseñar la web sin cambiar los códigos de producto que conocen mis clientes?',
        a: 'Se debe. Los códigos son lo que tus compradores apuntan en sus pedidos, así que los mantenemos visibles y buscables. Lo que cambia es el envoltorio: filtros más claros, fotos mejores y fichas que se leen en una tableta a pie de almacén. Las direcciones antiguas quedan redirigidas.',
      },
      {
        q: '¿Un autónomo con tienda en Olula del Río necesita web si ya usa redes sociales?',
        a: 'Las redes enseñan novedades; la web contesta a quien busca con prisa. Un local con horario, servicios, teléfono y ubicación propios no depende de que alguien deslice la pantalla en el momento justo. Basta una página bien hecha, enlazada desde tus perfiles, para que ambas cosas se ayuden.',
      },
    ],
  },

  macael: {
    subtitulo:
      'Diseño y programación de páginas web para canteras, artesanos del mármol y proveedores industriales de la piedra.',
    description:
      'Páginas web para canteras, artesanos y proveedores de la piedra. Diseño web en Macael que explica origen, vetas y obra, en varios idiomas y con encargos.',
    profesional: [
      'El apellido de la piedra es el nombre del pueblo, y eso condiciona el diseño web profesional en Macael. Quien lo teclea desde un estudio de arquitectura quiere saber si tu empresa extrae, elabora o revende, de qué frente sale el material y qué variedades tienes además del blanco. Una web ambigua deja esa duda en manos de otro; la tuya debería zanjarla en la portada, con fotos de la sierra y datos.',
      'Casi toda la población vive en un único casco, al pie de las canteras, y los negocios pequeños se conocen por el nombre de quien los lleva. El tallista autónomo, la peluquera o el taller que repara cortadoras necesitan otra clase de página: la que confirma a un cliente de Olula o de Purchena que siguen abiertos, qué encargos aceptan y por dónde mandarles un croquis antes de subir.',
    ],
    estructuras: [
      {
        negocio: 'Cantera con material propio',
        icono: 'fabrica',
        paginas: ['Canteras', 'Variedades', 'Bloques', 'Obras', 'Cotización'],
        clave:
          'La extracción es el argumento: fotos del frente, dimensiones de bloque, ensayos y capacidad de suministro. Lo delicado es decidir qué variedades presentas como propias y separarlas del material de terceros.',
      },
      {
        negocio: 'Artesanía y talla en mármol',
        icono: 'estrella',
        paginas: ['Piezas', 'Por encargo', 'El taller', 'Restauración', 'Comprar'],
        clave:
          'No hay dos piezas iguales, de modo que la web distingue lo que está terminado y se puede comprar de lo que se talla por encargo, con boceto, medidas y tiempo de espera.',
      },
      {
        negocio: 'Proveedor de herramienta diamantada',
        icono: 'carrito',
        paginas: ['Discos', 'Abrasivos', 'Recambios', 'Asistencia', 'Pedidos'],
        clave:
          'El operario pide por referencia y con la máquina parada. El buscador por diámetro, grano y tipo de piedra va arriba del todo, y un botón de repetir pedido evita otra llamada.',
      },
    ],
    diferencia: [
      {
        t: 'El origen contado con rigor',
        d: 'Nombrar Macael en una ficha compromete. Te ayudamos a explicar procedencia y variedad sin exagerar, con la documentación que tengas, porque un prescriptor se fía antes de un ensayo que de un adjetivo.',
      },
      {
        t: 'Fotografiar blanco tiene su técnica',
        d: 'El mármol claro engaña a la cámara: amarillea, se quema o pierde la veta. Damos pautas de luz y ajustamos el color para que la pantalla se parezca a lo que hay en la nave.',
      },
      {
        t: 'Preparados para compradores lejanos',
        d: 'Quien te lee en Riad o en Milán tiene otro horario y otras unidades. Planteamos formularios y documentación pensando en ese lector, incluida la escritura de derecha a izquierda si vendes en árabe.',
      },
      {
        t: 'Hablas con quien programa',
        d: 'Si el ingeniero de tu cliente pide corregir un dato técnico, lo comentas directamente con la persona que hizo la web, que contesta dentro de las cuatro horas laborables siguientes y sabe dónde tocar.',
      },
    ],
    desarrollo: [
      'Levantar la web de una empresa macaelense empieza por rebuscar en su propio archivo: ensayos de laboratorio, planos de obras servidas, fotografías antiguas de la cantera, certificados. Con eso decidimos qué historia se sostiene con papeles y cuál sobra. Después llega el diseño, donde la piedra ocupa la pantalla y el texto se aparta, y lo validas sobre un prototipo navegable que puedes enseñar a tus clientes de siempre.',
      'La programación se ocupa de lo que no se ve. Las imágenes grandes se sirven según el tamaño de pantalla, las fichas se generan desde una única tabla de materiales y los PDF se actualizan al cambiar un dato. Para un artesano, el desarrollo de su página web es más ligero: galería, encargo con boceto adjunto y una portada que cuente quién talla. La referencia, con todo entregado, son de dos a cuatro semanas.',
    ],
    plataformas: [
      {
        nombre: 'Astro',
        caso: 'Muy apropiado para una cantera con fichas estables en cuatro idiomas: carga deprisa en cualquier país y apenas hay que tocarlo. Si el taller sube piezas a diario, conviene otra cosa.',
      },
      {
        nombre: 'React y Next.js',
        caso: 'Cuando quieres que el arquitecto combine variedad, acabado y formato y vea el resultado aplicado a un suelo o una fachada. Para contar quién eres y dónde estás resulta desmedido.',
      },
      {
        nombre: 'WooCommerce',
        caso: 'Le cuadra al artesano que vende morteros, lámparas o lavabos en series cortas y lo lleva él mismo. Un proveedor industrial con condiciones por cliente le encontraría pronto los límites.',
      },
      {
        nombre: 'Node.js y Python',
        caso: 'Sirve al suministro de maquinaria que debe cruzar referencias, compatibilidades y existencias de varios fabricantes. A la peluquería o al bar de la plaza no les aporta nada que vayan a notar.',
      },
    ],
    tienda: {
      parrafos: [
        'La pieza pequeña es la que mejor viaja. Un mortero, una lámpara de mesa o un tablero de ajedrez tallado en Macael se embalan en caja reforzada y llegan a un cliente que quizá conoce este mármol por la fuente de los Leones de la Alhambra. La tienda online cuenta esa procedencia, muestra la veta de cada unidad y avisa de que la siguiente será distinta.',
        'Vender consumibles a otras industrias pide lo contrario: poca historia, referencia exacta y compra repetida. Preparamos ambas variantes con gastos de envío por peso y una política clara de roturas, que en piedra es lo primero que pregunta cualquiera.',
      ],
      productos: ['Morteros', 'Lámparas', 'Ajedrez', 'Bandejas'],
      destinos: ['Granada', 'Barcelona', 'Milán'],
    },
    seo: {
      parrafos: [
        'El nombre de Macael lo buscan estudiantes, turistas y compradores, y no interesan todos. El posicionamiento SEO de una firma de piedra consiste en acotar: páginas para «bloque», «tabla», «fachada ventilada» o «restauración», escritas con el nivel de quien prescribe. Así la visita que llega desde un buscador en italiano o en inglés ya viene con un proyecto en la cabeza.',
        'A los negocios de pueblo les toca otra tarea: distinguirse entre tanto resultado de mármol. Una clínica o un restaurante debe marcar bien su categoría en la ficha de Google y usar en su web palabras de uso diario, como menú, cita, guardia o reparto. Revisamos también que el rótulo no se confunda con el de alguna marmolera, cosa fácil cuando tantos llevan «Macael» en el nombre.',
      ],
      busquedas: [
        'mármol blanco macael bloques',
        'macael marble quarry',
        'artesanía de mármol macael',
        'marmo bianco spagna fornitore',
        'disco diamantado para mármol',
        'dónde comer en macael',
      ],
    },
    cerca: [
      'Tenemos el estudio en Vera, a unos 40 km en línea recta de Macael, valle abajo. Es una distancia razonable para subir a ver una cantera cuando el proyecto lo pide, recibirte aquí o resolverlo por videollamada. Frente a una empresa de diseño web de Madrid, la diferencia es que podemos tocar la piedra antes de escribir sobre ella.',
      'Las webs envejecen de formas reconocibles: animaciones pesadas, catálogos escaneados, traducciones a medio hacer. Rediseñar una así exige rescatar lo valioso, que suele estar en las fotos de obra y en los datos técnicos, y descartar el resto. Para el después ofrecemos mantenimiento: vigilancia de seguridad, renovación de certificados, fichas nuevas cuando abres otra variedad y repaso de los idiomas que menos usas.',
    ],
    preguntas: [
      {
        q: '¿Cómo se crea una página web para un tallista o escultor de Macael?',
        a: 'Con pocas piezas y muy bien contadas. Elegimos contigo los trabajos que mejor te representan, pedimos fotos desde varios ángulos y explicamos material, tamaño y proceso. Añadimos un apartado de encargos donde el cliente sube un dibujo. Después el tallista autónomo puede cambiar la galería por su cuenta.',
      },
      {
        q: '¿La web puede ayudar a que los arquitectos prescriban mi piedra?',
        a: 'Puede facilitarles el trabajo. Si encuentran texturas descargables, ensayos, despieces y ejemplos de obra, tienen lo necesario para incluir tu material en una memoria de proyecto. Reunimos esa biblioteca en una zona propia y registramos qué archivos se descargan, para que sepas qué interesa y a qué variedad dedicar la siguiente sesión de fotos.',
      },
      {
        q: '¿Un desarrollador web entiende las fichas técnicas de la piedra?',
        a: 'No hace falta que sea geólogo, sí que pregunte. Te pediremos los ensayos y una explicación de cada parámetro, y devolveremos la ficha redactada para que tu técnico la corrija. Ningún dato de absorción, resistencia o acabado se publica sin que alguien de tu empresa lo haya confirmado por escrito.',
      },
      {
        q: '¿Qué pasa con la web si mi empresa cambia de razón social?',
        a: 'Cuando una marmolera pasa de padres a hijos o cambia de socios, la web se adapta sin empezar de cero. El dominio, el código y los contenidos ya figuran a tu nombre, así que basta con tramitar el cambio de titular, actualizar textos legales y avisar a Google. Si además cambia la marca comercial, planificamos redirecciones desde el dominio anterior para conservar lo construido.',
      },
      {
        q: '¿Merece la pena una página web para autónomos que solo trabajan en Macael y Olula?',
        a: 'Si tu agenda está llena, seguramente puede esperar. Si pierdes avisos porque no apareces cuando alguien busca un fontanero o un taller de la zona, una web de tres páginas unida a la ficha de Google ayuda bastante. Preferimos decírtelo antes de que te metas en algo mayor.',
      },
    ],
  },

  cantoria: {
    subtitulo:
      'Diseñamos páginas web para fábricas de piedra, instaladores de suelos y alojamientos rurales de la vega.',
    description:
      'Diseño web en Cantoria para fábricas de mármol, soladores, comercios y casas rurales. Páginas web con catálogo, zona profesional y fotos de obra reales.',
    profesional: [
      'De Cantoria salen bloques, tablas y plaqueta, y quien los compra piensa en metros cuadrados, palés y fechas de obra. Ahí un diseño web profesional debe responder como lo haría el encargado de producción: qué formatos cortas de serie, qué tonos puedes repetir en un segundo pedido y cuánto margen necesitas para un despiece especial. El resto de páginas acompaña a esas tres respuestas.',
      'Fuera de las naves hay otro Cantoria, repartido entre Almanzora, La Hoya, Las Casicas o Arroyo Albanchez. Allí trabajan soladores, fontaneros, agricultores y dueños de casas de campo que venden su tiempo o su tranquilidad. Una página web para autónomos de esos núcleos se hace con menos piezas: quién eres, qué has hecho cerca, cuándo puedes ir y un teléfono que se marca con el pulgar.',
    ],
    estructuras: [
      {
        negocio: 'Fábrica de tabla y solería',
        icono: 'fabrica',
        paginas: ['Formatos', 'Tonos y vetas', 'Palés y pesos', 'Obras servidas', 'Zona cliente'],
        clave:
          'Conviene mostrar rendimientos: metros por palé, peso por caja y tolerancias de corte. Con esos datos un jefe de obra calcula el camión por su cuenta y llega al presupuesto con las ideas claras.',
      },
      {
        negocio: 'Cuadrilla de soladores e instaladores',
        icono: 'equipo',
        paginas: ['Suelos', 'Escaleras', 'Pulido', 'Antes y después', 'Pedir visita'],
        clave:
          'La prueba del oficio está en el remate. Cada trabajo se enseña con la foto del estado previo, la junta de cerca y el tiempo que llevó, ordenado por tipo de vivienda.',
      },
      {
        negocio: 'Casa rural junto a Almanzora',
        icono: 'sol',
        paginas: ['La casa', 'El palacio', 'Alrededores', 'Disponibilidad', 'Reservar'],
        clave:
          'El núcleo de Almanzora tiene un palacio que da pie a la escapada. La duda es reservar en tu propia web o derivar a portales, y puede resolverse con un calendario sincronizado.',
      },
    ],
    diferencia: [
      {
        t: 'Entendemos la venta por palé',
        d: 'Un carrito pensado para camisetas no sirve para un camión de solería. Preparamos cálculos por metro, redondeo a caja completa y transporte según destino, que es como de verdad se compra tu material.',
      },
      {
        t: 'Zona explicada núcleo a núcleo',
        d: 'Al definir tu cobertura citamos La Hojilla, Marchal o Los Terreros si de verdad vas, con su distancia y las condiciones del desplazamiento. Quien vive en un diseminado agradece no tener que preguntarlo.',
      },
      {
        t: 'Textos sin copiar del vecino',
        d: 'En una comarca con tantas webs de piedra es fácil acabar diciendo lo mismo que las demás. Entrevistamos a tu gente de taller y escribimos con sus palabras, sus máquinas y sus obras.',
      },
      {
        t: 'Cambios sobre el dibujo',
        d: 'Ves cada pantalla dibujada y la comentas con tu socio o tu encargado antes de que empecemos a programar. Cambiar de opinión en esa fase es cosa de una tarde y no de rehacer trabajo.',
      },
    ],
    desarrollo: [
      'Cuando una fábrica de Cantoria nos pide crear su página web, lo primero que vemos es cómo llega hoy un pedido: por correo, en la foto de un albarán, a través de un representante. La web tiene que mejorar ese camino en lugar de duplicarlo. Dibujamos el recorrido, marcamos dónde se pierde información y convertimos cada hueco en un campo, una ficha o un aviso automático.',
      'El desarrollo web usa tus propios documentos: hojas de tarifa, despieces, certificados de ensayo, fotos hechas en obra por los instaladores. Con ellos montamos una base de datos sencilla que alimenta catálogo y formularios. Si tu negocio es una casa rural o un oficio, cambia el material y se mantiene el método: calendario, fotos por estancia o por trabajo, normas claras. Calcula dos a cuatro semanas cuando no falte nada.',
    ],
    plataformas: [
      {
        nombre: 'PrestaShop',
        caso: 'Encaja con el almacén que maneja condiciones distintas para marmolista, constructora y particular, con muchas medidas de una misma piedra. Para un solador con veinte fotos sería un armatoste.',
      },
      {
        nombre: 'App web a medida',
        caso: 'Interesa a la fábrica que quiere que el cliente consulte el estado de su pedido, descargue albaranes y confirme despieces. Con dos o tres encargos al mes, el teléfono sigue ganando.',
      },
      {
        nombre: 'WordPress',
        caso: 'Adecuado para una casa rural o una asociación de vecinos que cuenta actividades y cambia fotos según la estación. Un catálogo industrial con tolerancias y pesos pide algo más ordenado.',
      },
      {
        nombre: 'Astro',
        caso: 'Lo usaríamos en la web de una cuadrilla de instaladores: pocas páginas, muchas fotos y carga inmediata con la cobertura justa de un diseminado. No trae gestor de contenidos salvo que se añada.',
      },
    ],
    tienda: {
      parrafos: [
        'Una parte del material de una fábrica no llega a ningún proyecto: sobrantes de corte, restos de serie, segundas calidades que ocupan patio. En Cantoria, una tienda online con foto del lote real y metros disponibles puede dar salida a esa piedra entre particulares y reformistas que buscan justo eso, con recogida en nave o transporte en palé.',
        'El catálogo corriente se vende mejor con acceso profesional: el cliente entra, ve su tarifa, cierra metros y recibe confirmación de fecha. También hacemos tiendas pequeñas para quien produce en la vega y quiere enviar cajas por la península, con un proceso de pago corto y sin registro obligatorio.',
      ],
      productos: ['Solería', 'Zócalo', 'Peldaños', 'Lotes de resto'],
      destinos: ['Valencia', 'Alemania', 'Polonia'],
    },
    seo: {
      parrafos: [
        'Las búsquedas que interesan a una fábrica cantoriana llevan medida: «plaqueta 60x30», «peldaño de mármol gris», «zócalo por metros». Son consultas de gente que ya está comprando. El posicionamiento web pasa por dar a cada formato su página, con la tabla de medidas en texto legible y no dentro de una imagen, y por enlazar desde las fotos de obra a la pieza utilizada.',
        'Con los oficios y los alojamientos trabajamos el entorno. Un huésped no busca Cantoria si no la conoce; busca «casa rural valle del Almanzora» o «dormir cerca de Albox». Escribimos páginas que contestan a eso con distancias reales y fotos propias. En el caso de un instalador, una página por tipo de trabajo y la ficha de Google con el área bien puesta son el punto de partida.',
      ],
      busquedas: [
        'solería de mármol por palé',
        'peldaños de mármol a medida',
        'casa rural valle del almanzora',
        'solador en cantoria',
        'marble tiles factory spain',
        'sobrantes de mármol almería',
      ],
    },
    cerca: [
      'De Cantoria a Vera hay unos 31 km en línea recta, con el Almanzora como guía durante buena parte del camino. Nos viene bien acercarnos a una nave para entender una línea de corte, y a ti quizá te compense pasar por el estudio o conectarte un rato desde la oficina. Contratar un diseñador web cercano sirve para eso: menos suposiciones sobre lo que fabricas.',
      'A veces la web se ve bien y el problema está debajo: un dominio a nombre de un antiguo informático, correos que no llegan, un gestor sin parches. Antes de rediseñar, ordenamos esas llaves y las ponemos donde deben estar, en tus manos. El mantenimiento posterior no te ata; cubre copias, seguridad y los cambios que nos mandes, sea la tarifa nueva de la fábrica o las fotos de primavera de la casa rural.',
    ],
    preguntas: [
      {
        q: '¿Puede mi fábrica ocultar tarifas y enseñar solo el catálogo en la web?',
        a: 'Sí. El catálogo queda abierto para que te encuentren, y la tarifa aparece únicamente al entrar con usuario. Podemos asignar grupos, de modo que un marmolista y una constructora vean condiciones diferentes. Si prefieres no gestionar claves, la alternativa es una solicitud de cotización que llegue ya con metros y destino.',
      },
      {
        q: '¿Hacéis páginas web para autónomos de la construcción en Cantoria?',
        a: 'Sí, y son webs agradecidas porque el trabajo se explica con imágenes. Un solador o un fontanero necesita fotos ordenadas, área de desplazamiento, teléfono y una manera de que le envíen medidas. Tú aportas las fotos y una lista de lo que haces; los textos los redactamos a partir de una charla.',
      },
      {
        q: '¿Qué gano con crear una página web para mi casa rural si ya estoy en portales?',
        a: 'Un sitio donde contar lo que el portal recorta: cómo es el pueblo, qué se puede visitar en Almanzora, qué normas tiene la casa y a quién le va bien. También recibes consultas directas y conservas el contacto del huésped. No hace falta abandonar los portales; el calendario puede compartirse.',
      },
      {
        q: '¿El desarrollo de la web obliga a parar la actual mientras se hace la nueva?',
        a: 'No. Construimos la nueva en una dirección provisional que solo ves tú, y la antigua sigue funcionando. El día del cambio movemos el dominio, probamos formularios y correo, y dejamos las redirecciones puestas. Elegimos una fecha tranquila, lejos de una feria del sector o de un cierre de mes.',
      },
      {
        q: '¿Puede una agencia web llevar también el correo y los ordenadores de la oficina?',
        a: 'Nosotros sí, porque el estudio combina diseño, programación e informática. En una empresa con nave, oficina y comerciales fuera resulta práctico: si un presupuesto enviado desde la web acaba en correo no deseado, revisamos las dos puntas. Lo contratas junto o por separado, según te convenga.',
      },
    ],
  },

  fines: {
    subtitulo:
      'Hacemos páginas web para talleres de encimeras, empresas de obra y oficios que viven del trabajo bien rematado.',
    description:
      'Creamos páginas web para talleres de mármol, excavaciones y oficios. Diseño web en Fines con galería de trabajos y presupuesto por medidas y fotos.',
    profesional: [
      'Fines es un pueblo pequeño con mucho taller. A sus empresas les llega la piedra y de ellas sale la encimera con el hueco de la placa hecho, el peldaño con su canto o la solería lista para colocar. Un diseño web profesional para ese tipo de negocio enseña la transformación: material, corte, pulido, montaje. También deja claro si trabajas para marmolistas, para constructoras o para la pareja que está cambiando la cocina.',
      'Al lado hay quien mueve tierra, alquila máquina o repara la que se rompe, empresas familiares y autónomos que hacen los presupuestos de noche. Para ellos pensamos webs que quitan papeleo: una petición bien rellenada, con ubicación, fotos y tipo de terreno, se contesta de una sentada. Una parcela de La Cuesta del Pino o una finca de Purchena se sitúan en el mapa sin necesidad de tres llamadas.',
    ],
    estructuras: [
      {
        negocio: 'Taller de encimeras a medida',
        icono: 'fabrica',
        paginas: ['Cocinas', 'Baños', 'Cantos', 'Pide medición', 'Trabajos'],
        clave:
          'El cliente no sabe qué es un canto biselado hasta que lo ve. Cada acabado va con foto cercana y uso recomendado, y el formulario acepta un croquis hecho a mano con medidas.',
      },
      {
        negocio: 'Excavaciones y obra civil',
        icono: 'equipo',
        paginas: ['Máquinas', 'Servicios', 'Zonas', 'Obras', 'Presupuesto'],
        clave:
          'Enumerar máquinas por tonelaje y ancho de paso descarta encargos imposibles antes de la visita. La página de zonas, con los pueblos a los que llevas la góndola, reparte bien las llamadas.',
      },
      {
        negocio: 'Taller mecánico de maquinaria',
        icono: 'llave',
        paginas: ['Averías', 'Revisiones', 'Recambios', 'Urgencias', 'El taller'],
        clave:
          'Una cortadora parada es producción perdida. La portada se reduce a qué marcas tocas, si te desplazas a la nave y qué teléfono responde fuera de hora; lo demás puede ir debajo.',
      },
    ],
    diferencia: [
      {
        t: 'Conocemos el oficio de cerca',
        d: 'La web de una empresa de excavaciones de Fines salió de nuestro estudio en 2026. Sabemos cómo se explica una retro, un desmonte o una zanja a quien no es del gremio.',
      },
      {
        t: 'Formularios que hablan en milímetros',
        d: 'Largo, fondo, grueso, huecos y lado visto: el presupuesto pide lo que pregunta tu taller y nada más. Si falta un dato avisa en el momento, y no recibes un «cuánto vale una encimera».',
      },
      {
        t: 'Web ligera para la obra',
        d: 'Tus clientes miran el móvil con polvo en los dedos. Botones amplios, letra que se lee al sol y páginas que abren con poca señal; probamos cada pantalla en teléfonos corrientes.',
      },
      {
        t: 'Sin contrato que te retenga',
        d: 'Un taller necesita libertad para cambiar de idea. No hay permanencia, te damos las claves del dominio y la copia del código, y el mantenimiento sigue mientras te resulte útil.',
      },
    ],
    desarrollo: [
      'Para desarrollar la página web de un taller de Fines nos hace falta ver una pieza de principio a fin. Basta con que alguien grabe el corte, el pulido y la colocación con el teléfono; de ahí salen las fotos, el orden de la página y hasta el vocabulario. Luego proponemos estructura y diseño, que corriges tú y, si quieres, también el oficial que mejor conoce la máquina.',
      'Programamos el presupuesto como una conversación por pasos: qué pieza, qué piedra, qué medidas, dónde se monta. Las imágenes que adjunta el cliente se reducen solas y llegan al correo junto a los datos, sin plataformas raras. En obra y maquinaria añadimos un mapa de cobertura y fichas por servicio. Entre dos y cuatro semanas suele estar hecha cuando nos pasas todo a la vez.',
    ],
    plataformas: [
      {
        nombre: 'App web a medida',
        caso: 'Tiene sentido si el taller quiere un configurador que calcule despiece, cantos y huecos y genere la orden de corte. Para enseñar trabajos y recoger llamadas es pasarse de frenada.',
      },
      {
        nombre: 'WordPress',
        caso: 'Bien para una constructora que va subiendo obras y noticias desde la oficina. En la web de un mecánico que no piensa entrar al panel, acabaría desactualizado y con avisos pendientes.',
      },
      {
        nombre: 'Astro',
        caso: 'Nuestra preferencia para excavaciones y talleres con información estable: abre al instante en mitad del campo y no hay panel expuesto que atacar. Publicar cada día sin ayuda no es lo suyo.',
      },
      {
        nombre: 'WooCommerce',
        caso: 'Útil si vendes piezas cerradas, como platos de ducha, alféizares o huellas de escalera con medidas fijas. La encimera sigue necesitando plantilla, y eso no se mete en un carrito.',
      },
    ],
    tienda: {
      parrafos: [
        'En un taller también hay piezas que se repiten: alféizares, platos de ducha, bancos, maceteros, tableros de mesa. Con ellas se puede abrir una tienda online para particulares y pequeños reformistas, fabricando por tandas en los huecos de producción. El comprador escoge ancho y canto dentro de unas opciones fijas, y el taller recibe una orden clara.',
        'El transporte manda en el diseño: peso por bulto, seguro, entrega a pie de calle y quién descarga. Lo explicamos antes de pagar para evitar disgustos. Si vendes recambios o consumibles desde Fines, el catálogo se organiza por máquina y modelo, con recogida en el taller para los clientes de Olula y Macael que no pueden esperar al mensajero.',
      ],
      productos: ['Alféizares', 'Plato de ducha', 'Maceteros', 'Tablero mesa'],
      destinos: ['Granada', 'Cartagena', 'Alicante'],
    },
    seo: {
      parrafos: [
        'Lo que vende un taller de Fines se busca lejos de Fines. Una familia de Granada escribe «encimera de mármol a medida»; un constructor de Murcia, «taller de mármol para obra». Para aparecer ahí hacen falta páginas por pieza y por estancia, con dudas reales contestadas: manchas, cantos, cuidados, cómo se mide. Ese es el posicionamiento web que trabajamos, despacio y con textos propios.',
        'En movimiento de tierras el mapa es provincial y la búsqueda combina servicio y municipio. Redactamos una página de zonas honesta, con los pueblos a los que sí desplazas maquinaria, y ponemos descripción a las fotos, porque hay quien llega desde el buscador de imágenes. También completamos tu ficha de Google con los servicios exactos, uno por uno: desbroce, zanjas, derribos, alquiler con conductor.',
      ],
      busquedas: [
        'encimera mármol a medida almería',
        'taller de mármol en fines',
        'excavaciones valle almanzora',
        'plato de ducha de mármol',
        'alquiler retro con conductor',
        'reparar cortadora de piedra',
      ],
    },
    cerca: [
      'Estamos en Vera y Fines queda a unos 37 km en línea recta, así que ir a ver una nave entra en lo normal. También puedes venir tú o resolverlo por videollamada al acabar la jornada, que es cuando un taller suele tener un rato. Si comparas una agencia cercana con otra de fuera, pregunta quién va a mirar tus piezas antes de diseñar.',
      'Rediseñar tiene sentido cuando los trabajos que enseñas son de hace diez años y ya no representan lo que haces. Reaprovechamos lo que sirva, cambiamos la galería y reescribimos servicios. El mantenimiento de la web queda acordado en la propuesta, por escrito: quién sube las obras nuevas, cada cuánto se revisa y cómo nos avisas si algo falla.',
    ],
    preguntas: [
      {
        q: '¿Qué fotos necesito para hacer la página web de mi taller?',
        a: 'Unas veinte buenas valen más que doscientas de relleno. Algunas del proceso, la mayoría de piezas montadas, dos o tres de la nave y una de quien atiende. Hazlas en horizontal, con luz de día y la pieza limpia. Nosotros seleccionamos, recortamos y te decimos cuáles conviene repetir.',
      },
      {
        q: '¿Un diseñador web puede preparar un configurador de encimeras?',
        a: 'Puede, siempre que las reglas estén claras: piedras disponibles, gruesos, cantos, huecos y dificultad de montaje. Las convertimos en pasos que el cliente completa y en un resumen que revisas antes de enviar tu oferta. Recomendamos empezar por la encimera recta y ampliar cuando veas que se usa.',
      },
      {
        q: '¿Sirve una página web para autónomos con una sola máquina?',
        a: 'Sí, si aclara qué máquina es, qué accesorios lleva y hasta dónde te desplazas. El que busca una mini para abrir una zanja en La Cuesta del Pino quiere saber si cabes por el camino y qué días tienes libres. Dos páginas y un formulario con ubicación cubren ese caso.',
      },
      {
        q: '¿Podéis rediseñar una web que hizo otra empresa?',
        a: 'Claro. Pedimos acceso al dominio, al alojamiento y al gestor, guardamos una copia y valoramos qué se aprovecha. Si el anterior proveedor no facilita las claves, te orientamos para reclamar la titularidad del dominio. Con todo sobre la mesa eliges entre renovar lo existente y levantar una web nueva; si lo único viejo es la galería de trabajos, se cambia eso y basta.',
      },
      {
        q: '¿Cómo es el desarrollo web con un taller que no puede parar para reuniones?',
        a: 'Se adapta a tu ritmo. Una visita al principio, mensajes de voz con dudas concretas y dos revisiones de pantalla que puedes ver desde el móvil en el almuerzo. Cuando nos escribes, tienes contestación antes de cuatro horas laborables, y tratas todo el tiempo con la misma persona.',
      },
    ],
  },

  arboleas: {
    subtitulo:
      'Diseño de páginas web en inglés y español para oficios, clínicas veterinarias y productores de cítricos.',
    description:
      'Páginas web en inglés y español para piscinas, gestorías, veterinarios y fincas de cítricos. Diseño web en Arboleas con textos escritos para residentes.',
    profesional: [
      'Un negocio de Arboleas puede tener media agenda en inglés y la otra media en español, a veces en la misma mañana. Un diseño web profesional lo asume desde el primer boceto: dos recorridos completos, cada uno con su tono, sus fotos y sus dudas habituales. Al vecino de toda la vida le basta saber que sigues en el mismo sitio; la pareja recién instalada en Limaria quiere entender el trámite entero.',
      'Buena parte de la población vive fuera del casco, en Los Carrascos, El Prado, La Perla o Los Higuerales. Eso da trabajo a los autónomos que van a domicilio: jardineros, piscineros, electricistas, peluqueras, cuidadores de casas vacías. La página web que les diseñamos enseña la cara de quien va a entrar en la vivienda, explica cómo se acuerda la visita y permite escribir por WhatsApp en la lengua que prefiera cada uno.',
    ],
    estructuras: [
      {
        negocio: 'Piscinas y jardines a domicilio',
        icono: 'casa',
        paginas: ['Pool care', 'Gardens', 'Areas we cover', 'Key holding', 'Contact'],
        clave:
          'El dueño que pasa meses en Inglaterra contrata confianza a distancia. La página debe contar qué se revisa en cada visita, cómo se le informa y quién guarda las llaves.',
      },
      {
        negocio: 'Clínica veterinaria bilingüe',
        icono: 'salud',
        paginas: ['Consultas', 'Urgencias', 'Pet travel', 'Equipo', 'Book a visit'],
        clave:
          'Viajar con mascotas es una duda lógica entre residentes. Una página clara sobre documentación y plazos, revisada por el veterinario, atrae mejor que cualquier oferta y descarga mucho el teléfono.',
      },
      {
        negocio: 'Finca de naranjas y limones',
        icono: 'hoja',
        paginas: ['La finca', 'Variedades', 'Temporada', 'Cajas', 'Visítanos'],
        clave:
          'La fruta manda en el calendario. La tienda se abre y se cierra por variedad, y entre campañas la web recoge correos para avisar cuando empieza la siguiente recolección.',
      },
    ],
    diferencia: [
      {
        t: 'Primero en inglés, si toca',
        d: 'Cuando la mayor parte de tus clientes es británica, la web se piensa en inglés y se adapta al español después. Ese orden cambia textos, menús, unidades y hasta las fotos que elegimos.',
      },
      {
        t: 'Respetamos cómo contrata un residente',
        d: 'Hay quien quiere la oferta detallada por correo antes de que pises su casa. Montamos formularios y respuestas automáticas que explican pasos, horarios y condiciones sin que traduzcas nada a mano.',
      },
      {
        t: 'Textos legales en ambos idiomas',
        d: 'Aviso legal, privacidad y condiciones no pueden quedarse solo en castellano si el cliente acepta en inglés. Los preparamos en las dos versiones y te recomendamos revisarlos con tu asesor.',
      },
      {
        t: 'Una persona al otro lado',
        d: 'Te atiende siempre quien diseña tu web, así que no hay que volver a explicar dónde queda El Germán. Lo normal es tener noticias nuestras en menos de cuatro horas dentro del horario laboral.',
      },
    ],
    desarrollo: [
      'Al crear una página web en Arboleas lo más laborioso son las palabras. «Gestoría» no tiene traducción exacta, una «reforma» abarca media docena de términos ingleses y un «cortijo» despierta expectativas distintas. Redactamos cada versión desde la conversación contigo, con un glosario común, y dejamos que la lea alguien nativo de tu confianza. El diseño lo apruebas entonces, con los textos definitivos en pantalla, y solo después se programa.',
      'En la parte técnica, cada idioma tiene dirección propia y un selector visible; nada de detectar el país y decidir por el visitante, porque aquí un móvil con línea española puede estar en manos de alguien de Leeds. Programamos calendarios de visita, fichas de propiedad o cajas de fruta según el caso. Con fotos, textos base y tarifas a mano, la horquilla va de dos semanas a cuatro.',
    ],
    plataformas: [
      {
        nombre: 'WordPress',
        caso: 'Recomendable para gestorías y asociaciones de residentes que publican avisos en dos lenguas y quieren independencia. Un jardinero que nunca abrirá el panel estará mejor servido con algo más simple.',
      },
      {
        nombre: 'React y Next.js',
        caso: 'Lo reservamos para inmobiliarias con buscador, mapa y decenas de casas que entran y salen. Si gestionas cuatro viviendas, unas fichas bien fotografiadas hacen el mismo papel con menos piezas.',
      },
      {
        nombre: 'Shopify',
        caso: 'Práctica para una finca que vende cajas de cítricos por temporada, con pagos y etiquetas de envío resueltos. No compensa a quien reparte naranjas solo entre los vecinos del valle.',
      },
      {
        nombre: 'Astro',
        caso: 'Perfecto para piscineros, fontaneros o cuidadores de casas: dos idiomas, carga veloz y muy poco que se pueda estropear. Cuando hay que cobrar, reservar o identificar usuarios, conviene mirar otra base.',
      },
    ],
    tienda: {
      parrafos: [
        'El olor a azahar no se puede mandar por mensajero; la fruta, sí. Para las fincas de naranja y limón de Arboleas, una tienda online bien montada vende cajas por kilos, marca la fecha de corte y organiza las salidas para que nada pase el fin de semana en un almacén. Al acabar una variedad, la ficha no desaparece: apunta al interesado para la próxima.',
        'Los comercios tienen otro público a mano, los residentes acostumbrados a comprar por internet. Productos de jardín, comida para mascotas o menaje pueden pedirse en inglés y llevarse a domicilio en el propio municipio, con una tabla de zonas de reparto y un cobro que acepte tarjetas extranjeras.',
      ],
      productos: ['Naranjas', 'Limones', 'Mermelada', 'Riego y jardín'],
      destinos: ['Madrid', 'Zaragoza', 'Sevilla'],
    },
    seo: {
      parrafos: [
        'Escribir bien en inglés no basta si se usan palabras que nadie de aquí teclea. Un residente busca «pool man», «gestor», así, en español, o «vet near me», y mezcla Arboleas con Albox o Almanzora. Para el posicionamiento web recogemos esas expresiones preguntando a tus propios clientes y construimos páginas que contestan a cada una, enlazadas siempre con su equivalente en castellano.',
        'La ficha de Google también se trabaja en los dos idiomas: servicios, descripción y respuestas a opiniones. Como hay tantos núcleos pequeños, revisamos que el punto del mapa esté donde debe y que las indicaciones sirvan viniendo de Zurgena o de Albox. Luego seguimos la evolución de las consultas y ampliamos las páginas que la gente usa, desde trámites de residencia hasta poda de palmeras.',
      ],
      busquedas: [
        'pool maintenance arboleas',
        'english speaking vet almanzora',
        'estate agents in arboleas',
        'gestor arboleas residencia',
        'comprar naranjas del almanzora',
        'fontanero en arboleas',
      ],
    },
    cerca: [
      'A Arboleas la separan 22 km en línea recta de Vera, donde está nuestra única oficina. Puedes venir, podemos ir a tu local o hablamos por videollamada, y si quieres que un socio escuche la explicación, buscamos la hora en que estéis los dos. Preferir una agencia de diseño web próxima tiene lógica cuando el negocio depende de entender a dos comunidades a la vez.',
      'Rediseñamos webs que nacieron en un solo idioma y a las que luego se pegó una traducción automática. Se reconocen por los menús mezclados y por los formularios que agradecen en español a quien escribió en inglés. Las rehacemos conservando lo que ya se visita, y el mantenimiento vigila que ninguna de las versiones se quede atrás cuando cambias un horario o un servicio.',
    ],
    preguntas: [
      {
        q: '¿Quién redacta los textos en inglés de la página web?',
        a: 'Los escribimos nosotros a partir de tu explicación y los revisas tú, o alguien nativo de tu entorno, antes de publicar. Si ya tienes un traductor habitual, trabajamos con él. Lo importante es fijar un glosario desde el inicio, para que un mismo servicio no aparezca con tres nombres distintos.',
      },
      {
        q: '¿Hacéis páginas web para autónomos británicos que trabajan en Arboleas?',
        a: 'Sí, siempre que tengan su actividad dada de alta, porque la web debe identificar al titular. Les ayudamos con los textos en español, que suelen ser la parte incómoda para ellos, y con los datos legales que exige una web de empresa en España. El resto es igual: servicios, zona, fotos propias y contacto.',
      },
      {
        q: '¿Se puede desarrollar una web con reservas de visitas para varias casas?',
        a: 'Se puede, y conviene concretar antes quién confirma: la propietaria, la agencia o el propio sistema. Programamos un calendario por vivienda, con duración de visita y tiempo de trayecto entre núcleos, para que nadie tenga que estar en Limaria y en El Prado a la misma hora.',
      },
      {
        q: '¿Una empresa de diseño web puede ayudarme con WhatsApp y Google Maps?',
        a: 'Entra en el trabajo normal. Dejamos el botón de WhatsApp con un mensaje inicial según el idioma, configuramos la ficha de Google contigo como propietario y enlazamos ambas cosas con la web. Te enseñamos a contestar opiniones y a cambiar festivos, dos tareas que se olvidan con facilidad.',
      },
      {
        q: '¿Cuándo toca rediseñar una web bilingüe?',
        a: 'Cuando las dos mitades cuentan negocios distintos. Si en inglés sigues anunciando algo que en español ya retiraste, o si faltan servicios en una versión, hay que ordenar. Empezamos comparando página por página, decidimos qué se queda y solo después tocamos colores, tipografía y fotos.',
      },
    ],
  },

  zurgena: {
    subtitulo:
      'Diseño y creación de páginas web para albañiles, bares, alquileres y pequeños negocios con vecinos de varios países.',
    description:
      'Diseño web en Zurgena y La Alfoquía: páginas web en español, inglés o alemán para reformas, bares, alquileres rurales, agricultores y autónomos.',
    profesional: [
      'Quien no conoce Zurgena se equivoca de sitio, porque el núcleo con más vecinos es La Alfoquía y el pueblo que da nombre al municipio es bastante menor. Un diseño web profesional arranca por ahí: en cuál de los dos estás, cómo se llega y qué atiendes en El Cucador, Los Llanos o El Palacés. Parece un detalle, y decide si el cliente aparece o da media vuelta.',
      'En un municipio de unos tres mil habitantes abundan los negocios de una o dos personas: quien levanta muros, quien lleva el bar, quien cuida huertos ajenos. Una página web profesional para autónomos de este tamaño se apoya en la persona. Su nombre, su oficio, tres trabajos explicados y la forma de hablar con ella en español, en inglés o, cuando la clientela lo pide, en alemán.',
    ],
    estructuras: [
      {
        negocio: 'Albañilería y arreglo de cortijos',
        icono: 'casa',
        paginas: ['Cubiertas', 'Muros', 'Humedades', 'Trabajos', 'Pedir visita'],
        clave:
          'Comprar un cortijo viejo asusta. La web gana si explica cómo se hace el diagnóstico, qué se decide antes de empezar y qué fotos debe mandar un propietario que todavía vive fuera.',
      },
      {
        negocio: 'Bar con terraza en La Alfoquía',
        icono: 'restaurante',
        paginas: ['Carta', 'Menu in English', 'Terraza', 'Encargos', 'Encuéntranos'],
        clave:
          'Una carta escrita en la web, con alérgenos e idiomas, se corrige en un minuto; la foto de la pizarra caduca cada día. El horario de cocina va pegado al mapa.',
      },
      {
        negocio: 'Alquiler de larga temporada',
        icono: 'calendario',
        paginas: ['La vivienda', 'Suministros', 'Disponibilidad', 'El pueblo', 'Solicitud'],
        clave:
          'El inquilino jubilado pregunta por calefacción, médico y conexión a internet antes que por la piscina. Responder a eso en la ficha filtra solicitudes y evita viajes de prueba.',
      },
    ],
    diferencia: [
      {
        t: 'Dos núcleos bien explicados',
        d: 'Ponemos en el mapa si atiendes en Zurgena o en La Alfoquía, y lo repetimos igual en la ficha, el pie y la firma del correo. Una dirección contradictoria confunde a personas y buscadores.',
      },
      {
        t: 'Tamaño ajustado al negocio',
        d: 'Un albañil con un ayudante no necesita veinte páginas. Empezamos con lo imprescindible y dejamos la estructura lista para crecer el día que entre un socio o abras otra línea.',
      },
      {
        t: 'Alemán solo si tiene sentido',
        d: 'Añadir idiomas obliga a mantenerlos. Miramos de dónde llegan tus llamadas y quién podría contestar un correo en alemán; si nadie, mejor dos lenguas cuidadas que una tercera abandonada.',
      },
      {
        t: 'Contenido y claves para ti',
        d: 'Al terminar te entregamos accesos, archivos y textos, con un documento que explica qué es cada cosa. Como no firmas permanencia, seguir con nosotros depende de cómo trabajemos.',
      },
    ],
    desarrollo: [
      'Hacer una página web en Zurgena no requiere grandes reuniones. En la primera apuntamos qué preguntan por teléfono; en la segunda ves un diseño con tu rótulo, tus fotos y tus frases; en la tercera repasamos la versión que funciona. Entre medias trabajamos nosotros y te molestamos lo justo, con dudas sueltas por mensaje que puedes contestar desde el tajo o detrás de la barra.',
      'Las páginas se programan para que pesen poco, porque en Los Carasoles o en una finca de la vega la conexión puede ir justa. Pedimos imágenes del antes y del después, permiso si aparece una vivienda ajena, horarios según temporada y los datos legales de tu actividad. Con esos papeles reunidos, el desarrollo web ocupa de dos a cuatro semanas, con algo de margen si hay un tercer idioma por traducir.',
    ],
    plataformas: [
      {
        nombre: 'WordPress',
        caso: 'Va bien a una inmobiliaria pequeña o a una asociación que cambia textos en varias lenguas sin depender de nadie. Para el albañil que solo quiere recibir fotos y llamadas es excesivo.',
      },
      {
        nombre: 'Astro',
        caso: 'Nuestra base para bares y oficios con información fija: se abre rápido en el móvil de quien ya viene de camino. Si quieres editar la carta a diario, le añadimos un gestor o cambiamos de herramienta.',
      },
      {
        nombre: 'WooCommerce',
        caso: 'Puede servir a un agricultor que vende aceite, fruta o verdura por encargo y conoce a sus compradores. Un comercio con almacén grande y ventas diarias pide algo más robusto.',
      },
      {
        nombre: 'App web a medida',
        caso: 'La planteamos a quien gestiona limpieza y llaves de muchas casas, con turnos, avisos y partes firmados. Con tres o cuatro viviendas, una hoja compartida y la web bastan.',
      },
    ],
    tienda: {
      parrafos: [
        'Vender desde Zurgena por internet puede empezar con poco: una huerta que prepara cestas, un taller que hace muebles, alguien que elabora conservas. La tienda online se diseña a esa escala, con diez o quince productos, días fijos de preparación y un punto de entrega en La Alfoquía para quien prefiere ahorrarse el envío.',
        'Los residentes de otros países compran con naturalidad en la red, así que el proceso de pago debe existir también en su idioma, con los gastos visibles desde el principio. Si el producto es de temporada, como la naranja o el aceite, abrimos reservas anticipadas y ajustamos la cantidad a lo que de verdad vas a recoger.',
      ],
      productos: ['Cesta de huerta', 'Aceite', 'Conservas', 'Muebles'],
      destinos: ['Mojácar', 'Almería', 'Águilas'],
    },
    seo: {
      parrafos: [
        'Hay personas que buscan «Zurgena», otras «La Alfoquía» y alguna que escribe el nombre con una letra cambiada. Un buen posicionamiento web las recibe a todas con una misma página, bien titulada, que menciona ambos núcleos porque forman parte de la dirección y no para hacer bulto. Después llegan las búsquedas de servicio, que son las que traen encargos: tejados, humedades, poda, alquiler largo.',
        'Con Arboleas y Huércal-Overa tan cerca, también interesa explicar hasta dónde te mueves. Una página de zona de trabajo con nombres propios orienta al buscador y al cliente. Para el público inglés o alemán preparamos títulos y descripciones aparte, y vigilamos que cada idioma apunte al otro mediante las etiquetas que Google utiliza para distinguirlos. Sin ese enlace compiten entre sí.',
      ],
      busquedas: [
        'builder in zurgena',
        'bar la alfoquía menú del día',
        'long term rental zurgena',
        'arreglar tejado cortijo almería',
        'handwerker almanzora deutsch',
        'casa en venta zurgena',
      ],
    },
    cerca: [
      'Zurgena y Vera están a 18 km en línea recta, lo bastante cerca para verse sin organizar un viaje. Quedamos en tu obra, en tu bar o en nuestra oficina de Vera, y dejamos la videollamada para las revisiones cortas. Si buscabas un diseñador web de la zona con el que poder sentarte, ese es el planteamiento: poca gente y trato continuado.',
      'Una web de hace años con letra diminuta y un fijo que ya no suena hace más daño que no tener ninguna, sobre todo ante quien la mira desde otro país. Revisamos la tuya, te decimos qué conservaríamos y proponemos un rediseño o una simple puesta al día. El mantenimiento, para negocios de este tamaño, consiste en copias, seguridad y esos cambios pequeños que siempre se aplazan: vacaciones, carta nueva, otro número.',
    ],
    preguntas: [
      {
        q: '¿Puedo crear una página web si mi negocio no tiene local?',
        a: 'Por supuesto. Quien trabaja desde casa o con la furgoneta puede mostrar su zona de servicio en lugar de una dirección, tanto en la web como en la ficha de Google. Solo los textos legales necesitan un domicilio, y se coloca en su apartado sin convertirlo en reclamo.',
      },
      {
        q: '¿Qué hace un diseñador web que no pueda hacer yo con una plantilla?',
        a: 'Decidir. Una plantilla te da huecos y tú los rellenas; alguien con oficio pregunta qué trabajos quieres recibir, quita lo que estorba y escribe para el vecino y para el extranjero. Además se ocupa de velocidad, redirecciones, correo y textos legales, que es donde se suelen atascar quienes empiezan solos.',
      },
      {
        q: '¿Incluís el alemán en el diseño de una página web?',
        a: 'Podemos prepararla para que lo admita desde el principio: menús, direcciones y formularios. La traducción la hace un profesional o alguien nativo que tú elijas, y nosotros la maquetamos. Solo te recomendamos publicarla si después habrá quien conteste en ese idioma, aunque sea por escrito.',
      },
      {
        q: '¿Cuánto trabajo da mantener una web pequeña?',
        a: 'Para un bar de La Alfoquía o un oficio, menos del que parece. Un par de revisiones al año para horarios, fotos y servicios, y las tareas técnicas por nuestra cuenta si contratas mantenimiento. Avisamos cuando algo caduca, como el dominio, y los cambios con prisa se piden por correo o por teléfono.',
      },
      {
        q: '¿Qué es mejor, rediseñar mi web o encargar un desarrollo nuevo?',
        a: 'Primero hay que ver qué hay debajo. Con un dominio que lleva tiempo activo casi siempre conviene mantenerlo, aunque se cambie todo lo demás. Miramos qué páginas reciben visitas, si la dirección coincide con tu núcleo y quién tiene las claves. Con ese diagnóstico recibes una propuesta cerrada por escrito.',
      },
    ],
  },
};
