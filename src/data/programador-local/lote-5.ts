/* Lote 5: Albox, Macael, Olula del Río y Cantoria. Escrito a mano; los
   encargos son ejemplos, no clientes. */
import type { PuebloProg } from './tipos';

export const PROG_5: Record<string, PuebloProg> = {
  albox: {
    zona: {
      subtitulo:
        'Cambiamos, conectamos y ampliamos lo que tu negocio ya usa, sin obligarte a empezar otra vez.',
      description:
        'Programador web en Albox para negocios que ya tienen web, tienda o programa: cambios, integración con tu gestión y desarrollo a medida desde Vera.',
      parrafos: [
        'Albox vende para medio Almanzora: al mercado del martes y a sus tiendas se acerca gente de Arboleas, Zurgena o Cantoria, y muchas familias británicas de los cortijos piden las cosas en inglés. El negocio que atiende a todos suele ir con una web de hace años, un TPV, dos hojas de cálculo y WhatsApp. Un programador web trabaja justo en las costuras: lo que no se habla entre sí y alguien copia a mano cada tarde.',
        'Fuera del casco hay otra realidad. De La Aljambra a Locaiba, pasando por El Cañico o Las Labores, abundan los autónomos que hacen avisos, reparten o mantienen casas cuyo dueño pasa temporadas fuera. Allí la faena es distinta: partes rellenados desde el coche, direcciones por coordenadas porque el camino no tiene número, y un cliente que agradece recibir el justificante en su idioma.',
      ],
      desarrollo: [
        'Desarrollo web a medida en Albox significa, casi siempre, respetar lo que ya funciona. Si el WooCommerce cobra bien pero no sabe de existencias, se le añade esa parte; si la agenda sirve y falla el recordatorio, se toca el recordatorio. Empezamos mirando tus programas contigo, en tu empresa, en Vera o por videollamada, y apuntamos qué dato nace dónde y quién lo vuelve a teclear después.',
        'Con ese dibujo delante se decide la herramienta: un plugin, una tarea programada, un pequeño panel o nada, porque a veces basta con configurar bien lo que pagas. La propuesta llega cerrada por escrito, con lo que entra y lo que queda fuera. El código y las claves quedan a tu nombre, para que otra empresa de desarrollo pueda continuar el trabajo si un día lo prefieres.',
      ],
      encargos: [
        {
          t: 'Existencias entre mostrador y web',
          d: 'Una mercería vende el último ovillo en el local y la tienda online lo sigue ofreciendo hasta la noche; haría falta descontarlo al pasar por caja.',
        },
        {
          t: 'Reservas de mesa en inglés',
          d: 'Un bar de tapas recibe reservas por tres sitios distintos; se podrían reunir en una lista única, con aforo por turno y confirmación en la lengua de quien llama.',
        },
        {
          t: 'Partes de limpieza de piscinas',
          d: 'Quien cuida piscinas entre La Rambla y Llano de los Olleres rellenaría el parte en el móvil, y el propietario recibiría el aviso con foto aunque viva en otro país.',
        },
        {
          t: 'Catálogo de un marmolista',
          d: 'Un taller que trabaja piedra de Macael enseña sus acabados en un PDF antiguo; convendría pasarlos a fichas que su equipo actualice sin depender de nadie.',
        },
      ],
      codigo: [
        '// Caja y web comparten existencias',
        'const venta = await tpv.ultimaVenta();',
        'await tienda.descontar(venta.sku, 1);',
        'if (venta.quedan === 0)',
        '  await tienda.agotar(venta.sku);',
      ],
      flujo: ['Caja', 'Existencias', 'Tienda online', 'Cliente avisado'],
      preguntas: [
        {
          q: '¿Tocáis una web de Albox que hizo otra agencia?',
          a: 'Sí, aunque no la hiciéramos nosotros. Pedimos los accesos, revisamos versión, plugins y copias, y te decimos con franqueza si merece la pena seguir sobre ella. Los cambios se prueban en un duplicado y se publican cuando los das por buenos. Si el autor anterior dejó documentación, la aprovechamos; si falta, la escribimos.',
        },
        {
          q: 'Tengo la tienda llena los martes, ¿cuándo se publican los cambios?',
          a: 'Elegimos contigo un rato tranquilo, lejos del día de mercado y de las horas de caja. Antes se guarda una copia completa y se pacta cómo volver atrás. Las dudas las respondemos en menos de cuatro horas laborables, así que no hace falta esperar a una visita para avanzar.',
        },
        {
          q: '¿Un programador freelance o un estudio pequeño para una pyme del Almanzora?',
          a: 'Depende de la continuidad que necesites. Con nosotros hablas con quien programa, igual que con un autónomo, y además queda todo documentado para que no dependa de una sola memoria. Para una chapuza puntual cualquiera de los dos vale; para conectar caja, almacén y web, pide papeles y accesos propios.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo:
          'Tu WooCommerce aprende a apartar pedidos para recogerlos en mostrador, sin rehacer la tienda entera.',
        description:
          'Programador WordPress en Albox: añadimos recogida en tienda, reservas de mercado y control de existencias a tu WooCommerce sin tirar la web que ya usas.',
        negocio: 'Ferretería con tienda online',
        encargo:
          'Tengo WooCommerce desde hace años y la gente de los cortijos me pide cosas para recogerlas el martes. Acabo apuntándolo en una libreta y el pedido se mezcla con los envíos.',
        solucion: [
          'Clonar la tienda, medir qué plugins chocan y actualizar lo imprescindible, para trabajar sobre una réplica mientras el mostrador sigue cobrando como siempre.',
          'Programar un método de recogida propio: el comprador elige día, el artículo queda reservado y la etiqueta sale con nombre, cajón y teléfono.',
          'Añadir en el escritorio una lista del martes, con avisos por correo cuando el encargo está listo y caducidad si nadie pasa.',
        ],
        desarrollo:
          'El desarrollo WordPress a medida para una ferretería de Albox empieza por lo que no cabe en la ficha estándar: tornillería por unidades o por caja, mangueras cortadas al metro, llaves que se copian mientras esperas. Cada caso se resuelve con un plugin pequeño, separado del tema, y actualizar el diseño no lo rompe. También revisamos el buscador, porque quien baja desde Las Labores teclea el uso, «racor para goteo», y rara vez la referencia.',
        noConviene:
          'Si lo que necesitas es llevar almacén, compras y contabilidad, WordPress se queda corto y conviene un programa de gestión. Tampoco merece un plugin propio lo que ya resuelve una extensión mantenida.',
        codigo: [
          'function estado_apartado() {',
          "  $e['label'] = 'Apartado en caja';",
          "  $e['public'] = true;",
          "  register_post_status('wc-caja', $e);",
          '}',
        ],
        flujo: ['Pedido web', 'Apartado', 'Lista de martes', 'Recogida'],
        preguntas: [
          {
            q: '¿Podéis cambiar WooCommerce sin perder pedidos ni clientes?',
            a: 'Sí, porque el historial no se toca: se trabaja en una copia y, al publicar, solo se trasladan los cambios de código y configuración. Los encargos que entren entretanto siguen en la base de datos buena. Antes de dar el paso hacemos juntos una compra de prueba, recogida incluida.',
          },
          {
            q: 'Mi ferretería vende por metros, ¿lo admite un plugin a medida?',
            a: 'Lo admite. Se define la unidad mínima, el redondeo y cuánto resta del rollo cada corte, para que no prometas una manguera que ya no existe entera. El carrito mostraría metros y piezas por separado, y el albarán saldría con la medida escrita para quien prepara el pedido.',
          },
        ],
      },
      react: {
        subtitulo:
          'Una agenda común para cabinas, profesionales y avisos, montada dentro del programa que ya tenéis.',
        description:
          'Desarrollo React en Albox: agenda de varios profesionales en una pantalla, con cabinas, huecos y listas de espera, integrada en tu web o programa actual.',
        negocio: 'Centro de fisioterapia y podología',
        encargo:
          'Somos cuatro con horarios distintos y cada uno lleva su calendario. En recepción hay que abrir cuatro pestañas para saber si queda un hueco, y mientras la señora espera al teléfono.',
        solucion: [
          'Sentarnos con recepción y mirar cómo se da una cita real, con sus excepciones: primera visita larga, cabina ocupada, paciente que viene acompañado.',
          'Construir un cuadrante arrastrable que lea los calendarios existentes y coloree por cabina, para localizar el primer hueco útil sin saltar de ventana.',
          'Sumar una lista de espera que proponga a quién llamar cuando se cae una hora, dejando siempre la última palabra a la persona.',
        ],
        desarrollo:
          'La misma mañana, una consulta sanitaria de Albox puede recibir a un vecino del casco, a alguien de Saliente Bajo que aprovecha el viaje y a una residente británica que prefiere explicarse en inglés. Un desarrollo React a medida hace que el cuadrante lo tenga en cuenta: tiempo de desplazamiento, idioma, sesión doble. Los datos de salud se quedan en vuestro programa; la interfaz guarda lo mínimo para dibujar la hora, y cada perfil ve únicamente lo que le corresponde.',
        noConviene:
          'Si trabaja una sola persona y el calendario del móvil le basta, montar React sería matar moscas a cañonazos. Tampoco lo propondríamos para las páginas públicas de la clínica.',
        codigo: [
          'const [dia, setDia] = useState(hoy);',
          'const citas = useCitas(dia, cabinas);',
          'const libres = useMemo(buscarHuecos,',
          '  [citas, cabinas]);',
          'return Cuadrante({ citas, libres });',
        ],
        flujo: ['Calendarios', 'Cuadrante', 'Hueco libre', 'Cita dada'],
        preguntas: [
          {
            q: '¿Un desarrollador React puede leer nuestras agendas de Google u Outlook?',
            a: 'Ambas ofrecen una API que permite consultar y escribir eventos con permiso del titular. Cada profesional autorizaría su cuenta y podría retirarla cuando quisiera. El cuadrante mostraría «ocupado» en las horas personales, sin enseñar el motivo, y guardaría en la cuenta correcta lo que apunte recepción.',
          },
          {
            q: '¿Qué pasa con la agenda si se corta internet en la consulta?',
            a: 'La pantalla conservaría la última versión del día para consultarla, marcada como desactualizada, y dejaría en espera los cambios hasta recuperar conexión. Si alguien tocó la misma hora desde otro equipo, el programa enseñaría el choque para que recepción decida, en vez de pisar una de las dos.',
          },
        ],
      },
      nodejs: {
        subtitulo:
          'Tu cartera de inmuebles viaja sola a la web y a los portales, con cada cambio.',
        description:
          'Programador Node.js en Albox: integración de tu programa inmobiliario con web y portales, tareas programadas y avisos para no republicar fichas a mano.',
        negocio: 'Inmobiliaria de cortijos y casas',
        encargo:
          'Cada vez que un propietario cambia las condiciones tengo que corregir la ficha en el programa, en nuestra página y en tres portales. Siempre se queda alguno sin tocar y llaman por eso.',
        solucion: [
          'Nombrar una sola fuente de verdad, normalmente el gestor de cartera, y anotar qué campos exige cada destino y cuáles se traducen.',
          'Escribir un servicio Node que detecte altas, bajas y correcciones, las ponga en cola y reintente cuando un portal no responda.',
          'Preparar un registro diario en español llano con lo enviado, lo rechazado y el motivo, para arreglarlo antes de que pregunte un comprador.',
        ],
        desarrollo:
          'La vivienda dispersa de Albox complica las fichas: un cortijo en Locaiba se anuncia con parcela, pozo, acceso y escritura, datos que cada portal llama a su manera. El desarrollo Node.js a medida sirve de traductor entre esos vocabularios. Valida que no falte la superficie, redimensiona fotografías, respeta el texto inglés que escribisteis y retira el anuncio en todos los sitios al firmar. Si un canal no ofrece vía de integración, se indica y queda como tarea manual.',
        noConviene:
          'Con media docena de inmuebles y un solo portal, copiar a mano cuesta menos que mantener un servicio encendido. Mejor esperar, o usar la exportación que traiga tu programa.',
        codigo: [
          'cola.process(async function (ficha) {',
          "  const p = adaptar(ficha, 'portal');",
          "  await validar(p, ['m2', 'acceso']);",
          '  return portal.publicar(p);',
          '});',
        ],
        flujo: ['Gestor cartera', 'Validación', 'Cola', 'Portales'],
        preguntas: [
          {
            q: '¿Se puede automatizar un portal inmobiliario que solo admite fichero XML?',
            a: 'Sí, siempre que documente su formato. El servicio generaría el archivo con los inmuebles vigentes, lo dejaría en una dirección protegida y avisaría si el portal deja de leerlo. Los cambios tardarían lo que tarde su próxima lectura, de manera que conviene conocer ese ritmo desde el principio.',
          },
          {
            q: 'Trabajamos con compradores británicos, ¿también se sincroniza el texto en inglés?',
            a: 'Se trata como un campo más, con su propia revisión. Cuando alguien modifica la descripción castellana, la inglesa quedaría marcada como pendiente y no se enviaría hasta que la apruebe una persona. Así se evita anunciar en dos lenguas condiciones diferentes sobre la misma finca.',
          },
        ],
      },
      astro: {
        subtitulo:
          'De una página que tarda demasiado a un sitio estático ligero, con las mismas direcciones de siempre.',
        description:
          'Desarrollo Astro en Albox: pasamos la web pesada de tu empresa a un sitio estático rápido en el móvil, en español e inglés, y sin perder las URLs.',
        negocio: 'Instalador de placas solares',
        encargo:
          'Mi página lleva un constructor visual y un carrusel enorme. En un cortijo con poca cobertura no llega a abrirse, y el cliente inglés acaba pidiéndome las fotos por WhatsApp.',
        solucion: [
          'Recorrer la web actual, inventariar textos, imágenes y direcciones, y decidir con datos de Search Console qué conviene conservar, fundir o retirar.',
          'Rehacer cada plantilla en Astro con fotos adaptadas al tamaño del móvil, dejando JavaScript únicamente en el formulario de consulta.',
          'Publicar en paralelo, comparar enlace por enlace, programar las redirecciones necesarias y cambiar el dominio cuando todo responda igual.',
        ],
        desarrollo:
          'Quien instala autoconsumo entre La Aljambra y Llano de los Olleres vende con pruebas: tejado antes, tejado después, esquema del cuadro y respuesta en el idioma del dueño. Con un desarrollo Astro a medida, cada instalación sería un archivo sencillo que genera su ficha en español e inglés. No hay base de datos que atacar ni plugins que caduquen. Desde Albox podrías añadir trabajos con un pequeño editor conectado, y el sitio se recompondría solo.',
        noConviene:
          'Si cambias contenido varias veces al día o necesitas que los clientes entren con contraseña, un sitio estático te quedará pequeño y saldría mejor otra base.',
        codigo: [
          'const obras = await getCollection(',
          "  'instalaciones', enIngles);",
          'const lista = obras.sort(porFecha);',
          'const foto = lista.at(0).data.foto;',
          'const total = lista.length;',
        ],
        flujo: ['Web pesada', 'Inventario', 'Sitio estático', 'Redirección'],
        preguntas: [
          {
            q: 'Si migro a Astro, ¿pierdo las posiciones que tengo en Google?',
            a: 'El cambio se planea para que no haya motivo: mismas direcciones o redirección permanente, títulos equivalentes y contenido completo. Nadie puede garantizarte posiciones, pero sí vigilar errores de rastreo tras publicar y corregirlos. Guardamos la versión anterior por si hiciera falta consultar una página olvidada.',
          },
          {
            q: '¿Quién añade las fotos de cada tejado cuando acabe el programador?',
            a: 'Tú mismo. Dejaríamos un formulario privado con campo de imagen, potencia, paraje y comentario en ambos idiomas. Al guardar, se regenera la ficha y la foto se recorta sola al tamaño correcto. También recibirías una guía breve, escrita para alguien que no quiere ver código.',
          },
        ],
      },
      nextjs: {
        subtitulo:
          'Guías públicas que aparecen en Google y una zona reservada para cada cliente, todo junto.',
        description:
          'Programador Next.js en Albox: artículos que posicionan y área privada para clientes con documentos, vencimientos y permisos, todo en un mismo proyecto.',
        negocio: 'Asesoría fiscal bilingüe',
        encargo:
          'Los residentes extranjeros me mandan recibos por correo, WhatsApp y hasta en papel. Quiero que cada uno entre en mi web, vea qué le falta y lo suba sin llamarme.',
        solucion: [
          'Separar lo abierto de lo reservado: guías sobre trámites para quien busca, y expediente personal para quien ya firmó contigo.',
          'Programar el acceso con correo verificado, una carpeta por ejercicio y una lista de papeles pendientes que cambia de color al recibirlos.',
          'Enlazar la subida con tu disco o tu programa de despacho, dejando constancia de quién entregó cada archivo y cuándo.',
        ],
        desarrollo:
          'Quien se muda desde fuera a El Cañico o a un cortijo suelto rara vez sabe qué trámite le toca y lo busca en su lengua; ahí entra la parte pública: páginas servidas ya montadas, legibles por los buscadores. Detrás, el desarrollo Next.js a medida añade la intimidad que pide un despacho de Albox: sesiones que caducan, documentos cifrados en reposo y empleados que ven únicamente sus expedientes. Una cabecera, dos mundos, un solo código que mantener.',
        noConviene:
          'Para un despacho con pocos clientes y una carpeta compartida que todos entienden, el portal sobra. Tampoco encaja si solo buscas publicar artículos: eso lo hace un sitio estático.',
        codigo: [
          'const yo = await sesion();',
          'if (yo.cliente !== id) notFound();',
          'const falta = await pendientes(id);',
          "const idioma = yo.idioma ?? 'en';",
          'return Expediente({ falta, idioma });',
        ],
        flujo: ['Guía pública', 'Acceso', 'Documento', 'Expediente'],
        preguntas: [
          {
            q: '¿Un cliente mayor sabrá entrar en el área privada?',
            a: 'Se diseña pensando en él: enlace de acceso enviado al correo, letra grande, una tarea por pantalla y botón para hacer la foto del recibo. Si aun así prefiere traerlo en mano, tu equipo lo sube a su carpeta y el expediente queda idéntico. Nadie se queda fuera por no usarlo.',
          },
          {
            q: '¿Dónde guarda la aplicación Next.js los documentos de cada persona?',
            a: 'En un almacenamiento contratado a tu nombre, con servidores en la Unión Europea, acceso por permisos y registro de descargas. Antes de programar acordamos plazos de conservación y quién puede borrar. La web pública nunca comparte carpeta con los expedientes, aunque visualmente parezcan la misma página.',
          },
        ],
      },
      javascript: {
        subtitulo:
          'Una calculadora de tela dentro de tu web actual, para que las medidas lleguen bien tomadas.',
        description:
          'Programador JavaScript en Albox: añadimos a tu web una calculadora de cortinas con medidas, caída y fruncido, sin cambiar de plataforma ni de diseño.',
        negocio: 'Tienda de cortinas y tapicería',
        encargo:
          'La gente me escribe «quiero cortinas para el salón» y ya está. Necesito que la web les pida ancho, alto y tipo de barra antes de que yo coja el teléfono.',
        solucion: [
          'Pasar a limpio tus reglas de taller: anchos de rollo, cabezal, dobladillo, sentido del dibujo y cuánta tela se come cada fruncido.',
          'Programar un componente ligero que se pega en la página existente, dibuja la ventana a escala y avisa de medidas imposibles.',
          'Enviar el resultado a tu correo y a WhatsApp con un resumen ordenado, sin compromiso ni cifra final hasta que lo revises.',
        ],
        desarrollo:
          'En Albox se compra mirando y tocando, y el trabajo de la web es acortar lo previo. Un desarrollo JavaScript a medida convierte la conversación de siempre en un dibujo: arrastras el ancho, eliges techo o pared y ves los paños. Funciona en el teléfono con el metro en la mano, en castellano o en inglés, y admite las ventanas hondas de un cortijo antiguo, donde el grosor del muro obliga a decidir si la barra va dentro o fuera del hueco.',
        noConviene:
          'Si tu catálogo son cuatro estores de medida fija, basta una tabla. Y si pretendes cobrar online con existencias por rollo, la pieza suelta se queda corta.',
        codigo: [
          'function panos(ancho, frunce, rollo) {',
          '  const tela = ancho * frunce;',
          '  return Math.ceil(tela / rollo);',
          '}',
          'salida.value = panos(240, 2, 140);',
        ],
        flujo: ['Medidas', 'Reglas taller', 'Dibujo', 'Consulta lista'],
        preguntas: [
          {
            q: 'Mi web está en Wix, ¿se puede incrustar la calculadora?',
            a: 'Casi siempre. La pieza se aloja aparte y se inserta con un bloque de código, de modo que no depende del constructor. Comprobaríamos antes que tu plan lo permite y que el aviso de cookies no la bloquea. Si un día cambias de plataforma, el mismo fragmento se pega en la nueva.',
          },
          {
            q: '¿Qué ocurre si el cliente mide mal la ventana?',
            a: 'La herramienta detecta incoherencias, como un alto menor que la caída pedida o un ancho fuera de lo normal, y propone volver a medir con una imagen de ayuda. Aun así la medida definitiva la tomas tú. El aviso quedaría escrito junto al resumen para que nadie lo entienda como pedido en firme.',
          },
        ],
      },
      python: {
        subtitulo:
          'Hojas de reparto, albaranes y envases devueltos cuadrados cada noche con un programa que explica las diferencias.',
        description:
          'Programador Python en Albox: automatizamos hojas de reparto, albaranes y Excel de tu distribuidora para que las diferencias salgan solas cada mañana.',
        negocio: 'Distribuidora de bebidas para bares',
        encargo:
          'Los repartidores vuelven con albaranes tachados, cajas vacías y notas en el margen. Mi administrativa lo pasa a Excel por la tarde y a final de mes nunca coincide con lo facturado.',
        solucion: [
          'Reunir un mes de papeles y hojas reales, con sus tachones, para descubrir qué errores se repiten y cuáles dependen de la ruta.',
          'Escribir un programa que lea el Excel, cruce cliente, producto y envase, y separe lo cuadrado de lo dudoso sin borrar nada.',
          'Entregar un informe por ruta que se abre en Excel, con la línea original al lado de cada discrepancia para comprobarla.',
        ],
        desarrollo:
          'Desde Albox salen rutas hacia Arboleas, Zurgena y Cantoria, y cada camión trae una historia distinta: el bar que cambia barriles por botellas, la terraza que cierra unas semanas, el envase que vuelve a otra dirección. Un desarrollo Python a medida entiende esas reglas porque se escriben con quien las conoce. Corre en tu ordenador o en un servidor pequeño, deja rastro de cada cálculo y puede alimentar Sage o Holded mediante ficheros de importación.',
        noConviene:
          'Si el desajuste viene de que nadie cuenta los envases al descargar, ningún programa lo arreglará. Primero se ordena el muelle; después tiene sentido automatizar la comparación.',
        codigo: [
          "ruta = pd.read_excel('martes.xlsx')",
          "dif = ruta['salen'] - ruta['vuelven']",
          "ruta['faltan'] = dif - ruta['cobrado']",
          "malas = ruta[ruta['faltan'] != 0]",
          "malas.to_excel('revisar.xlsx')",
        ],
        flujo: ['Hoja de ruta', 'Cruce', 'Diferencias', 'Factura'],
        preguntas: [
          {
            q: '¿Python puede leer albaranes fotografiados con el móvil?',
            a: 'Puede intentarlo con reconocimiento de texto, y en impresos limpios funciona razonablemente; con letra a bolígrafo falla más. Por eso proponemos que el repartidor marque cantidades en un formulario corto y reservar la lectura automática para el número y la fecha. Todo lo incierto pasaría a revisión.',
          },
          {
            q: '¿Hay que cambiar de programa de facturación para automatizar el reparto?',
            a: 'No hace falta. El proceso trabajaría con lo que tu programa sabe exportar e importar, y se ajusta a su formato. Si ofrece API, el intercambio sería directo. Tú decides cuándo se ejecuta y puedes lanzar una comprobación de una sola ruta antes de dar el mes por cerrado.',
          },
        ],
      },
      genai: {
        subtitulo:
          'Mensajes desordenados en dos idiomas convertidos en avisos claros, con una persona que aprueba cada respuesta.',
        description:
          'Integración de IA generativa en Albox: tus mensajes de averías, en español o inglés, clasificados y con borrador de respuesta que revisa tu equipo.',
        negocio: 'Servicio técnico de electrodomésticos',
        encargo:
          'Entran audios, fotos de etiquetas y párrafos en inglés a cualquier hora. Por la mañana tardo demasiado en averiguar qué aparato es, dónde está y si corre prisa.',
        solucion: [
          'Recopilar conversaciones antiguas, borrar datos personales y acordar contigo qué tipos de avería existen y qué dato nunca puede faltar.',
          'Conectar el buzón con un modelo de lenguaje que extraiga aparato, síntoma, núcleo y urgencia, señalando en rojo lo que no aparece.',
          'Mostrar un borrador en el idioma del cliente, que el técnico corrige o descarta antes de que salga cualquier mensaje.',
        ],
        desarrollo:
          'Una dirección como «past the second cortijo after Locaiba» despista a cualquiera. En el desarrollo de IA generativa a medida para un taller de Albox, el modelo no adivina el camino: detecta que falta la ubicación y redacta la pregunta adecuada. También agrupa los avisos por zona, para que una misma salida cubra La Aljambra y Saliente Bajo. Las instrucciones se guardan versionadas, se prueban con casos reales y registran qué corrigió la persona.',
        noConviene:
          'Si recibes pocos avisos y casi todos por teléfono, un formulario bien hecho resuelve más. Y para diagnosticar averías de gas o electricidad, el modelo no debe opinar.',
        codigo: [
          'aviso = modelo.extraer(texto, campos)',
          "if not aviso['ubicacion']:",
          "    aviso['estado'] = 'preguntar'",
          'borrador = redactar(aviso, idioma)',
          'bandeja.pendiente(borrador)',
        ],
        flujo: ['Mensaje', 'Extracción', 'Borrador', 'Visto bueno'],
        preguntas: [
          {
            q: '¿La IA contestará sola a mis clientes por WhatsApp Business?',
            a: 'Nosotros no lo plantearíamos así. El modelo prepara la respuesta y la deja en una bandeja; alguien del taller la lee, la cambia si hace falta y la envía. Con el tiempo puedes permitir acuses de recibo fijos, que son texto tuyo y no generado.',
          },
          {
            q: '¿Qué hacéis para que el modelo no se invente datos de la avería?',
            a: 'Se limita la tarea: extraer lo que está escrito, citar la frase de origen y dejar vacío lo demás. Aun así puede equivocarse, y por eso cada campo dudoso se pinta distinto y se guarda el mensaje íntegro al lado. Medimos los fallos con una muestra vuestra antes de ponerlo en marcha.',
          },
        ],
      },
    },
  },

  macael: {
    zona: {
      subtitulo:
        'Desarrollo para quien fabrica, transporta, enseña o asesora y necesita que sus sistemas dejen de ir por libre.',
      description:
        'Programador web en Macael: integraciones, automatización y desarrollo a medida para empresas de la piedra y negocios locales que ya tienen sistema.',
      parrafos: [
        'Casi todos los vecinos de Macael viven en el mismo casco, y a un paseo trabajan oficios que dependen unos de otros: quien arranca el bloque, quien lo mueve, quien lo labra, quien forma a los operarios, quien lleva las nóminas. Cada uno tiene su programa y sus hojas. Lo que suele faltar es el puente entre ellos, y por ahí entra un programador web: menos pantallas nuevas y más datos que lleguen solos.',
        'El otro rasgo es la distancia al comprador. Un pedido de piedra puede venir de un estudio que jamás pisará la sierra, escrito en otro idioma y con planos adjuntos. Mientras, la clientela de diario llega de Olula, de Purchena o de la calle de al lado. Programar para el pueblo es atender esas dos velocidades: la del expediente largo y la del recado que se resuelve esta tarde.',
      ],
      desarrollo: [
        'Cuando planteamos desarrollo web a medida en Macael, lo primero es seguir un encargo por la casa, desde el correo inicial hasta el albarán. Apuntamos en qué momento se imprime, se reescribe o se pregunta por teléfono. Casi siempre aparecen dos o tres puntos que concentran los errores, y ahí se programa. Lo demás se deja quieto, porque un sistema que la gente conoce vale más que uno recién estrenado.',
        'Trabajamos por tramos pequeños que se pueden usar desde que se entregan: primero leer los datos, luego escribirlos, al final automatizar. Si un tramo no convence, se para ahí, porque no hay permanencia. Nos vemos en tu empresa, en Vera o por videollamada, y entre una cita y otra hablas con la misma persona que está escribiendo el código, sin intermediario comercial que traduzca.',
      ],
      encargos: [
        {
          t: 'Peticiones de muestra con seguimiento',
          d: 'Cada muestra que sale por mensajería se apuntaría con destinatario, acabado y proyecto, y el programa recordaría a ventas que toca llamar cuando el paquete se entrega.',
        },
        {
          t: 'Registro de visitas en portería',
          d: 'Las fábricas reciben chóferes, técnicos y compradores; una tableta a la entrada podría recoger matrícula, firma de normas y persona visitada, con historial consultable por prevención.',
        },
        {
          t: 'Citas de una peluquería',
          d: 'Una peluquería del centro con la agenda en papel y avisos por WhatsApp podría mantener su forma de trabajar y automatizar solo los recordatorios de la víspera.',
        },
        {
          t: 'Listas de embalaje sin copiar',
          d: 'El peso y las medidas de cada cajón, hoy tecleados en la factura y otra vez en el documento de exportación, saldrían de un único registro de almacén.',
        },
      ],
      codigo: [
        "cajon = almacen.leer('CJ-014')",
        'lista = ListaEmbalaje(cajon.piezas)',
        'lista.peso = cajon.peso_bruto',
        "lista.guardar_pdf('embalaje.pdf')",
        'erp.adjuntar(cajon.pedido, lista)',
      ],
      flujo: ['Cajón pesado', 'Registro único', 'Embalaje', 'Exportación'],
      preguntas: [
        {
          q: '¿Necesitáis entender de piedra para programar en una empresa de Macael?',
          a: 'Hace falta entender tu manera de trabajarla, y eso se aprende preguntando en la nave. Traemos método para ordenar datos; tú pones el vocabulario: frente, lote, veta, tono, acabado. Los nombres del programa serán los vuestros, de modo que el encargado reconozca cada campo sin manual.',
        },
        {
          q: 'El programa de gestión es antiguo y sin soporte, ¿se puede integrar?',
          a: 'Muchas veces sí. Si guarda sus datos en una base accesible, se lee sin modificarlo; si solo imprime, se trabaja con los ficheros que genera. Antes de prometer nada hacemos una prueba de lectura sobre una copia y te contamos hasta dónde llega. Sustituirlo sería la última opción.',
        },
        {
          q: '¿Cómo trabaja una empresa de desarrollo con una fábrica a turnos?',
          a: 'Pidiendo pocas horas y bien elegidas. Observamos una jornada, hablamos con un responsable por turno y probamos en un puesto antes de extenderlo. Las incidencias se escriben a una dirección concreta y se contestan en menos de cuatro horas laborables. Los despliegues se hacen con la línea parada.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo:
          'Las fichas, muestras y acabados de tu WordPress ordenados para que un arquitecto pida sin dudar.',
        description:
          'Programador WordPress en Macael: variantes de acabado, petición de muestras y planos descargables sobre tu web o WooCommerce actual, sin rehacerla.',
        negocio: 'Fabricante de lavabos de piedra',
        encargo:
          'Nuestro catálogo está en WordPress y cada lavabo tiene seis acabados y plano propio. El anterior programador lo metió todo en imágenes; ahora nadie encuentra nada ni se puede actualizar.',
        solucion: [
          'Extraer la información atrapada en imágenes y maquetas, y convertirla en campos: piedra, medida, peso, desagüe, acabado y archivo técnico.',
          'Crear un tipo de contenido propio con sus filtros, para que el equipo añada piezas desde un formulario y jamás toque la plantilla.',
          'Montar un carrito de muestras que pregunte proyecto y destino, y entregue la solicitud ordenada al responsable comercial que corresponda.',
        ],
        desarrollo:
          'Un lavabo macizo se vende con datos incómodos: cuánto pesa, qué encimera lo aguanta, dónde va el rebosadero. El desarrollo WordPress a medida que proponemos en Macael da a cada dato su lugar y genera a partir de ahí la ficha pública, el PDF y la etiqueta del cajón. Como las vetas varían, la foto indicaría si es pieza exacta o tono orientativo, una aclaración que evita discusiones cuando el comprador abre el embalaje lejos de la sierra.',
        noConviene:
          'Si el comprador necesita ver existencias en vivo pieza por pieza, WordPress no es el lugar donde llevarlas: conviene leerlas del almacén y usar la web como escaparate.',
        codigo: [
          "$peso = get_field('peso', $pieza);",
          "$plano = get_field('plano', $pieza);",
          "$aviso = sprintf('%s kg', $peso);",
          'echo esc_html($aviso);',
          'echo esc_url($plano);',
        ],
        flujo: ['Pieza', 'Ficha', 'Muestra', 'Comercial'],
        preguntas: [
          {
            q: '¿Podéis rescatar un WordPress montado con un constructor abandonado?',
            a: 'Primero miramos qué parte es contenido y qué parte es decorado del constructor. Los textos y fotografías se recuperan con un proceso de extracción revisado a mano; el diseño se replica en plantillas limpias. Durante ese tiempo la web antigua sigue visible y las direcciones se mantienen.',
          },
          {
            q: 'Queremos que el arquitecto descargue el plano, ¿hay que pedirle registro?',
            a: 'Nuestra recomendación es pedir lo justo: plano abierto y muestra con datos. Si prefieres identificar descargas, se puede solicitar un correo con casilla clara de privacidad y enviar el enlace. Conviene medir ambas opciones unas semanas y quedarse con la que traiga conversaciones útiles.',
          },
        ],
      },
      react: {
        subtitulo:
          'Qué máquina está libre, quién la tiene y cuándo vuelve, en una pantalla que todos entienden.',
        description:
          'Desarrollo React en Macael: panel de alquiler de maquinaria con disponibilidad, entregas y devoluciones, conectado al programa de gestión que ya usas.',
        negocio: 'Alquiler de maquinaria industrial',
        encargo:
          'El cuadro de alquileres es una pizarra y una hoja compartida. Cuando alguien borra una casilla sin querer, mandamos el compresor a dos sitios o dejamos una carretilla parada.',
        solucion: [
          'Trasladar la pizarra a un modelo claro: equipo, cliente, salida prevista, regreso real, estado y persona que autorizó el movimiento.',
          'Montar una línea de tiempo en React donde se estira la barra para prorrogar y salta el aviso si pisa otra reserva.',
          'Preparar la vista de patio para tableta: escanear la etiqueta, hacer fotos al salir y al volver, y cerrar el movimiento.',
        ],
        desarrollo:
          'En torno a la piedra de Macael se alquila de todo por días sueltos: elevadoras, grupos electrógenos, hidrolimpiadoras, cubas. El desarrollo React a medida tiene sentido porque el movimiento es constante y lo tocan varias manos a la vez, oficina, patio y conductor. Cada cambio aparece en las demás pantallas sin recargar. Las reglas de la casa se respetan: fianza, limpieza entre clientes, revisión antes de entregar, equipos que jamás viajan sin remolque propio.',
        noConviene:
          'Con diez equipos y un solo encargado, la hoja de cálculo bien protegida aguanta. React compensa cuando el mismo dato se edita desde varios puestos en la misma jornada.',
        codigo: [
          'const dias = useReservas(maquina.id);',
          'const choca = dias.some(solapa);',
          "const tono = choca ? 'rojo' : 'gris';",
          'const props = { maquina, tono };',
          'return createElement(Barra, props);',
        ],
        flujo: ['Reserva', 'Línea de tiempo', 'Patio', 'Devolución'],
        preguntas: [
          {
            q: '¿El panel puede leer los contratos que ya genera nuestro ERP?',
            a: 'Si el ERP expone sus datos, sí: el contrato seguiría naciendo allí y el panel mostraría sus fechas y estado. Lo que cambie el patio, como una avería o una prórroga, volvería como aviso o como dato, según permita el fabricante. Definimos esa frontera antes de dibujar nada.',
          },
          {
            q: '¿Un desarrollador React sirve para una aplicación de tableta en el patio?',
            a: 'Para este caso, sí. Se haría como aplicación web instalable: icono en la tableta, cámara para leer la etiqueta y botones grandes, pensados para quien lleva guantes. Evita pasar por tiendas de aplicaciones y se actualiza al abrirla. La cobertura del patio se comprobaría el primer día.',
          },
        ],
      },
      nodejs: {
        subtitulo:
          'Órdenes de carga que pasan del correo al conductor y a la factura sin volver a teclearse.',
        description:
          'Programador Node.js en Macael: integración entre pedidos de transporte, hojas de ruta, albaranes firmados y facturación, con colas, avisos y registro.',
        negocio: 'Transporte de bloques y tabla',
        encargo:
          'Las marmolistas me encargan portes por correo, por teléfono y por su propio programa. Yo lo escribo en una agenda, mi hijo lo manda al camión y en facturación vuelven a preguntarlo.',
        solucion: [
          'Definir qué es un porte completo: origen, destino, peso estimado, medios de carga, ventana horaria y quién responde en cada punto.',
          'Levantar una API en Node que reciba órdenes de clientes con sistema propio y un buzón que convierta los correos en propuestas.',
          'Devolver al cliente el estado y el albarán firmado mediante un webhook, y dejar la línea lista para facturar.',
        ],
        desarrollo:
          'Entre las canteras de la sierra y las naves de Fines u Olula el trayecto es corto, pero cada carga exige grúa, tara y permiso de entrada. Un desarrollo Node.js a medida para una empresa de transporte de Macael coordina esos pasos: confirma que hay medios, avisa al conductor y registra la hora de llegada. Si una fábrica cambia su servidor o cae la conexión, la cola conserva el mensaje y lo reintenta más tarde sin duplicar portes.',
        noConviene:
          'Para un camión y tres clientes fijos, el teléfono gana. Y si nadie va a mirar los errores de la integración, es preferible dejar el proceso manual.',
        codigo: [
          "app.post('/portes', recibir);",
          'async function recibir(req, res) {',
          '  const p = await cola.add(req.body);',
          '  res.json({ porte: p.id });',
          '}',
        ],
        flujo: ['Orden de carga', 'Cola', 'Camión', 'Albarán'],
        preguntas: [
          {
            q: '¿Cómo evitáis que un mismo porte se registre dos veces?',
            a: 'Cada orden lleva un identificador que combina cliente, referencia y fecha de carga. Si llega repetida por correo y por API, el servicio reconoce la coincidencia y la une, avisando a oficina para que confirme. Lo mismo al reintentar: el mensaje puede viajar varias veces, el porte se crea una.',
          },
          {
            q: 'Mi cliente usa SAP y yo un programa sencillo, ¿se pueden conectar?',
            a: 'Suele poderse mediante un punto intermedio. Su departamento informático enviaría los datos en el formato que maneje, un fichero o un servicio web, y nuestra capa lo traduce al tuyo. Hace falta un interlocutor por su parte y un entorno de pruebas; sin eso, conviene empezar por importación asistida.',
          },
        ],
      },
      astro: {
        subtitulo:
          'Contenido multilingüe, ligero y ordenado para visitantes que consultan la ruta desde el hotel o desde otro país.',
        description:
          'Desarrollo Astro en Macael: migramos la web de visitas y turismo industrial a un sitio estático rápido, en varios idiomas y conservando tus enlaces.',
        negocio: 'Visitas guiadas a canteras',
        encargo:
          'Nuestra página de visitas tiene vídeo de fondo, mapas incrustados y tres idiomas a medio traducir. Los grupos escolares nos llaman porque no consiguen ver horarios ni punto de encuentro.',
        solucion: [
          'Auditar páginas, idiomas y archivos, distinguiendo qué información es estable, como el recorrido, y cuál cambia según la temporada o la cantera.',
          'Construir el sitio en Astro con colecciones por idioma, mapa dibujado en SVG y vídeo que se carga únicamente si alguien lo pide.',
          'Revisar cada dirección antigua, colocar redirecciones y comprobar que el buscador entiende las versiones equivalentes en francés, inglés y español.',
        ],
        desarrollo:
          'La explicación de una cantera pide frases pausadas, palabras técnicas bien elegidas y fotografías grandes. Con un desarrollo Astro a medida en Macael, el guía escribe cada parada en un documento sencillo y el sistema la coloca en la ruta, con versión imprimible para profesores. Los textos sobre seguridad, calzado y accesibilidad salen de un mismo lugar, así que cambiar una norma no obliga a revisar diez páginas. La reserva puede seguir en el servicio que uses.',
        noConviene:
          'Si los horarios dependen de plazas en tiempo real, hace falta una pieza dinámica añadida. Y sin nadie que traduzca, más vale publicar un idioma completo que tres cojos.',
        codigo: [
          'const { idioma } = Astro.params;',
          "const ruta = await getEntry('rutas',",
          "  idioma + '/cantera');",
          'const titulo = ruta.data.titulo;',
          "const norma = t(idioma, 'calzado');",
        ],
        flujo: ['Textos sueltos', 'Colecciones', 'Idiomas', 'Web estática'],
        preguntas: [
          {
            q: '¿Puede el guía publicar un aviso si se suspende una visita?',
            a: 'Sí. Se prepara un campo de aviso con fecha de caducidad que el guía edita desde el teléfono; al guardarlo, el sitio se vuelve a generar y muestra la franja. Al pasar la fecha desaparece por sí solo. Para cancelar reservas individuales seguiría usándose la herramienta de reservas.',
          },
          {
            q: '¿Por qué Astro y no otro WordPress para turismo industrial?',
            a: 'Porque casi todo lo que publicáis es lectura: recorridos, normas, historia y contacto. Entregar esas páginas ya construidas evita base de datos, ataques a plugins y esperas con mala cobertura. Si mañana queréis tienda o acceso de agencias, se estudia aparte y puede convivir.',
          },
        ],
      },
      nextjs: {
        subtitulo:
          'Cursos que se encuentran en buscadores y certificados que cada empresa consulta con su usuario.',
        description:
          'Programador Next.js en Macael: fichas públicas de cursos que posicionan y acceso privado para que cada empresa vea plazas, asistencias y certificados.',
        negocio: 'Centro de formación en prevención',
        encargo:
          'Doy cursos de seguridad a operarios de talleres y canteras. Cada empresa me reclama quién los tiene hechos y cuándo caducan, y yo busco diplomas en carpetas.',
        solucion: [
          'Ordenar cursos, convocatorias, alumnos y empresas en una base común, importando las listas antiguas con revisión de nombres repetidos.',
          'Publicar cada convocatoria como página indexable, con temario, requisitos y plazas, y formulario de inscripción para empresa o trabajador.',
          'Abrir un espacio por empresa donde descargar diplomas, ver próximas renovaciones y apuntar a un grupo entero de operarios.',
        ],
        desarrollo:
          'Entre las naves de Macael y las de los pueblos vecinos hay subcontratas y operarios que cambian de empresa. Por eso el historial debe seguir a la persona y mostrarse a la empresa según el permiso. El desarrollo Next.js a medida resuelve ambas caras: la página del curso se sirve lista para el buscador y el panel se monta en el servidor, sin mandar al navegador datos ajenos. Una contraseña olvidada se recupera por correo, sin llamar al centro.',
        noConviene:
          'Si impartes dos cursos al año, una hoja y un buen correo bastan. Cuando el organismo que certifica ya ofrece portal, lo sensato es enlazarlo en vez de duplicarlo.',
        codigo: [
          "'use server';",
          'async function inscribir(grupo) {',
          '  await exigirEmpresa(grupo.cif);',
          '  await alumnos.insertar(grupo);',
          '}',
        ],
        flujo: ['Curso público', 'Inscripción', 'Asistencia', 'Certificado'],
        preguntas: [
          {
            q: '¿Cómo se importan los diplomas que guardamos en PDF?',
            a: 'Se leen por lotes: el programa intenta identificar nombre, curso y fecha, y presenta cada propuesta junto al documento para que alguien la confirme. Los que no se entiendan quedan aparte. El original nunca se modifica y se enlaza con el expediente del trabajador.',
          },
          {
            q: '¿Puede una agencia hacernos el portal en Next.js y quedarse con él?',
            a: 'Con nosotros el repositorio, el dominio y el alojamiento se abren a nombre del centro desde el primer día. Si cambias de proveedor, entregas la clave a otro equipo y listo. Te dejaríamos además un documento con la estructura y los pasos para publicar una versión.',
          },
        ],
      },
      javascript: {
        subtitulo:
          'Un configurador sobrio dentro de tu web para componer texto, letra y acabado con calma.',
        description:
          'Programador JavaScript en Macael: configurador de lápidas con texto, tipografía y acabado dentro de tu web actual, con boceto listo para el taller.',
        negocio: 'Taller de arte funerario',
        encargo:
          'Las familias nos dictan el texto por teléfono y a veces falta un acento o una fecha. Quisiera que lo vieran dibujado en la web antes de grabarlo.',
        solucion: [
          'Fotografiar los modelos y anotar límites verdaderos: altura mínima de letra, márgenes, símbolos disponibles y acabados que admite cada piedra.',
          'Crear un lienzo en JavaScript que coloca el texto sobre el modelo, reparte las líneas y avisa cuando ya no caben.',
          'Generar un boceto numerado que la familia confirma por correo y que el taller recibe con medidas y ortografía a la vista.',
        ],
        desarrollo:
          'Aquí la delicadeza manda más que el efecto. La pieza se abre sin registro, guarda el borrador en el propio teléfono y no enseña anuncios ni ventanas que interrumpan. Un desarrollo JavaScript a medida permite a un taller de Macael atender familias que viven fuera y no pueden acercarse a elegir. El resultado se exporta como vector, de modo que quien graba aprovecha las líneas, y se adapta a losa, jarrón, portarretratos o placa pequeña.',
        noConviene:
          'Si cada pieza se talla libremente, un configurador encorseta al artesano. Sirve para modelos repetibles; para obra única es mejor un formulario breve y una conversación tranquila.',
        codigo: [
          "const c = lienzo.getContext('2d');",
          "c.font = '600 28px serif';",
          'const largo = c.measureText(texto);',
          'const sobra = losa.util - largo.width;',
          'aviso.hidden = Math.sign(sobra) === 1;',
        ],
        flujo: ['Texto familiar', 'Boceto', 'Confirmación', 'Grabado'],
        preguntas: [
          {
            q: '¿El configurador funciona en una web hecha con PrestaShop?',
            a: 'Sí, porque es independiente del carrito. Se inserta en la ficha como un bloque y, al confirmar, añade el boceto a las observaciones o a un campo del pedido. Haría falta comprobar tu versión y si la plantilla carga algo que choque; se mira en una réplica.',
          },
          {
            q: '¿Quién responde si la familia aprueba un texto con una falta?',
            a: 'El programa puede señalar acentos sospechosos y pedir que se relea, pero no corrige nombres ni apellidos. Proponemos una doble confirmación, la de la familia y la de alguien del taller, guardada con fecha. Vuestras condiciones de encargo deben explicarlo, y ese texto lo revisa vuestro asesor.',
          },
        ],
      },
      python: {
        subtitulo:
          'Partes de horas, pluses y bajas reunidos en un fichero listo para nóminas, con dudas marcadas.',
        description:
          'Programador Python en Macael: convertimos partes de horas, turnos y Excel distintos en un fichero único para nóminas, con avisos sobre lo que no cuadra.',
        negocio: 'Asesoría laboral con empresas industriales',
        encargo:
          'Cada fábrica me manda las horas a su manera: una en Excel, otra en PDF, otra en foto. Los últimos días del mes los paso copiando turnos y pluses.',
        solucion: [
          'Catalogar los formatos de cada empresa y escribir con tu equipo las reglas de convenio que hoy se aplican de memoria.',
          'Programar lectores en Python para Excel y PDF que unifiquen fecha, trabajador, turno, nocturnidad y ausencia en una tabla común.',
          'Comparar con el mes anterior y el calendario laboral, señalar rarezas y producir el archivo que importa tu programa de nóminas.',
        ],
        desarrollo:
          'El trabajo de las naves de Macael no cabe en un horario de oficina: turno partido, sábado de carga, festivo cambiado por otro. Un desarrollo Python a medida deja escritas esas excepciones empresa por empresa, con fecha de entrada en vigor, para recalcular un mes pasado sin inventar. Se ejecuta en tus equipos, así que los datos personales no tienen por qué salir del despacho, y el informe explica cada total línea a línea.',
        noConviene:
          'Si tus clientes aceptan fichar con una aplicación que ya exporta a nóminas, empieza por ahí. Automatizar papeles distintos tiene sentido mientras los papeles vayan a seguir llegando.',
        codigo: [
          "partes = leer_carpeta('noviembre')",
          "horas = partes.groupby('trabajador')",
          "total = horas['minutos'].sum() / 60",
          'raros = total[total.ne(convenio)]',
          "raros.to_csv('consultar.csv')",
        ],
        flujo: ['Partes varios', 'Tabla común', 'Reglas', 'Nómina'],
        preguntas: [
          {
            q: '¿Se puede programar para partes en PDF escaneados y torcidos?',
            a: 'Hasta cierto punto. Se endereza la imagen, se aplica reconocimiento y se comprueba que la suma del parte coincide con sus líneas; cuando no coincide, va a una cola para teclearlo. Si un cliente manda siempre fotos ilegibles, sale mejor darle una plantilla sencilla.',
          },
          {
            q: '¿Quién actualiza las reglas si cambia el convenio?',
            a: 'Las reglas viven en una tabla que puede editar tu equipo, con fecha de inicio y comentario. Para cambios de fondo, como un plus calculado de otra forma, nos avisas y se añade con su prueba. Cada versión queda guardada, de manera que reconstruyes cualquier liquidación anterior.',
          },
        ],
      },
      genai: {
        subtitulo:
          'Peticiones de oferta largas y en otros idiomas, resumidas en una ficha que comprueba tu equipo.',
        description:
          'IA generativa en Macael para exportación: leemos peticiones de oferta y planos adjuntos y preparamos una ficha con dudas que tu equipo comercial valida.',
        negocio: 'Exportador de piedra para proyectos',
        encargo:
          'Recibo correos de diez párrafos en inglés o francés, con mediciones pegadas al final. Antes de calcular nada tengo que averiguar qué piedra, cuánta, con qué acabado y para cuándo.',
        solucion: [
          'Seleccionar consultas ya cerradas y marcar a mano sus datos buenos, para tener con qué comparar lo que extraiga el modelo.',
          'Preparar un proceso que lea correo y adjunto, rellene material, superficie, espesor, acabado, puerto y plazo, y cite el renglón de origen.',
          'Redactar las preguntas que faltan en la lengua del comprador y dejarlas como borrador en la bandeja del comercial asignado.',
        ],
        desarrollo:
          'En una oficina exportadora de Macael el riesgo está en los matices: pulido o apomazado, espesor nominal o real, blanco uniforme o con veta admitida. La integración de IA generativa a medida trabaja con tu glosario, prohíbe traducir nombres de variedad y obliga a señalar contradicciones entre el plano y el texto. No calcula ofertas ni promete existencias. Guarda, para cada ficha, el modelo usado, las instrucciones y las correcciones, de modo que pueda auditarse.',
        noConviene:
          'Si tus consultas llegan ya por un formulario estructurado, el modelo aporta poco. Tampoco conviene enviarle documentos sujetos a confidencialidad sin revisar antes las condiciones del proveedor.',
        codigo: [
          'Devuelve JSON con: piedra, m2,',
          'acabado, espesor, puerto y plazo.',
          'Cita el renglón de cada dato.',
          'Si falta o se contradice: null.',
          'No traduzcas nombres de variedad.',
        ],
        flujo: ['Correo y plano', 'Ficha', 'Dudas', 'Oferta humana'],
        preguntas: [
          {
            q: '¿El modelo entiende mediciones en tablas o en PDF?',
            a: 'Las tablas con texto seleccionable suelen leerse bien; los planos escaneados dan más fallos y se tratan como imagen para consulta humana. La suma de partidas se hace con código corriente, no con el modelo, y si difiere del total del documento aparece una alerta en la ficha.',
          },
          {
            q: '¿Nuestros datos servirían para entrenar a la IA de otros?',
            a: 'Se contrata la API con la cuenta de tu empresa y se elige un proveedor cuyas condiciones comerciales excluyan ese uso, comprobándolo por escrito. También podemos suprimir nombres antes de enviar o valorar un modelo alojado por ti, con menos capacidad y más mantenimiento.',
          },
        ],
      },
    },
  },

  'olula-del-rio': {
    zona: {
      subtitulo:
        'Programación práctica para almacenes, estudios, academias y oficinas que ya trabajan con demasiadas hojas sueltas.',
      description:
        'Programador web en Olula del Río: conectamos tienda, almacén y oficina, automatizamos tareas y ampliamos lo que ya tienes con desarrollo a medida.',
      parrafos: [
        'En Olula del Río hay mucho trabajo que consiste en poner de acuerdo a otros: el almacén que reúne tabla de varias fábricas, el transportista que llena el palé, el estudio que elige material para una casa. Ese papel de bisagra genera correos, versiones y llamadas sin fin. Donde un programador web aporta algo es en que todos consulten el mismo dato, sin preguntar a quien está al volante.',
        'Luego está el vecindario, desde el centro hasta La Noria y los dos Huitares, que hace vida en academias, clínicas, talleres y comercios. Gente que sale de un turno, recoge a los niños y resuelve recados en un rato. Para esos negocios programar significa cosas menudas: un recordatorio que llega a tiempo, una matrícula que no pide los apellidos dos veces, una reserva que respeta el aforo de la sala.',
      ],
      desarrollo: [
        'El desarrollo web a medida en Olula del Río lo planteamos por capas. La primera ordena: qué programas hay, quién paga cada uno, qué contraseña está perdida. La segunda conecta, con integraciones pequeñas y vigiladas. La tercera, si hace falta, añade pantallas nuevas. Quedarse en la segunda es una decisión sensata cuando el problema era de tuberías y ya corre el agua por donde debe.',
        'Te enseñaríamos avances en una dirección de pruebas que puedes abrir desde el móvil y criticar sin miedo. Cada entrega lleva una nota con lo que cambia, lo que se comprobó y cómo deshacerlo. Las reuniones pueden ser en tu empresa, en Vera o por videollamada, y la documentación final está pensada para que la entienda tu gestor, tu informático o el desarrollador que venga después.',
      ],
      encargos: [
        {
          t: 'Pedidos por WhatsApp en orden',
          d: 'Un horno que recibe encargos de pan y tartas por mensajes podría pasarlos a una lista por hora de recogida, sin dejar de atender por donde escribe la gente.',
        },
        {
          t: 'Ficha técnica siempre vigente',
          d: 'Una oficina comercial de piedra mantiene la misma ficha en web, PDF y feria; generarlas desde un registro evitaría que circulen versiones con datos viejos.',
        },
        {
          t: 'Matrículas de una escuela deportiva',
          d: 'Recoger autorizaciones, tallas y pagos de los niños en un formulario con estado visible, para que el club deje de perseguir papeles en la puerta del pabellón.',
        },
        {
          t: 'Encargos listos en la farmacia',
          d: 'Publicar en la web el horario especial y avisar de los encargos preparados, leyendo el programa de mostrador cuando este lo permita y sin exponer datos personales.',
        },
      ],
      codigo: [
        'const f = await registro.leer(ref);',
        'await web.publicar(f);',
        "await pdf.generar(f, ['es', 'en']);",
        'f.version += 1;',
        'await registro.guardar(f);',
      ],
      flujo: ['Registro', 'Ficha', 'Web y PDF', 'Comprador'],
      preguntas: [
        {
          q: '¿Podéis trabajar junto al informático que ya nos lleva los equipos?',
          a: 'Claro, y suele acelerar las cosas. Él conoce la red, las copias y los permisos; nosotros nos ocupamos del código y de las integraciones. Acordamos por escrito quién toca cada parte, compartimos un registro de cambios y avisamos antes de cualquier intervención que afecte a servidores o puestos.',
        },
        {
          q: '¿Qué necesitáis ver antes de presupuestar una automatización?',
          a: 'Un ejemplo completo del proceso: el fichero de entrada, lo que hace hoy la persona y el resultado que da por bueno. Con eso y una charla escribimos una propuesta cerrada. Si hay información delicada, puedes mandarla con nombres falsos; lo que importa es la forma de los datos.',
        },
        {
          q: 'Tengo una web parada desde hace años en Olula, ¿la retomáis?',
          a: 'La miramos sin juicio previo. Se comprueba dominio, alojamiento, versión y si alguien conserva las claves; después te decimos qué se salva y qué pesa. A veces alcanza con poner al día y añadir una función. Otras, resulta más honesto exportar los textos y empezar con algo ligero.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo:
          'Tarifas por cliente, pedidos repetidos y acceso restringido sobre la tienda WooCommerce que ya tenéis montada.',
        description:
          'Programador WordPress en Olula del Río: tarifas por cliente, pedidos recurrentes y acceso profesional en tu WooCommerce, conectado con tu facturación.',
        negocio: 'Almacén de suministros industriales',
        encargo:
          'Vendo guantes, resinas, discos y embalaje a talleres que piden siempre lo mismo. En mi tienda online todos ven la misma tarifa, así que al final me mandan el pedido por WhatsApp.',
        solucion: [
          'Revisar cuentas, grupos de cliente y artículos, y acordar qué condiciones se muestran antes y después de identificarse en la web.',
          'Desarrollar un complemento que aplique la tarifa pactada, esconda lo que no corresponde y permita repetir un pedido anterior en dos toques.',
          'Pasar los pedidos confirmados al programa de facturación y devolver a la cuenta el albarán, con aviso si falta alguna referencia.',
        ],
        desarrollo:
          'En Olula del Río un taller no compra paseando por un escaparate: abre la web con las manos sucias, busca el disco de siempre y quiere acabar. Nuestro desarrollo WordPress a medida quita pasos. La portada de cada cliente sería su última compra, con cantidades editables y artículos sustitutos señalados por el almacén. El mínimo de caja, el reparto a Fines o Purchena y las hojas de seguridad de resinas y disolventes quedan dentro de la misma ficha.',
        noConviene:
          'Si manejas decenas de miles de referencias con condiciones cruzadas, WooCommerce sufrirá y conviene que el cálculo lo haga tu ERP. La web solo debería preguntárselo.',
        codigo: [
          "$g = get_user_meta($u, 'grupo', true);",
          '$pacto = tarifa_de($g, $sku);',
          'if (is_null($pacto)) {',
          '  $pacto = $tarifa_general[$sku];',
          '}',
        ],
        flujo: ['Cliente', 'Tarifa', 'Pedido', 'Facturación'],
        preguntas: [
          {
            q: '¿Un programador WordPress puede conectar WooCommerce con Sage?',
            a: 'Habitualmente sí, aunque el camino depende de tu edición y de dónde esté instalada. Puede ser un conector existente, un servicio intermedio o intercambio de ficheros programado. Lo comprobamos con dos pedidos de ensayo y te explicamos qué datos viajan, en qué sentido y quién corrige un rechazo.',
          },
          {
            q: '¿Los talleres podrán pedir sin crear contraseña nueva?',
            a: 'Se puede enviar un enlace de entrada a su correo o móvil registrado, válido durante poco tiempo. Cada taller tendría además varios usuarios, de forma que el encargado prepara la lista y el gerente la aprueba. Quien deje la empresa se da de baja sin afectar al resto.',
          },
        ],
      },
      react: {
        subtitulo:
          'Del croquis al montaje, cada cocina con su estado visible para taller, tienda y colocadores.',
        description:
          'Desarrollo React en Olula del Río: panel de encargos para estudios de cocinas, con fases, materiales y montajes a la vista, sobre tus datos actuales.',
        negocio: 'Estudio de cocinas y baños',
        encargo:
          'Cada cocina pasa por medición, muebles, encimera y montaje, con cuatro proveedores. El seguimiento está en una hoja de colores que solo entiende mi socia, y cuando falta todo se para.',
        solucion: [
          'Dibujar el recorrido real de un encargo, con sus esperas, y decidir qué hecho concreto lo mueve de una fase a la siguiente.',
          'Programar un tablero con columnas por fase y una ficha que reúne plano, materiales, llamadas y fecha acordada con la familia.',
          'Dar a los colocadores una vista de móvil con dirección, herramientas y fotos finales, sin enseñarles datos económicos.',
        ],
        desarrollo:
          'Una encimera cortada en Olula del Río no puede rectificarse como un mueble, y por eso el panel obliga a cerrar la medición antes de pedir piedra. El desarrollo React a medida permite codificar esa prudencia: bloqueos, doble comprobación y aviso si el electrodoméstico elegido cambia después. También enseña la semana de los montadores por zonas, desde Huitar Mayor hasta Albox, para que dos visitas cercanas no caigan en días opuestos.',
        noConviene:
          'Si el estudio hace pocas cocinas a la vez y todo cabe en una mesa, un gestor de tareas corriente es suficiente. React merece la pena con reglas propias.',
        codigo: [
          'const [fase, mover] = useReducer(',
          "  reglas, 'medicion');",
          'const cerrado = encargo.medidaFirmada;',
          'const tope = cerrado ? [] : PIEDRA;',
          'return Tablero({ fase, tope, mover });',
        ],
        flujo: ['Medición', 'Pedido', 'Taller', 'Montaje'],
        preguntas: [
          {
            q: '¿Se puede aprovechar la hoja de colores que ya usamos?',
            a: 'Se aprovecha como punto de partida. Importaríamos los encargos vivos, traduciríamos cada color a una fase con nombre y dejaríamos la hoja en modo lectura durante la transición. Si algún dato no encaja, lo preguntamos. La idea es que tu socia pueda irse de vacaciones sin que se pare la tienda.',
          },
          {
            q: '¿El cliente final vería el estado de su cocina?',
            a: 'Solo si tú quieres. Se puede generar un enlace privado con tres o cuatro hitos comprensibles y nada interno: ni proveedores ni notas. Conviene decidir quién lo actualiza, porque un estado olvidado molesta más que no tenerlo. Empezaríamos por uso interno y se amplía después.',
          },
        ],
      },
      nodejs: {
        subtitulo:
          'El estado de cada contenedor llega a ventas, almacén y comprador desde una integración con registro propio.',
        description:
          'Programador Node.js en Olula del Río: conectamos ERP, transitario y avisos de contenedores para que almacén y ventas trabajen con el mismo dato.',
        negocio: 'Oficina exportadora con contenedores',
        encargo:
          'El transitario nos manda la reserva por correo, almacén prepara los caballetes y el comprador pregunta por dónde va. Nadie tiene la última fecha y yo la busco en tres bandejas.',
        solucion: [
          'Escoger un identificador común, reserva o número de contenedor, y comprobar qué ofrece el transitario: API, fichero o correo estructurado.',
          'Escribir tareas en Node que recojan cambios de fecha, actualicen el pedido del ERP y guarden el valor anterior.',
          'Emitir avisos distintos según el destinatario: al almacén la hora de carga, a ventas el retraso, al comprador los documentos.',
        ],
        desarrollo:
          'Cuando una oficina de Olula del Río reúne tabla de varios proveedores, el contenedor es el momento en que todo debe coincidir: piezas, peso, seguro y papeles. El desarrollo Node.js a medida vigila esa coincidencia y avisa si el certificado no está o si el bruto declarado no concuerda con la lista. Cada fallo de comunicación queda anotado con hora y respuesta, para poder reclamar con pruebas. Quien llama desde otro huso horario encuentra la información hecha.',
        noConviene:
          'Si embarcas de tarde en tarde, el seguimiento del propio transitario basta. Y cuando el ERP no admite escritura, el beneficio se reduce a avisar: hay que decirlo antes.',
        codigo: [
          "cron.schedule('0 7 * * *', revisar);",
          'async function revisar() {',
          '  for (const r of await reservas())',
          '    if (r.eta !== r.antes) avisar(r);',
          '}',
        ],
        flujo: ['Transitario', 'Tarea Node', 'ERP', 'Avisos'],
        preguntas: [
          {
            q: 'El transitario solo envía correos, ¿hay forma de integrarlo?',
            a: 'Si el correo sigue una plantilla, un lector puede sacar reserva, buque y fecha y contrastarlos con el pedido. Cuando la plantilla cambie, el proceso se detendría y pediría revisión en vez de suponer. A la vez conviene preguntarle por su API, por si la tiene y nadie la ha pedido.',
          },
          {
            q: '¿Dónde se ejecuta el servicio Node.js y quién lo vigila?',
            a: 'En un servidor o plataforma contratados por tu empresa, con reinicio automático y avisos por correo cuando una tarea falla o no corre. Te daríamos un panel sencillo con la última ejecución. El mantenimiento se acuerda aparte y por escrito, y otro equipo puede asumirlo.',
          },
        ],
      },
      astro: {
        subtitulo:
          'Portafolio de fotografías grandes que abre sin esperas y mantiene los enlaces que ya circulan por ahí.',
        description:
          'Desarrollo Astro en Olula del Río: tu portafolio de interiorismo convertido en un sitio estático rápido, con imágenes cuidadas y las URLs de siempre.',
        negocio: 'Estudio de interiorismo',
        encargo:
          'Mi web pesa muchísimo: son fotos de obra a tamaño completo y una plantilla con animaciones por todas partes. Cuando la abro delante de un cliente, miramos los dos una pantalla blanca.',
        solucion: [
          'Medir qué retrasa cada página y separar la fotografía útil de los efectos, acordando con el estudio qué animación aporta lectura.',
          'Generar versiones modernas de cada imagen, con encuadres para vertical y horizontal, y una retícula que respete el orden pensado.',
          'Mantener direcciones y títulos de los proyectos enlazados desde revistas o redes, y vigilar después los errores que señale Search Console.',
        ],
        desarrollo:
          'Quien diseña interiores con la piedra del valle enseña texturas, y una textura comprimida sin cuidado parece plástico. El desarrollo Astro a medida para un estudio de Olula del Río permite afinar ese equilibrio imagen por imagen: calidad alta en la veta, ahorro en los fondos lisos. Cada proyecto se describe en un archivo con materiales, estancia y autoría de la foto, y desde ahí se montan índice, ficha y página de contacto. La plantilla no arrastra bibliotecas sobrantes.',
        noConviene:
          'Si quieres que el cliente comente planos o apruebe muestras dentro de la web, eso pide aplicación con usuarios. Para enseñar obra, en cambio, lo estático sobra y basta.',
        codigo: [
          'const obra = Astro.props.proyecto;',
          'const foto = await getImage({',
          '  src: obra.portada, width: 1600,',
          "  format: 'avif' });",
          'const pie = [obra.piedra, obra.sala];',
        ],
        flujo: ['Fotos de obra', 'Optimización', 'Fichas', 'Portafolio'],
        preguntas: [
          {
            q: '¿Puedo conservar mi diseño actual al pasar a Astro?',
            a: 'Sí, se puede reproducir casi idéntico y aprovechar para limpiar lo que estorba. Nos basamos en capturas de cada pantalla y comparamos lado a lado. Las animaciones que decidas mantener se rehacen con CSS o con un guion mínimo, respetando a quien tiene activado reducir movimiento en su dispositivo.',
          },
          {
            q: '¿Cómo subo proyectos nuevos sin llamar a un desarrollador?',
            a: 'Con un editor visual conectado al repositorio: rellenas estancia, material y texto, arrastras las fotos y guardas. El sitio se reconstruye y publica. Si te equivocas, se recupera la versión anterior con un botón. Las imágenes originales se quedan guardadas, de modo que puedes cambiar el encuadre más tarde.',
          },
        ],
      },
      nextjs: {
        subtitulo:
          'Grupos y horarios abiertos a cualquiera, y un rincón privado para alumnos, familias y profesores.',
        description:
          'Programador Next.js en Olula del Río: horarios públicos que Google lee y área privada para familias, con asistencia, avisos y recibos de tu academia.',
        negocio: 'Academia de idiomas y refuerzo',
        encargo:
          'Las madres preguntan por WhatsApp si el niño vino, qué tarea tiene y cuándo hay examen. Los horarios de la web son de hace dos cursos porque nadie se atreve a tocarla.',
        solucion: [
          'Revisar la web vigente y el listado de alumnos, y fijar qué ve una familia, qué ve un profesor y qué queda en secretaría.',
          'Levantar las páginas de niveles y horarios desde la misma base que usa el aula, para que publicar un cambio sea guardarlo.',
          'Añadir acceso con avisos de asistencia, tareas y recibos, y mensajes de grupo que dejan fuera los teléfonos particulares.',
        ],
        desarrollo:
          'Las familias de Olula del Río encajan las clases entre el turno de tarde y el fútbol, de modo que el horario es lo primero que buscan. Con desarrollo Next.js a medida esa página llega ya montada desde el servidor y responde a quien teclea «inglés primaria Olula»; detrás, el profesor pasa lista desde la tableta y el aviso sale solo. Un hermano nuevo se añade al mismo hogar, sin repetir domicilio ni autorizaciones.',
        noConviene:
          'Con dos profesores y un grupo de mensajería ordenado, un portal añade una contraseña más a la vida de todos. Primero conviene tener el listado limpio.',
        codigo: [
          'export const revalidate = 3600;',
          'const g = await db.grupo.findMany();',
          'const libres = g.filter(conPlaza);',
          'const yo = await familiaActual();',
          'return Horarios({ libres, yo });',
        ],
        flujo: ['Horario web', 'Matrícula', 'Aula', 'Aviso familia'],
        preguntas: [
          {
            q: '¿Pueden entrar los dos progenitores con cuentas separadas?',
            a: 'Pueden. Cada menor se vincula a los adultos que la academia autorice, con permisos distintos si hace falta: uno ve recibos, otro únicamente asistencia. Los cambios los hace secretaría y quedan registrados. No se publican fotos ni calificaciones en la parte abierta.',
          },
          {
            q: '¿Un programador puede unir la matrícula con el cobro domiciliado?',
            a: 'Se puede preparar el fichero de remesa para tu banco o conectar un servicio de pagos como Stripe, siempre a nombre de la academia. La matrícula no queda cerrada hasta que secretaría la revisa. Devoluciones, becas internas y bajas a mitad de mes se definen antes, porque ahí aparecen los líos.',
          },
        ],
      },
      javascript: {
        subtitulo:
          'Un plano interactivo dentro de la web que ya tenéis, para preparar la visita sala a sala.',
        description:
          'Programador JavaScript en Olula del Río: plano interactivo, filtro de obras y petición de grupos dentro de la web de tu museo, sin cambiar de sistema.',
        negocio: 'Museo con visitas escolares',
        encargo:
          'Los colegios quieren saber qué salas verán y cuánto se tarda, y la web solo ofrece un plano en PDF. Contestamos el mismo correo cada semana, adjuntando lo mismo.',
        solucion: [
          'Convertir el plano en un dibujo SVG accesible, con cada sala identificada, su aforo orientativo y las piezas que el equipo elija.',
          'Programar filtros por edad, duración y tema que marquen un recorrido y muestren el tiempo aproximado, también con teclado y lector.',
          'Unir al final un formulario de grupo que mande al museo el itinerario escogido, el número de alumnos y las necesidades especiales.',
        ],
        desarrollo:
          'El visitante que prepara su excursión a Olula del Río suele hacerlo con prisa, entre clase y clase, y combinándola con otra parada del valle. Un desarrollo JavaScript a medida le deja montar el itinerario, imprimirlo y compartirlo por enlace. La pieza pesa poco, no usa cookies y puede retirarse sin estropear la página que la aloja. El personal corrige nombres de obra o cierres de sala en una hoja compartida que el plano consulta al abrirse.',
        noConviene:
          'Si el edificio tiene dos salas y un recorrido único, el plano interactivo es adorno. Y para vender entradas con control de acceso hace falta otra clase de sistema.',
        codigo: [
          'for (const sala of plano.children) {',
          '  const apta = sala.dataset.edad;',
          "  sala.toggleAttribute('hidden',",
          '    apta !== filtro.value);',
          '}',
        ],
        flujo: ['Plano SVG', 'Filtro', 'Itinerario', 'Grupo'],
        preguntas: [
          {
            q: '¿El plano será accesible para personas ciegas o con poca movilidad?',
            a: 'Se construye con una lista equivalente que el lector de pantalla recorre en orden y con foco visible al tabular. Además se puede marcar qué salas tienen escalón, ascensor o asiento. Lo probamos con teclado y lector, y recogemos lo que señale vuestro personal de atención.',
          },
          {
            q: '¿Hace falta rehacer la web del museo para añadir el plano?',
            a: 'No. Basta con que el gestor de contenidos permita insertar un bloque o un archivo propio. Si la administración de la página corresponde a otra entidad, entregamos el paquete documentado para que su técnico lo coloque. Con una política de seguridad estricta se ajusta el modo de carga.',
          },
        ],
      },
      python: {
        subtitulo:
          'Facturas de transporte comparadas con lo acordado, aunque cada agencia las mande en un formato diferente.',
        description:
          'Programador Python en Olula del Río: comparamos albaranes, tarifas y facturas de transporte de tu Excel y tus PDF, y marcamos lo que hay que revisar.',
        negocio: 'Operador logístico de palés',
        encargo:
          'Trabajo con varias agencias y cada una factura por kilo, por palé o por zona. Comprobar los recargos a mano es imposible, así que pagamos y confiamos.',
        solucion: [
          'Recoger acuerdos vigentes, facturas y albaranes de algunas semanas y traducir cada manera de cobrar a reglas comparables entre agencias.',
          'Programar en Python la lectura de PDF y hojas, el cálculo esperado por envío y la pareja con su línea facturada.',
          'Sacar un listado con tres montones: correcto, discutible y sin albarán, y el texto preparado para consultar a la agencia.',
        ],
        desarrollo:
          'Los palés de piedra que se mueven por Olula del Río ocupan poco y pesan mucho, y eso confunde a las tarifas pensadas para cajas: volumen, recargo de plataforma, espera en obra. Un desarrollo Python a medida recoge esas particularidades y vuelve a calcular cada expedición con las condiciones de su fecha. Las zonas postales, el combustible variable y los pactos de temporada se guardan en tablas que administración edita sin tocar una línea de código.',
        noConviene:
          'Si una sola agencia lleva casi todo, revisar una muestra al mes cuesta menos. También sobra cuando los acuerdos son verbales: antes hay que ponerlos por escrito.',
        codigo: [
          'base = envios.apply(tarifa, axis=1)',
          "fact = facturas.set_index('albaran')",
          "extra = fact['total'].sub(base)",
          'dudas = extra[extra.abs().gt(1)]',
          'print(dudas.sort_values())',
        ],
        flujo: ['Albarán', 'Tarifa', 'Factura', 'Reclamación'],
        preguntas: [
          {
            q: '¿Qué ocurre si una agencia cambia el diseño de su factura?',
            a: 'El lector se da cuenta porque dejan de aparecer campos obligatorios o los totales no suman. Entonces aparta el documento y avisa, sin inventar valores. Adaptarlo suele consistir en ajustar las posiciones de esa plantilla. Guardamos facturas de ejemplo como prueba para no romper las demás.',
          },
          {
            q: '¿Puede el programa ayudar a elegir agencia antes de enviar?',
            a: 'Una vez escritas las reglas, sí: introduces destino, peso y bultos y devuelve el cálculo previsto de cada una, con sus condiciones de entrega. No decide por ti, porque la experiencia con retrasos o roturas también cuenta. Empezaríamos por comprobar el pasado, que sirve para validar los números.',
          },
        ],
      },
      genai: {
        subtitulo:
          'Pólizas, partes y correos leídos con ayuda de un modelo, y decididos siempre por tu gente.',
        description:
          'IA generativa en Olula del Río para una correduría: búsqueda en pólizas, resumen de partes y borradores con cita al documento, revisados por tu equipo.',
        negocio: 'Correduría de seguros',
        encargo:
          'Cada cliente tiene pólizas de compañías distintas y condiciones larguísimas. Cuando llama por una avería de agua, tardamos en encontrar la cláusula, y alguien se equivoca de versión.',
        solucion: [
          'Clasificar el archivo por compañía, producto y fecha, descartar duplicados y dejar claro qué condicionado corresponde a cada póliza viva.',
          'Montar un buscador que localice los fragmentos pertinentes y pida al modelo una respuesta corta con página y párrafo enlazados.',
          'Preparar el borrador del parte con los datos del correo, para que el gestor complete, corrija y lo tramite por su canal.',
        ],
        desarrollo:
          'Asegurar una nave, una furgoneta y un piso en Olula del Río supone manejar tres vocabularios. El desarrollo de IA generativa a medida no sustituye el criterio del corredor: le acerca el texto exacto y admite «no lo encuentro» como respuesta correcta. Los permisos se heredan de vuestro programa, de modo que nadie consulta expedientes ajenos. Se anota quién preguntó y qué documento se mostró, y las preguntas mal resueltas sirven para mejorar el índice.',
        noConviene:
          'Si los condicionados están sin digitalizar o mezclados, el modelo repetirá el desorden. Y decidir si un siniestro está cubierto no debe delegarse en ninguna máquina.',
        codigo: [
          'trozos = indice.buscar(duda, poliza)',
          'if not trozos:',
          "    return 'No consta en la póliza'",
          'texto = modelo.responder(duda, trozos)',
          'return texto, paginas(trozos)',
        ],
        flujo: ['Consulta', 'Póliza exacta', 'Cita', 'Gestor'],
        preguntas: [
          {
            q: '¿Se puede desplegar la IA sin sacar las pólizas de nuestro servidor?',
            a: 'El índice y los documentos pueden quedarse en vuestras máquinas. Al modelo se le enviarían fragmentos sueltos, sin nombre ni matrícula, o se usaría uno instalado localmente si el equipo lo soporta. Cada opción tiene su mantenimiento; te lo contamos con pros y contras antes de elegir.',
          },
          {
            q: '¿Cómo sabremos si el asistente responde mal?',
            a: 'Preparamos con vosotros una batería de preguntas cuya respuesta conocéis y se pasa antes de cada cambio. En el uso diario, un botón recoge los errores junto al fragmento citado. Habrá fallos, y por eso la pantalla enseña siempre la página original y nunca envía nada al asegurado.',
          },
        ],
      },
    },
  },

  cantoria: {
    zona: {
      subtitulo:
        'Código para naves, campos y pequeños negocios que quieren aprovechar los programas que ya pagan.',
      description:
        'Programador web en Cantoria: integración de programas, automatización y desarrollo a medida para talleres, canteras, agricultores y comercio de la zona.',
      parrafos: [
        'Cantoria reparte a su gente entre el pueblo, Almanzora, La Hoya, Las Casicas y otros núcleos menores, y esa dispersión se nota en cómo circula la información. El parte se escribe en el patio, la foto se hace en el bancal, la factura se cierra en casa por la noche. Programar aquí consiste muchas veces en que lo apuntado una vez, con el teléfono y mala señal, valga para todo lo demás.',
        'Las empresas de la piedra, sean de arranque, de corte o de pieza terminada, manejan lotes, tonos y formatos que un programa genérico no distingue. Al lado hay almacenes de riego, carpinterías, excavadoras y huertas con problemas muy suyos. Un programador web que atienda a la zona necesita escuchar los dos idiomas antes de proponer nada: el del metro cuadrado y el de la campaña agrícola.',
      ],
      desarrollo: [
        'Para el desarrollo web a medida en Cantoria pedimos tres cosas: el papel que más se usa, la hoja que más se teme y el mensaje que más se repite. Con esos ejemplos se ve enseguida qué merece automatizarse. Preferimos una pieza modesta que se use a diario, con nombres del oficio, antes que un gran panel al que nadie entra porque pide demasiado.',
        'Según el caso puede ser un complemento para tu tienda, una conexión entre programas o un guion que corre de madrugada. Se prueba en un duplicado, se compara con lo hecho a mano durante unos días y después se activa. Podemos vernos en tu empresa, en Vera o por videollamada. Al acabar, tendrás las claves, los archivos y una explicación legible por cualquier otro desarrollador.',
      ],
      encargos: [
        {
          t: 'Cuaderno de campo en el móvil',
          d: 'Un agricultor de La Hoya podría apuntar riegos, tratamientos y parcelas desde el bancal, aun sin cobertura, y descargar luego el listado que le pida su técnico.',
        },
        {
          t: 'Etiquetas de palé con código',
          d: 'Al cerrar un palé de plaqueta, la nave imprimiría etiqueta con lote, tono y cajas, y el mismo registro descontaría existencias cuando el camión salga.',
        },
        {
          t: 'Encargos de una carnicería',
          d: 'Juntar en una lista por día los pedidos de teléfono, mostrador y mensajes, con peso aproximado y hora de recogida, y avisar cuando estén preparados.',
        },
        {
          t: 'Vacaciones y turnos del taller',
          d: 'Sustituir el calendario de la pared por uno compartido, con peticiones, aprobación del encargado y una vista imprimible para quien prefiera seguir mirándolo en papel.',
        },
      ],
      codigo: [
        'def cerrar_pale(lote, tono, cajas):',
        '    pale = Pale(lote, tono, cajas)',
        '    imprimir_etiqueta(pale)',
        '    existencias.sumar(pale)',
        '    return pale.codigo',
      ],
      flujo: ['Apunte', 'Registro', 'Etiqueta', 'Existencias'],
      preguntas: [
        {
          q: 'En algunos parajes no hay cobertura, ¿cómo se programa para eso?',
          a: 'Guardando primero en el teléfono y enviando después. La pantalla indica qué está pendiente, evita duplicados al sincronizar y no pide campos que puedan rellenarse luego en casa. Antes de decidir conviene probar en los lugares reales, porque el mapa de cobertura y la ladera no siempre dicen lo mismo.',
        },
        {
          q: '¿Os ocupáis de una sola función o hay que contratar todo el proyecto?',
          a: 'Puedes pedir una función suelta. La propuesta describe qué entra, cómo se comprueba y qué no se toca, y no obliga a ningún mantenimiento posterior. Si más adelante quieres otra pieza, se valora por separado. Lo único que pedimos es acceso suficiente para trabajar sin romper nada.',
        },
        {
          q: '¿Un programador freelance de fuera entenderá el programa de mi nave?',
          a: 'Lo que hace falta es sentarse con quien lo usa. Hacemos preguntas, sacamos capturas y leemos la base de datos en modo consulta hasta entender cada tabla. Luego te lo contamos por escrito para que confirmes. Si aparece algo que no dominamos, lo diremos antes de empezar.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo:
          'Venta por formatos, lotes y reparto propio añadidos a la web que ya recibe vuestras visitas.',
        description:
          'Programador WordPress en Cantoria: formatos, lotes, reparto propio y pedidos recurrentes en tu WooCommerce, sin empezar otra web ni perder clientes.',
        negocio: 'Productor de aceite de oliva',
        encargo:
          'Montamos la tienda nosotros con una plantilla. Vende, pero mezcla garrafas con botellas, calcula mal el porte y no sabe de qué lote sale cada pedido.',
        solucion: [
          'Examinar la plantilla y los plugins de envío, arreglar lo que bloquea el pago y fijar copias automáticas antes de tocar nada.',
          'Crear un complemento que agrupe formatos por caja, asigne lote al preparar y distinga reparto propio de agencia según código postal.',
          'Preparar pedidos repetidos para quien compra por campaña, con aviso previo y posibilidad de cambiar cantidad antes de confirmar.',
        ],
        desarrollo:
          'Una almazara pequeña que sirva desde La Hoya no vende como un supermercado: hay cosecha, hay depósitos que se acaban y hay clientes que repiten cada otoño. El desarrollo WordPress a medida permite que la tienda hable ese calendario. El lote aparecería en la etiqueta y en el correo, el formato agotado ofrecería su equivalente, y los vecinos de Cantoria que recogen en mano evitarían la pantalla de envíos. Los textos legales del etiquetado los aporta el productor y la web los muestra.',
        noConviene:
          'Si vendes sobre todo a granel o a un distribuidor, una tienda online añade tareas. Para eso es preferible una ficha clara y un formulario de pedido profesional.',
        codigo: [
          '$cajas = intdiv($botellas, 6);',
          '$sueltas = $botellas % 6;',
          "$lote = get_option('lote_en_curso');",
          '$nota = "Lote $lote, $cajas cajas";',
          "wp_mail($almacen, 'Preparar', $nota);",
        ],
        flujo: ['Pedido', 'Lote', 'Caja', 'Reparto'],
        preguntas: [
          {
            q: '¿Podéis corregir los portes de WooCommerce sin cambiar de plantilla?',
            a: 'Sí, el cálculo de envío no depende del diseño. Se definen pesos, cajas y zonas, y se programa la regla que falta, por ejemplo garrafas que no viajan mezcladas con vidrio. Probamos con carritos reales vuestros. Si el fallo nace de un plugin abandonado, proponemos sustituirlo.',
          },
          {
            q: '¿Un plugin propio se rompe al actualizar WordPress?',
            a: 'Puede ocurrir, como con cualquier código, y por eso se escribe usando funciones públicas, se separa del tema y se acompaña de pruebas. Antes de actualizar se ensaya en un duplicado. Te dejaríamos anotado qué partes conviene mirar cuando cambie una versión grande de WooCommerce.',
          },
        ],
      },
      react: {
        subtitulo:
          'Cada bloque localizado, medido y con destino, en una pantalla que se maneja desde el patio.',
        description:
          'Desarrollo React en Cantoria: panel de bloques con medida, calidad, fotos y destino para tu cantera, conectado a los datos que hoy llevas en Excel.',
        negocio: 'Cantera con patio de bloques',
        encargo:
          'Tengo los bloques numerados con pintura y el inventario en un Excel del despacho. Cuando un comprador pregunta por una medida, bajo al patio a buscarla con el móvil en la mano.',
        solucion: [
          'Acordar la ficha mínima de un bloque: número, frente, tres medidas, calidad, defectos, fotos de sus caras y situación en el patio.',
          'Dibujar el patio como cuadrícula en React, con filtros por volumen y destino, y mover cada pieza arrastrándola a su calle.',
          'Vincular la salida con el pesaje, para que un bloque vendido desaparezca de la vista libre y conserve su historial.',
        ],
        desarrollo:
          'En la extracción el inventario está a la intemperie: cambia de sitio con la pala, pierde la pintura con la lluvia y se mide con cinta. Nuestro desarrollo React a medida para una cantera de Cantoria parte de esas condiciones. Botones amplios, letra legible al sol, guardado en el aparato si falta red. La oficina ve llegar los cambios y prepara la lista para el comprador sin molestar al encargado, que decide qué bloque se enseña y cuál espera.',
        noConviene:
          'Si el bloque sale del frente directamente al telar y no se acumula, no hay inventario que gestionar. Bastaría conectar el pesaje con la orden de corte.',
        codigo: [
          'const patio = useContext(PatioVivo);',
          'const hay = patio.filter(sinDestino);',
          'const [elegido, elegir] = useState(0);',
          'useEffect(abrirFicha, [elegido]);',
          'return Cuadricula({ hay, elegir });',
        ],
        flujo: ['Frente', 'Patio', 'Ficha', 'Salida'],
        preguntas: [
          {
            q: '¿Se pueden leer los números pintados con la cámara?',
            a: 'Técnicamente es posible, pero la pintura gastada y el polvo dan errores. Recomendaríamos una etiqueta con código resistente junto al número y dejar la cámara para las fotos de cada cara. Si prefieres seguir solo con pintura, el teclado numérico grande resulta más fiable que adivinar.',
          },
          {
            q: '¿Qué hacemos con el Excel histórico de bloques vendidos?',
            a: 'Se importa como archivo de consulta, sin mezclarlo con el patio vivo. Revisamos juntos números repetidos y medidas imposibles, y lo que no tenga arreglo se guarda tal cual, marcado. Así podrás buscar de qué frente salió un material que un cliente quiere repetir.',
          },
        ],
      },
      nodejs: {
        subtitulo:
          'Archivos de corte, estado de máquina y aviso al cliente unidos por un servicio que no olvida.',
        description:
          'Programador Node.js en Cantoria: integración entre pedidos con planos, cola de corte, programa de gestión y avisos al cliente, sin copiar datos a mano.',
        negocio: 'Taller de corte por agua',
        encargo:
          'Nos mandan dibujos DXF por correo y por WeTransfer, con notas sueltas. El operario los renombra, oficina abre el trabajo en el programa y casi siempre hay dos versiones del mismo dibujo.',
        solucion: [
          'Abrir una única puerta de entrada para dibujos, con número de trabajo, material y contacto, y rechazar con explicación los incompletos.',
          'Programar en Node el recorrido: comprobar el archivo, crear la orden en el programa, dejarlo en la carpeta de máquina y bloquear versiones.',
          'Recoger el final de corte que registre el puesto y avisar a oficina y cliente con un texto que tú has redactado.',
        ],
        desarrollo:
          'Un taller auxiliar de Cantoria trabaja para marmolistas, herreros y decoradores con costumbres distintas, y su mercancía más frágil es el archivo. El desarrollo Node.js a medida lo trata como tal: cada dibujo tiene huella, autor y fecha, y nadie corta una versión retirada. Las máquinas antiguas sin red no quedan excluidas, porque basta una carpeta vigilada o un botón en la tableta del operario. Si el programa de gestión está apagado, la orden aguarda su turno.',
        noConviene:
          'Cuando los dibujos los hace siempre tu propia oficina, una carpeta con nombres disciplinados resuelve casi todo. Integrar sale a cuenta si los archivos vienen de muchas manos.',
        codigo: [
          'const dxf = await entrada.siguiente();',
          'const hash = huella(dxf.contenido);',
          'const ya = await ordenes.con(hash);',
          "if (ya) throw Error('Repetido');",
          'await ordenes.abrir({ dxf, hash });',
        ],
        flujo: ['Dibujo DXF', 'Comprobación', 'Máquina', 'Aviso'],
        preguntas: [
          {
            q: '¿Podéis conectar la cortadora si el fabricante no da información?',
            a: 'A veces no directamente. En ese caso se trabaja alrededor: carpeta de trabajos, registro que la máquina escribe o confirmación manual del operario. Preguntamos al fabricante, probamos con su manual y dejamos claro qué dato es automático y cuál depende de una persona. Nunca intervenimos en los mandos ni en la seguridad.',
          },
          {
            q: '¿Se automatiza también la respuesta con la fecha de entrega?',
            a: 'El servicio puede sugerir una fecha según la carga anotada, pero convendría que la confirme quien conoce el taller. El aviso automático quedaría para hechos comprobados: recibido, falta información, terminado. Así no prometes una mañana que luego ocupa un trabajo urgente o una reparación de la bomba.',
          },
        ],
      },
      astro: {
        subtitulo:
          'Menos peso y las mismas rutas: tu galería de trabajos convertida en un sitio rápido y mantenible.',
        description:
          'Desarrollo Astro en Cantoria: convertimos la web lenta de tu carpintería metálica en un sitio estático rápido, con galería ordenada y URLs conservadas.',
        negocio: 'Carpintería de hierro y aluminio',
        encargo:
          'Tengo cientos de fotos de rejas, portones y pérgolas en una página que hizo mi sobrino. Tarda una vida en abrirse y el buscador enseña enlaces que ya no existen.',
        solucion: [
          'Sacar el listado de páginas que Google conoce, averiguar cuáles dan error y emparejarlas con el trabajo que mejor las represente.',
          'Clasificar las fotos por tipo de obra y núcleo, retirar las borrosas y generar tamaños adecuados desde los originales.',
          'Montar el sitio en Astro, cargarlo en un dominio de ensayo y pasar al definitivo con cada redirección comprobada.',
        ],
        desarrollo:
          'Un vecino de Marchal o de Los Terreros que busca un portón quiere ver uno parecido, saber si también se lo colocan y llamar. Con desarrollo Astro a medida esas tres cosas caben en una página mínima que se abre desde la puerta de la finca. Cada trabajo se guarda con material, acabado y paraje, y el índice se compone solo. Para la carpintería de Cantoria supone olvidarse de actualizaciones del gestor y de formularios llenos de correo basura.',
        noConviene:
          'Para que el cliente dibuje su reja y pida al momento, la galería estática no llega. Y si nadie piensa subir trabajos nuevos, quizá basten diez fotos bien elegidas.',
        codigo: [
          'export function getStaticPaths() {',
          '  return trabajos.map(function (t) {',
          '    return { params: { id: t.id } };',
          '  });',
          '}',
        ],
        flujo: ['URLs antiguas', 'Fotos', 'Sitio Astro', 'Llamada'],
        preguntas: [
          {
            q: '¿Las fotos del móvil valen o hay que repetir el reportaje?',
            a: 'Muchas valen si están enfocadas y el trabajo se distingue. Las seleccionamos contigo, corregimos horizonte y luz con moderación y generamos los tamaños. De cada tipo de obra conviene tener al menos una imagen general y un detalle de soldadura o herraje; lo demás puede quedarse en tu archivo.',
          },
          {
            q: '¿El formulario funciona en una página Astro sin servidor?',
            a: 'Sí, mediante una función pequeña o un servicio de correo que recibe los datos, comprueba que no sean basura y te los reenvía. Puede aceptar una foto del hueco con sus medidas. El resto de la web sigue siendo estático, así que un fallo del formulario no la tumba.',
          },
        ],
      },
      nextjs: {
        subtitulo:
          'Colecciones visibles para todos; tarifas, apartados y pedidos, solo para el distribuidor que inicia sesión.',
        description:
          'Programador Next.js en Cantoria: catálogo público de mosaico que posiciona y extranet para distribuidores con sus tarifas, pedidos y documentos propios.',
        negocio: 'Fabricante de mosaico de mármol',
        encargo:
          'Tengo distribuidores en varios países y a cada uno le mando su tarifa en Excel. Luego preguntan por un pedido y les contesto con capturas de pantalla del programa.',
        solucion: [
          'Distinguir el dato público, como color, malla y uso recomendado, del pactado con cada distribuidor, y decidir dónde vive cada uno.',
          'Crear fichas de colección que Google lea en cada idioma y, tras iniciar sesión, las mismas fichas con condiciones y pedido.',
          'Mostrar albaranes, facturas y estado leyendo directamente el ERP, y registrar qué usuario del distribuidor confirmó cada línea.',
        ],
        desarrollo:
          'El mosaico enmallado que sale de una nave de Cantoria se compra por cajas, se repite meses después y exige igualar tono. Una extranet en Next.js a medida recuerda el lote servido, sugiere reservar del mismo y explica qué hacer si ya no queda. La misma dirección que descubre un interiorista en el buscador sirve al distribuidor registrado, cada cual con su vista. El servidor decide qué se manda, y los pactos ajenos nunca viajan al navegador.',
        noConviene:
          'Con tres distribuidores y pedidos grandes de tarde en tarde, el correo funciona. El portal gana sentido si hay reposiciones frecuentes o varias personas preguntando lo mismo.',
        codigo: [
          'const quien = await auth();',
          "const t = quien?.tarifa ?? 'publica';",
          'const malla = await leerMalla(slug);',
          'malla.caja = await pactado(malla, t);',
          'return Ficha(malla);',
        ],
        flujo: ['Colección', 'Sesión', 'Tarifa propia', 'Pedido'],
        preguntas: [
          {
            q: '¿La extranet puede tirar de Holded o de nuestro ERP?',
            a: 'De Holded sí, porque tiene API documentada; de un ERP instalado depende de la versión. Leeríamos clientes, tarifas y pedidos cada cierto tiempo, guardando una copia mínima para que la web responda aunque tu sistema esté apagado. La escritura de pedidos se activaría cuando las lecturas sean fiables.',
          },
          {
            q: '¿Google puede indexar por error las tarifas privadas?',
            a: 'Si está bien construido, no tiene forma de verlas: se calculan después de comprobar la sesión y esas respuestas no se guardan en cachés públicas. Además se prueban con un usuario anónimo y con otro distribuidor. Sería un fallo grave, así que esa prueba se repite en cada publicación.',
          },
        ],
      },
      javascript: {
        subtitulo:
          'Una calculadora de goteo en tu web para que el pedido llegue con metros y emisores.',
        description:
          'Programador JavaScript en Cantoria: calculadora de riego por goteo dentro de tu web, con metros de tubo, emisores y sectores listos para el pedido.',
        negocio: 'Almacén de riego y agricultura',
        encargo:
          'Vienen con la parcela dibujada en una servilleta y hay que echar cuentas en el mostrador mientras esperan otros. Me gustaría que trajeran los metros calculados desde casa.',
        solucion: [
          'Poner por escrito vuestras cuentas: marco de plantación, metros por calle, caudal del emisor, presión disponible y margen para empalmes.',
          'Programar un módulo que funcione en la página actual, con parcela rectangular o por hileras, y explicación junto a cada campo.',
          'Generar una lista de materiales imprimible y un mensaje para la tienda, avisando de que el cálculo hidráulico lo confirma alguien.',
        ],
        desarrollo:
          'Entre Las Casicas y Arroyo Albanchez hay huertos, almendros y jardines de casa de campo, y cada uno pide un reparto de agua diferente. El desarrollo JavaScript a medida evita tener que instalar nada: se abre en el móvil, se responde a pocas preguntas y se ve un esquema por sectores. Los productos salen de una lista que el propio almacén de Cantoria corrige. Quien no sabe el caudal de su toma recibe instrucciones para medirlo con un cubo.',
        noConviene:
          'Para instalaciones grandes con bombeo, desniveles o abonado, hace falta un proyecto técnico y la calculadora despistaría. Tampoco compensa si vendes solo a instaladores expertos.',
        codigo: [
          'let filas = Math.floor(largo / marco);',
          'let tubo = filas * ancho * 1.05;',
          'let goteros = Math.round(tubo / paso);',
          'let caudal = goteros * litrosHora;',
          'pintar({ tubo, goteros, caudal });',
        ],
        flujo: ['Parcela', 'Cálculo', 'Materiales', 'Mostrador'],
        preguntas: [
          {
            q: '¿Se pueden guardar los cálculos de cada cliente?',
            a: 'En el propio teléfono, sí, sin registro: al volver encuentra sus parcelas. Si quieres verlos tú, se manda una copia al almacén cuando él lo pide, con su consentimiento y los datos mínimos. Un historial con usuarios ya sería otra herramienta, algo mayor que una pieza incrustada.',
          },
          {
            q: '¿Quién cambia la lista de goteros cuando entra material nuevo?',
            a: 'Vosotros, en una hoja con nombre, caudal y paso, que el módulo lee al abrirse. Hay una validación que detecta celdas vacías o unidades cambiadas y conserva la última lista correcta. Para añadir un tipo de riego distinto, por ejemplo microaspersión, sí habría que programar sus fórmulas.',
          },
        ],
      },
      python: {
        subtitulo:
          'Partes de máquina, fotos y mediciones reunidos en una certificación que puede seguirse línea por línea.',
        description:
          'Programador Python en Cantoria: pasamos partes de maquinaria, Excel y mediciones de obra a certificaciones ordenadas, con cada hora enlazada a su parte.',
        negocio: 'Empresa de excavaciones y zanjas',
        encargo:
          'Los maquinistas mandan el parte por mensaje, con horas, viajes y alguna foto. Para certificar tengo que reconstruir la semana, y al cliente siempre le falta un justificante.',
        solucion: [
          'Exportar los mensajes, observar cómo escribe cada maquinista y convenir unas pocas palabras obligatorias sin cambiarles la costumbre de golpe.',
          'Programar un lector en Python que reparta por obra, máquina y tajo, y devuelva las frases que no ha comprendido.',
          'Componer el anexo de certificación en Excel y PDF, con horas, viajes, tierras y fotos numeradas según el parte.',
        ],
        desarrollo:
          'Una retro que trabaja por la mañana en La Hojilla y por la tarde en el casco de Cantoria reparte sus horas entre obras y clientes, y ahí se escapan los datos. El desarrollo Python a medida sigue la máquina en vez del papel: parte de dónde estuvo, descuenta traslados según vuestro acuerdo y compara con lo medido. El técnico de la obra recibe un documento que puede revisar apunte por apunte, y tú conservas los originales intactos.',
        noConviene:
          'Si ya usas localización en las máquinas con informes que el cliente acepta, amplía eso. Programar un lector de mensajes compensa únicamente cuando los mensajes son la fuente.',
        codigo: [
          "for texto in exportar_chat('obra'):",
          '    parte = interpretar(texto)',
          '    if parte is None:',
          '        dudas.append(texto)',
          '    else: certificar(parte)',
        ],
        flujo: ['Mensaje', 'Parte', 'Medición', 'Certificación'],
        preguntas: [
          {
            q: '¿Tienen los maquinistas que instalar otra aplicación?',
            a: 'No de entrada. Seguirían escribiendo donde escriben, con una plantilla corta que pueden copiar. Si al cabo de un tiempo os resulta incómodo, se estudia un formulario con la obra ya elegida. Nos parece más prudente comprobar primero que los datos sirven y cambiar hábitos después.',
          },
          {
            q: '¿El programa calcula volúmenes a partir de un levantamiento?',
            a: 'Si recibe puntos de un topógrafo en un formato conocido, puede comparar superficies y sacar volúmenes, indicando el método. Eso no sustituye la firma del técnico. Para zanjas sencillas se trabaja con largo, ancho y fondo anotados, y se señala cualquier medida que contradiga los viajes de camión.',
          },
        ],
      },
      genai: {
        subtitulo:
          'Notas de voz de los técnicos transformadas en partes de avería que alguien repasa y firma.',
        description:
          'IA generativa en Cantoria: transcribimos notas de voz de tus técnicos y preparamos partes de avería con pieza, síntoma y arreglo, siempre revisados.',
        negocio: 'Servicio técnico de cortadoras',
        encargo:
          'Mis técnicos salen de una reparación con grasa hasta los codos y me cuentan el arreglo en un audio. Nadie lo escribe y, al volver la avería, empezamos de cero.',
        solucion: [
          'Reunir audios con permiso de quienes hablan, preparar un glosario de piezas y modelos, y acordar los campos del parte.',
          'Transcribir y pedir al modelo que separe síntoma, causa, recambio y tiempo, marcando como dudoso todo lo que no se oiga claro.',
          'Presentar el parte al técnico en el móvil para corregirlo, y guardarlo junto al número de serie después de su firma.',
        ],
        desarrollo:
          'En las naves de Cantoria una cortadora o una pulidora dura muchos años y pasa por varias manos, así que su historial importa. La IA generativa a medida no diagnostica: ordena lo contado por quien la reparó y permite preguntar «qué le hicimos al eje de esta máquina» con enlace a cada parte. El glosario distingue apodos de taller y nombres de fabricante. El audio se borra o se conserva según la norma que fijéis, y queda dicho desde el principio.',
        noConviene:
          'Si tus técnicos ya rellenan un parte correcto, grabarlos añade un paso. Y donde el ruido de la nave impide entender la voz, una lista de casillas funciona mejor.',
        codigo: [
          "texto = transcribir('averia.ogg')",
          'parte = ordenar(texto, GLOSARIO)',
          'parte.dudas = palabras_flojas(texto)',
          'parte.firma = None  # falta técnico',
          'historial.proponer(maquina, parte)',
        ],
        flujo: ['Nota de voz', 'Transcripción', 'Parte', 'Firma'],
        preguntas: [
          {
            q: '¿Entenderá el acento y las palabras del taller?',
            a: 'La transcripción automática suele manejar el habla andaluza, aunque tropieza con apodos, marcas y ruido. El glosario corrige parte de eso y lo demás lo arregla el técnico al repasar. Haríamos un ensayo con grabaciones vuestras y os enseñaríamos los errores antes de seguir.',
          },
          {
            q: '¿Podemos buscar después por síntoma entre todos los partes?',
            a: 'Sí, una vez firmados. La búsqueda devolvería partes parecidos con su fecha y su máquina, y el modelo redactaría un resumen citando cada uno. Si no hay antecedentes, lo dirá. No conviene usarlo como manual de reparación: orienta al técnico, y el procedimiento seguro sigue siendo el del fabricante.',
          },
        ],
      },
    },
  },
};
