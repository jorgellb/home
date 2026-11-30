import type { PuebloProg } from './tipos';

export const PROG_2: Record<string, PuebloProg> = {
  'roquetas-de-mar': {
    zona: {
      subtitulo: 'Programación para negocios que cambian de ritmo entre la playa, el barrio y los invernaderos.',
      description:
        'Programador web en Roquetas de Mar para conectar reservas, tiendas, agendas y programas de gestión que ya usas. Desarrollo a medida y trato directo.',
      parrafos: [
        'Entre la Urbanización y Cortijada de Marín hay pocos kilómetros y dos formas opuestas de facturar. Cerca del paseo se cobra por noche, por mesa o por plaza, y casi todo entra en unos meses. Hacia el interior mandan la nave, el albarán y el cliente que vuelve cada campaña. Un programador web en Roquetas de Mar tiene que preguntar primero en cuál de las dos estás, porque los atascos informáticos no se parecen.',
        'Lo habitual es que ya exista una web, un programa de gestión y una persona que hace de puente entre ambos. Copia reservas, reescribe correos en alemán, pasa pedidos a Excel. Nosotros programamos ese puente: una API que sincroniza, un panel para recepción, un proceso nocturno que cuadra. Lo que funciona se queda, y lo demás se sustituye por partes, empezando por la tarea que más horas consume en pleno agosto.',
      ],
      desarrollo: [
        'El desarrollo web a medida en Roquetas de Mar suele arrancar por el calendario. Nadie quiere estrenar un motor de reservas la primera semana de julio, así que proponemos construir de octubre a abril, probar en Semana Santa con poco volumen y llegar al verano sin cambios pendientes. En los negocios agrícolas de El Solanillo ocurre al revés: el hueco para tocar programas aparece cuando termina la campaña.',
        'Trabajamos desde nuestra oficina de Vera, a unos 85 kilómetros, y por eso las reuniones son sobre todo por videollamada, con la pantalla compartida y tu programa delante. Suele bastar con ver cómo entra un pedido o cómo se asigna una habitación para entender dónde se atasca. Después recibes una propuesta cerrada por escrito, con lo que entra, lo que queda fuera y quién guarda cada contraseña.',
      ],
      encargos: [
        {
          t: 'Cupos de grupo en hotel',
          d: 'Separar las habitaciones que reserva un turoperador de las que vende la propia web, con fecha de liberación automática, para que recepción no tenga que revisar la rejilla cada mañana.',
        },
        {
          t: 'Alérgenos en la carta digital',
          d: 'Guardar los alérgenos por ingrediente y no por plato, de modo que al cambiar una salsa se corrija sola la carta en español, inglés, francés y alemán.',
        },
        {
          t: 'Stock de dos comercios',
          d: 'Unir el inventario de una tienda de barrio en El Parador con el local de temporada junto a la playa, que abre medio año y comparte almacén.',
        },
        {
          t: 'Partes de montaje de invernaderos',
          d: 'Pasar a un formulario de móvil lo que las cuadrillas apuntan en papel en Cortijada de Marín, con foto, metros colocados y firma del agricultor.',
        },
      ],
      codigo: [
        'const abierto = [5, 6, 7, 8, 9];',
        'const mes = hoy.getMonth() + 1;',
        'if (abierto.includes(mes)) {',
        '  publicarCupos(hotel, turoperador);',
        '}',
      ],
      flujo: ['Reserva', 'Cupo', 'Recepción', 'Factura'],
      preguntas: [
        {
          q: '¿Cuándo conviene encargar un desarrollo si mi negocio vive del verano?',
          a: 'En otoño, cuando ya recuerdas qué falló y aún queda margen para probar. Repasamos juntos la temporada, elegimos una sola tarea y dejamos el cambio hecho antes de primavera. Si te urge en plena ocupación, hacemos solo arreglos pequeños y reversibles, nunca una sustitución completa del sistema.',
        },
        {
          q: '¿Puede un programador freelance ocuparse de una web que hizo otra agencia?',
          a: 'Sí, siempre que tengas acceso al alojamiento o alguien pueda dártelo. Lo primero es sacar una copia, leer el código y contarte en qué estado está. A veces compensa continuar y otras rehacer una parte. El código y las claves quedan a tu nombre desde entonces.',
        },
        {
          q: '¿Programáis en varios idiomas para clientela británica, alemana o francesa?',
          a: 'Preparamos el programa para que cada idioma tenga sus textos, direcciones y correos, sin mezclar frases a medias. La traducción la revisa alguien que domine la lengua, de tu equipo o contratado. También dejamos previsto el formato de fechas y teléfonos, que suele dar más guerra que el propio texto.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Un plugin propio que convierte cada compra de tu tienda en una entrega con día y ruta.',
        description:
          'Programador WordPress en Roquetas de Mar: plugins propios, WooCommerce y entregas por zona para tiendas que ya venden y copian pedidos a mano.',
        negocio: 'Tienda de muebles y colchones',
        encargo:
          'Vendemos muebles y colchones desde El Parador a gente que amuebla pisos de playa, y cada mañana paso los pedidos de WooCommerce a una hoja para organizar la furgoneta.',
        solucion: [
          'Guardaríamos en cada pedido la zona de reparto según el código postal, distinguiendo Aguadulce, Las Marinas y la Urbanización, además de planta, ascensor y llaves en portería.',
          'El comprador elegiría solo entre los días con furgoneta en su zona, y el plugin cerraría la fecha al llenarse el hueco de carga previsto.',
          'Por la tarde se generaría la hoja de ruta ordenada y un borrador de albarán en Holded, que el encargado revisa antes de imprimir.',
        ],
        desarrollo:
          'Cuando alguien busca un programador WordPress en Roquetas de Mar, muchas veces le han ofrecido empezar de cero. En esta tienda no haría falta: el catálogo, las fotos y los clientes ya están en WooCommerce. El desarrollo a medida se limita a un plugin pequeño, separado de la plantilla, que añade zona, hueco y estado de entrega. Al ir aparte, sobrevive a las actualizaciones y puede leerlo otro desarrollador si un día cambias de proveedor.',
        noConviene:
          'Con tres repartos por semana basta un calendario compartido. Tampoco compensa si vas a cambiar de tienda online este año: mejor elegir antes la plataforma y programar las entregas después.',
        codigo: [
          '$zona = zona_por_cp($cp_envio);',
          '$hueco = hueco_libre($zona, $fecha);',
          'if (! $hueco) {',
          "  wc_add_notice('Elige otro día');",
          '}',
        ],
        flujo: ['Pedido web', 'Zona y planta', 'Ruta del día', 'Albarán'],
        preguntas: [
          {
            q: '¿El plugin de entregas seguirá funcionando si actualizo WooCommerce?',
            a: 'Esa es la razón de no tocar la plantilla ni el núcleo. Usamos los puntos de enganche que publica WooCommerce y probamos cada versión nueva sobre una copia de la tienda. Si un cambio afecta a las fechas de entrega, se ve allí y no en el carrito de un cliente.',
          },
          {
            q: '¿Cómo trato el pedido de un propietario que no estará en el piso?',
            a: 'Se añade al pago un campo para indicar quién abre: portería, un familiar o la empresa que guarda las llaves. El dato viaja a la hoja de ruta y al aviso que recibe el repartidor. Si falta, el pedido queda marcado y alguien llama antes de cargar el sofá.',
          },
        ],
      },
      react: {
        subtitulo: 'Una pantalla para gobernanta, recepción y mantenimiento que deja de depender del folio impreso a primera hora.',
        description:
          'Desarrollo React en Roquetas de Mar para hoteles y empresas con turnos: paneles que leen tu programa actual y muestran cada habitación al momento.',
        negocio: 'Hotel de la Urbanización',
        encargo:
          'Mi gobernanta imprime el listado de habitaciones a las ocho y a las nueve ya no vale, porque en recepción cambiamos salidas, llegan familias antes y nadie avisa a planta.',
        solucion: [
          'Leeríamos del programa del hotel las entradas, salidas y prórrogas, sin sustituirlo, y las pintaríamos por planta en una cuadrícula que cabe en una tableta.',
          'Cada camarera marcaría sucia, en curso o lista con un toque, y el aviso de grifo roto llegaría a mantenimiento con la foto correspondiente.',
          'Recepción vería qué habitaciones puede entregar ya, y la gobernanta repartiría de nuevo la carga arrastrando nombres cuando falta alguien en el turno.',
        ],
        desarrollo:
          'React tiene sentido cuando la pantalla cambia muchas veces por minuto y la miran varias personas a la vez. Una mañana de julio en un hotel es exactamente eso. El desarrollo React en Roquetas de Mar que plantearíamos no toca reservas ni facturación: consulta el programa existente, añade el estado de limpieza y funciona en tabletas modestas. Un ensayo con una sola planta en temporada baja permite corregir colores, tamaños y permisos antes de extenderlo al edificio.',
        noConviene:
          'En un hostal de doce habitaciones, una pizarra y un grupo de mensajes resuelven lo mismo. Tampoco sirve si el programa del hotel no permite consultar sus datos de ninguna manera.',
        codigo: [
          'const [piso, setPiso] = useState(2)',
          'const todas = useHabitaciones(piso)',
          'const listas = todas.filter(estaLista)',
          'useAvisoRecepcion(listas)',
          'return Rejilla({ todas, setPiso })',
        ],
        flujo: ['Salida', 'Limpieza', 'Revisión', 'Llave lista'],
        preguntas: [
          {
            q: '¿Un desarrollador React puede conectarse al programa de mi hotel?',
            a: 'Depende de lo que ofrezca el fabricante: algunos publican una API, otros exportan un fichero cada pocos minutos y otros no dejan nada. Lo comprobamos antes de proponer el panel. Si solo hay exportación, la pantalla se refresca con ella y lo decimos en la propuesta.',
          },
          {
            q: '¿Qué pasa si se corta el wifi en los pasillos?',
            a: 'El panel guarda en la tableta las marcas hechas y las envía cuando vuelve la conexión, en orden y con la hora real. Mientras tanto aparece un aviso visible. Conviene medir antes la cobertura de cada planta, porque en algunos rincones junto al ascensor no llega.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Reservas de portales, correos de agencias y agenda de conductores sincronizados por un servicio propio.',
        description:
          'Programador Node.js en Roquetas de Mar: integra reservas, correos y avisos de tus conductores con APIs, colas y tareas que evitan copiar a mano.',
        negocio: 'Traslados y minibuses al aeropuerto',
        encargo:
          'Nos entran traslados por la web, por dos portales y por correos de agencias, y mi hermana los pasa a mano al calendario de los conductores hasta de madrugada.',
        solucion: [
          'Un servicio recogería cada reserva por webhook, API o lectura del buzón, y la convertiría al mismo formato: vuelo, hora, hotel, plazas y sillita.',
          'La cola descartaría duplicados por localizador y dejaría en espera lo dudoso, por ejemplo un vuelo sin número o un hotel con dos entradas.',
          'Al confirmarse, el viaje saltaría al calendario del conductor y al WhatsApp del pasajero, y cualquier cambio posterior actualizaría ambos sin crear otro.',
        ],
        desarrollo:
          'Detrás de un traslado entre el aeropuerto de Almería y un apartamento de Aguadulce hay más programación de la que parece. Un vuelo se retrasa, la agencia modifica las plazas, el cliente escribe en francés. Con Node.js se puede escuchar todo eso a la vez, porque cada aviso es un evento pequeño. El desarrollo Node.js en Roquetas de Mar consistiría en un servicio alojado en tu propia cuenta, con registro de cada mensaje para saber qué llegó y cuándo.',
        noConviene:
          'Si todas las reservas vienen de un solo portal, probablemente su aplicación ya avisa a los conductores. Programar una integración propia se justifica con tres canales o más y cambios frecuentes.',
        codigo: [
          'async function recibir(correo) {',
          '  const viaje = leerReserva(correo)',
          '  if (await existe(viaje.id)) return',
          '  await calendario.crear(viaje)',
          '}',
        ],
        flujo: ['Reserva', 'Cola', 'Calendario', 'Conductor'],
        preguntas: [
          {
            q: '¿Se pueden leer automáticamente los correos que mandan las agencias?',
            a: 'Sí, cuando cada agencia usa un formato estable. Se crea un lector por remitente y, si un correo no encaja, pasa a una bandeja para revisarlo en vez de inventar datos. Con documentos adjuntos muy distintos entre sí conviene pedir primero un fichero ordenado.',
          },
          {
            q: '¿Qué ocurre si el servicio se detiene una noche de mucho tráfico?',
            a: 'Las reservas esperan en la cola y se procesan al arrancar, sin perder el orden. Además se programa un aviso a tu móvil si pasan varios minutos sin actividad a horas en que debería haberla. Quien haya programado la integración revisa el registro y explica la causa.',
          },
        ],
      },
      astro: {
        subtitulo: 'Pasar una web recargada a páginas estáticas ligeras sin perder direcciones ni cursos ya posicionados.',
        description:
          'Programador Astro en Roquetas de Mar: pasamos webs lentas a un sitio estático rápido y conservamos URLs, idiomas, formularios y textos que ya atraen.',
        negocio: 'Escuela náutica en Aguadulce',
        encargo:
          'La web de la escuela la hicimos con un maquetador y tarda una eternidad en el móvil; la gente la abre en el pantalán del puerto y se va.',
        solucion: [
          'Haríamos inventario de todas las direcciones que reciben visitas, desde la titulación de patrón hasta la noticia antigua, y decidiríamos cuáles siguen igual.',
          'Cada curso pasaría a ser un archivo con fechas, requisitos y temario, y Astro generaría la ficha en español, inglés y alemán.',
          'Publicaríamos en paralelo, compararíamos velocidad y enlaces, y al cambiar el dominio quedarían redirigidas las pocas direcciones que hubiera que mover.',
        ],
        desarrollo:
          'Un temario de patrón de recreo cambia poco: se actualiza cuando salen fechas de examen y descansa el resto del trimestre. Servir eso con una base de datos y veinte extensiones es gastar batería ajena. El desarrollo Astro en Roquetas de Mar encaja con escuelas, guías y negocios de costa cuyo contenido se lee mucho más de lo que se edita. El formulario de matrícula sigue funcionando y el pago puede quedarse en la pasarela actual.',
        noConviene:
          'Si el alumnado entra cada día a hacer tests, ver notas o reservar prácticas, hace falta una aplicación con usuarios. Astro serviría para la parte abierta, nunca para ese campus.',
        codigo: [
          '---',
          "import cursos from '../cursos.json'",
          'const { idioma } = Astro.params',
          'const lista = cursos[idioma]',
          '---',
        ],
        flujo: ['Web antigua', 'Inventario', 'Astro', 'Redirecciones'],
        preguntas: [
          {
            q: '¿Quién actualizaría las fechas de los cursos si la web es estática?',
            a: 'La misma persona de secretaría que lo hace ahora. Puede editar una hoja compartida o un panel sencillo y, al guardar, el sitio se vuelve a generar en poco rato. No necesita saber programación, y si escribe una fecha imposible el proceso se detiene y avisa.',
          },
          {
            q: '¿Perderé las posiciones conseguidas por páginas antiguas al migrar?',
            a: 'Nadie serio puede garantizar posiciones, pero sí reducir riesgos. Conservamos direcciones, títulos y textos que ya atraen visitas, y redirigimos con código 301 lo que cambie. Después vigilamos Search Console varias semanas por si aparece algún enlace roto que el inventario no contemplaba.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Servicios visibles en Google y una zona privada donde cada propietario consulta su comunidad desde lejos.',
        description:
          'Desarrollo Next.js en Roquetas de Mar: web pública que posiciona y área privada con usuarios para administradores de fincas y empresas de gestión.',
        negocio: 'Administración de fincas',
        encargo:
          'Llevamos comunidades con dueños que viven en Alemania o en Madrid, y cada semana reenviamos las mismas actas, recibos y presupuestos por correo, uno por uno.',
        solucion: [
          'La parte abierta explicaría cada servicio por tipo de edificio, con páginas rápidas que un presidente de comunidad encuentre al comparar administradores.',
          'Cada propietario entraría con su correo y vería solo su finca: actas, derramas, recibos e incidencias, con los documentos en su idioma cuando existan.',
          'Los archivos seguirían saliendo de tu programa de fincas; una tarea nocturna los subiría ordenados por comunidad y avisaría de los que no cuadran.',
        ],
        desarrollo:
          'Dos públicos distintos miran la web de un administrador: el vecino que busca quién lleve su edificio de Campillo del Moro y el dueño que ya paga y quiere un recibo. Next.js permite atender a ambos en un mismo proyecto, con unas páginas abiertas a Google y otras cerradas con contraseña. El desarrollo a medida en Roquetas de Mar empezaría por los documentos más pedidos, dejando votaciones y mensajería para otra fase si de verdad se usan.',
        noConviene:
          'Con cuatro comunidades de vecinos residentes basta una carpeta compartida por edificio. Montar usuarios, permisos y recuperación de claves exige un mantenimiento que ese volumen no justifica todavía.',
        codigo: [
          'export const config = {',
          "  matcher: ['/propietarios/:ruta*'],",
          '}',
          'const dueno = await leerSesion(cookie)',
          "if (! dueno) redirect('/entrar')",
        ],
        flujo: ['Programa', 'Carga nocturna', 'Área privada', 'Propietario'],
        preguntas: [
          {
            q: '¿Cómo se evita que un vecino vea los recibos de otro?',
            a: 'El permiso se comprueba en el servidor en cada descarga, no en el botón. Aunque alguien copie el enlace de un recibo, el sistema mira quién ha entrado y a qué comunidad pertenece. Quedan registrados los accesos, y al vender el piso se retira la cuenta antigua.',
          },
          {
            q: '¿Hace falta cambiar el programa de gestión de fincas que ya usamos?',
            a: 'En principio no. Basta con que exporte los documentos con algún identificador de comunidad y propietario, aunque sea en el nombre del archivo. Si la exportación es manual, la automatizamos hasta donde permita el programa y dejamos claro qué paso seguirá haciendo una persona.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Un formulario de arroces por encargo que sabe cuántas paellas caben en cada turno de cocina.',
        description:
          'Programador JavaScript en Roquetas de Mar: añade a tu web un encargo de mesa, una calculadora o un filtro sin cambiar de plataforma ni de diseño.',
        negocio: 'Chiringuito junto a Playa Serena',
        encargo:
          'Quiero que encarguen el arroz desde nuestra página con la hora y los comensales, porque por teléfono apuntamos en servilletas y hay domingos que prometemos demasiadas paellas.',
        solucion: [
          'Dibujaríamos un bloque que se pega en la web existente y pregunta día, turno, comensales y tipo de arroz, con teléfono y alergias al final.',
          'Una tabla editable diría cuántos fuegos hay por turno; el programa sumaría tamaños de paella y ocultaría las horas que ya no dan.',
          'El encargo llegaría a cocina impreso o por correo, y al cliente una confirmación en su idioma con el plazo para anular.',
        ],
        desarrollo:
          'Cocina y sala cuentan en unidades diferentes: una piensa en fuegos ocupados y la otra en mesas. Por eso fallan las reservas genéricas cuando hay arroz. Una pieza suelta de JavaScript resuelve solo ese cálculo dentro de la web que ya tienes, sin mover la carta ni el dominio. Un programador JavaScript en Roquetas de Mar que piense en hostelería añadiría además un botón de cierre para los días de viento fuerte en que la terraza no abre.',
        noConviene:
          'Si lo que necesitas es gestionar toda la sala, con camareros, listas de espera y fianzas, contrata un sistema de reservas completo. Esta pieza solo sabe de arroces y turnos.',
        codigo: [
          'const fuegos = { 14: 6, 15: 4 };',
          'const uso = paellas.filter(deTurno);',
          'const libre = fuegos[h] - uso.length;',
          'boton.disabled = libre === 0;',
          'aviso.textContent = texto(libre);',
        ],
        flujo: ['Comensales', 'Turno', 'Fuegos libres', 'Cocina'],
        preguntas: [
          {
            q: '¿Funciona dentro de una web hecha con Wix o con un tema de WordPress?',
            a: 'Si la plataforma permite insertar un bloque de código, sí. El cálculo vive en un archivo aparte y se comunica con una hoja o una pequeña base de datos donde están los turnos. Antes de presupuestar lo probamos en una página oculta de tu propio sitio.',
          },
          {
            q: '¿Se puede cobrar una señal al reservar el arroz?',
            a: 'Puede añadirse con Stripe o con el TPV virtual de tu banco, indicando antes de pagar qué ocurre si se anula. Conviene reservarlo para grupos grandes o fines de semana, porque cada paso extra desanima a quien tiene prisa. La decisión y las condiciones las pones tú.',
          },
        ],
      },
      python: {
        subtitulo: 'Albaranes de ropa en formatos distintos convertidos en un cuadre diario por hotel y por prenda.',
        description:
          'Programador Python en Roquetas de Mar: cuadra albaranes, Excel y partes de tu empresa con scripts que revisas tú antes de facturar cada quincena.',
        negocio: 'Lavandería industrial para hoteles',
        encargo:
          'Cada hotel nos manda las cantidades de sábanas a su manera, en Excel, en PDF o en foto, y a fin de mes nadie se pone de acuerdo.',
        solucion: [
          'Escribiríamos un lector para cada formato habitual que traduzca nombres propios de cada casa, como bajera grande o sábana doble, a una lista común.',
          'El proceso compararía lo recogido, lo lavado y lo devuelto por fecha y hotel, separando la merma normal de las diferencias que piden llamada.',
          'Saldría un Excel por cliente con la pestaña de incidencias arriba, listo para revisar y para importar después en Sage o en otro programa.',
        ],
        desarrollo:
          'Una lavandería vive pegada al calendario turístico: en agosto se multiplica la ropa y en noviembre sobra tiempo para pelear diferencias antiguas. Un programador Python en Roquetas de Mar puede darle la vuelta y cuadrar cada noche, cuando todavía alguien recuerda qué furgoneta fue. El script leería una carpeta, dejaría intactos los originales y apuntaría qué fila se descartó y por qué, para que administración pueda defender cada factura con datos.',
        noConviene:
          'Si trabajas para dos hoteles y ambos aceptan tu propio albarán, una plantilla de Excel bien protegida es suficiente. Programar lectores compensa cuando cada cliente impone su formato.',
        codigo: [
          'import pandas as pd',
          "ropa = pd.read_excel('hotel_a.xlsx')",
          "ropa['pieza'] = ropa.tipo.map(nombres)",
          'dif = ropa.recogido - ropa.devuelto',
          "dif[dif != 0].to_excel('revisar.xlsx')",
        ],
        flujo: ['Albaranes', 'Lista común', 'Cuadre', 'Factura'],
        preguntas: [
          {
            q: '¿Y las cantidades que llegan en foto de un papel escrito a mano?',
            a: 'Se pueden transcribir con reconocimiento de texto, aunque los números manuscritos fallan más que los impresos. Por eso quedarían en amarillo hasta que alguien los confirme mirando la imagen. Si un hotel manda siempre fotos, suele ser mejor darle un formulario corto para el móvil.',
          },
          {
            q: '¿Necesito a un desarrollador cada vez que un hotel cambie su Excel?',
            a: 'Para cambios de nombre, no: la tabla de equivalencias es un archivo que edita administración. Si el hotel reordena todo el documento, el proceso se detiene y lo señala en lugar de sumar columnas equivocadas. En ese caso sí habría que ajustar el lector.',
          },
        ],
      },
      genai: {
        subtitulo: 'Mensajes en varios idiomas convertidos en un parte de trabajo que tu encargado revisa y corrige.',
        description:
          'Desarrollo con IA generativa en Roquetas de Mar: resume correos, ordena averías y redacta borradores en varios idiomas, siempre con revisión humana.',
        negocio: 'Reformas de pisos de verano',
        encargo:
          'Los dueños me escriben desde fuera con audios y fotos, en inglés o alemán, y yo tardo horas en entender qué baño, qué grifo y cuándo podemos entrar.',
        solucion: [
          'El modelo leería el mensaje y propondría un parte en español con vivienda, estancia, daño, urgencia y dudas, citando siempre la frase original.',
          'Tú corregirías el parte en el móvil; hasta que no lo apruebes, nada se envía ni se apunta en la agenda de los oficiales.',
          'Después prepararía un borrador de respuesta en el idioma del propietario, con las preguntas que falten y sin poner fechas ni importes por su cuenta.',
        ],
        desarrollo:
          'Un piso cerrado de octubre a mayo da pocas pistas: el dueño ve una mancha en la foto que le manda la vecina y escribe desde Bremen. La IA generativa sirve aquí para ordenar, no para diagnosticar humedades. El desarrollo a medida que haríamos en Roquetas de Mar para una cuadrilla de reformas conectaría el correo y WhatsApp Business con una ficha por vivienda, de modo que el historial quede escrito aunque cambie el encargado.',
        noConviene:
          'Si casi todos tus clientes son vecinos que te enseñan la avería en persona, el modelo no aporta. Tampoco debe usarse para firmar presupuestos ni para valorar daños estructurales.',
        codigo: [
          'Lee el mensaje del propietario.',
          'Devuelve: vivienda, estancia, daño.',
          'Copia la frase que lo demuestra.',
          'Si falta un dato, escribe FALTA.',
          'No propongas fecha ni importe.',
        ],
        flujo: ['Mensaje', 'Parte propuesto', 'Revisión', 'Respuesta'],
        preguntas: [
          {
            q: '¿Se envía información de mis clientes a un modelo externo?',
            a: 'Solo el texto necesario para el parte, y tras elegir contigo el proveedor y sus condiciones de tratamiento de datos. Nombres, teléfonos y direcciones se sustituyen por un código antes de salir. Esa elección figura en la propuesta, para que puedas consultarla con tu asesoría.',
          },
          {
            q: '¿Qué hago si la IA entiende mal un audio en alemán?',
            a: 'Lo verás antes de que llegue a nadie, porque la transcripción aparece junto al parte y el original queda enlazado. Un mensaje dudoso se marca para preguntar. Cuando el mismo malentendido se repite, ajustamos el glosario con tus términos de obra y volvemos a probar.',
          },
        ],
      },
    },
  },

  'el-ejido': {
    zona: {
      subtitulo: 'Código para almacenes, alhóndigas, comercios y Almerimar, conectado a los programas con los que ya trabajas.',
      description:
        'Desarrollo web a medida en El Ejido: integra almacén, campo, tienda y oficina con un programador que adapta los sistemas que ya utiliza tu empresa.',
      parrafos: [
        'Aquí una misma mañana mezcla pesadas, llamadas de un comprador neerlandés y vecinos que piden cita para la furgoneta. Las empresas de El Ejido acumulan programas porque crecieron por partes: el ERP de la comercializadora, la hoja del técnico, la web del hermano. Cada pieza cumple, y el problema aparece en las juntas. Ahí entra un programador que lea lo que hay, hable con el almacén y escriba el código que falta.',
        'No todo el trabajo es agrícola. En el casco hay comercios y despachos con clientela de barrio; en Almerimar, negocios que atienden a residentes europeos durante el invierno; en Balerma, hostelería de playa. A cada uno le pedimos lo mismo: enséñanos la tarea que repites todos los días. De esa demostración sale el primer encargo, que debe poder usarse sin esperar a que termine un proyecto mayor.',
      ],
      desarrollo: [
        'El calendario del desarrollo web a medida en El Ejido lo marca la campaña. Entre el trasplante de final de verano y los meses de más kilos nadie tiene cabeza para aprender una pantalla nueva. Preferimos analizar en primavera, programar cuando el almacén baja el ritmo y hacer el ensayo con las primeras partidas. Si algo no encaja, todavía se puede volver al método anterior sin detener un camión.',
        'Vera queda a unos 99 kilómetros, así que nos reunimos sobre todo por videollamada, también con quien pesa, etiqueta o despacha. Antes de tocar nada pedimos una copia de los datos y montamos el trabajo sobre ella. El código queda a nombre de tu empresa, sin permanencia, y acompañado de una explicación que pueda seguir tu informático o la firma que mantiene el ERP.',
      ],
      encargos: [
        {
          t: 'Liquidación para cada socio',
          d: 'Reunir kilos, categorías y descuentos de la semana en un documento legible que el socio reciba en el móvil, sin llamar a la oficina para pedir aclaraciones.',
        },
        {
          t: 'Pedidos de reparto a finca',
          d: 'Recoger el encargo de plástico, cuerda o abono con la ubicación del invernadero en el mapa, porque el camino de tierra no tiene portal ni número.',
        },
        {
          t: 'Lista de espera en consulta',
          d: 'Ofrecer automáticamente el hueco que deja una anulación a los pacientes del centro que lo pidieron, por orden y sin que recepción haga diez llamadas.',
        },
        {
          t: 'Turnos en tres lenguas',
          d: 'Enviar a las cuadrillas el turno y la parcela del día siguiente en español, árabe o rumano, con textos fijos que antes ha revisado una persona.',
        },
      ],
      codigo: [
        "socios = leer_kilos('semana_42')",
        'for socio in socios:',
        '  resumen = liquidar(socio)',
        '  avisar(socio.movil, resumen)',
        '  archivar(resumen)',
      ],
      flujo: ['Pesada', 'Categoría', 'Liquidación', 'Socio'],
      preguntas: [
        {
          q: '¿Sabéis entenderos con la empresa que mantiene nuestro ERP agrícola?',
          a: 'Es parte del encargo. Preguntamos qué tablas o servicios permite consultar, pedimos un usuario de solo lectura y acordamos por escrito quién cambia cada cosa. Si el fabricante no abre nada, estudiamos exportaciones programadas. Evitamos escribir directamente en su base de datos sin su visto bueno.',
        },
        {
          q: '¿Interesa un desarrollador externo si ya tenemos informático en plantilla?',
          a: 'Suele ser buena combinación: él conoce la casa y nosotros aportamos horas de programación cuando el día a día no le deja. Trabajamos en su repositorio, con sus normas de acceso, y documentamos. Al terminar puede mantenerlo sin nosotros, porque nada queda cerrado.',
        },
        {
          q: '¿Qué tipo de negocio de Almerimar encargaría programación?',
          a: 'Quien alquila, reserva o cobra a clientes que deciden desde otro país: alojamientos, escuelas deportivas, hostelería o mantenimiento de viviendas. Allí suelen hacer falta calendarios fiables, pagos en línea y mensajes en varios idiomas. Un comercio de paso quizá solo necesite afinar su web.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Tallas por empleado, logotipos y pedidos repetidos dentro de la tienda online que ya tenéis montada.',
        description:
          'Programador WordPress en El Ejido para ampliar WooCommerce: pedidos por empresa, tallas por empleado y conexión con tu facturación, sin rehacerla.',
        negocio: 'Tienda de ropa laboral',
        encargo:
          'Antes de empezar la campaña los almacenes nos piden batas y botas para toda la plantilla, y nos mandan las tallas en una foto de WhatsApp.',
        solucion: [
          'Cada empresa tendría en WooCommerce su lista de trabajadores con talla y prenda asignada, visible solo para la persona que hace las compras.',
          'Repetir el pedido del año anterior consistiría en marcar altas, bajas y cambios; el carrito calcularía unidades por talla y logotipo a bordar.',
          'Al pagar o confirmar, el taller de bordado recibiría su hoja y el programa de facturación un pedido agrupado, sin reescribir referencias.',
        ],
        desarrollo:
          'Uniformar un almacén de manipulado no se parece a comprar una camiseta. Son decenas de personas, varias entran a mitad de campaña y el logotipo va en distinto sitio según la prenda. Los plugins de tallas corrientes no contemplan ese caso, y ahí tiene sentido el desarrollo a medida. Un programador WordPress para El Ejido escribiría una extensión con los datos de empresa y empleado fuera del catálogo, para que la tienda abierta al público siga igual.',
        noConviene:
          'Cuando el grueso de la venta es mostrador y solo tres empresas encargan uniformes, un formulario con plantilla de tallas cumple. La extensión tiene sentido si los pedidos se repiten.',
        codigo: [
          'function tallas_empresa($id) {',
          '  $equipo = leer_equipo($id);',
          "  $t = array_column($equipo, 'talla');",
          '  return array_count_values($t);',
          '}',
        ],
        flujo: ['Plantilla', 'Tallas', 'Bordado', 'Factura'],
        preguntas: [
          {
            q: '¿Podría cada almacén pedir solo las prendas que tiene acordadas?',
            a: 'Sí. Al identificarse, la persona de compras vería un surtido propio con sus prendas, colores y logotipo, y no el catálogo general. El resto de visitantes seguiría navegando como ahora. Los acuerdos se cambian desde el panel de WordPress, en la ficha de cada empresa.',
          },
          {
            q: '¿Es mejor un plugin comercial de venta a empresas o programarlo?',
            a: 'Primero probaríamos los existentes en una copia. Si uno cubre casi todo, se instala y se añade el trozo que falte. Programar desde el principio se justifica cuando la talla va ligada a un nombre concreto, algo que esas extensiones raramente tratan.',
          },
        ],
      },
      react: {
        subtitulo: 'Entradas, remates y kilos pendientes en un panel que cambia mientras avanza la subasta.',
        description:
          'Desarrollo React en El Ejido: paneles en tiempo real para alhóndigas y almacenes, conectados al programa actual y pensados para la pantalla de nave.',
        negocio: 'Alhóndiga con subasta diaria',
        encargo:
          'Los agricultores me preguntan por teléfono a cuánto va su género mientras estamos rematando, y el programa solo me saca el listado cuando cerramos la jornada.',
        solucion: [
          'Tomaríamos cada remate en cuanto se registra, a través de una consulta de solo lectura, y lo mostraríamos agrupado por producto y categoría.',
          'En la nave habría una vista grande, legible a distancia; en oficina, otra con filtros por corredor, partida y kilos todavía sin salida.',
          'El agricultor consultaría desde el móvil solo sus partidas, identificado con su código, y vería el dato como provisional hasta el cierre.',
        ],
        desarrollo:
          'Durante la subasta importa el instante, y un listado impreso llega tarde por definición. React permite refrescar únicamente la fila que cambia, de manera que el panel aguante cientos de movimientos sin parpadear en un ordenador corriente. El desarrollo React en El Ejido que imaginamos para una alhóndiga no interviene en la puja ni sustituye el pesaje: enseña mejor lo que el sistema ya sabe, distingue lo provisional de lo firme y guarda quién consultó cada partida.',
        noConviene:
          'Si el programa vuelca los remates una sola vez al final, un panel en directo sería decorado. Primero habría que conseguir el dato a tiempo, y eso quizá dependa del fabricante.',
        codigo: [
          'const remates = useRemates(fecha)',
          "const tipos = agrupar(remates, 'tipo')",
          'const kilos = sumar(tipos.pimiento)',
          'useAviso(kilos, limite)',
          'return Marcador({ tipos, kilos })',
        ],
        flujo: ['Pesada', 'Remate', 'Panel', 'Agricultor'],
        preguntas: [
          {
            q: '¿El panel puede ralentizar el programa durante la subasta?',
            a: 'Lo evitamos leyendo de una copia o de una vista preparada, nunca lanzando consultas pesadas cada segundo contra el sistema principal. En el ensayo se mide la carga con una jornada real reproducida. Si se nota, espaciamos el refresco o aislamos la lectura.',
          },
          {
            q: '¿Un agricultor poco habituado al móvil sabría usarlo?',
            a: 'La vista se reduce a tres datos: producto, kilos y último remate, con letra grande y sin menús. Se entra con un enlace personal que no caduca cada día. Aun así mantendríamos el teléfono y el papel para quien los prefiera, porque la pantalla es una opción más.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Encargo, siembra, reparto y factura enlazados para que cada bandeja llegue con la fecha acordada.',
        description:
          'Programador Node.js en El Ejido: conecta encargos, planificación, reparto y ERP de tu empresa con integraciones que avisan cuando un dato no cuadra.',
        negocio: 'Semillero de planta hortícola',
        encargo:
          'El técnico apunta el encargo de planta, nosotros lo pasamos al plan de siembra y luego al programa, y si cambia la fecha hay que corregir tres sitios.',
        solucion: [
          'El encargo entraría una vez, desde una pantalla o desde el ERP, con variedad, alveolos, portainjerto y fecha de entrega deseada en finca.',
          'Un servicio calcularía hacia atrás la semana de siembra, reservaría mesa y comunicaría el cambio a planificación, reparto y administración al mismo tiempo.',
          'Días antes de la salida enviaría al agricultor un mensaje para confirmar parcela y hora, y su respuesta actualizaría la ruta del camión.',
        ],
        desarrollo:
          'Una planta viva no espera en una estantería: si el agricultor de San Agustín retrasa el trasplante, hay que moverla, mantenerla y avisar a quien conduce. La integración con Node.js propaga ese cambio en segundos, porque cada sistema escucha los mismos avisos en lugar de recibir una llamada. Un programador Node.js para semilleros de El Ejido incluiría además un historial por encargo, útil cuando alguien discute qué variedad se pidió y en qué momento.',
        noConviene:
          'Con una sola variedad y reparto propio, el plan en hoja de cálculo es manejable. Tampoco adelantaría nada si el ERP carece de entrada de datos y el fabricante no prevé abrirla.',
        codigo: [
          "bus.on('encargo.cambiado', mover)",
          'async function mover(encargo) {',
          '  const sem = semanaSiembra(encargo)',
          '  await mesas.reservar(sem)',
          '}',
        ],
        flujo: ['Encargo', 'Siembra', 'Aviso', 'Camión'],
        preguntas: [
          {
            q: '¿Se puede integrar con nuestro ERP sin que lo toque su fabricante?',
            a: 'A menudo basta con que exporte e importe ficheros en una carpeta, aunque una API es más cómoda. Estudiamos los dos caminos y te decimos qué se pierde en cada uno. Si para escribir datos hace falta un módulo suyo, lo indicamos antes de que decidas nada.',
          },
          {
            q: '¿Qué pasa si el agricultor confirma por mensaje una fecha imposible?',
            a: 'El servicio compara la respuesta con los márgenes de la variedad y con las rutas abiertas. Si no cabe, no cambia nada: abre una tarea para el comercial y contesta al agricultor que le llamarán. Ningún programador debería dejar que un mensaje mueva un camión solo.',
          },
        ],
      },
      astro: {
        subtitulo: 'Catálogos técnicos extensos que abren rápido en una finca de otro país y conservan sus enlaces.',
        description:
          'Programador Astro en El Ejido: migra catálogos técnicos lentos a páginas estáticas multilingües, con fichas descargables y URLs antiguas conservadas.',
        negocio: 'Empresa de control biológico',
        encargo:
          'Nuestra web tiene fichas de insectos auxiliares en cuatro idiomas y tarda tanto que los técnicos prefieren pedirnos el PDF por correo cuando están en una finca.',
        solucion: [
          'Extraeríamos fichas, plagas, cultivos y fotografías de la base actual a archivos ordenados, detectando traducciones que faltan o textos que se contradicen.',
          'Astro crearía una página por auxiliar y otra por plaga, enlazadas entre sí, con imágenes ajustadas y el PDF para quien lo necesite.',
          'Mantendríamos las direcciones de cada idioma, declararíamos sus equivalencias y dejaríamos un buscador que funciona sin servidor detrás.',
        ],
        desarrollo:
          'Quien consulta una ficha sobre Orius suele estar de pie entre dos líneas de pimiento, con guantes y poca cobertura. Esa persona agradece una página que pesa poco y muestra dosis de suelta, plagas y condiciones sin carrusel previo. El desarrollo Astro en El Ejido encaja con compañías auxiliares que publican mucha información técnica y la revisan por campaña. Además, al no haber base de datos expuesta, se reduce la superficie que vigilar en un sitio con visitas internacionales.',
        noConviene:
          'Si el catálogo exige tarifas por cliente, pedidos en línea o existencias al minuto, Astro se queda corto. Haría falta una aplicación con sesión iniciada para esa parte comercial.',
        codigo: [
          'const fichas = import.meta.glob(',
          "  './auxiliares/*/orius.md',",
          '  { eager: true }',
          ')',
          'const rutas = Object.keys(fichas)',
        ],
        flujo: ['Fichas', 'Archivos', 'Páginas', 'Técnico'],
        preguntas: [
          {
            q: '¿Cómo traduciría mi equipo una ficha nueva al alemán o al neerlandés?',
            a: 'Se copia el archivo de la ficha española, se completa en el otro idioma y la web detecta la pareja por su código. Mientras falte la traducción, puede ocultarse o avisar de que solo existe en español. El vocabulario técnico lo validaría vuestro departamento agronómico.',
          },
          {
            q: '¿Los códigos QR impresos en los envases seguirían valiendo?',
            a: 'Deben seguir, y por eso los inventariamos antes de migrar. Cada dirección impresa se conserva tal cual o se redirige a la ficha equivalente. Hacemos una prueba escaneando muestras reales. De paso proponemos direcciones cortas y estables para las próximas etiquetas.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Escaparate para compradores europeos y extranet donde cada distribuidor sigue pedidos, documentos y reclamaciones.',
        description:
          'Desarrollo Next.js en El Ejido: catálogo público en varios idiomas y extranet para distribuidores con sus pedidos, certificados y documentos de carga.',
        negocio: 'Exportadora de hortalizas',
        encargo:
          'Un cliente alemán quiere el certificado, otro el CMR y otro saber si ha salido el camión, y mi departamento comercial se pasa la tarde contestando correos.',
        solucion: [
          'El área abierta presentaría productos por temporada, formatos y certificaciones en los idiomas de venta, con páginas que un buscador puede leer enteras.',
          'Cada distribuidor entraría a su espacio y encontraría pedidos, estado de carga, CMR, certificados vigentes y el hilo de reclamaciones con fotografías.',
          'El ERP seguiría mandando: Next.js leería de él por una capa intermedia y guardaría únicamente usuarios, permisos y mensajes de la extranet.',
        ],
        desarrollo:
          'Vender pepino o pimiento fuera obliga a enseñar dos caras: la que convence a un comprador nuevo y la que atiende al de siempre. Repartirlas entre una web y un portal distintos duplica textos y mantenimiento. Con desarrollo Next.js en El Ejido pueden convivir en un proyecto, compartiendo fichas de producto y separando lo confidencial en el servidor. Proponemos empezar por los documentos de carga, si son los que más correos provocan, y añadir reclamaciones después.',
        noConviene:
          'Cuando los compradores ya te obligan a subir todo a su propia plataforma, otra extranet acabaría vacía. Ahí encaja mejor una integración que envíe los documentos donde ellos los esperan.',
        codigo: [
          'export async function verCmr(carga) {',
          '  const yo = await distribuidor()',
          '  exigir(carga.cliente === yo.id)',
          '  return descargar(carga.cmr)',
          '}',
        ],
        flujo: ['Pedido ERP', 'Carga', 'Extranet', 'Distribuidor'],
        preguntas: [
          {
            q: '¿Puede haber varios usuarios dentro de una misma distribuidora?',
            a: 'Sí, con papeles distintos: compras ve pedidos, calidad abre reclamaciones y administración descarga facturas. Un responsable de la propia distribuidora invita y retira compañeros, lo que evita que tu equipo gestione claves. Los permisos se comprueban siempre en el servidor, incluso para un enlace reenviado.',
          },
          {
            q: '¿La parte pública aguantará bien desde Países Bajos o Polonia?',
            a: 'Las páginas del catálogo pueden generarse por adelantado y servirse desde una red de distribución cercana al visitante. La extranet depende más de la respuesta del ERP, así que guardamos en memoria lo que no cambia cada minuto y mostramos la hora de la última lectura.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Un simulador de estancias largas de invierno incrustado en la página que ya recibe visitas.',
        description:
          'Programador JavaScript en El Ejido: simuladores, filtros y formularios que se añaden a tu web actual, como el cálculo de estancias en Almerimar.',
        negocio: 'Apartamentos en Almerimar',
        encargo:
          'En invierno nos escriben jubilados europeos que quieren quedarse dos o tres meses, y para contestar tengo que mirar tarifas, limpieza y fianza con la calculadora.',
        solucion: [
          'El visitante elegiría mes de entrada, duración y número de personas, y el simulador mostraría qué viviendas admiten esa estancia y con qué condiciones.',
          'Las reglas de larga estancia, como limpiezas incluidas, suministros aparte o mascotas, vivirían en una tabla que cambia el personal de recepción.',
          'La consulta llegaría con todo calculado en inglés, alemán o neerlandés, y recepción solo tendría que comprobar disponibilidad y responder.',
        ],
        desarrollo:
          'Fuera de la temporada de playa, Almerimar recibe a personas que vienen a pasar semanas y no noches, y los motores de reserva corrientes las tratan mal. No hace falta sustituirlos. Con una pieza de JavaScript en la página de larga estancia se resuelven las cuentas y se filtran las preguntas. Un programador JavaScript en El Ejido la dejaría aislada del resto, de modo que puedas cambiar el diseño o quitarla sin efectos sobre las reservas normales.',
        noConviene:
          'Si las condiciones se negocian caso por caso y apenas hay reglas fijas, un simulador daría expectativas falsas. Sería preferible un formulario breve con las tres preguntas que siempre haces.',
        codigo: [
          "f.addEventListener('input', calcular);",
          'function calcular() {',
          '  const meses = Number(f.meses.value);',
          '  salida.textContent = resumen(meses);',
          '}',
        ],
        flujo: ['Fechas', 'Reglas', 'Resumen', 'Recepción'],
        preguntas: [
          {
            q: '¿El simulador enseñaría disponibilidad real o solo orientativa?',
            a: 'Puede leer el calendario iCal que publican Booking o el gestor que uses, con cierto retraso entre actualizaciones. Por eso presentaría la estancia como consulta y no como reserva cerrada. Si tu gestor ofrece una API, el dato sería más fresco y lo indicaríamos.',
          },
          {
            q: '¿Tengo que pedir permiso a quien me hizo la web para añadirlo?',
            a: 'Conviene avisarle, sobre todo si mantiene el sitio, pero técnicamente basta con poder insertar un archivo y un contenedor vacío. Le pasamos las instrucciones o lo colocamos nosotros con un acceso temporal. No modificamos sus plantillas ni su panel de edición.',
          },
        ],
      },
      python: {
        subtitulo: 'Jornadas anotadas de mil maneras que acaban en una tabla única antes de hacer las nóminas.',
        description:
          'Programador Python en El Ejido: automatiza Excel, PDF y partes de jornadas para asesorías y empresas que hoy cuadran los datos a mano cada mes.',
        negocio: 'Asesoría laboral del campo',
        encargo:
          'A final de mes recibo de los agricultores hojas de jornadas en Excel, PDF y fotos, y entre dos personas las tecleamos en el programa de nóminas.',
        solucion: [
          'Prepararíamos una plantilla sencilla para quien la acepte y lectores específicos para los formatos que los clientes no van a abandonar.',
          'El script comprobaría documentos de identidad, días repetidos, fechas fuera del alta y jornadas superiores al tope que marques, sin corregir nada solo.',
          'Las filas limpias irían al fichero de importación del programa laboral; las demás, a un listado por cliente con la pregunta redactada.',
        ],
        desarrollo:
          'Una asesoría de El Ejido puede tener en la misma semana a una explotación familiar de El Pampanico, un almacén con turnos y una cuadrilla que rotó entre fincas. Sumar jornadas es fácil; cuesta más reconocer que dos nombres escritos de forma distinta quizá sean la misma persona. Un programador Python cruzaría los partes con el listado de trabajadores de alta y señalaría coincidencias probables, dejando la decisión a quien conoce al cliente y su campaña.',
        noConviene:
          'Si tu programa de nóminas ya recibe los fichajes de una aplicación, aprovecha esa vía. Escribir lectores tampoco compensa para clientes que van a dejar el papel este mismo año.',
        codigo: [
          "partes = leer_carpeta('octubre')",
          "altas = leer_altas('empresa.csv')",
          "u = partes.merge(altas, how='left')",
          'dudas = u[u.alta.isna()]',
          "redactar_preguntas(dudas, 'cliente')",
        ],
        flujo: ['Partes', 'Comprobación', 'Preguntas', 'Nómina'],
        preguntas: [
          {
            q: '¿Se puede automatizar sin obligar a los agricultores a cambiar de hábito?',
            a: 'En buena parte sí, porque el lector se adapta al archivo de cada uno. Lo que no admite magia es la foto torcida de una libreta: se transcribe, se marca como dudosa y alguien la verifica. A quien lo prefiera se le ofrece la plantilla, sin imponerla.',
          },
          {
            q: '¿Dónde se guardarían los datos personales de los trabajadores?',
            a: 'En vuestros equipos o en el servidor que la asesoría designe, sin copias en los nuestros. Para programar pedimos ejemplos con nombres y números inventados. Las contraseñas del programa laboral las introducís vosotros, y el registro del proceso no almacena documentos de identidad completos.',
          },
        ],
      },
      genai: {
        subtitulo: 'Avisos de avería dictados a la carrera que llegan ordenados al jefe de taller para decidir.',
        description:
          'Desarrollo con IA generativa en El Ejido: clasifica avisos, resume partes y prepara borradores en varios idiomas que una persona siempre revisa.',
        negocio: 'Taller de maquinaria agrícola',
        encargo:
          'Los avisos entran por WhatsApp en audios de un minuto, a veces en francés o en árabe, y mando al mecánico sin saber bien qué tractor es.',
        solucion: [
          'Transcribiríamos el audio y el modelo separaría máquina, síntoma, finca, persona de contacto y si el equipo está parado, dejando vacío lo no dicho.',
          'Compararía el caso con los manuales y partes que el taller haya cargado, y sugeriría qué preguntar antes de salir hacia la finca.',
          'El jefe de taller aceptaría, corregiría o descartaría la ficha; solo entonces se asignaría a un mecánico con la ubicación en el mapa.',
        ],
        desarrollo:
          'Una carretilla parada en plena confección tiene otra prioridad que un atomizador que gotea en julio. Distinguirlo exige leer bien el aviso, y ahí un modelo de lenguaje evita escuchas repetidas sin dar órdenes. En Las Norias, donde en una nave pueden oírse varios idiomas, ayudaría además a devolver la pregunta en el del trabajador. El desarrollo a medida con IA en El Ejido se probaría con avisos antiguos, ya resueltos, antes de ponerlo a leer los nuevos.',
        noConviene:
          'No lo montaríamos si el taller recibe pocas llamadas y las atiende quien luego repara. Tampoco para indicar maniobras de seguridad en una máquina, algo que corresponde al manual y al mecánico.',
        codigo: [
          'aviso = transcribir(audio)',
          'ficha = modelo.extraer(aviso, campos)',
          "ficha['dudas'] = vacios(ficha)",
          "ficha['estado'] = 'por revisar'",
          'bandeja.anadir(ficha, audio)',
        ],
        flujo: ['Audio', 'Transcripción', 'Revisión', 'Mecánico'],
        preguntas: [
          {
            q: '¿Entiende un modelo de IA el habla mezclada de español y árabe?',
            a: 'A ratos. La mezcla de idiomas, el ruido de nave y los nombres de recambio son difíciles, y por eso la ficha conserva el audio y muestra qué partes oyó con poca seguridad. Probaríamos con grabaciones vuestras, con permiso, antes de decidir si merece la pena.',
          },
          {
            q: '¿Puede la IA contestar sola al agricultor fuera de horario?',
            a: 'Podría enviar un acuse con texto fijo y pedir un dato que falte, siempre identificándose como respuesta automática. No daría plazos ni diagnósticos. Si el mensaje habla de un accidente o de alguien herido, la regla sería mostrar el teléfono de emergencias y avisar al responsable.',
          },
        ],
      },
    },
  },

  'vicar': {
    zona: {
      subtitulo: 'Programas a medida para talleres, naves y oficinas repartidos entre La Gangosa, Las Cabañuelas y la Puebla.',
      description:
        'Programador web en Vícar para empresas con nave, taller o despacho: integraciones, automatización y mejoras a medida sobre la web que ya tienes.',
      parrafos: [
        'En pocos kilómetros, La Gangosa, Las Cabañuelas y Puebla de Vícar juntan calles de vecinos, naves y un mar de plástico. Por eso las empresas de la zona trabajan con clientes a diez minutos y con otros a dos días de camión. Sus programas suelen reflejar esa mezcla: una web pensada para el barrio, un Excel para la nave y mensajes sueltos con el transportista o con el almacén de turno.',
        'Un programador freelance o una empresa de desarrollo puede aportar algo muy concreto: que el aviso del vecino llegue al técnico que está más cerca, que la nave vea los encargos sin esperar a la oficina, que una tarifa cambie en un solo lugar. Nosotros hacemos ese tipo de encargo. Miramos qué programas pagas ya, cuáles se pueden abrir y qué parte conviene dejar como está.',
      ],
      desarrollo: [
        'Hablar de desarrollo web a medida en Vícar es hablar de negocios que crecieron antes que sus herramientas. El taller que abrió otra persiana, la instaladora que contrató a cuatro operarios o la gestoría que ganó clientes en Llanos de Vícar necesitan que el programa les siga el paso. Añadimos permisos, sedes y tareas donde antes había un usuario para todos, con cambios que se publican de uno en uno.',
        'Para reunirnos preferimos la videollamada, porque desde Vera hay unos 83 kilómetros y la mayoría de decisiones se toman viendo una pantalla. Te pedimos un recorrido por el programa, dos ejemplos reales con datos tapados y el nombre de quien lo usa cada día. Con eso redactamos el alcance. Las preguntas posteriores las contestamos en menos de cuatro horas laborables, sin centralita de por medio.',
      ],
      encargos: [
        {
          t: 'Rutas de reparto de pan',
          d: 'Calcular qué barras lleva cada furgoneta según los encargos de bares y tiendas, con cambios admitidos hasta la hora límite que fije el propio obrador.',
        },
        {
          t: 'Fotos diarias de obra',
          d: 'Que el encargado suba imágenes desde el andamio y queden archivadas por fecha, vivienda y oficio, disponibles para la oficina técnica y también para la propiedad.',
        },
        {
          t: 'Cita para el elevador',
          d: 'Repartir las reparaciones por puesto y duración estimada, avisando al dueño del coche cuando la pieza llega de verdad y no cuando solo se pidió.',
        },
        {
          t: 'Cartera publicada sin desfases',
          d: 'Comparar cada noche los inmuebles de la agencia con los que aparecen en portales y señalar fotos, metros o bajas que no coinciden entre ambos.',
        },
      ],
      codigo: [
        'const cerca = tecnicos.sort(porRuta)',
        'const libre = cerca.find(sinAviso)',
        'await asignar(aviso, libre)',
        'await escribir(aviso.movil, libre)',
        "registrar('asignado', aviso.id)",
      ],
      flujo: ['Aviso', 'Técnico', 'Parte', 'Cobro'],
      preguntas: [
        {
          q: '¿Merece la pena programar algo propio si somos una empresa pequeña?',
          a: 'Merece cuando una tarea se repite a diario, siempre igual, y ningún programa corriente la resuelve. Si existe una herramienta conocida que lo haga, te lo diremos y como mucho la conectaremos. Un buen primer encargo es pequeño, se usa enseguida y se puede retirar sin dolor.',
        },
        {
          q: '¿Se puede dividir el proyecto en partes y parar a mitad?',
          a: 'Es como preferimos hacerlo. Cada fase termina en algo utilizable y trae su propia propuesta por escrito, así que decides si sigues después de ver la anterior funcionando. No hay permanencia, y lo construido hasta entonces es tuyo aunque la siguiente la haga otro desarrollador.',
        },
        {
          q: '¿Qué necesitáis para valorar una integración entre dos programas?',
          a: 'Nombre y versión de ambos, quién los mantiene y un ejemplo del dato que quieres mover. Con eso comprobamos si hay API, exportación o ninguna puerta. También preguntamos cuántas veces al día ocurre, porque sincronizar al instante y hacerlo cada noche son encargos muy distintos.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Rescatar una tienda que se quedó en blanco tras actualizar y volver a dejarla en orden.',
        description:
          'Programador WordPress en Vícar para rescatar tiendas WooCommerce rotas, sustituir plugins abandonados y dejar el sitio actualizado y documentado.',
        negocio: 'Tienda de electrodomésticos',
        encargo:
          'Actualizamos la tienda, media web se quedó en blanco y quien nos la montó ya no contesta; vendemos lavadoras en La Gangosa y no podemos ni cambiar una oferta.',
        solucion: [
          'Sacaríamos copia completa, reproduciríamos el fallo fuera de la web pública y buscaríamos en los registros qué extensión o función lo provoca.',
          'El plugin abandonado se sustituiría por uno mantenido o por unas líneas propias, conservando pedidos, clientes y fichas de producto existentes.',
          'Después ordenaríamos versiones, borraríamos lo que sobra y escribiríamos un guion para actualizar primero en la copia, con la lista de comprobaciones.',
        ],
        desarrollo:
          'Una tienda de electrodomésticos en Vícar compite por cercanía: instala, retira el aparato viejo y conoce la escalera. Si su web se cae, pierde la consulta previa a la visita. El trabajo de un programador WordPress empieza entonces por la urgencia, con un arreglo reversible, y sigue por la causa, que suele ser una plantilla modificada a mano años atrás. El desarrollo a medida llega al final, cuando hay una base sana sobre la que añadir la retirada a domicilio.',
        noConviene:
          'Hay webs tan alteradas que reconstruir sale más sensato que rescatar. Si al revisarla vemos eso, lo diremos con ejemplos, y tampoco tocaremos una copia pirata de un plugin comercial.',
        codigo: [
          "define('WP_DEBUG_LOG', true);",
          "$lista = get_option('active_plugins');",
          'foreach ($lista as $plugin) {',
          '  error_log($plugin);',
          '}',
        ],
        flujo: ['Fallo', 'Copia', 'Reparación', 'Tienda'],
        preguntas: [
          {
            q: '¿Se puede recuperar la tienda si no tengo la contraseña de administrador?',
            a: 'Si el alojamiento o el dominio están a tu nombre, normalmente sí, porque desde allí puede crearse un usuario nuevo. Cuando todo figura a nombre de un tercero hay que reclamarlo primero. Nosotros explicamos qué pedir, pero no entramos en cuentas sin autorización de su titular.',
          },
          {
            q: '¿Cómo evito que otra actualización me deje sin web?',
            a: 'Con una copia de pruebas donde se actualiza antes, un número corto de extensiones y alguien que mire el resultado con calma. También ayuda que los cambios propios vivan en un plugin y no en la plantilla. Ese orden es aburrido y funciona.',
          },
        ],
      },
      react: {
        subtitulo: 'Un presupuestador visual donde medir, abrir hojas y elegir vidrio sin equivocarse de referencia.',
        description:
          'Desarrollo React en Vícar: configuradores y presupuestadores para talleres y fabricantes, integrados en el programa y en la web que ya utilizan.',
        negocio: 'Carpintería de aluminio y PVC',
        encargo:
          'Mis comerciales presupuestan ventanas con una hoja enorme, se confunden de guía o de vidrio y el error aparece cuando el aluminio ya está cortado.',
        solucion: [
          'Dibujaríamos la ventana en pantalla a partir del ancho y el alto, con hojas, sentido de apertura y herrajes que cambian al tocarlos.',
          'Las incompatibilidades, como una corredera demasiado pesada para su carril, se expresarían como reglas que el jefe de taller puede leer y ajustar.',
          'El presupuesto aprobado produciría la lista de corte y el pedido de vidrio, sin que nadie vuelva a teclear una medida.',
        ],
        desarrollo:
          'En las promociones nuevas de la Puebla se repite la misma ventana muchas veces; en la reforma de un cortijo no hay dos huecos iguales. El configurador tiene que servir para ambos casos, y ahí React resulta cómodo porque cada cambio redibuja solo la pieza afectada. El desarrollo React en Vícar que propondríamos para una carpintería viviría en la tableta del comercial, funcionaría en una obra con mala señal y enviaría los datos al volver.',
        noConviene:
          'Si el proveedor de perfiles te entrega su propio programa de cálculo y el taller lo domina, duplicarlo no tiene gracia. Bastaría enlazarlo con tus presupuestos y tus clientes.',
        codigo: [
          'const [v, setV] = useState(medidaBase)',
          'const kg = pesoVidrio(v.ancho, v.alto)',
          'const malas = revisar(v, kg, reglas)',
          "useGuardar('presupuesto', v)",
          'return Plano({ v, setV, malas, kg })',
        ],
        flujo: ['Medidas', 'Reglas', 'Presupuesto', 'Lista de corte'],
        preguntas: [
          {
            q: '¿Puede el cliente final usar el configurador desde nuestra web?',
            a: 'Se podría publicar una versión recortada, con pocas series y un resultado orientativo que acabe en solicitud de visita. La herramienta completa la reservaríamos al equipo comercial, porque decidir premarcos o sellados exige ver el hueco. Ambas compartirían reglas y se actualizarían juntas.',
          },
          {
            q: '¿Qué ocurre cuando cambia la serie de perfiles?',
            a: 'Las series, herrajes y límites se guardan como datos, no dentro del código, así que añadir una es rellenar una ficha. El presupuesto antiguo conserva la versión con la que se calculó. Si la nueva serie trae una lógica distinta, hará falta programar esa regla.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Temperaturas, cargas y albaranes que pasan del camión a la oficina y al cliente sin llamadas.',
        description:
          'Programador Node.js en Vícar: integra sensores, cargas, albaranes y facturación de tu empresa de transporte con APIs y alertas que quedan anotadas.',
        negocio: 'Empresa de transporte frigorífico',
        encargo:
          'Cada camión lleva su aparato de temperatura con su propia página, y cuando el cliente pide el registro lo descargamos y se lo enviamos a mano.',
        solucion: [
          'Consultaríamos la API o la exportación de cada aparato cada pocos minutos y guardaríamos posición y grados junto al número de viaje.',
          'Si la temperatura sale del margen pactado durante un rato, el servicio avisaría a tráfico y al conductor, y apuntaría quién lo atendió.',
          'Al descargar, uniría gráfico, albarán firmado y horas de puerta en un expediente que se envía al cliente o a su plataforma.',
        ],
        desarrollo:
          'La autovía pone a los camiones de Vícar en ruta hacia Perpiñán en cuanto cierran puertas, y desde ese momento la oficina vive de mensajes. Programar en Node.js una pasarela común evita tener abiertas cinco páginas de cinco fabricantes. Cada lectura se convierte en un evento con matrícula, hora y viaje, y sobre esos eventos se montan alertas, informes y facturación. El desarrollo a medida empezaría con dos vehículos y un solo cliente, para comparar con el registro oficial.',
        noConviene:
          'Si toda la flota lleva el mismo aparato, su fabricante probablemente ya ofrece alertas y envíos. Y ningún desarrollo sustituye al registrador homologado que exige la normativa: solo reparte sus datos.',
        codigo: [
          'setInterval(leerCamiones, 300000)',
          'async function leerCamiones() {',
          '  const datos = await sondas.leer()',
          '  datos.filter(fueraRango).map(avisar)',
          '}',
        ],
        flujo: ['Sonda', 'Evento', 'Alerta', 'Expediente'],
        preguntas: [
          {
            q: '¿Se pueden integrar aparatos de marcas diferentes en un solo sistema?',
            a: 'Si cada marca permite consultar sus lecturas, sí: se escribe un adaptador por fabricante y el resto del programa no nota la diferencia. Con equipos antiguos que solo descargan por cable no hay tiempo real, aunque el fichero puede incorporarse al expediente tras el viaje.',
          },
          {
            q: '¿Quién recibe el aviso de madrugada y cómo consta?',
            a: 'Se define una cadena: primero el conductor, después la persona de guardia y por último el responsable, con un tiempo de espera entre llamadas. Cada paso queda fechado, igual que la respuesta. Así, si más tarde llega una reclamación, puedes enseñar qué se hizo.',
          },
        ],
      },
      astro: {
        subtitulo: 'Una web de oficio que abre al momento, con una página por servicio y por barrio.',
        description:
          'Programador Astro en Vícar: convierte la web pesada de tu negocio en páginas estáticas rápidas, con un servicio por página y tus URLs de siempre.',
        negocio: 'Instalador de climatización y frío',
        encargo:
          'Monto aires y cámaras de frío, la web me la hizo un conocido con un maquetador y en el teléfono del cliente tarda más que yo en llegar.',
        solucion: [
          'Reuniríamos los textos útiles, descartaríamos sliders y animaciones, y separaríamos instalación, mantenimiento, avería doméstica y frío para almacén en páginas propias.',
          'Astro las generaría ya terminadas, con el teléfono a mano y fotografías reducidas a lo que necesita la pantalla de quien llama.',
          'Las direcciones antiguas se respetarían o quedarían redirigidas, y el formulario pasaría a enviar foto del aparato y núcleo donde está.',
        ],
        desarrollo:
          'El calor no avisa, y quien se queda sin aire en Las Cabañuelas escribe desde la cama, con el móvil a oscuras y poca paciencia. A esa persona le sirve una página que aparece entera, dice si atiendes su barrio y permite pulsar para llamar. Con desarrollo Astro en Vícar se consigue porque no hay base de datos que consultar ni plugins cargándose. El instalador puede seguir cambiando horarios y teléfonos de guardia desde un archivo sencillo o un editor visual.',
        noConviene:
          'Astro no es el camino si quieres que el cliente consulte sus revisiones, descargue partes o pague cuotas de mantenimiento. Eso pide cuentas de usuario y otro tipo de proyecto.',
        codigo: [
          'export function getStaticPaths() {',
          '  return oficios.flatMap(porBarrio)',
          '}',
          'const { oficio, barrio } = Astro.props',
          'const tel = guardia(barrio)',
        ],
        flujo: ['Textos', 'Plantillas', 'Sitio estático', 'Llamada'],
        preguntas: [
          {
            q: '¿Tiene sentido una página para cada barrio o parece repetida?',
            a: 'Solo si cada una dice algo propio: qué días pasas, qué tipo de vivienda hay o qué averías ves allí. Repetir el texto cambiando el nombre perjudica más que ayuda. Con cuatro núcleos bien contados es suficiente, y el resto puede ir en una lista.',
          },
          {
            q: '¿Cuánto cambia el diseño al pasar la web a Astro?',
            a: 'Lo que tú quieras. Puede mantenerse el aspecto actual, limpiando lo que estorba, o aprovechar para simplificarlo. Nuestro consejo es mover primero el contenido con la misma cara y medir. Retocar colores y fotos después resulta más fácil de valorar por separado.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Avisos públicos de riego y consulta privada de consumos, turnos y recibos en un mismo sitio.',
        description:
          'Desarrollo Next.js en Vícar: web pública con avisos y zona privada con usuarios para comunidades, asociaciones y empresas que atienden por teléfono.',
        negocio: 'Comunidad de regantes',
        encargo:
          'Los regantes llaman para saber cuánto llevan gastado o si mañana hay corte, y en la oficina somos dos personas con un programa al que ellos no llegan.',
        solucion: [
          'Los cortes, turnos y convocatorias se publicarían en páginas abiertas, con fecha de caducidad, fáciles de encontrar buscando el nombre de la comunidad.',
          'Con su usuario, cada comunero vería lecturas del contador, dotación restante y recibos de sus parcelas, incluida la que comparte con un familiar.',
          'Las lecturas llegarían desde el programa actual por fichero o API cada noche, indicando siempre la fecha para que nadie las tome por instantáneas.',
        ],
        desarrollo:
          'El agua se cuenta por parcela, turno y metro cúbico, y con invernaderos repartidos por Llanos de Vícar esos datos interesan a gente que está trabajando al sol, lejos de un despacho. Next.js junta la página oficial de la comunidad con un espacio cerrado para los comuneros, ligero en el móvil. El desarrollo Next.js en Vícar cuidaría los permisos: el arrendatario consulta consumo, el titular además recibos, y la secretaría gestiona ambos papeles sin compartir claves.',
        noConviene:
          'Si los contadores se leen a mano dos veces al año, un área privada mostraría siempre lo mismo. Mejor empezar por avisos públicos y un envío ordenado de recibos.',
        codigo: [
          'export const revalidate = 3600',
          'const parcelas = await misParcelas()',
          'const uso = await lecturas(parcelas)',
          'const resto = dotacion(parcelas) - uso',
          'return Panel({ parcelas, uso, resto })',
        ],
        flujo: ['Contador', 'Fichero', 'Zona privada', 'Regante'],
        preguntas: [
          {
            q: '¿Cómo entra una persona mayor que no usa correo electrónico?',
            a: 'Puede acceder con su número de comunero y un código enviado por SMS, o autorizar a un hijo para que lo consulte en su nombre. La secretaría daría esas autorizaciones desde su pantalla. El teléfono de la oficina seguiría disponible para quien no quiera ninguna de las dos.',
          },
          {
            q: '¿Hay que avisar a los regantes si cambia un turno ya publicado?',
            a: 'El cambio se publica en la parte abierta y, además, puede lanzarse un correo o un mensaje a los afectados por sector de riego. Conviene dejar rastro de quién lo modificó. Un aviso masivo por error se previene pidiendo confirmación con el número de destinatarios.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Una calculadora de cubiertas que pide medidas de invernadero y devuelve metros, solapes y rollos.',
        description:
          'Programador JavaScript en Vícar: calculadoras, filtros y configuradores que se insertan en tu web actual y mandan a ventas pedidos ya medidos.',
        negocio: 'Almacén de plásticos y mallas',
        encargo:
          'El agricultor nos llama y dice que quiere plástico para una hectárea, y entre bandas, cumbreras y solapes hacemos tres llamadas hasta saber los metros.',
        solucion: [
          'La calculadora pediría tipo de estructura, largo, ancho, altura en banda y número de capillas, con un dibujo que cambia al escribir.',
          'Aplicaría los solapes y anchos de rollo que uséis en el almacén, y avisaría cuando una medida no parece razonable.',
          'El resultado llegaría a ventas con croquis y desglose; el pedido se confirma por teléfono, así que nadie compra plástico por error.',
        ],
        desarrollo:
          'Un raspa y amagado y un multitúnel se miden de manera diferente, y preguntarlo bien ya aclara buena parte de la conversación. Ese cálculo cabe en una pieza de JavaScript dentro de la web del almacén, sin tienda online ni registro. Un programador JavaScript en Vícar trabajaría con las tablas del mostrador, para que el número coincida con el que daría un compañero veterano. Las tablas quedarían en un archivo que podéis corregir vosotros cuando cambie el material.',
        noConviene:
          'En estructuras muy irregulares o ampliadas por trozos, ninguna calculadora acierta sin visita. Ahí conviene que el formulario pida fotos y ubicación, y que el técnico mida en la finca.',
        codigo: [
          'const capillas = Number(campo.value);',
          'const banda = largo * alturaBanda * 2;',
          'const techo = anchoRollo * capillas;',
          'const metros = techo * largo + banda;',
          'dibujar(croquis, metros);',
        ],
        flujo: ['Medidas', 'Solapes', 'Rollos', 'Presupuesto'],
        preguntas: [
          {
            q: '¿Puede usar la calculadora un comercial sin cobertura en la finca?',
            a: 'Sí, porque las cuentas se hacen en el propio teléfono una vez abierta la página. Guardaría la medición y la enviaría al recuperar señal. Si el comercial la usa mucho, se puede añadir un acceso directo en la pantalla de inicio, sin publicar ninguna aplicación.',
          },
          {
            q: '¿Cómo se actualiza si cambian los anchos de rollo del fabricante?',
            a: 'Editáis una tabla, en una hoja de cálculo protegida o en un archivo de la web, y la calculadora toma el valor nuevo. Un desarrollador solo haría falta para añadir otra clase de estructura. Dejamos una prueba con medidas conocidas que confirma el resultado.',
          },
        ],
      },
      python: {
        subtitulo: 'Liquidaciones de varias alhóndigas, jornales e insumos reunidos para saber qué dejó cada invernadero.',
        description:
          'Programador Python en Vícar: reúne liquidaciones, jornales y facturas de tu explotación en un informe por cultivo, revisable y sin teclear dos veces.',
        negocio: 'Explotación familiar de invernaderos',
        encargo:
          'Llevamos género a tres sitios, cada uno liquida con su papel, y al cerrar la campaña no sé si ganó más el calabacín o el pimiento.',
        solucion: [
          'Guardarías los PDF de liquidación en una carpeta; el script reconocería de qué alhóndiga son y sacaría fecha, producto, categoría, kilos y descuentos.',
          'Cruzaría esos kilos con jornales, semilla, abono y plástico anotados por invernadero, usando una hoja corta que rellenáis una vez por semana.',
          'Obtendrías un cuadro por cultivo y otro por finca, con las líneas sin asignar aparte para decidir en familia dónde van.',
        ],
        desarrollo:
          'Quien cultiva en Llanos de Vícar o en Barrio de Archilla suele saber muy bien cuántos kilos salieron y bastante peor qué costó sacarlos. Los números existen, repartidos entre liquidaciones, facturas de suministros y la libreta de jornales. Un programador Python en Vícar los juntaría sin cambiar tu manera de trabajar, empezando por los documentos de la campaña pasada. El desarrollo sería un programa instalado en tu ordenador, que lee carpetas y escribe un Excel.',
        noConviene:
          'Si todo tu género va a una sola cooperativa y su aplicación ya enseña liquidaciones y gastos, úsala. El cruce propio interesa cuando hay varios destinos o varios socios familiares.',
        codigo: [
          "for pdf in carpeta.glob('*.pdf'):",
          '  filas = leer_liquidacion(pdf)',
          '  campana.extend(filas)',
          'tabla = pd.DataFrame(campana)',
          "print(tabla.groupby('cultivo').sum())",
        ],
        flujo: ['Liquidación', 'Gastos', 'Cruce', 'Informe'],
        preguntas: [
          {
            q: '¿Sirve para PDF escaneados o solo para los que traen texto?',
            a: 'Los que vienen del programa de la alhóndiga se leen con bastante fiabilidad. En los escaneados hay que reconocer el texto antes y los kilos pueden bailar, así que el script compara la suma con el total impreso y aparta los que no casan.',
          },
          {
            q: '¿Podría mi hija añadir un gasto desde el teléfono?',
            a: 'Sí, rellenando la misma hoja compartida que lee el programa. Se elegirían invernadero y tipo de gasto de una lista para no escribir el mismo concepto de cinco formas. El informe se recalcula al abrirlo, y cualquier cambio queda con su autor y su fecha.',
          },
        ],
      },
      genai: {
        subtitulo: 'Facturas fotografiadas que llegan leídas y con un asiento sugerido para que la persona decida.',
        description:
          'Desarrollo con IA generativa en Vícar: lectura de facturas, clasificación de documentos y borradores para gestorías, con validación humana obligatoria.',
        negocio: 'Gestoría de barrio en La Gangosa',
        encargo:
          'Los autónomos nos traen una bolsa de tiques o nos los mandan torcidos al móvil, y en trimestre pasamos las tardes tecleando proveedores y bases.',
        solucion: [
          'Cada cliente enviaría las fotos a una dirección propia; el modelo leería proveedor, fecha, base e impuesto y señalaría los campos borrosos.',
          'Un programa normal comprobaría sumas, NIF y duplicados, porque esas cuentas no se dejan a un modelo de lenguaje, y propondría cuenta contable.',
          'La persona de la gestoría validaría cada documento viendo la foto al lado, y solo lo aceptado pasaría a A3, Sage o similar.',
        ],
        desarrollo:
          'El fontanero que lleva la oficina en la furgoneta no va a ordenar papeles por mucho que se le pida, así que el desarrollo debe aceptar el desorden. En Vícar, con autónomos repartidos entre Congo-Canal, La Envía y Las Cabañuelas, una gestoría puede ofrecer un buzón de fotos en lugar de la bolsa. La IA generativa aporta la lectura flexible de tiques distintos; la programación clásica pone las comprobaciones, el historial y el envío al programa contable.',
        noConviene:
          'Si tus clientes ya facturan con un programa que exporta ficheros, conecta ese programa y olvida las fotos. Tampoco conviene si nadie va a revisar: un asiento sin mirar es un riesgo.',
        codigo: [
          "campos = ['nif', 'base', 'iva']",
          'leido = modelo.leer(foto, campos)',
          "suma = leido['base'] + leido['iva']",
          'ok = suma == total_impreso(foto)',
          'enviar_a_revision(leido, cuadra=ok)',
        ],
        flujo: ['Foto', 'Lectura', 'Validación', 'Contabilidad'],
        preguntas: [
          {
            q: '¿Qué precisión tiene leyendo tiques arrugados o descoloridos?',
            a: 'No podemos prometer un acierto, porque depende del papel y de la foto. Lo razonable es probar con una muestra vuestra y mirar qué campos falla. Con ese ensayo decides si te ahorra trabajo, y en cualquier caso todo pasa por validación antes de contabilizar.',
          },
          {
            q: '¿Un freelance puede integrar esto con nuestro programa contable?',
            a: 'Casi todos admiten importar asientos o facturas desde un fichero, y algunos tienen API. Lo comprobaríamos con tu versión concreta. La integración se limita a entregar lo validado; cierres, modelos y presentaciones seguirían haciéndose como ahora, dentro del programa y por la persona responsable.',
          },
        ],
      },
    },
  },

  'nijar': {
    zona: {
      subtitulo: 'Soluciones de código para alhóndigas, talleres, alojamientos y guías que trabajan muy lejos unos de otros.',
      description:
        'Programador web en Níjar para conectar reservas, almacenes, talleres y agendas: desarrollo a medida desde Vera sobre los programas que ya tienes.',
      parrafos: [
        'El término de Níjar pasa de seiscientos kilómetros cuadrados, y dentro caben la alhóndiga de Campohermoso, un torno de alfarero en la villa y una caseta de kayaks en Las Negras. A efectos de programación son mundos separados: uno pesa camiones, otro vende piezas que no se repiten y el tercero mira el parte de viento antes de confirmar. Por eso empezamos yendo al detalle del oficio.',
        'Las distancias también cuentan. Si tu personal va de San Isidro a San José, lo que se apunta en papel tarda en llegar a la oficina, y hay playas y pistas donde el móvil se queda sin señal. Programamos pensando en eso: formularios que guardan aunque no haya cobertura, avisos que se reenvían y datos que se ordenan cuando vuelve la conexión, sin pedir a nadie que repita el trabajo.',
      ],
      desarrollo: [
        'Hay dos temporadas que no coinciden. En el Parque la faena se concentra de primavera a septiembre; en los invernaderos empieza cuando se van los visitantes. El desarrollo web a medida en Níjar se planifica según la tuya: a un guía le conviene tener la herramienta probada antes de Semana Santa, y a un almacén de Pueblo Blanco, antes de que entren las primeras partidas de otoño.',
        'Estamos en Vera, a unos 43 kilómetros, de modo que podemos vernos en tu empresa, en nuestra oficina o por videollamada, lo que prefieras. Una visita vale la pena cuando hay que ver una báscula, una línea de confección o cómo se entregan las llaves. El resto se revisa en pantalla, con una copia de tus datos y siempre hablando con la persona que programa.',
      ],
      encargos: [
        {
          t: 'Partes de viajeros del hostal',
          d: 'Enviar los datos de entrada al registro oficial de hospedaje desde el formulario que el huésped rellena antes de llegar, con control de documentos incompletos.',
        },
        {
          t: 'Grúa y taller en ruta',
          d: 'Recibir la ubicación de un coche averiado en una pista, saber quién está más cerca y abrir el parte antes de que la grúa vuelva.',
        },
        {
          t: 'Normas de finca traducidas',
          d: 'Preparar las instrucciones de entrada al invernadero en varios idiomas, accesibles con un código QR, y dejar constancia de que cada trabajador las ha abierto.',
        },
        {
          t: 'Piezas únicas sin doble venta',
          d: 'Retirar de la web la pieza de barro que se acaba de vender en el taller, para que nadie la compre también desde otra ciudad.',
        },
      ],
      codigo: [
        "const cola = abrir('partes');",
        'async function guardar(parte) {',
        '  cola.push(parte);',
        '  if (navigator.onLine) enviar(cola);',
        '}',
      ],
      flujo: ['Parte sin red', 'Cola local', 'Oficina', 'Archivo'],
      preguntas: [
        {
          q: '¿Puede venir el programador a ver el almacén o el alojamiento?',
          a: 'Sí, cuando ayude a entender el trabajo. Desde Vera el trayecto es asumible y preferimos mirar una vez cómo se hace antes que imaginarlo. Para el seguimiento basta una videollamada corta, y si te cuadra pasar por nuestra oficina también puedes.',
        },
        {
          q: '¿Se puede programar algo que funcione sin cobertura en las calas?',
          a: 'Hasta cierto punto. Una web puede guardar formularios, listas y mapas en el teléfono y enviarlos después, siempre que se haya abierto antes con conexión. Lo que no puede es confirmar en directo una plaza o un pago. Conviene separar qué necesita red y qué no.',
        },
        {
          q: '¿Trabajáis con artesanos que no quieren complicarse con tecnología?',
          a: 'Precisamente ahí preferimos tocar poco. A veces el encargo es que una foto enviada por mensaje se convierta en ficha de producto, o que las ventas del taller descuenten solas de la web. El oficio no cambia; desaparece la parte de teclear al final del día.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Cajas de temporada que cambian cada semana sin desmontar la tienda que ya vende por ti.',
        description:
          'Programador WordPress en Níjar: adapta WooCommerce a cajas de temporada, cortes de pedido y rutas de entrega para productores con venta directa.',
        negocio: 'Huerta ecológica con venta directa',
        encargo:
          'Vendemos cajas de verdura desde El Barranquete y cada lunes cambio a mano los productos, el cupo y las zonas de reparto, y siempre se me olvida algo.',
        solucion: [
          'Crearíamos en WordPress una pantalla de cosecha donde anotas qué hay, cuántas cajas salen y hasta qué hora se admiten pedidos.',
          'La tienda compondría sola la caja de la semana, ofrecería cambios entre productos equivalentes y cerraría la venta al agotarse el cupo.',
          'Tras el corte, tendrías la lista de recolección por bancal, las etiquetas de cada caja y el orden de entrega por pueblos.',
        ],
        desarrollo:
          'WooCommerce está pensado para productos que siempre están, y una huerta funciona al contrario: el calabacín sobra un jueves y falta el lunes. En vez de pelear con variaciones y existencias, el desarrollo a medida añade un concepto nuevo, la caja, que se rellena según la cosecha. Un programador WordPress en Níjar lo haría como extensión independiente, y la suscripción, el pago con tarjeta y los correos seguirían a cargo de la tienda actual.',
        noConviene:
          'Con veinte cajas y clientes conocidos, un formulario y una lista de mensajes dan menos trabajo que cualquier extensión. Programar interesa si rechazas pedidos o repites errores cada semana.',
        codigo: [
          "$cupo = get_option('cajas_semana');",
          "$hechos = contar_pedidos('caja');",
          '$quedan = max(0, $cupo - $hechos);',
          "update_option('caja_libre', $quedan);",
          "printf('Quedan %d', $quedan);",
        ],
        flujo: ['Cosecha', 'Caja semanal', 'Corte', 'Reparto'],
        preguntas: [
          {
            q: '¿Puede el cliente quitar de la caja una verdura que no le gusta?',
            a: 'Sí, dentro de las reglas que pongas: un cambio por caja, solo entre productos del mismo grupo y mientras quede género. La extensión recalcula la lista de recolección con cada cambio. Si nadie toca nada, sale la composición que marcaste el lunes.',
          },
          {
            q: '¿Qué pasa con los pedidos si una tormenta estropea la cosecha?',
            a: 'Desde la pantalla de cosecha podrías sustituir el producto perdido en todas las cajas pendientes o anular las que no puedas servir. La tienda avisaría por correo con el motivo y prepararía la devolución para que la confirmes, sin ir pedido por pedido.',
          },
        ],
      },
      react: {
        subtitulo: 'Profesionales, salas y aparatos en una agenda única que se mueve arrastrando citas.',
        description:
          'Desarrollo React en Níjar: agendas y paneles interactivos para centros de salud y empresas con varios profesionales, sobre la base que ya tienen.',
        negocio: 'Centro de fisioterapia en Campohermoso',
        encargo:
          'Somos cuatro fisios con dos salas en Campohermoso y un día por semana en San Isidro, y cada uno lleva su calendario; el ecógrafo se nos solapa.',
        solucion: [
          'Pintaríamos un día completo con una columna por profesional y otra por aparato, leyendo los calendarios que cada cual utiliza ahora mismo.',
          'Al arrastrar una cita, la pantalla comprobaría sala, ecógrafo y desplazamiento entre núcleos, y rechazaría el hueco explicando con qué choca.',
          'Recepción tendría permiso para mover; cada profesional, para su columna, y los pacientes recibirían el cambio solo cuando alguien pulse avisar.',
        ],
        desarrollo:
          'Un aparato compartido es el invitado invisible de muchas agendas: nadie le reserva hora hasta que hacen falta dos a la vez. El desarrollo React en Níjar para un centro de este tipo mostraría personas, salas y equipos con el mismo peso, y daría la respuesta al soltar la cita. Nada de historia clínica: esa información se queda en el programa sanitario. Aquí solo viajan iniciales, tratamiento previsto y duración, lo justo para ordenar el día.',
        noConviene:
          'Para una consulta con un solo profesional, la agenda del programa sanitario o un calendario corriente bastan. Y si ese programa ya gestiona recursos compartidos, lo sensato es configurarlo bien.',
        codigo: [
          'function soltar(cita, columna) {',
          '  const choque = chocan(cita, columna)',
          '  if (choque) return avisar(choque)',
          "  despachar({ tipo: 'mover', cita })",
          '}',
        ],
        flujo: ['Cita', 'Sala y equipo', 'Comprobación', 'Aviso'],
        preguntas: [
          {
            q: '¿Los pacientes podrían pedir hora por su cuenta en esa agenda?',
            a: 'Podrían proponer un hueco desde la web, viendo solo los compatibles con el tratamiento, y recepción lo confirmaría. Abrir la agenda entera trae citas mal elegidas, sobre todo si el tratamiento requiere un equipo. Empezaríamos por el uso interno y después lo hablamos.',
          },
          {
            q: '¿Funcionaría en la consulta de San Isidro si falla internet?',
            a: 'La agenda del día quedaría cargada en la tableta para consultarla, y los cambios se anotarían como pendientes. Al volver la línea se comparan con los hechos en Campohermoso; si dos personas movieron la misma cita, la aplicación pregunta en lugar de pisar una.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Reservas, guías, material y parte de viento hablando entre sí antes de que llegue el grupo.',
        description:
          'Programador Node.js en Níjar: sincroniza reservas de portales, cuadrante de guías y previsión de AEMET para empresas de actividades del Parque.',
        negocio: 'Rutas en kayak y snorkel',
        encargo:
          'Las salidas se venden por la web y por dos portales, y si entra viento aviso yo a los clientes uno a uno mientras cargo los kayaks.',
        solucion: [
          'Un servicio reuniría las reservas de cada canal, descontaría plazas en los demás y asignaría kayaks, neoprenos y guía según el grupo.',
          'Varias veces al día leería la previsión marítima de AEMET para la zona y marcaría las salidas que superan el umbral que tú fijas.',
          'Si decides suspender, un solo botón ofrecería a los apuntados otra fecha o la devolución, en su idioma, y liberaría guías y material.',
        ],
        desarrollo:
          'En Las Negras o San José la mañana puede torcerse con un cambio de viento, y entonces lo difícil es avisar a todos a tiempo. El desarrollo a medida con Node.js en Níjar ataría tres relojes: el de los portales, el de los guías y el del mar. La decisión de salir es siempre de quien guía; el programa reúne datos, propone y reparte mensajes. También guarda quién avisó a quién, que se agradece cuando alguien reclama.',
        noConviene:
          'Si haces una salida diaria con un guía y vendes solo por teléfono, basta un mensaje preparado. La sincronización pesa cuando coinciden varios canales, grupos y material limitado.',
        codigo: [
          'const mar = await aemet.costa(zona)',
          'const riesgo = mar.viento.some(supera)',
          'const hoy = salidas.filter(deHoy)',
          'for (const s of hoy) marcar(s, riesgo)',
          'await panel.publicar(hoy)',
        ],
        flujo: ['Portales', 'Plazas y viento', 'Decisión', 'Avisos'],
        preguntas: [
          {
            q: '¿Los portales de actividades permiten sincronizar plazas?',
            a: 'Varios ofrecen conexión para operadores, aunque cada uno pone sus condiciones y a veces exige una aprobación previa. Revisaríamos los tuyos antes de comprometernos. Si alguno no abre nada, se lee su correo de confirmación y se te pide cerrar allí las plazas a mano.',
          },
          {
            q: '¿Puede el sistema cancelar una salida automáticamente por mal tiempo?',
            a: 'Técnicamente podría, pero no lo recomendamos. La previsión cubre una zona amplia y una cala abrigada puede estar tranquila mientras en otra no se puede entrar. Proponemos que el programa alerte con antelación y que la persona responsable de la actividad pulse la decisión.',
          },
        ],
      },
      astro: {
        subtitulo: 'Una web que se abre con poca señal y enseña qué pescado ha entrado hoy.',
        description:
          'Programador Astro en Níjar: cambia una web lenta por páginas estáticas que abren con poca cobertura, conservando direcciones, idiomas y tu dominio.',
        negocio: 'Restaurante de pescado en Agua Amarga',
        encargo:
          'La gente nos busca desde la carretera del Parque, con una raya de cobertura, y la web se queda pensando con un vídeo enorme de la playa.',
        solucion: [
          'Quitaríamos vídeo y efectos, prepararíamos cuatro páginas esenciales y comprobaríamos el peso simulando una conexión mala, como la de muchas curvas del camino.',
          'La pizarra del día saldría de una hoja que rellena cocina; al guardarla, Astro volvería a generar únicamente ese contenido y lo publicaría.',
          'Las direcciones enlazadas en guías y mapas se mantendrían, lo mismo que las versiones en inglés y francés que ya tienen visitas.',
        ],
        desarrollo:
          'Llegar a Agua Amarga lleva un rato y conviene saber antes si hay mesa, qué pescado queda y dónde se aparca. Ese visitante mira el móvil en el asiento de al lado, con la señal justa. Una página estática le manda texto primero y fotos después, y si la conexión se corta conserva lo leído. El desarrollo Astro en Níjar interesa a restaurantes, campings y tiendas del Parque cuyo contenido cabe en pocas páginas y se consulta mucho en ruta.',
        noConviene:
          'Si pretendes que la web gestione turnos, fianzas y lista de espera, hará falta un sistema de reservas. Astro puede enlazarlo o incrustarlo, aunque no ocuparse de él.',
        codigo: [
          'const hoja = await fetch(PIZARRA)',
          'const platos = await hoja.json()',
          'const hoy = platos.filter(disponible)',
          'const carta = hoy.map(sinFoto)',
          'export const prerender = true',
        ],
        flujo: ['Cocina', 'Hoja del día', 'Página ligera', 'Visitante'],
        preguntas: [
          {
            q: '¿Cuánto tarda en verse un cambio de la pizarra?',
            a: 'El sitio tiene que volver a generarse, y en una web de este tamaño suele ser cuestión de unos minutos, no de segundos. Para platos que se acaban a mitad de servicio puede añadirse un aviso pequeño que se lee aparte, sin reconstruir nada.',
          },
          {
            q: '¿Perderíamos las fotos buenas del restaurante al aligerar la web?',
            a: 'Se quedan, en formatos modernos y al tamaño que pide cada pantalla. Quien entra con buena conexión verá la galería completa; quien viene con poca señal recibe antes el teléfono, el horario y cómo llegar. El vídeo puede seguir enlazado, sin cargarse solo.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Catálogo abierto de escenarios y sala privada donde cada productora prepara su rodaje.',
        description:
          'Desarrollo Next.js en Níjar: catálogo público que Google puede leer y zona privada por cliente para rodajes, eventos y empresas de servicios.',
        negocio: 'Localizaciones para rodajes',
        encargo:
          'Buscamos localizaciones para rodajes en el Parque y mando carpetas enormes a cada productora; luego no sé quién vio qué ni qué finca descartaron.',
        solucion: [
          'Publicaríamos una ficha por tipo de paisaje, como ramblas, cortijos, calas o ruinas mineras, sin desvelar accesos ni datos del propietario.',
          'Cada productora recibiría una sala con su selección, fotos grandes, planos de sol, notas y un voto sencillo por escenario y jornada.',
          'Los permisos, contactos y condiciones quedarían ligados a cada lugar, visibles según el papel: localizador, producción o propietario de la finca.',
        ],
        desarrollo:
          'Rodalquilar, los cortijos y las ramblas llevan décadas saliendo en pantalla, y quien trabaja de localizador maneja material que no debería ir suelto por enlaces de descarga. Next.js separa bien lo que debe encontrar una productora desde Google de lo que solo enseñas cuando hay proyecto. Dentro del desarrollo Next.js en Níjar incluiríamos caducidad de salas, marcas de agua y un registro de visitas, para que cada equipo vea su versión y tú sepas qué se ha mirado.',
        noConviene:
          'Si atiendes tres rodajes al año, una carpeta protegida y una presentación cuidada cumplen. Desarrollar salas privadas compensa cuando se solapan proyectos, hay confidencialidad y varias personas opinan.',
        codigo: [
          'const sala = await leerSala(token)',
          'if (sala.caducada) notFound()',
          'const fotos = sala.fotos.map(conMarca)',
          'await apuntarVisita(sala.id, equipo)',
          'return Seleccion({ fotos, sala })',
        ],
        flujo: ['Catálogo', 'Sala privada', 'Votos', 'Plan de rodaje'],
        preguntas: [
          {
            q: '¿Se pueden proteger las fotos de una finca privada?',
            a: 'Se sirven solo a usuarios con sala activa, con marca de agua y sin enlace directo al original. Ninguna web impide una captura de pantalla, y conviene decirlo al propietario. Lo que sí queda es constancia de quién accedió, cuándo y a qué escenario.',
          },
          {
            q: '¿La parte abierta ayudaría a que nos encuentren productoras de fuera?',
            a: 'Puede ayudar si cada ficha explica algo útil: orientación, luz por estación, superficie para camiones o ruido cercano. Con Next.js esas páginas llegan completas al buscador y en varios idiomas. El resultado depende también de la competencia, así que no garantizamos posiciones.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Un mapa de rutas que cuenta desnivel y batería dentro de la web que ya alquila.',
        description:
          'Programador JavaScript en Níjar: mapas, filtros y calculadoras para tu web actual, como rutas en bici eléctrica con autonomía y puntos de agua.',
        negocio: 'Alquiler de bicicletas eléctricas',
        encargo:
          'Alquilo bicis eléctricas en San José y todos preguntan lo mismo: si llegan al faro y vuelven, si hay cuestas y dónde pueden beber agua.',
        solucion: [
          'Prepararíamos el trazado de cada ruta con distancia, desnivel, firme y fuentes o bares, a partir de archivos GPX que tú mismo recorras.',
          'El visitante filtraría por tiempo, nivel y salida, y vería un margen prudente de batería según modelo de bici y viento previsto.',
          'Al elegir, el formulario de alquiler se abriría con la ruta anotada, y el cliente podría descargarla para llevarla sin conexión.',
        ],
        desarrollo:
          'Las preguntas de mostrador son buen guion para programar: ya sabes cuáles llegan y qué respondes. Con JavaScript esas respuestas pasan a un mapa dentro de la página de siempre, sin aplicación que descargar. El cálculo de batería se mantendría conservador, porque una pista con arena cambia las cuentas. Un programador JavaScript en Níjar dejaría las rutas en archivos editables, y así podrías retirar en verano las que tengan el paso regulado o cortado.',
        noConviene:
          'Si recomiendas dos rutas y las explicas en persona, un par de fichas con mapa impreso es suficiente. Tampoco sirve como navegación guiada: para eso existen aplicaciones especializadas.',
        codigo: [
          "const ruta = await leerGpx('faro.gpx')",
          'const subida = sumarDesnivel(ruta)',
          'const gasto = subida * peso * factor',
          'const resto = bateria - gasto - margen',
          'pintar(mapa, ruta, resto)',
        ],
        flujo: ['Track GPX', 'Desnivel', 'Batería', 'Alquiler'],
        preguntas: [
          {
            q: '¿El mapa depende de un servicio externo que pueda fallar?',
            a: 'Usaríamos cartografía abierta y, si quieres, una copia de las teselas de tu zona alojada junto a la web. Así no dependes de una clave ajena para mostrar las rutas. La previsión del viento sí viene de fuera; si no responde, se oculta.',
          },
          {
            q: '¿Qué responsabilidad tengo si alguien se queda sin batería?',
            a: 'Eso debe mirarlo tu asesoría, y el texto del mapa tendría que decir que es una estimación. Por nuestra parte redondeamos siempre hacia el lado prudente, mostramos los supuestos usados y dejamos visible el teléfono de asistencia. La última palabra la tienes en mostrador.',
          },
        ],
      },
      python: {
        subtitulo: 'Registros de distintos programadores de riego unidos en un informe semanal para cada agricultor.',
        description:
          'Programador Python en Níjar: transforma registros de riego, analíticas y Excel de campo en informes claros para asesorías y fincas del municipio.',
        negocio: 'Asesoría de riego en San Isidro',
        encargo:
          'Llevo el riego de muchas fincas, cada cabezal exporta un archivo distinto y el domingo monto los informes pegando gráficas en un documento, uno por agricultor.',
        solucion: [
          'Definiríamos un lector por modelo de cabezal que entienda sus fechas, unidades y huecos, y guarde los datos en una tabla común por sector.',
          'El programa calcularía volumen, conductividad, pH y drenaje por sector, y los enfrentaría a la consigna que hayas escrito para ese cultivo.',
          'Cada lunes tendrías un PDF por finca con gráficas y desviaciones marcadas, más un hueco para tu comentario, que nadie escribe por ti.',
        ],
        desarrollo:
          'Entre Campohermoso, San Isidro y Pueblo Blanco un mismo técnico puede visitar cabezales muy diferentes en una mañana. Lo que le pagan es interpretar, y el domingo se le va copiando columnas. Un programador Python en Níjar le quitaría esa parte con un proceso que lee carpetas, avisa de sensores que dan siempre el mismo valor y monta el informe. El criterio agronómico queda fuera del código, escrito por el asesor en una hoja de consignas.',
        noConviene:
          'Si todos tus agricultores usan el mismo fabricante y su plataforma ya envía informes, aprovéchala. Programarlo tampoco resuelve sondas mal calibradas: saldrían gráficas impecables con datos falsos.',
        codigo: [
          'riego = leer_cabezal(ruta, modelo)',
          "dia = riego.resample('D').mean()",
          'falla = dia.ce.std() == 0',
          "grafica = dia[['ce', 'ph']].plot()",
          'informe.guardar(grafica, falla)',
        ],
        flujo: ['Cabezal', 'Tabla común', 'Consigna', 'Informe PDF'],
        preguntas: [
          {
            q: '¿Hay que descargar los archivos finca por finca?',
            a: 'Depende del equipo. Algunos cabezales envían datos a una nube con acceso por API y otros guardan en una tarjeta. Automatizaríamos los primeros; para los segundos bastaría soltar el archivo en una carpeta con el nombre de la finca, y el resto sigue solo.',
          },
          {
            q: '¿Se podría añadir más adelante la previsión meteorológica?',
            a: 'Sí, como una columna más. AEMET publica datos que pueden consultarse con una clave, y cruzarlos con el riego aplicado ayuda a explicar una semana rara. Lo dejaríamos para después de comprobar que la lectura de cabezales es fiable, que es la base.',
          },
        ],
      },
      genai: {
        subtitulo: 'Notas de voz del artesano convertidas en borradores de ficha, fieles al oficio y en varios idiomas.',
        description:
          'Desarrollo con IA generativa en Níjar: pasa notas de voz y fotos a borradores de ficha en varios idiomas para artesanía, con revisión de tu equipo.',
        negocio: 'Tienda de jarapas y esparto',
        encargo:
          'Tengo cientos de piezas sin describir, yo sé contarlas de palabra pero no me siento a escribir, y las traducciones automáticas llaman alfombra a todo.',
        solucion: [
          'Grabarías una nota corta por pieza, con materiales, telar, medidas y uso, y el sistema la transcribiría junto a su fotografía y referencia.',
          'El modelo redactaría una ficha usando solo lo dicho y un glosario tuyo, donde jarapa, urdimbre o pleita no se traducen a la ligera.',
          'Revisarías el español primero; con él aprobado saldrían borradores en inglés, francés o alemán, pendientes de alguien que lea bien cada lengua.',
        ],
        desarrollo:
          'En la villa, quien vende suele saber de qué telar salió cada pieza, y esa información se pierde al subirla a la web con tres palabras. El desarrollo a medida con IA generativa en Níjar partiría de la voz: hablas mientras colocas género y luego corriges un texto corto. Las reglas prohíben inventar antigüedad, técnica o procedencia. Cada borrador enlaza la grabación de la que sale, y sin tu visto bueno no entra en la tienda.',
        noConviene:
          'Con pocas piezas al mes, dictar y repasar con un corrector es igual de rápido. No lo usaríamos para certificar autoría ni origen, datos que deben salir de tus documentos.',
        codigo: [
          'GLOSARIO: jarapa, pleita, urdimbre',
          'ENTRADA: nota de voz transcrita',
          'SALIDA: ficha breve, sin adjetivos',
          'PROHIBIDO: suponer edad, autor, origen',
          'AL FINAL: lista de lo que no sabes',
        ],
        flujo: ['Nota de voz', 'Borrador', 'Corrección', 'Ficha'],
        preguntas: [
          {
            q: '¿No sonarán todas las fichas iguales si las escribe una IA?',
            a: 'Es un riesgo real. Se reduce partiendo de tu propia manera de contarlo, dando ejemplos de fichas que te gusten y limitando adjetivos. Si la nota dice poco, la ficha será corta. Preferimos una descripción escueta y cierta a un párrafo adornado.',
          },
          {
            q: '¿Puede integrarse con mi tienda en WooCommerce o Shopify?',
            a: 'Sí, ambas tienen API para crear productos en borrador. El texto aprobado se guardaría allí con su referencia, fotos y medidas, y tú decidirías cuándo publicarlo. Si ya tienes fichas antiguas, el sistema las mostraría al lado para completarlas, sin sobrescribir nada.',
          },
        ],
      },
    },
  },
};
