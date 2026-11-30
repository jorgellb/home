import type { PuebloProg } from './tipos';

export const PROG_6: Record<string, PuebloProg> = {
  fines: {
    zona: {
      subtitulo: 'Código a medida para talleres de piedra, almacenes y empresas de obra que ya trabajan con programas.',
      description:
        'Programador web en Fines para talleres, almacenes y empresas de obra: cambios en tu web, integración de programas y tareas automatizadas a medida.',
      parrafos: [
        'En Fines la jornada empieza con un camión que descarga tabla y acaba con un palé cargado para una obra que puede estar en la otra punta del país. Entre una cosa y otra hay medidas apuntadas en una libreta, fotos en el móvil del encargado y un Excel que solo entiende una persona. Programar aquí consiste en unir esos trozos sin obligar al taller a cambiar su manera de trabajar.',
        'Nos llama sobre todo quien ya tiene algo: el marmolista con un WordPress que nadie actualiza, el almacén con Sage y pedidos por teléfono, la empresa de maquinaria con la agenda en la pared. También el autónomo de La Cuesta del Pino que hace las facturas de noche. Nuestra oficina está en Vera, a 37 kilómetros en línea recta, y podemos vernos en tu empresa, allí o por videollamada.',
      ],
      desarrollo: [
        'Un desarrollo a medida empieza por seguir un encargo real de principio a fin. Pedimos una medición, un albarán y una factura de la misma obra y miramos en qué punto alguien vuelve a teclear lo que ya estaba escrito. De ahí sale el primer módulo, normalmente pequeño: un formulario, una conexión o un listado que ahora se monta a mano. Lo siguiente se decide cuando ese ya se usa.',
        'Conocemos el terreno por un trabajo concreto: la web de Excavaciones Tripiana, hecha con Astro, es nuestra. Para lo demás preferimos explicarte qué código vamos a escribir antes de hablar de pantallas. Si tu programa actual permite exportar o tiene API, lo aprovechamos; si no, buscamos un rodeo estable con ficheros. Las claves del servidor, el dominio y el repositorio quedan registrados a tu nombre desde el inicio.',
      ],
      encargos: [
        {
          t: 'Albarán con foto de tabla',
          d: 'El encargado fotografía la tabla antes de cargarla y la imagen queda unida al albarán, con acabado y espesor, para responder rápido si la obra reclama por una veta.',
        },
        {
          t: 'Horas de cuadrilla por obra',
          d: 'Cada operario marca desde el móvil en qué obra está, sea Olula, Albox o Tíjola, y al cerrar la semana sale un resumen por trabajo que la oficina puede corregir.',
        },
        {
          t: 'Etiquetas QR por palé',
          d: 'Una etiqueta generada desde el pedido identifica cada palé de solería; al leerla en la nave aparece cuántas piezas lleva, qué obra las espera y qué falta por pulir.',
        },
        {
          t: 'Fichas técnicas en PDF',
          d: 'Los datos de cada acabado se guardan una sola vez y de ahí sale la ficha que pide el arquitecto, sin rehacer el documento cuando cambia un formato.',
        },
      ],
      codigo: [
        "const encargo = await leer('medicion')",
        'const piezas = despiece(encargo)',
        "await guardar('orden_taller', piezas)",
        "await avisar('encargado', encargo.id)",
        'await imprimir(etiquetas(piezas))',
      ],
      flujo: ['Medición', 'Orden taller', 'Etiqueta', 'Albarán'],
      preguntas: [
        {
          q: '¿Hay programador web en Fines o me toca bajar a Vera?',
          a: 'Nuestra única oficina está en Vera, aunque para empezar no hace falta que te muevas: podemos ver el proceso contigo en la nave, y hablas con la persona que después escribirá el código. Las revisiones siguientes suelen ser cortas y se resuelven por videollamada o por teléfono.',
        },
        {
          q: 'Mi programa de gestión es antiguo, ¿se puede conectar con la web?',
          a: 'Depende de por dónde deje salir los datos. Algunos programas de almacén guardan en una base de datos legible, otros exportan un CSV y otros no ofrecen nada. Lo comprobamos con una copia antes de proponerte nada, y si la vía disponible es frágil lo verás por escrito.',
        },
        {
          q: '¿Qué me conviene para un taller, un freelance o una empresa de desarrollo?',
          a: 'Un taller necesita dos cosas: que alguien entienda el proceso y que no desaparezca a mitad. Con nosotros tratas directamente con quien programa, sin comerciales de por medio, y el código se entrega documentado. Si mañana quieres seguir con otra persona, podrá hacerlo sin pedirnos permiso.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Cambios en WooCommerce para que cada taller vea su tarifa y repita pedidos sin llamar.',
        description:
          'Programador WordPress en Fines para tiendas WooCommerce en marcha: tarifas por cliente, pedidos repetidos, plugins propios y arreglo de errores.',
        negocio: 'Suministros para marmolistas',
        encargo:
          'Vendemos discos, abrasivos y resinas en una tienda WooCommerce que enseña el mismo precio a todos. A los talleres de siempre les aplico su tarifa después, por teléfono y mirando una hoja.',
        solucion: [
          'Revisaríamos en una copia qué plugins tocan el precio, porque dos descuentos superpuestos suelen ser la causa de que el carrito y la factura discrepen.',
          'Un plugin propio leería la tarifa asignada a cada taller de Macael, Olula o Fines y la aplicaría al identificarse, sin ocultar el catálogo al resto.',
          'Añadiríamos un botón para repetir el último pedido de discos y una exportación semanal con las ventas de cada cuenta, lista para contabilidad.',
        ],
        desarrollo:
          'Un WordPress de suministros acumula años de parches: un plugin de descuentos, otro de catálogo, un tema que ya nadie renueva. El desarrollo a medida en este caso reduce piezas. Se escribe un único plugin con las reglas comerciales del negocio, como el grano, el diámetro o el escalón por cajas, y se retiran los que sobran. Así una actualización de WooCommerce deja de ser un susto y el personal de mostrador cambia una tarifa desde la ficha del cliente.',
        noConviene:
          'Si casi todo lo que sirves se recoge en mostrador y la cuenta se lleva en el programa de facturación, una tarifa web añade trabajo doble. Conviene antes ordenar los códigos de artículo.',
        codigo: [
          '$taller = get_current_user_id();',
          '$tarifa = get_user_meta($taller);',
          "$dto = $tarifa['disco_diamante'][0];",
          '$final = $pvp * (1 - $dto / 100);',
          'return wc_format_decimal($final, 2);',
        ],
        flujo: ['Cliente entra', 'Su tarifa', 'Carrito', 'Contabilidad'],
        preguntas: [
          {
            q: '¿Puede un programador WordPress poner precios distintos por taller sin cambiar de tienda?',
            a: 'Sí, siempre que WooCommerce sea quien calcula el precio final. Se guarda la tarifa en la ficha de cada usuario y el plugin la consulta al cargar el producto. Conviene probarlo con la caché activada, porque una página guardada podría enseñar a un marmolista el precio de otro.',
          },
          {
            q: 'La tienda la hizo una agencia que ya no contesta, ¿la podéis rescatar?',
            a: 'Normalmente sí, si conservas el acceso al alojamiento o al dominio. Empezamos por sacar una copia completa, recuperar el usuario administrador y listar qué licencias de plugins están caducadas. Con ese inventario decides si merece la pena seguir sobre lo existente o rehacer solo la parte de pedidos.',
          },
        ],
      },
      react: {
        subtitulo: 'Un cuadrante en pantalla para saber qué máquina sale, cuál vuelve y quién la tiene.',
        description:
          'Desarrollo React en Fines: cuadrante de alquiler de maquinaria con salidas, devoluciones y averías, dentro del programa o la intranet que ya utilizas.',
        negocio: 'Alquiler de maquinaria de obra',
        encargo:
          'Alquilamos minis, dúmperes y plataformas. Las reservas están en una pizarra del despacho y, cuando llaman desde una obra de Albox, nadie sabe decir si la mini ya ha vuelto o sigue averiada.',
        solucion: [
          'Dibujaríamos un cuadrante con una fila por máquina y una columna por día, coloreado según esté reservada, entregada, en taller o libre.',
          'Al arrastrar una reserva, el componente comprobaría que no pisa otra y avisaría si el transporte previsto coincide con dos entregas lejanas.',
          'El mozo de patio usaría una vista reducida en el móvil: confirmar salida, anotar horas del contador y adjuntar fotos del estado.',
        ],
        desarrollo:
          'La pizarra tiene una virtud que no hay que perder: se lee de un vistazo. Por eso el panel React se diseña para la pantalla grande del despacho, con pocos botones y sin menús escondidos. Vive dentro de la intranet que ya usáis o en una dirección protegida, lee las máquinas desde vuestra base de datos y guarda quién cambió cada reserva. Si dos compañeros mueven la misma mini a la vez, el segundo lo ve en el acto.',
        noConviene:
          'Con media docena de máquinas y un solo responsable, un calendario compartido de Google cubre lo mismo. React compensa cuando varias personas modifican reservas y los errores acaban en un viaje de góndola perdido.',
        codigo: [
          'const [dia, setDia] = useState(hoy())',
          'const flota = useMaquinas(dia)',
          'const libres = flota.filter(estaLibre)',
          'const mover = useMovimiento(flota)',
          'return Panel({ flota, libres, mover })',
        ],
        flujo: ['Reserva', 'Salida', 'Contador', 'Devolución'],
        preguntas: [
          {
            q: '¿El panel puede leer las máquinas que ya tengo dadas de alta en otro programa?',
            a: 'Si ese programa ofrece una API o permite exportar el listado, sí. El panel consultaría los equipos, su matrícula y su estado, y escribiría solo lo relativo al alquiler. Cuando no hay forma limpia de leerlos, se importa el fichero cada noche y se marca lo que haya cambiado.',
          },
          {
            q: '¿Un desarrollador React sirve de algo si el patio apenas tiene cobertura?',
            a: 'Sirve, pero hay que decirlo al principio. La vista de móvil puede guardar la salida y las fotos en el propio teléfono y enviarlas al recuperar la señal. Eso obliga a decidir qué ocurre si otra persona cambió la reserva mientras tanto, y esa regla se acuerda contigo.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Pedidos que entran por la web o por mensaje y llegan solos al programa de gestión.',
        description:
          'Programador Node.js en Fines para conectar pedidos web, WhatsApp Business y Sage: API, colas y avisos que evitan teclear dos veces el mismo albarán.',
        negocio: 'Almacén de materiales de construcción',
        encargo:
          'Los albañiles mandan el pedido de cemento y ladrillo por WhatsApp a primera hora. Alguien lo copia en Sage, otro prepara la carga y siempre hay una línea que se pierde.',
        solucion: [
          'Un servicio recibiría los mensajes mediante la API de WhatsApp Business y los guardaría en una cola, de modo que un corte no borre nada.',
          'Cada línea se cotejaría con el catálogo de Sage; las dudosas, como un saco sin formato, quedarían pendientes de que una persona las aclare.',
          'Confirmado el pedido, se crearía el borrador de albarán y el albañil recibiría un mensaje con la hora de carga acordada por el almacén.',
        ],
        desarrollo:
          'Entre un mensaje escrito con prisa desde una obra de Cantoria y un albarán correcto hay varias decisiones: qué cliente es, qué referencia quiere decir, si tiene crédito. El servicio en Node.js toma las seguras y aparta las demás. Se ejecuta en un servidor pequeño, registra cada paso y reintenta cuando Sage está cerrado o la línea cae. Si algo falla de verdad, avisa al responsable en vez de quedarse callado hasta el lunes.',
        noConviene:
          'Cuando el almacén recibe unas pocas peticiones al día y quien atiende conoce a cada albañil, la integración tarda en compensar. Tampoco ayuda si las referencias de Sage están duplicadas.',
        codigo: [
          'const pedido = await cola.siguiente()',
          'const lineas = cotejar(pedido.texto)',
          'const dudas = lineas.filter(sinCodigo)',
          'if (dudas[0]) await avisar(dudas)',
          'else await sage.albaran(lineas)',
        ],
        flujo: ['Mensaje', 'Cola', 'Sage', 'Albarán'],
        preguntas: [
          {
            q: '¿Se puede automatizar el pedido por WhatsApp sin que el albañil cambie de costumbre?',
            a: 'Sí, él sigue escribiendo igual. Lo que cambia es el número: tiene que ser una cuenta de WhatsApp Business conectada a su API oficial, no el móvil personal de un empleado. Los mensajes confusos no se interpretan a la fuerza, se enseñan a quien atiende para que pregunte.',
          },
          {
            q: '¿Qué pasa si Sage está apagado cuando entra un pedido?',
            a: 'El pedido espera en la cola y se procesa al encenderlo, en el mismo orden. Muchas instalaciones de Sage viven en un ordenador de la oficina, así que también montamos un pequeño conector local que solo hace llamadas hacia fuera y evita abrir puertos en vuestro router.',
          },
        ],
      },
      astro: {
        subtitulo: 'Un catálogo de piedra con muchas fotos que deja de hacer esperar a interioristas y distribuidores.',
        description:
          'Desarrollo Astro en Fines: migramos catálogos de mármol lentos a un sitio estático, con las mismas URLs, fotos bien servidas y versión en otros idiomas.',
        negocio: 'Fabricante de lavabos de mármol',
        encargo:
          'Hacemos lavabos y encimeras de baño. La web tiene cientos de fotos a tamaño original, tarda una eternidad fuera de España y el interiorista se cansa antes de ver el modelo.',
        solucion: [
          'Rastrearíamos todas las direcciones actuales, con su tráfico y sus enlaces, para decidir cuáles se conservan tal cual y cuáles necesitan redirección.',
          'Cada modelo pasaría a un fichero de datos con medidas, desagüe, piedra y acabado, y Astro generaría su página con las imágenes en varios tamaños.',
          'Una versión en inglés compartiría los mismos datos técnicos, de forma que corregir una cota en un lavabo la corrija en ambos idiomas.',
        ],
        desarrollo:
          'En un lavabo la foto es media venta, así que adelgazar la web no puede consistir en estropearla. La migración a Astro mantiene la textura de un blanco Macael y sirve a cada pantalla el tamaño justo, en formatos modernos. El resultado son páginas ya escritas que el servidor entrega sin consultar bases de datos. Para añadir un modelo nuevo se rellena una ficha y se sube la imagen; la publicación se hace sola y queda registrada.',
        noConviene:
          'Cuando los lavabos se venden con pago en línea, variantes y stock vivo, sacar la tienda de su plataforma sería precipitado. Se puede aligerar solo el catálogo y dejar el carrito donde está.',
        codigo: [
          'const { slug, idioma } = Astro.params',
          "const piezas = await fichas('lavabos')",
          'const modelo = piezas.get(slug)',
          'const foto = await veta(modelo.imagen)',
          'const titulo = modelo.nombre[idioma]',
        ],
        flujo: ['Web pesada', 'Fichas', 'Astro', 'Mismas URLs'],
        preguntas: [
          {
            q: '¿Perderé posiciones en Google al migrar mi catálogo de mármol a Astro?',
            a: 'Ningún programador puede garantizarte posiciones, pero sí evitar el error habitual: cambiar direcciones sin avisar. Conservamos las que funcionan, redirigimos una a una las que desaparecen y comparamos títulos, textos e imágenes antes y después. Luego vigilamos Search Console para corregir lo que Google no encuentre.',
          },
          {
            q: '¿Quién sube después los modelos nuevos si el sitio es estático?',
            a: 'Tú o quien lleve el catálogo. Se puede conectar un gestor de contenidos sencillo con los campos del lavabo ya definidos, o trabajar sobre una hoja de cálculo que el sitio lee al publicar. Elegimos con la persona que va a usarlo, porque un panel incómodo se abandona enseguida.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Páginas que captan obra y una zona privada donde cada cliente sigue la suya.',
        description:
          'Desarrollo Next.js en Fines: web de reformas que posiciona y área de cliente con fotos de obra, cambios aprobados y documentos en un mismo proyecto.',
        negocio: 'Empresa de reformas de vivienda',
        encargo:
          'Reformamos casas del Almanzora cuyos dueños viven fuera. Cada cambio de azulejo se aprueba por audio, las fotos van a cuatro chats y al final discutimos qué se había aceptado.',
        solucion: [
          'La parte pública agruparía reformas por tipo y pueblo, desde Purchena hasta Albox, con páginas que Google pueda leer sin ejecutar nada.',
          'En la privada, el propietario entraría con su correo, vería las fotos por semana y aceptaría o rechazaría cada modificación con fecha.',
          'El jefe de obra cargaría todo desde el móvil y la oficina descargaría un resumen de aceptaciones para adjuntarlo a la certificación.',
        ],
        desarrollo:
          'Que la web y el seguimiento compartan proyecto tiene sentido aquí porque comparten material: la foto del alicatado que ve el dueño puede acabar, con su permiso, en la página pública de trabajos. Next.js sirve la primera parte ya montada y protege la segunda por usuario y por obra. Cada aprobación guarda quién la dio, cuándo y sobre qué versión del plano, y los documentos se almacenan en un espacio contratado por la empresa.',
        noConviene:
          'Para quien encadena arreglos de dos días y trata en persona con el vecino, una zona privada estorba. Bastan unas páginas de trabajos y un formulario que pida fotos, sin usuarios ni contraseñas.',
        codigo: [
          'export async function GET(req) {',
          '  const cliente = await sesion(req)',
          '  const obra = await obraDe(cliente)',
          '  const cambios = obra.pendientes()',
          '  return Response.json({ cambios })',
        ],
        flujo: ['Foto de obra', 'Área cliente', 'Aprobación', 'Certificación'],
        preguntas: [
          {
            q: '¿Una aprobación hecha en la web vale como prueba ante el cliente?',
            a: 'Deja un rastro mucho mejor que un audio: usuario, fecha, texto del cambio y plano asociado. No somos abogados y no te diremos qué valor tendrá en un pleito; si necesitas más garantía, se integra un servicio de firma electrónica y se guarda el documento que devuelve.',
          },
          {
            q: '¿Puedo empezar por las páginas públicas y añadir el acceso de clientes más adelante?',
            a: 'Es lo razonable. El proyecto se monta desde el principio con esa separación, aunque al inicio solo se publique lo visible. Cuando tengas dos o tres reformas en marcha se abre la zona privada y se prueba con un propietario paciente antes de usarla con todos.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Una calculadora de metros, cortes y merma dentro de la web que ya tienes.',
        description:
          'Programador JavaScript en Fines: calculadora de solería y peldaños para tu web actual, con merma, cantos y una solicitud ordenada que llega al taller.',
        negocio: 'Taller de solería y peldaños',
        encargo:
          'Me piden presupuesto con un croquis a mano y sin decir si la escalera lleva zanquín. Pierdo la tarde llamando para preguntar huella, tabica y cuántos peldaños son.',
        solucion: [
          'Incrustaríamos un formulario por pasos que dibuja la escalera mientras el visitante escribe huella, tabica, ancho y número de peldaños.',
          'El cálculo sumaría metros de piedra, cantos pulidos y un margen de merma que el taller fija según formato y despiece.',
          'Al enviarlo, el marmolista recibiría las cotas ordenadas, el dibujo y las fotos del hueco, sin compromiso de precio para nadie.',
        ],
        desarrollo:
          'Este es un trabajo de una sola pieza: un fichero JavaScript propio que se coloca en una página existente, sea WordPress, PrestaShop o HTML suelto. No arrastra librerías grandes ni obliga a cambiar de proveedor. Lo delicado está en las reglas del taller: cuánto material se pierde al casar la veta, qué pasa con un peldaño en abanico o cuándo hay que decir que esa escalera necesita medición presencial, en Cantoria o donde sea, antes de dar cualquier número.',
        noConviene:
          'Las constructoras mandan planos y mediciones cerradas: si de ahí sale tu trabajo, nadie usará la calculadora. Tampoco aporta en escaleras de caracol o curvas, donde hace falta plantilla tomada en obra.',
        codigo: [
          "const [huella, tabica] = leer('cotas')",
          'const paso = huella + tabica',
          'const m2 = peldanos * ancho * paso',
          'const total = m2 * (1 + merma / 100)',
          "pintar('#resumen', total.toFixed(2))",
        ],
        flujo: ['Cotas', 'Dibujo', 'Merma', 'Solicitud'],
        preguntas: [
          {
            q: '¿La calculadora puede enseñar un precio o solo los metros?',
            a: 'Eso lo decides tú. Hay talleres que prefieren enseñar solo metros y piezas, y otros que muestran una horquilla. Las tarifas se guardan en un fichero aparte que cambias sin tocar el código, y el aviso de que es orientativo aparece junto al resultado, bien visible.',
          },
          {
            q: 'Mi web la lleva otro desarrollador, ¿hay problema para añadir esta pieza?',
            a: 'Ninguno, si está al tanto. Entregamos el fichero, las instrucciones para insertarlo y una página de prueba, y quien lleva tu web lo coloca cuando le venga bien. Como no depende de su tema ni de sus plugins, las actualizaciones de la página no deberían afectar al cálculo.',
          },
        ],
      },
      python: {
        subtitulo: 'Tickets de báscula, partes de camión y facturas cuadrados sin repasar papeles uno por uno.',
        description:
          'Programador Python en Fines: cruce automático de tickets de báscula, partes de conductores y facturas en Excel para transporte de áridos y escombro.',
        negocio: 'Transportista en La Cuesta del Pino',
        encargo:
          'Tengo tres camiones. A fin de mes junto tickets de báscula escaneados, los partes de los conductores y la factura de la cantera, y nunca coinciden a la primera.',
        solucion: [
          'Un script leería los PDF de báscula, extraería fecha, matrícula y peso neto, y separaría los escaneos borrosos para revisarlos a ojo.',
          'Con pandas se cruzarían esos pesos con los partes en Excel, buscando viajes sin ticket, tickets repetidos y kilos que no cuadran.',
          'El resultado sería un libro con tres pestañas: lo correcto, lo dudoso y lo que falta, con enlace al documento original.',
        ],
        desarrollo:
          'Quien lleva camiones en La Cuesta del Pino puede pasar sin otro programa de gestión; lo que quiere es recuperar las noches de fin de mes. Python encaja porque trabaja con lo que ya existe: carpetas de PDF, hojas con columnas cambiantes y correos de la cantera. El proceso se lanza con doble clic o se programa de madrugada. Nunca modifica los originales, y cada descuadre viene con la fila exacta de donde sale, para poder reclamar.',
        noConviene:
          'Si la cantera ya te manda un fichero digital limpio y los viajes caben en una hoja corta, una tabla dinámica de Excel resuelve el cuadre sin programar nada ni depender de otra herramienta.',
        codigo: [
          "peso = leer_bascula('pdf/*.pdf')",
          "partes = pd.read_excel('partes.xlsx')",
          "clave = ['fecha', 'matricula']",
          'viajes = partes.merge(peso, on=clave)',
          'error = viajes.neto - viajes.kilos',
        ],
        flujo: ['Tickets PDF', 'Partes', 'Cruce', 'Descuadres'],
        preguntas: [
          {
            q: '¿Y si los tickets de báscula son fotos torcidas hechas con el móvil?',
            a: 'Se puede intentar con reconocimiento de texto, pero una foto arrugada dará errores. Por eso el programa marca la confianza de cada lectura y aparta las malas. A veces compensa más pedir a los conductores una foto recta con una app de escaneo que afinar el código durante semanas.',
          },
          {
            q: '¿Necesito instalar Python en el ordenador de la oficina?',
            a: 'No tiene por qué. Podemos empaquetarlo como un ejecutable para Windows o dejarlo en un servidor que vigila una carpeta compartida. La segunda vía es más cómoda si trabajan varias personas; la primera, si prefieres que los documentos no salgan de tu equipo.',
          },
        ],
      },
      genai: {
        subtitulo: 'Audios y fotos de averías convertidos en un parte ordenado que el técnico revisa.',
        description:
          'IA generativa en Fines: borradores de parte a partir de audios y fotos de averías para un servicio técnico de maquinaria, siempre con revisión humana.',
        negocio: 'Servicio técnico de maquinaria de corte',
        encargo:
          'Reparo cortadoras y pulidoras en naves del valle. Los clientes mandan un audio largo con ruido de fondo y yo escribo el parte por la noche, de memoria.',
        solucion: [
          'El audio se transcribiría y un modelo propondría máquina, síntoma, urgencia y posible recambio, dejando en blanco lo que no se haya dicho.',
          'Un buscador consultaría tus manuales y partes anteriores de esa misma pulidora y adjuntaría el fragmento original, con su página.',
          'Tú corriges el borrador desde el móvil y, al validarlo, pasa al programa de facturación o a una hoja compartida.',
        ],
        desarrollo:
          'Llegar a una nave de Olula del Río con la pieza equivocada cuesta un viaje. El modelo no diagnostica: ordena lo que el cliente contó y lo compara con lo que tú mismo escribiste en averías parecidas. Cada frase del borrador conserva su origen, audio, foto o manual, para comprobarla en segundos. El acceso al modelo se contrata por API con una cuenta tuya, y los documentos se envían recortados, sin datos que no hagan falta.',
        noConviene:
          'Con pocos clientes fijos y máquinas que conoces de memoria, dictar tú mismo el parte en una plantilla es más rápido. Tampoco lo haríamos si los audios contienen datos que no deban salir.',
        codigo: [
          "texto = transcribir('averia.ogg')",
          'previos = buscar_partes(texto, n=3)',
          "orden = 'Dato ausente: PREGUNTAR'",
          'parte = modelo(orden, texto, previos)',
          'cola_revision.append(parte)',
        ],
        flujo: ['Audio', 'Transcripción', 'Borrador', 'Técnico'],
        preguntas: [
          {
            q: '¿La inteligencia artificial puede decirme qué avería tiene la cortadora?',
            a: 'Puede sugerir causas que aparecen en tus manuales o en partes anteriores, y equivocarse. Por eso lo planteamos como un ayudante que busca y redacta, nunca como quien decide. El técnico ve de dónde sale cada propuesta y la descarta con un toque si no encaja con lo que oye.',
          },
          {
            q: '¿Entenderá los audios con ruido de taller y palabras del oficio?',
            a: 'En parte: suele fallar con nombres de máquina y modelos. Se le da una lista con tu vocabulario, como zócalo, abujardado o bancada, y se hace una prueba con un puñado de audios reales antes de plantear el resto. Si en esa prueba no sirve, paramos ahí.',
          },
        ],
      },
    },
  },

  purchena: {
    zona: {
      subtitulo: 'Programación para despachos, talleres, comercios y explotaciones que atienden a toda la comarca alta.',
      description:
        'Programador web en Purchena: mejoras en webs que ya existen, integración de programas y automatización para despachos, talleres y comercios.',
      parrafos: [
        'A Purchena se viene a hacer cosas: pasar por el juzgado, llevar el coche, comprar en el mercado o sentarse con el asesor. Quien atiende a esa gente de Sierro, Suflí, Urrácal o Laroya maneja agendas, expedientes y llamadas que casi nunca están en el mismo sitio. Ahí entra un programador: para que la cita pedida en la web aparezca en la agenda buena y el documento llegue a la carpeta que toca.',
        'No hace falta una empresa con plantilla para tener este problema. Un autónomo con consulta, una gestoría de dos personas o una explotación de almendro acaban usando WhatsApp, Excel y un programa de facturas que no se conocen entre sí. Nosotros trabajamos sobre lo que ya hay. La oficina está en Vera, a 45 kilómetros en línea recta, de modo que casi todo se habla por videollamada, compartiendo pantalla.',
      ],
      desarrollo: [
        'El desarrollo web a medida tiene mala fama porque recuerda a programas enormes que se pagaron y no se llegaron a usar. Proponemos lo contrario: una sola función, elegida por vosotros, puesta en marcha y observada durante unas semanas. Puede ser un aviso al cliente, un documento que se rellena solo o una consulta que evite buscar en tres archivadores. Si nadie la abre, no se sigue por ese camino.',
        'De aquí conocemos el trabajo de primera mano: la web del Taller El Piñón, montada con Astro, es nuestra. En proyectos con datos de clientes cuidamos lo aburrido, que es lo importante: permisos por persona, copias automáticas, registro de quién abrió cada expediente y un documento que explique cómo está hecho. Firmas una propuesta cerrada antes de empezar y puedes marcharte cuando quieras, con todo el código bajo el brazo.',
      ],
      encargos: [
        {
          t: 'Presupuesto de taller aceptado',
          d: 'El taller manda un enlace con fotos de la avería y el dueño del coche acepta o pregunta desde el móvil, sin bajar desde Bacares para firmar una hoja.',
        },
        {
          t: 'Carta con alérgenos por QR',
          d: 'El bar cambia un plato en una hoja y la carta del QR se actualiza sola, con alérgenos y versión en inglés para quien viene a ver el casco.',
        },
        {
          t: 'Citas de clínica dental',
          d: 'Un recordatorio sale dos días antes y quien no puede venir libera su hueco, que se ofrece a la lista de espera por orden de petición.',
        },
        {
          t: 'Partes de restauración',
          d: 'Quien rehace casas viejas del casco apunta horas, cal y piedra por vivienda, y el propietario recibe cada quincena un resumen con fotos del avance.',
        },
      ],
      codigo: [
        '$cita = recibir_formulario();',
        "$pueblo = limpiar($cita['pueblo']);",
        "$hueco = agenda_libre($cita['dia']);",
        'guardar_cita($cita, $hueco, $pueblo);',
        'enviar_recordatorio($cita, 48);',
      ],
      flujo: ['Consulta web', 'Agenda', 'Aviso', 'Expediente'],
      preguntas: [
        {
          q: '¿Trabaja con negocios de Purchena un programador que está en Vera?',
          a: 'Sí, y casi siempre a distancia. Una primera videollamada con la pantalla compartida enseña más que una visita: vemos el Excel, el correo y los pasos que se repiten. Después recibes por escrito qué se va a programar, qué queda fuera y qué necesitamos de vosotros para empezar.',
        },
        {
          q: 'Somos dos en la gestoría, ¿tiene sentido contratar desarrollo a medida?',
          a: 'Lo tiene si hay una tarea que se repite cada semana y siempre igual. Si el trabajo cambia con cada cliente, suele ir mejor un programa comercial bien configurado. Te lo decimos en la primera conversación, aunque eso signifique que no haya nada que encargarnos.',
        },
        {
          q: '¿Qué diferencia hay entre un informático y un desarrollador para mi caso?',
          a: 'El informático mantiene ordenadores, red y copias; el desarrollador escribe el código que une tus programas o añade lo que les falta. A menudo un mismo problema toca ambas cosas, por ejemplo cuando el servidor del despacho es viejo, y conviene mirarlo en ese orden.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Una agenda de visitas que edita el propio equipo dentro de la web que ya existe.',
        description:
          'Programador WordPress en Purchena: agenda de visitas, plazas por grupo y avisos a guías dentro de tu web actual, sin rehacerla ni sumar más plugins.',
        negocio: 'Visitas guiadas al casco histórico',
        encargo:
          'Organizamos paseos por el casco para asociaciones y colegios. Las fechas se cambian editando una página a mano, y más de una vez ha quedado publicada una visita que ya estaba llena.',
        solucion: [
          'Crearíamos un tipo de contenido propio, «visita», con fecha, guía, idioma, punto de encuentro y plazas, en vez de texto suelto.',
          'La página pública ordenaría las próximas salidas y cerraría la inscripción al llegar al tope, dejando una lista de espera visible.',
          'Cada guía recibiría el listado de su grupo la víspera, con el teléfono del responsable y las necesidades de movilidad anotadas.',
        ],
        desarrollo:
          'Cuando una web WordPress nació como folleto, pedirle una agenda suele acabar en un plugin de eventos enorme del que se usa un rincón. Aquí bastan cuatro campos bien pensados y un aviso por correo. Se programa un plugin pequeño, con el aspecto del tema que ya tenéis, y se enseña a quien lleva la oficina a duplicar una visita de un sábado al siguiente. Las fechas pasadas se retiran solas.',
        noConviene:
          'Vender las visitas con pago anticipado y devoluciones desborda este planteamiento, y hay plataformas de entradas mejores. Ni merece la pena para tres salidas al año, que caben en una noticia del blog.',
        codigo: [
          "register_post_type('visita', $opc);",
          "$plazas = get_field('plazas', $id);",
          '$libres = $plazas - inscritos($id);',
          "update_field('libres', $libres, $id);",
          'if ($libres === 0) cerrar_visita($id);',
        ],
        flujo: ['Nueva visita', 'Inscripción', 'Cupo lleno', 'Lista al guía'],
        preguntas: [
          {
            q: '¿Puede el personal cambiar las fechas sin llamar al programador?',
            a: 'Esa es la condición de partida. La pantalla de edición muestra solo lo necesario: día, hora, guía, idioma y plazas. Nadie toca el diseño ni puede romper la portada. Dejamos una guía de una página con capturas, y la probamos con quien vaya a usarla de verdad.',
          },
          {
            q: '¿Sirve nuestro WordPress actual o habría que montar otro?',
            a: 'Casi siempre sirve. Miramos la versión de PHP, el tema y los plugins instalados sobre una copia, y si algo está abandonado se sustituye antes. Rehacer la web entera solo lo recomendaríamos si el alojamiento no permite actualizar o el tema impide cualquier cambio.',
          },
        ],
      },
      react: {
        subtitulo: 'Salas, bonos y sesiones en un panel que sustituye a la agenda de papel.',
        description:
          'Programador React en Purchena: panel de agenda, salas y bonos de sesiones para una clínica de fisioterapia, integrado en el sistema que ya manejáis.',
        negocio: 'Clínica de fisioterapia',
        encargo:
          'Somos dos fisioterapeutas y una sala de máquinas. Los bonos se tachan en una cartulina, y cuando alguien de Tíjola cambia la hora por teléfono, la otra agenda no se entera.',
        solucion: [
          'Montaríamos una vista por día con tres carriles, uno por profesional y otro para la sala, y huecos que se arrastran.',
          'Cada paciente tendría su bono con las sesiones restantes; al cerrar una cita se descuenta y queda anotado quién lo hizo.',
          'El historial clínico seguiría en vuestro programa sanitario: el panel guardaría solo nombre, teléfono y citas, lo imprescindible para organizarse.',
        ],
        desarrollo:
          'Una agenda parece sencilla hasta que se mira de cerca: sesiones de distinta duración, una camilla compartida, la persona que siempre viene con su madre. En React ese comportamiento se escribe como reglas visibles y se prueba con semanas pasadas antes de estrenarlo. Las pantallas responden al instante y funcionan en la tableta del mostrador. Los permisos separan a recepción de los profesionales, y la base de datos se aloja en un proveedor europeo contratado por la clínica.',
        noConviene:
          'Hay programas de citas comerciales que ya contemplan bonos y salas compartidas; si el vuestro lo hace, programarlo sería gastar sin motivo. Lo mismo con un solo profesional que lleva la agenda en la cabeza.',
        codigo: [
          'const { citas } = useAgenda(fecha)',
          'const sala = citas.filter(enSala)',
          'const solapa = hayChoque(sala, nueva)',
          'const [bono, gastar] = useBono(id)',
          'const fin = solapa ? avisar : gastar',
        ],
        flujo: ['Cita', 'Carril', 'Sesión hecha', 'Bono'],
        preguntas: [
          {
            q: '¿Es legal guardar datos de pacientes en un panel hecho a medida?',
            a: 'Lo es si se respeta el reglamento de protección de datos: contrato de encargado, accesos por persona, cifrado y el mínimo de información. Proponemos dejar fuera diagnósticos e informes. Vuestro asesor en privacidad debería revisar el planteamiento antes de cargar el primer nombre real.',
          },
          {
            q: '¿Podría un desarrollador freelance ampliar el panel dentro de unos años?',
            a: 'Cualquiera que conozca React podrá, porque no usamos piezas propias raras. Recibís el repositorio, un documento de arranque y pruebas automáticas de lo delicado, que son los choques de horario y el descuento de bonos. Eso permite cambiar cosas sin miedo a estropear la agenda.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'El stock de los proveedores, el programa del taller y la web, hablando entre ellos.',
        description:
          'Programador Node.js en Purchena: integración de tarifas y stock de proveedores con tu programa de taller y tu web, sin copiar referencias a mano.',
        negocio: 'Tienda de neumáticos y recambios',
        encargo:
          'Para dar un precio abro la web de tres proveedores, copio la referencia al programa y calculo el margen. Si el cliente llama desde Serón, le digo que luego le contesto.',
        solucion: [
          'Un servicio descargaría cada noche las tarifas de los proveedores, por API o por fichero, y las normalizaría por medida y código.',
          'Al consultar una medida, devolvería en una sola lista la existencia propia, la del proveedor y el plazo que este declare.',
          'Elegida la rueda, crearía la línea en tu programa de taller con el margen configurado y reservaría el hueco de montaje.',
        ],
        desarrollo:
          'Cada proveedor nombra las cosas a su manera: uno escribe 205/55R16, otro separa con puntos y un tercero mete la marca en la descripción. La mayor parte del desarrollo consiste en ese diccionario, que se revisa contigo hasta que una misma rueda se reconoce siempre. Node.js mantiene abiertas las conexiones, espera si un proveedor tarda y sigue con los demás. Cuando una tarifa llega con cambios extraños, la aparta y te lo comunica.',
        noConviene:
          'Con un solo proveedor y pocas medidas habituales, su propia web ya es suficiente. Y si prohíbe en sus condiciones la lectura automática, buscaremos un acceso autorizado o no se hará.',
        codigo: [
          "const rueda = medida('205/55 R16')",
          'const fuentes = [propio, provA, provB]',
          'const r = fuentes.map(pedir(rueda))',
          'const ok = await Promise.allSettled(r)',
          'taller.mostrar(ordenarPorPlazo(ok))',
        ],
        flujo: ['Medida', 'Proveedores', 'Margen', 'Orden taller'],
        preguntas: [
          {
            q: '¿Se puede integrar un proveedor que solo envía la tarifa en Excel?',
            a: 'Sí. El servicio vigila el buzón o la carpeta donde llega el fichero, lee las columnas acordadas y descarta las filas incompletas. Si un mes cambian el orden de las columnas, no adivina: detiene esa carga, conserva la tarifa anterior y te manda un aviso claro.',
          },
          {
            q: '¿Mi programa de taller tiene que estar en la nube para automatizar esto?',
            a: 'No es obligatorio. Con programas instalados en el ordenador del mostrador se trabaja mediante su base de datos, sus importaciones o un conector local. Antes de presupuestar pedimos el nombre y la versión, porque la diferencia entre unos y otros es grande y conviene saberla.',
          },
        ],
      },
      astro: {
        subtitulo: 'Años de artículos jurídicos en un sitio ligero, con las mismas direcciones de siempre.',
        description:
          'Desarrollo Astro en Purchena: pasamos la web pesada de un despacho a un sitio estático rápido, conservando cada URL, sus artículos y el formulario.',
        negocio: 'Despacho de abogados',
        encargo:
          'Nuestra web tiene artículos de hace diez años, un tema abandonado y un aviso de seguridad cada mes. La gente del partido judicial la abre en el móvil y tarda.',
        solucion: [
          'Exportaríamos artículos, autores y fechas desde la base de datos y los convertiríamos a ficheros de texto que cualquiera pueda leer.',
          'Se mantendría la dirección de cada entrada; las derogadas o duplicadas se agruparían en una página vigente con su redirección.',
          'El formulario de consulta se enviaría cifrado a un buzón del despacho, con casilla de privacidad y sin cookies de terceros.',
        ],
        desarrollo:
          'En materia jurídica lo viejo pesa: un artículo sobre una ley reformada confunde al lector y ocupa sitio en Google. Migrar a Astro es buen momento para separar lo vigente de lo histórico, poner fecha de revisión y firmar cada texto con el letrado que responde por él. Sin base de datos ni panel público, desaparece buena parte de lo que se ataca a diario. Publicar sigue siendo posible desde un editor sencillo.',
        noConviene:
          'Si el despacho necesita acceso de clientes a sus expedientes o pago de consultas, un sitio estático se queda corto. Tampoco compensa cuando la web actual son cuatro páginas que cargan bien.',
        codigo: [
          'const redirects = {',
          "  '/2014/herencias/': '/herencias/',",
          "  '/2016/local/': '/alquileres/',",
          '}',
          'export default { redirects }',
        ],
        flujo: ['Artículos', 'Revisión', 'Astro', 'Misma URL'],
        preguntas: [
          {
            q: '¿Qué ocurre con los artículos antiguos si cambio de WordPress a Astro?',
            a: 'Se trasladan todos y se decide uno a uno. Los que siguen vigentes conservan dirección, fecha y autor; los superados se marcan como históricos o se redirigen al texto que los sustituye. El despacho revisa esa lista, porque la parte legal no la vamos a interpretar nosotros.',
          },
          {
            q: '¿Los letrados podrán publicar una entrada sin saber programación?',
            a: 'Sí, con un editor web que guarda los textos en el repositorio y lanza la publicación. Se escribe, se previsualiza y se aprueba. Si el despacho prefiere que todo pase por una persona, se activa una revisión previa y nada se ve hasta que alguien lo autoriza.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Servicios que se encuentran en Google y un área donde cada cliente deja sus papeles.',
        description:
          'Desarrollo Next.js en Purchena: web de asesoría que posiciona por servicio y zona privada con documentos, vencimientos y mensajes en un solo proyecto.',
        negocio: 'Asesoría fiscal y laboral',
        encargo:
          'Los clientes mandan facturas por correo, por WhatsApp y en bolsas. Queremos que las suban ellos, que vean qué falta del trimestre y que la web traiga gente nueva.',
        solucion: [
          'La zona abierta tendría páginas por servicio, como nóminas, módulos o altas de autónomo, redactadas para agricultores, bares y talleres de la comarca.',
          'En la cerrada, cada cliente arrastraría sus facturas y vería un semáforo por trimestre: recibido, pendiente de aclarar o presentado.',
          'El personal trabajaría con una bandeja única, asignaría documentos y pediría lo que falte con mensajes guardados en el expediente.',
        ],
        desarrollo:
          'Unir captación y gestión evita mantener dos webs con dos contraseñas distintas. En Next.js las páginas de servicio se sirven ya hechas, mientras que las privadas comprueban en el servidor quién pregunta y qué empresas le corresponden. El detalle importante está en los papeles: tamaño máximo, nombre coherente, caducidad y borrado según la política de la asesoría. También conviene que un cliente mayor de Sierro pueda entrar con un código recibido por SMS.',
        noConviene:
          'Vuestro programa de asesoría quizá incluya ya un portal de clientes que apenas se usa; entonces el problema es de costumbre y otro portal no lo arregla. Primero probaríamos a enseñar el existente.',
        codigo: [
          "'use server'",
          'export async function subir(datos) {',
          '  const c = await clienteDe(sesion())',
          '  const f = validarFactura(datos)',
          '  await archivar(c, f, trimestre(f))',
        ],
        flujo: ['Factura', 'Área cliente', 'Bandeja', 'Trimestre'],
        preguntas: [
          {
            q: '¿El área privada puede volcar las facturas en nuestro programa contable?',
            a: 'Si el programa acepta importaciones o tiene API, sí: se envían el documento y los datos básicos, y el asiento lo sigue haciendo una persona. Con programas cerrados se prepara una carpeta ordenada por empresa y periodo, que ya evita buscar adjuntos entre correos sueltos.',
          },
          {
            q: '¿Cómo entran los clientes que no se manejan con ordenador?',
            a: 'Con un enlace de un solo uso enviado al móvil, sin contraseña que recordar. Se abre la cámara, se hace la foto de la factura y listo. Para quien prefiera seguir trayendo papeles, el personal los escanea en la misma bandeja y el expediente queda igual de completo.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Encargos con fecha, cantidad y hora límite en una web sencilla que ya funciona.',
        description:
          'Programador JavaScript en Purchena: formulario de encargos para un obrador, con día de recogida, límite diario y aviso, dentro de tu web de siempre.',
        negocio: 'Obrador de pan y dulces',
        encargo:
          'Los encargos de tortas y pan grande me entran por teléfono mientras despacho. Apunto en papeles sueltos y el día de mercado siempre aparece alguien cuyo pedido no encuentro.',
        solucion: [
          'Colocaríamos en tu página un selector de día que oculta los cerrados y bloquea la recogida si ya pasó la hora límite.',
          'Cada producto tendría su tope por hornada; al acercarse, el formulario ofrece otro día en lugar de aceptar lo imposible.',
          'El encargo llegaría por correo y a una hoja compartida, ordenado por hora, para imprimirlo y colgarlo junto al horno.',
        ],
        desarrollo:
          'Un obrador no necesita una tienda completa: se paga al recoger y el surtido cambia poco. Lo que pide es una pieza de JavaScript pequeña, que se incruste en la web actual y sepa contar. El código consulta cuántas tortas quedan para el sábado, muestra la hora de cierre y confirma con un número corto que el cliente enseña en el mostrador. Los productos y topes se cambian en una hoja de cálculo desde el móvil.',
        noConviene:
          'El cliente que compra a diario y nunca encarga no abrirá el formulario. Y cuando haya que cobrar por adelantado o enviar fuera, ya hablamos de una tienda y sería otro proyecto.',
        codigo: [
          'const dia = form.recogida.value',
          'const tope = hornada[dia].tortas',
          'const quedan = tope - pedidas(dia)',
          'form.tortas.max = Math.max(quedan, 0)',
          'aviso.hidden = quedan !== 0',
        ],
        flujo: ['Día', 'Producto', 'Tope hornada', 'Recogida'],
        preguntas: [
          {
            q: '¿Hace falta una base de datos para controlar los encargos del obrador?',
            a: 'No necesariamente. Con el volumen de un obrador, una hoja de Google y una función pequeña en el servidor cubren la cuenta sin instalar nada más. Si algún día se cruzan dos encargos en el mismo segundo, la función decide cuál entra y al otro le propone una fecha distinta.',
          },
          {
            q: '¿Y la gente mayor que prefiere encargar por teléfono?',
            a: 'Llaman como siempre y quien atiende mete el pedido en el mismo formulario, marcando que fue por teléfono. Así los topes cuentan todo y no hay dos listas. El programador solo te quita el papel; la conversación en el mostrador sigue como a ti te guste.',
          },
        ],
      },
      python: {
        subtitulo: 'Partes de campo, pesadas y liquidaciones reunidos en un informe por parcela y campaña.',
        description:
          'Programador Python en Purchena: partes de campo, pesadas y liquidaciones de almendro y olivar reunidos en informes por parcela, partiendo de tu Excel.',
        negocio: 'Explotación de almendro y olivar',
        encargo:
          'Cada encargado apunta jornales y kilos a su manera, y la liquidación llega en PDF meses después. Nunca sé qué parcela deja algo y cuál trabajamos para nada.',
        solucion: [
          'Reuniríamos las hojas de los encargados, unificando nombres de parcela que ahora se escriben de tres formas, con una tabla de equivalencias.',
          'El programa leería las liquidaciones en PDF y asociaría kilos, rendimiento y variedad a la parcela y a la fecha de entrega.',
          'Al final saldría un informe por finca con jornales, riego, gasóleo y kilos entregados, y una lista de huecos sin dato.',
        ],
        desarrollo:
          'Sumar es fácil; lo difícil es decidir a qué parcela pertenece un jornal repartido entre un bancal de Urrácal y otro de Suflí. Esas reglas se escriben contigo y quedan en un fichero legible, de manera que el informe del año próximo se calcule igual. Python lee lo que haya: Excel, CSV, PDF o una exportación del cuaderno de explotación. La primera prueba se hace con una campaña ya cerrada, cuyo resultado conoces, para comprobar que los números concuerdan.',
        noConviene:
          'En una finca pequeña que llevas tú mismo, un Excel ordenado enseña lo mismo. Si los partes no se rellenan cada día, el programa solo dará huecos: antes hay que cambiar esa rutina.',
        codigo: [
          "partes = unir_hojas('campo/*.xlsx')",
          'nombre = partes.parcela.map(ALIAS)',
          "kilos = leer_liquidacion('olivar.pdf')",
          'finca = partes.groupby(nombre).sum()',
          "finca.join(kilos).to_excel('fin.xlsx')",
        ],
        flujo: ['Partes campo', 'Pesadas', 'Parcela', 'Informe'],
        preguntas: [
          {
            q: '¿Puedes sacar datos del cuaderno de explotación para no escribirlos otra vez?',
            a: 'Si la herramienta que usas deja exportar, sí, y se importan tratamientos, superficies y fechas. Lo que no hacemos es presentar nada en tu nombre ante la administración: el programa prepara y comprueba, y la presentación sigue en tus manos o en las de tu técnico.',
          },
          {
            q: 'Un encargado manda los partes en foto por WhatsApp, ¿se pueden automatizar?',
            a: 'A medias. Una plantilla impresa con casillas grandes se reconoce bastante bien; una libreta con letra rápida, mal. Solemos proponer un formulario corto en el móvil, que funcione sin cobertura en el bancal, y dejar las fotos solo como respaldo por si surge una duda.',
          },
        ],
      },
      genai: {
        subtitulo: 'Fichas y respuestas a compradores extranjeros en borrador, listas para que alguien las corrija.',
        description:
          'IA generativa en Purchena: borradores de fichas y respuestas en inglés para una inmobiliaria de casas de pueblo, revisados siempre por una persona.',
        negocio: 'Inmobiliaria de casas de pueblo',
        encargo:
          'Vendemos casas antiguas del casco y cortijos. Nos escriben en inglés preguntando siempre por agua, tejado y escrituras, y cada respuesta se lleva media mañana con el traductor abierto.',
        solucion: [
          'El modelo leería las notas de la visita y propondría una ficha en español e inglés, señalando los datos que no constan.',
          'Ante un correo, clasificaría la pregunta, buscaría la respuesta en el expediente de esa casa y redactaría un borrador con su cita.',
          'Nada saldría sin pulsar enviar: la persona comercial corrige, y sus correcciones quedan como ejemplo de tono para el siguiente texto.',
        ],
        desarrollo:
          'En una casa de pueblo los matices cuentan: una cámara no es un dormitorio, y un aljibe antiguo no equivale a agua corriente. El sistema trabaja con un glosario vuestro que traduce esos términos siempre igual, y tiene prohibido hablar de legalidad, metros o estado de cubierta si no figura en el expediente. Se integra con el correo y con el programa inmobiliario que uséis, y conserva un registro de qué propuso el modelo y qué cambió la persona.',
        noConviene:
          'Con una cartera corta y pocas consultas, unas plantillas bien traducidas por una persona funcionan mejor. Y si los expedientes están incompletos, el modelo no podrá responder: lo sensato es completarlos primero.',
        codigo: [
          "glosa = cargar('terminos_casa.csv')",
          "casa = expediente('PUR-14')",
          "reglas = 'Sin dato escribe CONSULTAR'",
          'ficha = redactar(casa, reglas, glosa)',
          "enviar_a_revision(ficha, 'comercial')",
        ],
        flujo: ['Notas visita', 'Ficha ES/EN', 'Corrección', 'Publicación'],
        preguntas: [
          {
            q: '¿Puede la IA contestar sola a los compradores de madrugada?',
            a: 'Técnicamente se puede; no lo recomendamos. Una frase equivocada sobre una escritura o un pozo compromete a la agencia. Como mucho, un acuse de recibo automático que diga cuándo contestará una persona, y el borrador esperando en la bandeja a primera hora para revisarlo con calma.',
          },
          {
            q: '¿Nuestros expedientes acaban entrenando un modelo ajeno?',
            a: 'Depende del proveedor y del contrato, así que se comprueba antes. Se usan servicios por API cuyas condiciones excluyan ese uso, con la cuenta a vuestro nombre, y se envía solo el fragmento necesario. Las copias de DNI y las notas simples completas se quedan fuera.',
          },
        ],
      },
    },
  },

  seron: {
    zona: {
      subtitulo: 'Código para secaderos, alojamientos y oficios de sierra que quieren dejar de copiar datos.',
      description:
        'Programador web en Serón para secaderos, casas rurales, hostelería y autónomos: arreglos en tu web, integraciones y automatización sin empezar de cero.',
      parrafos: [
        'Un jamón tarda en curarse mucho más que cualquier proyecto informático, y el papeleo que lo acompaña dura lo mismo: entradas, pesos, lotes, controles y envíos. En Serón ese rastro suele repartirse entre un cuaderno, el programa de facturas y la tienda en línea. Nuestro trabajo como desarrolladores es que la pieza se identifique una vez y el dato viaje solo hasta la etiqueta y el pedido.',
        'La otra mitad vive de quien sube: casas rurales, restauración, rutas por la Sierra de los Filabres y gente que cuida viviendas cerradas en Huélago, Los Zoilos o Los Claveros. Ahí los líos son de calendario y de distancia. Como nos separan 58 kilómetros en línea recta desde Vera, lo normal es trabajar por videollamada y entrar en remoto, con permiso, al equipo donde está el problema.',
      ],
      desarrollo: [
        'Antes de escribir una línea pedimos acceso de lectura a lo que ya funciona: la web, el correo de pedidos, el calendario de reservas, la hoja de existencias. Con eso dibujamos en un folio por dónde pasa cada dato y dónde se retuerce. Muchas veces el remedio es modesto, como cambiar el orden de dos pasos o añadir un campo, y sobra cualquier desarrollo grande.',
        'Cuando sí hay que programar, se hace por entregas cortas que puedes tocar. Una casa rural prueba primero con una vivienda; un secadero, con una cámara o una serie de piezas. El programa se instala en servicios contratados por ti, con contraseñas que controlas, y llega acompañado de un manual escrito para quien lo usa a diario. Las dudas posteriores se contestan en menos de cuatro horas laborables.',
      ],
      encargos: [
        {
          t: 'Avisos de curación por lote',
          d: 'Cada lote entra con su fecha y su peso, y el responsable recibe la lista de piezas que toca revisar esta semana, sin repasar etiqueta por etiqueta en la cámara.',
        },
        {
          t: 'Paradas del castillo con QR',
          d: 'Un código en cada parada abre texto y audio en el idioma del teléfono, cargado de antemano para que la visita no dependa de la cobertura durante la subida.',
        },
        {
          t: 'Senderismo con plazas limitadas',
          d: 'Quien guía publica ruta, nivel y plazas; la inscripción pide un teléfono de emergencia y se cierra cuando ya no queda sitio en el coche de apoyo.',
        },
        {
          t: 'Reparto de leña a cortijos',
          d: 'El repartidor confirma desde el móvil qué ha descargado en cada cortijo y la oficina prepara la factura con la dirección correcta, aunque el camino no salga en el mapa.',
        },
      ],
      codigo: [
        "lote = abrir_lote('2026-014')",
        'piezas = lote.pesar()',
        'for pieza in piezas:',
        '  etiqueta(pieza.codigo, lote.entrada)',
        'tienda.publicar(piezas)',
      ],
      flujo: ['Entrada lote', 'Curación', 'Etiqueta', 'Pedido'],
      preguntas: [
        {
          q: '¿Un programador de Vera puede trabajar con una empresa de Serón a distancia?',
          a: 'Sí, la mayoría del trabajo es remoto: videollamada, pantalla compartida y accesos limitados a lo que se toca. Si hace falta ver una cámara, un lector o una impresora de etiquetas, nos mandas fotos y modelo, y se estudia la conexión antes de instalar nada en tu negocio.',
        },
        {
          q: 'Ya pagué una web y no quiero otra, ¿qué podéis cambiar?',
          a: 'Justo de eso va esta página. Se puede añadir una función, corregir lo que falla, acelerar la carga o unirla a tu programa de ventas sin tocar el diseño. Miramos el código que hay y te decimos por escrito qué admite arreglo y qué parte convendría retirar.',
        },
        {
          q: '¿Hacéis integraciones con transportistas y portales de alojamiento?',
          a: 'Hacemos las que el proveedor permita. Con transportistas y portales que ofrecen API, la conexión es directa; con otros se usan calendarios iCal o ficheros. Cada uno tiene sus condiciones y sus límites de uso, así que lo primero es leerlas y confirmar que tu contrato las incluye.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Una tienda WooCommerce que vende cada pieza por su peso real y arrastra el lote.',
        description:
          'Programador WordPress en Serón: tienda WooCommerce con jamones de peso variable, lote en el pedido y envíos por zonas, ajustada sobre la web existente.',
        negocio: 'Secadero con tienda en línea',
        encargo:
          'Vendemos jamón por internet, pero cada pieza pesa distinto. Cobramos un peso medio, luego pesamos y toca devolver o pedir la diferencia, y el cliente no entiende por qué.',
        solucion: [
          'Cada pieza se daría de alta con su peso, lote y fecha de entrada, desde un formulario pensado para rellenarse a pie de báscula.',
          'La tienda mostraría las piezas disponibles por tramo de peso y reservaría la elegida mientras dura el pago, para no venderla doble.',
          'El lote viajaría al pedido, a la etiqueta y al correo de confirmación, con las instrucciones para colgar y empezar la pieza.',
        ],
        desarrollo:
          'WooCommerce está pensado para cajas iguales, y un jamón nunca lo es. En vez de forzar variaciones infinitas, se crea un producto por pieza que nace y muere con la venta, oculto a los buscadores, y una ficha fija que es la que posiciona. El plugin calcula el total según kilos, excluye del envío las zonas que no cubras y deja intacto el diseño. Si trabajas bajo la IGP, el número de precinto puede acompañar a cada ficha.',
        noConviene:
          'El loncheado en sobres de peso fijo lo resuelve WooCommerce de serie y sobra cualquier plugin. Y para una tienda de barrio que envía dos piezas al mes, basta el teléfono.',
        codigo: [
          "$clave = 'pieza_' . $id_jamon;",
          '$ocupada = get_transient($clave);',
          'if ($ocupada) return pieza_vendida();',
          'set_transient($clave, $cesta, 900);',
          '$total = $kilos * $tarifa_kilo;',
        ],
        flujo: ['Pesada', 'Ficha pieza', 'Reserva', 'Etiqueta'],
        preguntas: [
          {
            q: '¿WooCommerce puede cobrar un jamón por su peso exacto?',
            a: 'Sí, si el peso se conoce antes de pagar. Al registrar la pieza se guardan sus kilos y el precio sale de ahí. Cuando solo se pesa al preparar, hay otra opción: autorizar un importe en la tarjeta y capturar el definitivo, si tu pasarela lo permite.',
          },
          {
            q: '¿Tendría que rehacer las fichas de todos mis embutidos?',
            a: 'No. Los productos de formato fijo siguen como están y conviven con los de pieza única. Solo cambian los jamones y paletas que se venden por kilos. Antes de activarlo se hace un pedido de prueba con cada tipo y se comprueba la etiqueta que sale.',
          },
        ],
      },
      react: {
        subtitulo: 'Un panel con casas, llaves y visitas para quien cuida viviendas cerradas medio año.',
        description:
          'Desarrollo React en Serón: panel de viviendas, llaves y visitas para empresas que cuidan segundas residencias, conectado a los datos que ya utilizas.',
        negocio: 'Cuidado de segundas residencias',
        encargo:
          'Cuidamos casas de gente que vive fuera, muchas en Huélago. Las visitas van en una libreta, las fotos en mi teléfono y cada dueño pregunta por su grupo de WhatsApp.',
        solucion: [
          'El panel mostraría cada vivienda como una tarjeta: última visita, próxima tarea, dónde está la llave y qué quedó pendiente.',
          'En la ruta del día, el operario marcaría ventilar, revisar tuberías o regar, y las fotos se colgarían de esa tarea concreta.',
          'El propietario abriría un enlace de solo lectura con el historial de su casa, sin ver las de los demás.',
        ],
        desarrollo:
          'La sierra marca el ritmo de este trabajo: antes de una helada hay que cortar agua en varias barriadas y conviene saber en cuáles ya se hizo. React permite filtrar por zona, agrupar tareas y repartirlas entre dos personas sin recargar la página. La interfaz se apoya en la base de datos o el Airtable que tengáis, y guarda en el teléfono lo hecho donde no llega señal. Cada llave lleva su propio registro de entregas.',
        noConviene:
          'Para un puñado de casas y una sola persona, un tablero de Trello con fotos hace el papel. React merece la pena cuando hay relevos, propietarios que consultan y llaves que cambian de mano.',
        codigo: [
          "const [zona, ver] = useState('todas')",
          'const casas = useViviendas({ zona })',
          'const riesgo = casas.filter(conAgua)',
          "useAvisoHelada(riesgo, 'cortar agua')",
          'return Ruta({ casas, riesgo, ver })',
        ],
        flujo: ['Ruta del día', 'Tarea', 'Foto', 'Propietario'],
        preguntas: [
          {
            q: '¿El dueño puede ver lo que se hizo en su casa sin instalar nada?',
            a: 'Basta con un enlace privado que caduca o se renueva cuando lo pidas. Abre en cualquier navegador, muestra visitas, fotos y observaciones de su vivienda y nada más. Si prefiere un resumen mensual en PDF, la misma información se exporta sin montar otro documento aparte.',
          },
          {
            q: '¿Se puede conectar el panel con la previsión de AEMET?',
            a: 'AEMET ofrece una API de datos abiertos y se puede consultar la mínima prevista para el municipio. El panel usaría ese dato como simple recordatorio: la previsión falla y en Los Claveros puede helar distinto que en el casco. La decisión de salir sigue siendo tuya.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Calendarios de varios portales sincronizados y avisos a limpieza sin pasar nada a mano.',
        description:
          'Programador Node.js en Serón: sincronización de reservas entre Booking, Airbnb y tu web, con avisos automáticos a limpieza y control de solapes.',
        negocio: 'Casas rurales en Los Zoilos',
        encargo:
          'Tengo dos casas en portales distintos y en mi web. Bloqueo fechas a mano y una vez se me juntaron dos familias el mismo puente, con todo lo que eso supone.',
        solucion: [
          'Una tarea programada leería los calendarios iCal de cada portal y los compararía con las reservas directas, guardando el origen de cada bloqueo.',
          'Al entrar una reserva, un webhook crearía el aviso de limpieza con la hora de salida y el número de camas que preparar.',
          'Si detecta dos estancias pisadas, escribiría al propietario con ambas referencias y no cancelaría nada por su cuenta.',
        ],
        desarrollo:
          'El calendario iCal tiene un defecto conocido: cada portal lo refresca cuando quiere. Por eso el servicio en Node.js da prioridad a los avisos instantáneos que existan, consulta con frecuencia lo demás y deja un día de margen si así lo pides. Todo queda en un registro que se entiende: hora, portal, casa y fechas. Cuando una familia sale tarde por la nieve o por una avería, se cambia la hora y la limpieza se entera.',
        noConviene:
          'Con una sola casa en un único portal, su calendario ya te protege. Y si gestionas muchas viviendas, un channel manager comercial trae conexiones homologadas que no tendría sentido imitar.',
        codigo: [
          "cron.schedule('*/10 * * * *', revisar)",
          'async function revisar() {',
          '  const dias = await leerICal(casas)',
          '  const choque = solapes(dias)',
          '  if (choque) await avisar(choque)',
        ],
        flujo: ['Reserva portal', 'Calendario', 'Limpieza', 'Entrada'],
        preguntas: [
          {
            q: '¿Airbnb y Booking permiten que un programador conecte mi web?',
            a: 'Con iCal, sí, y es lo habitual en propietarios pequeños. La conexión completa, con tarifas y mensajes, está reservada a socios aprobados por cada portal. Cuando la necesitas, lo correcto es pasar por un channel manager que la tenga e integrar tu web con él.',
          },
          {
            q: '¿Puede el sistema abrir la cerradura o mandar el código al huésped?',
            a: 'Si la cerradura tiene API, el servicio puede pedir un código válido para esas noches y enviarlo tras confirmar el pago. En una casa con mala cobertura conviene guardar un método de respaldo, como una caja de llaves, para que nadie se quede fuera de noche.',
          },
        ],
      },
      astro: {
        subtitulo: 'Un archivo de rutas y fotos de sierra que abre rápido incluso con poca señal.',
        description:
          'Desarrollo Astro en Serón: pasamos tu web de rutas a un sitio estático ligero, con tracks, fotos y las mismas direcciones que ya encuentra Google.',
        negocio: 'Guía de rutas de montaña',
        encargo:
          'Llevo años publicando rutas por los Filabres con mapa y fotos. La web se ha vuelto tan pesada que quien la abre desde el aparcamiento del sendero se rinde.',
        solucion: [
          'Cada ruta se convertiría en un fichero con distancia, desnivel, época, track y fotos, extraído de las entradas que ya publicaste.',
          'El mapa se mostraría primero como imagen y solo se activaría al tocarlo, así la página sirve aunque la señal vaya justa.',
          'Las direcciones antiguas seguirían vivas y los índices por dificultad, pueblo de salida o estación del año se generarían solos.',
        ],
        desarrollo:
          'Subir la foto de cámara tal cual, treinta veces por ruta, es lo que suele hundir estas webs. Astro las recorta y comprime al publicar, sin que tú hagas nada, y entrega páginas sin JavaScript salvo donde hay mapa. También puede preparar una versión imprimible y el GPX para descargar. El calendario de salidas con inscripción queda como una pequeña isla interactiva, separada del archivo, que no ralentiza al que solo quiere leer.',
        noConviene:
          'Vender salidas cada semana con pago y cambios de última hora es un peso que un sitio estático no lleva. Se puede combinar, pero el motor de reservas iría aparte.',
        codigo: [
          "const r = await getEntry('rutas', id)",
          'const { desnivel, track } = r.data',
          'const mapa = await captura(track)',
          'const cerca = desde(r.data.salida)',
          'const gpx = `/gpx/${r.id}.gpx`',
        ],
        flujo: ['Entradas', 'Fichas ruta', 'Compresión', 'Sitio rápido'],
        preguntas: [
          {
            q: '¿Se puede migrar un WordPress con cientos de rutas sin copiarlas a mano?',
            a: 'Sí, se exporta el contenido y un script separa texto, fotos y track. Lo que no se automatiza del todo son los datos metidos dentro del párrafo, como el desnivel escrito a mano. Esos se extraen lo mejor posible y se te entrega una lista para repasar.',
          },
          {
            q: '¿Funcionará la página cuando el senderista se quede sin cobertura?',
            a: 'Lo ya abierto puede quedar guardado en el teléfono si se añade un service worker, y el GPX se descarga antes de salir. Aun así, una web no sustituye al mapa ni al aviso a emergencias, y ese texto debería verse en cada ruta.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Catálogo visible en buscadores y pedidos privados para bares y tiendas que compran cada semana.',
        description:
          'Desarrollo Next.js en Serón: catálogo público de embutido y zona de pedidos para hostelería con tarifas propias, historial y albaranes descargables.',
        negocio: 'Distribuidora de embutido a hostelería',
        encargo:
          'Servimos a bares y tiendas del Almanzora y de la capital. Cada uno tiene su tarifa, pide por mensaje el domingo y nos reclama albaranes que ya le mandamos.',
        solucion: [
          'El catálogo abierto explicaría cada producto, su elaboración y sus formatos, con páginas indexables que no enseñan precio a nadie sin identificar.',
          'El bar entraría en su zona, repetiría el pedido de la semana anterior, lo ajustaría y vería la fecha de reparto de su ruta.',
          'Albaranes y facturas se publicarían desde vuestro programa en su cuenta, con buscador por mes, para no reenviar nada.',
        ],
        desarrollo:
          'Una hostelera no abre el ordenador a medianoche: pide con el móvil, de pie, en medio minuto. La zona privada se diseña para eso, con su lista habitual delante y cantidades que se cambian con el pulgar. En el servidor, Next.js comprueba la tarifa y el mínimo de cada cuenta y envía el pedido al programa de gestión. La cara pública, mientras tanto, trabaja para que un restaurante nuevo os descubra al buscar proveedor.',
        noConviene:
          'Con una decena de clientes y un repartidor que toma nota en la puerta, la extranet quedará vacía. Mejor empezar por un formulario de pedido y mirar cuántos lo usan.',
        codigo: [
          'const bar = await cuentaActual()',
          "if (!bar) redirect('/entrar')",
          'const tarifa = await tarifaDe(bar.id)',
          'const ruta = proximoReparto(bar.zona)',
          'return Pedido({ bar, tarifa, ruta })',
        ],
        flujo: ['Lista habitual', 'Tarifa', 'Pedido', 'Albarán'],
        preguntas: [
          {
            q: '¿Cada bar puede ver solo su tarifa dentro del mismo catálogo?',
            a: 'Sí. La página es la misma, pero el precio se calcula en el servidor según la cuenta que ha iniciado sesión y nunca se envía al navegador el de otro cliente. Las tarifas se leen del programa que ya utilizáis, para no mantener dos listas.',
          },
          {
            q: '¿Qué ventaja tiene Next.js frente a una tienda normal para vender a hostelería?',
            a: 'Una tienda genérica está pensada para quien compra una vez. Aquí hay pedidos repetidos, rutas de reparto, crédito y documentos, y encajarlos a base de plugins suele salir frágil. Con Next.js se escriben esas reglas una vez. Si vendéis también a particulares, esa tienda puede seguir aparte.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Reservas de mesa por turno y menús de grupo dentro de tu página de siempre.',
        description:
          'Programador JavaScript en Serón: reserva de mesas por turno con aforo y menús de grupo, incrustada en la web actual del restaurante, sin cambiarla.',
        negocio: 'Mesón con comidas de grupo',
        encargo:
          'Vienen autobuses que suben a ver el castillo y familias de domingo. El teléfono suena en pleno servicio, apunto en la barra y a veces doy la misma sala a dos grupos.',
        solucion: [
          'Un módulo incrustado preguntaría día, turno y comensales, y mostraría solo las salas donde ese grupo cabe de verdad.',
          'Para grupos grandes pediría menú, alérgenos y hora prevista de llegada, y quedaría como solicitud hasta que el mesón confirme.',
          'Las reservas aparecerían en un calendario compartido que la cocina consulta, con el número de menús de cada tipo sumado.',
        ],
        desarrollo:
          'Un comedor de pueblo se llena a golpes: vacío un martes y desbordado el domingo que hace bueno. Las reglas de reserva tienen que recoger eso, con salas que se abren según el grupo, turnos distintos en verano y un cupo guardado para los vecinos que llegan sin avisar. Todo cabe en un componente JavaScript sin dependencias, que se pega en la página y hereda sus letras y colores. El calendario de detrás puede ser el de Google.',
        noConviene:
          'Una plataforma de reservas que ya te trae comensales no conviene duplicarla con otro formulario, porque crea solapes. Tampoco tiene sentido donde hay pocas mesas y se come por orden de llegada.',
        codigo: [
          'const n = form.personas.valueAsNumber',
          'const sala = buscarSala(dia, turno, n)',
          "const tipo = sala ? 'firme' : 'espera'",
          'cocina.sumar(dia, form.menu.value, n)',
          'enviar({ dia, turno, n, tipo })',
        ],
        flujo: ['Día y turno', 'Sala', 'Menús', 'Cocina'],
        preguntas: [
          {
            q: '¿Puedo guardar mesas para vecinos que vienen sin reservar?',
            a: 'Claro. Se fija un cupo por turno que la web no ofrece, y puedes cambiarlo desde una hoja según el día. El formulario solo reparte el resto. También cabe cerrar fechas sueltas o abrir la terraza en verano sin pedir ayuda a ningún programador.',
          },
          {
            q: '¿Qué pasa si un grupo reserva y no aparece?',
            a: 'El formulario puede pedir un teléfono verificado por SMS, mandar un recordatorio y marcar las ausencias para tu consulta. Cobrar una señal ya exige una pasarela como Stripe y unas condiciones claras en pantalla; se puede añadir después si ves que el problema se repite.',
          },
        ],
      },
      python: {
        subtitulo: 'Tarifas de proveedores en formatos distintos convertidas en una sola lista que tú apruebas.',
        description:
          'Programador Python en Serón: tarifas de proveedores en Excel y PDF unificadas, con cambios de coste a la vista, para un comercio de alimentación.',
        negocio: 'Supermercado del casco',
        encargo:
          'Me llegan tarifas de ocho proveedores, cada una con su formato. Cuando suben un coste me entero al ver la factura, y para entonces llevo semanas vendiendo mal.',
        solucion: [
          'Cada proveedor tendría su pequeño lector, en Excel, CSV o PDF, que traduce sus columnas a código de barras, coste y unidades.',
          'El programa compararía la tarifa nueva con la anterior y marcaría subidas, bajadas, artículos desaparecidos y cajas que cambian de contenido.',
          'Tras tu visto bueno, generaría el fichero de importación para el TPV y una lista de etiquetas de lineal para imprimir.',
        ],
        desarrollo:
          'El tiempo de una tienda de pueblo se va en cosas que no se ven: la caja que antes traía doce y ahora diez, el yogur que caduca mañana, el código repetido. Python es bueno encontrando esas diferencias, siempre que alguien le diga qué mirar. Empezaríamos por los dos proveedores que más cambian y por una exportación de tu TPV. Nada se escribe en el programa de venta sin que apruebes antes la hoja de cambios.',
        noConviene:
          'Si todo te lo sirve una central de compras que actualiza el TPV sola, no hay nada que automatizar. Y si un proveedor solo manda fotos de la lista, primero pídele el fichero.',
        codigo: [
          "for f in Path('tarifas').iterdir():",
          '  nueva = LECTORES[f.stem](f)',
          '  vieja = historico[f.stem]',
          '  cambios = comparar(vieja, nueva)',
          "  cambios.to_excel(f.stem + '.xlsx')",
        ],
        flujo: ['Tarifas', 'Lectores', 'Cambios', 'TPV'],
        preguntas: [
          {
            q: '¿Se puede automatizar la tarifa de un proveedor que la envía en PDF?',
            a: 'Si el PDF contiene texto, casi siempre: se localizan las tablas y se reconstruyen las columnas. Si es un escaneado, hace falta reconocimiento óptico y habrá que repasar más. El lector deja constancia de las líneas que no entendió, para que no se cuelen ceros.',
          },
          {
            q: '¿Tocaríais directamente los precios de mi caja registradora?',
            a: 'No. El programa prepara una propuesta y tú decides el precio de venta, porque conoces a tus vecinos y las tiendas de Tíjola o Purchena. Solo cuando apruebas la hoja se crea el fichero que el TPV importa por su vía habitual, con copia del anterior.',
          },
        ],
      },
      genai: {
        subtitulo: 'Informes de visita redactados en borrador a partir de notas, fotos y expedientes propios.',
        description:
          'IA generativa en Serón: borradores de informes técnicos y búsqueda en tus propios expedientes para un estudio de arquitectura, con revisión obligada.',
        negocio: 'Estudio de arquitectura técnica',
        encargo:
          'Visito cortijos y casas viejas, dicto notas en el coche y luego redacto informes casi iguales. Sé que describí una cubierta parecida hace años, pero no encuentro dónde.',
        solucion: [
          'Las notas dictadas y las fotos numeradas se ordenarían por estancia, y un modelo propondría la descripción constructiva sin añadir patologías.',
          'Un buscador por significado recorrería tus informes anteriores y traería los párrafos parecidos, con su expediente y fecha, para reutilizarlos.',
          'El borrador saldría en tu plantilla de Word con los huecos marcados en amarillo; la firma y las conclusiones son tuyas.',
        ],
        desarrollo:
          'Un informe sobre un cortijo de Los Claveros tiene vocabulario propio: launa, cañizo, muros de mampostería, vigas de rollizo. El sistema se ajusta con tus textos, que ya usan esas palabras bien, y se limita a describir lo anotado. Las normas que cite deben salir de documentos que tú hayas cargado, nunca de su memoria. Los ficheros se guardan en tu propio almacenamiento y el índice se borra por expediente cuando lo pidas.',
        noConviene:
          'Para pocos informes al año, cada uno distinto, buscar en carpetas bien nombradas es suficiente. El cálculo estructural o los certificados energéticos tienen sus programas: un modelo de lenguaje no calcula.',
        codigo: [
          'ROL: aparejador que describe, no opina',
          'FUENTE: notas_visita + fotos numeradas',
          'SIN DATO: escribir [PENDIENTE]',
          'NORMAS: solo las cargadas por el autor',
          'SALIDA: plantilla_informe.docx',
        ],
        flujo: ['Notas y fotos', 'Búsqueda', 'Borrador Word', 'Firma'],
        preguntas: [
          {
            q: '¿Un modelo de lenguaje puede firmar o concluir un informe técnico?',
            a: 'No debe. La responsabilidad profesional es de quien firma, y el modelo puede afirmar con seguridad algo falso. Por eso solo describe lo que anotaste y deja las conclusiones vacías. Antes de exportar, el documento enseña en otro color cada frase que no escribiste tú.',
          },
          {
            q: '¿Sirve para encontrar cosas en proyectos de hace muchos años?',
            a: 'Sí, si están en un formato legible. Los Word y PDF con texto se indexan bien; los planos escaneados, solo por su cajetín o por el nombre. Se empieza con una carpeta acotada, se comprueba que encuentra lo que recuerdas y luego se decide si ampliar.',
          },
        ],
      },
    },
  },

  tabernas: {
    zona: {
      subtitulo: 'Programación para turismo, olivar, empresas técnicas y autónomos que ya tienen herramientas y quieren unirlas.',
      description:
        'Programador web en Tabernas para turismo, almazaras, empresas técnicas y autónomos: integración de sistemas, cambios en tu web y automatización a medida.',
      parrafos: [
        'En Tabernas un mismo día puede traer un autobús de visitantes franceses, una furgoneta de rodaje y un remolque de aceituna. Cada actividad arrastra su propio sistema: entradas y portales de reserva, permisos y planes de localización, pesadas y analíticas. Programamos para que esas piezas se hablen dentro de cada empresa, empezando por la que más tiempo come. Casi siempre hay ya una web; lo que falta es lo de detrás.',
        'También escribimos código para quien no vive del paisaje: el instalador que va de Espeliz a la capital, el taller de una barriada, la ingeniería que trabaja alrededor de la energía solar. Sus necesidades se parecen más a un parte bien hecho que a una tienda. Estamos en Vera, a 51 kilómetros en línea recta, y por eso las reuniones son sobre todo por videollamada, con alguna visita si el proyecto lo pide.',
      ],
      desarrollo: [
        'Las empresas turísticas compran a menudo programas pensados para hoteles de costa y acaban usando solo un rincón. Un desarrollo web a medida hace el camino inverso: se parte de la jornada concreta, con su hora de más calor, su último pase y sus grupos sin avisar, y se programa lo que esa jornada exige. El resto se deja a herramientas conocidas, como Stripe para cobrar o Google Calendar para los turnos, bien conectadas entre sí.',
        'En el olivar y en la parte técnica pasa algo parecido con los datos. Hay lecturas de sensores, analíticas, cuadernos y certificados que llegan por correo, cada uno con su formato. Reunirlos no exige un gran sistema: suele bastar un proceso nocturno y una pantalla de consulta. Lo entregamos instalado en tu alojamiento, probado antes sobre una copia, con el repositorio a nombre de tu empresa y trato directo con quien lo escribió.',
      ],
      encargos: [
        {
          t: 'Partes de instalador en ruta',
          d: 'El electricista de El Marchalillo cierra cada aviso con foto, material y firma en el móvil, y la oficina recibe la factura preparada sin descifrar la letra de nadie.',
        },
        {
          t: 'Grupos y guías del día',
          d: 'Un tablero reúne autobuses, idioma del grupo y guía asignado, y avisa si dos llegadas coinciden en el mismo pase de la mañana o falta quien hable alemán.',
        },
        {
          t: 'Analíticas de aceite por depósito',
          d: 'Los resultados del laboratorio se leen del correo y se enlazan con su depósito, de forma que el historial de acidez se consulta en una sola pantalla.',
        },
        {
          t: 'Documentos de rodaje con vencimiento',
          d: 'Cada productora ve qué papeles faltan, hasta cuándo puede entregarlos y qué zonas están ocupadas esos días, con avisos antes de que venza el plazo.',
        },
      ],
      codigo: [
        'const grupos = await llegadas(hoy)',
        "const pases = await horario('mañana')",
        'for (const g of grupos) {',
        '  asignar(g, pases, guiasQueHablan(g))',
        '}',
      ],
      flujo: ['Reserva', 'Grupo', 'Guía', 'Pase'],
      preguntas: [
        {
          q: '¿Cómo se trabaja con un programador web que no está en Tabernas?',
          a: 'Con sesiones cortas por videollamada y un entorno de prueba que puedes abrir desde el móvil. Nosotros estamos en Vera y no tenemos sede en el pueblo. Si hay que ver un torno, una báscula o una red complicada, se organiza un desplazamiento y queda previsto en la propuesta.',
        },
        {
          q: 'Necesito la web en tres idiomas y conectada a mi programa, ¿va todo junto?',
          a: 'Son dos trabajos que conviene separar. Primero se decide qué datos vienen del programa, como horarios o disponibilidad, para que no haya que traducirlos a mano. Después se preparan los textos en cada idioma, con alguien nativo que los revise, y se publican sin tocar la conexión.',
        },
        {
          q: '¿Vuestra empresa de desarrollo atiende a negocios técnicos o solo a turismo?',
          a: 'A ambos. Con una empresa técnica solemos trabajar sobre documentos, lecturas o catálogos; con un alojamiento, sobre calendarios y pagos. Lo que pedimos es igual en los dos casos: una persona que conozca el proceso, ejemplos reales de los datos y permiso para leerlos en una copia.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Pedidos personalizados de cuero que pasan de la tienda al banco de trabajo sin malentendidos.',
        description:
          'Programador WordPress en Tabernas: WooCommerce con medidas, grabados y plazos por pieza para artesanía de cuero, sobre la tienda que ya está en marcha.',
        negocio: 'Artesanía de cuero western',
        encargo:
          'Hago cinturones, botas y sombreros por encargo. La tienda no pregunta contorno ni iniciales, así que escribo a cada comprador en inglés y espero días a que conteste.',
        solucion: [
          'Añadiríamos a cada ficha los campos que el taller necesita, con un dibujo de dónde medir y límites que eviten tallas absurdas.',
          'El texto del grabado se vería sobre la foto antes de comprar y quedaría guardado en la línea del pedido, letra por letra.',
          'Un correo interno generaría la hoja de banco, en español, aunque el cliente haya comprado en inglés o en alemán.',
        ],
        desarrollo:
          'Vender hecho a mano a gente que está de paso tiene un riesgo: vuelve a su país y el error cuesta un envío entero. El plugin concentra ahí el cuidado. Pide confirmación de la medida, calcula la fecha según los encargos pendientes y bloquea cambios cuando el cuero ya está cortado. Funciona con WooCommerce y con el complemento de idiomas que tengas, y deja que el artesano pause una pieza cuando se acaba la piel.',
        noConviene:
          'Los recuerdos ya terminados, con talla estándar, se venden bien con las variaciones normales de WooCommerce. Un campo de más en esas fichas solo añade dudas y carritos abandonados.',
        codigo: [
          'function validar_contorno($cm) {',
          '  $ok = in_array($cm, range(60, 140));',
          '  if (!$ok) wc_add_notice(AVISO_CM);',
          '  return $ok;',
          '}',
        ],
        flujo: ['Medidas', 'Grabado', 'Hoja de banco', 'Envío'],
        preguntas: [
          {
            q: '¿Puede un desarrollador añadir personalización sin cambiar mi plantilla de WordPress?',
            a: 'Sí, los campos se enganchan a la ficha de producto y toman los estilos de la plantilla. Se prueban en una copia con los productos reales. Lo único que puede obligar a retocar es un tema que sustituya la ficha estándar de WooCommerce por una propia.',
          },
          {
            q: '¿Cómo sabe el cliente cuándo estará lista su pieza?',
            a: 'El plazo se calcula con tu cola de encargos y las horas que declares por tipo de pieza, y se enseña antes de pagar. Es una estimación que tú puedes corregir. Si una piel se retrasa, cambias la fecha y el comprador recibe el aviso en su idioma.',
          },
        ],
      },
      react: {
        subtitulo: 'Una pantalla de patio para ordenar descargas, depósitos y pesadas mientras entra la aceituna.',
        description:
          'Desarrollo React en Tabernas: panel de patio para almazaras con turnos de descarga, pesadas y depósitos, conectado a la báscula y al programa actual.',
        negocio: 'Almazara en campaña',
        encargo:
          'En plena campaña se juntan remolques en la puerta. El orden lo lleva un hombre con libreta, la báscula va por su lado y al agricultor le damos el vale tarde.',
        solucion: [
          'Una tableta en la entrada daría turno a cada remolque, con agricultor, variedad y si la aceituna viene de vuelo o de suelo.',
          'El panel recibiría el peso de la báscula, propondría tolva según calidad y avisaría cuando un depósito se acerque a su límite.',
          'En la oficina, otra vista mostraría kilos por agricultor y hora, y permitiría corregir un error dejando constancia del motivo.',
        ],
        desarrollo:
          'El patio de una almazara no perdona interfaces delicadas: hay sol de frente, manos sucias y prisa. El panel React usaría botones grandes, alto contraste y una pantalla de televisor que los conductores de Espeliz o Puente de Guayar leen desde la cabina. Por debajo mantiene una conexión continua con el servidor, de modo que la oficina y la puerta ven lo mismo. Si se cae la red, la tableta sigue dando turnos y reconcilia después las pesadas, una por una.',
        noConviene:
          'Una almazara familiar que muele solo lo suyo no tiene cola que ordenar. Y si el programa actual ya trae módulo de patio, antes de programar otro miraríamos por qué no se está usando.',
        codigo: [
          "const cola = useRemolques('patio')",
          'const peso = useBascula(cola.actual)',
          'const tolva = elegir(peso, variedad)',
          'useEffect(guardarPesada, [peso])',
          'return Patio({ cola, peso, tolva })',
        ],
        flujo: ['Turno', 'Báscula', 'Tolva', 'Vale'],
        preguntas: [
          {
            q: '¿Se puede leer la báscula desde una aplicación React?',
            a: 'El navegador no suele hablar directamente con una báscula antigua, así que se coloca un programa pequeño en el ordenador que la tiene conectada. Ese programa lee el puerto serie y envía el peso al panel. Necesitamos marca y modelo para confirmar el protocolo antes de comprometernos.',
          },
          {
            q: 'Cuando acaba la campaña, ¿dónde quedan los datos del panel?',
            a: 'Se archivan por campaña y quedan consultables, sin mezclarse con la siguiente. Puedes exportar pesadas y vales a Excel para las liquidaciones o para una inspección. Los meses sin aceituna son los adecuados para cambiar el programa, con calma y sin remolques esperando en la puerta.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Entradas vendidas en varios sitios, un solo aforo y un aviso a cada equipo.',
        description:
          'Programador Node.js en Tabernas: venta de entradas de web, taquilla y agencias unida en un aforo común, con avisos al equipo y conciliación de cobros.',
        negocio: 'Parque de ocio del oeste',
        encargo:
          'Vendemos entradas en la web, en taquilla y por agencias. Cada canal lleva su cuenta, y a media mañana nadie sabe cuánta gente falta por llegar ni para qué espectáculo.',
        solucion: [
          'Una API propia recibiría la venta de cada canal y llevaría un contador único por pase, con reserva temporal mientras se paga.',
          'Al validar el código en la puerta, el servicio descontaría la entrada y actualizaría la previsión de comedor, espectáculo y aparcamiento.',
          'Cada noche conciliaría los cobros de Stripe, la caja y los bonos de agencia, y listaría las diferencias para administración.',
        ],
        desarrollo:
          'Un parque con cowboys tiene horario de teatro y entrada de playa: la gente llega cuando quiere y se marcha al acabar el duelo. El servicio en Node.js trabaja en tiempo real porque el aforo del pase de mediodía cambia por minutos. Cada venta lleva un identificador que impide contarla dos veces si un portal repite el mensaje. Y si la conexión del recinto se corta, las taquillas siguen vendiendo con un cupo de reserva.',
        noConviene:
          'Si toda la venta pasa ya por una plataforma de ticketing con taquilla incluida, conviene pedirle informes y no construir otro contador. Tampoco hace falta cuando el aforo nunca llega a apretarse.',
        codigo: [
          "app.post('/venta', registrar)",
          'async function registrar(req, res) {',
          '  const { pase, idVenta } = req.body',
          '  const n = await aforo.restar(pase)',
          '  res.json({ idVenta, quedan: n })',
        ],
        flujo: ['Venta', 'Aforo común', 'Puerta', 'Conciliación'],
        preguntas: [
          {
            q: '¿Qué ocurre si dos agencias venden la última plaza a la vez?',
            a: 'La primera petición que llega se queda la plaza y la segunda recibe un rechazo inmediato, porque el descuento se hace en una sola operación de base de datos. El problema aparece con canales que avisan tarde; para esos se reserva un cupo fijo y se libera a diario.',
          },
          {
            q: '¿Podéis integrar el sistema con los tornos o lectores que ya tenemos?',
            a: 'Depende del fabricante. Los lectores que envían el código por red o por teclado se integran sin cambiar el aparato; los cerrados necesitan su licencia o su API. Nos hace falta el modelo y un manual. Mientras se resuelve, un móvil puede validar entradas como lector provisional.',
          },
        ],
      },
      astro: {
        subtitulo: 'Fichas técnicas y proyectos de ingeniería en una web ligera, en inglés y español.',
        description:
          'Desarrollo Astro en Tabernas: migramos la web técnica de una ingeniería solar a un sitio estático bilingüe, con fichas, PDF y las URLs de siempre.',
        negocio: 'Ingeniería de energía solar',
        encargo:
          'Nuestra web enseña equipos, ensayos y publicaciones en dos idiomas. Cada PDF está colgado en un sitio distinto, la mitad en versión vieja, y actualizarla da pereza a todos.',
        solucion: [
          'Haríamos inventario de páginas y documentos, con su fecha y su idioma, y señalaríamos cuáles están duplicados, caducados o enlazados desde fuera.',
          'Cada equipo tendría una ficha estructurada: rango, temperatura, materiales, normas y documento vigente, y Astro generaría ambas versiones a la vez.',
          'Un control automático detendría la publicación si falta una traducción, un PDF enlazado o una unidad escrita de forma incoherente.',
        ],
        desarrollo:
          'Con la Plataforma Solar de Almería dentro del término, es fácil que quien entra en una web técnica busque un dato concreto y se marche. Con Astro las tablas llegan en el HTML, se pueden copiar e imprimir, y las fórmulas se dibujan al publicar sin cargar librerías en el navegador. El contenido vive en ficheros versionados, de manera que un ingeniero propone un cambio, otro lo revisa y queda registrado quién lo aprobó. Las direcciones citadas en artículos siguen respondiendo.',
        noConviene:
          'Un repositorio con permisos, búsqueda avanzada y documentos confidenciales es gestión documental. Astro serviría solo para la cara pública, y mezclar ambas cosas complica las dos.',
        codigo: [
          'const esquema = z.object({',
          '  equipo: z.string(),',
          '  gradosMax: z.number().positive(),',
          "  ficha: z.string().endsWith('.pdf'),",
          '})',
        ],
        flujo: ['Inventario', 'Ficha única', 'Control', 'ES y EN'],
        preguntas: [
          {
            q: '¿Podemos mantener los enlaces que citan otros en sus publicaciones?',
            a: 'Es una de las razones para hacerlo con cuidado. Se recopilan las direcciones conocidas con Search Console y los registros del servidor, y cada una se conserva o se redirige de forma permanente. También los PDF: si cambia la versión, la dirección antigua lleva al documento vigente.',
          },
          {
            q: '¿Quién traduciría las fichas nuevas al inglés?',
            a: 'Vosotros o vuestro traductor; nosotros preparamos el circuito. Los números, unidades y normas se comparten entre idiomas, así que solo se traduce el texto descriptivo. Cuando se añade un equipo, el sistema avisa de qué campos faltan y no publica una ficha a medias.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Sesiones que se encuentran en buscadores y una cuenta para cambiar de noche si hay nubes.',
        description:
          'Programador Next.js en Tabernas: web de observación astronómica con calendario, pago y cuenta de cliente para cambiar de noche si el cielo se nubla.',
        negocio: 'Observación astronómica nocturna',
        encargo:
          'Llevamos grupos a ver estrellas. Si se nubla, aviso a treinta personas una por una, unas quieren otra noche, otras su dinero, y la hoja ya no refleja nada.',
        solucion: [
          'La parte visible tendría una página por tipo de sesión, con duración, idioma, ropa para la noche del desierto y fechas generadas desde el calendario.',
          'Cada reserva abriría una cuenta sencilla donde el cliente ve punto de encuentro, acompañantes y, si se suspende, las noches alternativas.',
          'El guía, desde su acceso, suspendería la sesión con un botón y el sistema ofrecería cambio o devolución según vuestras condiciones.',
        ],
        desarrollo:
          'El cielo no firma contratos, y este negocio depende de reaccionar rápido al parte de la tarde. Next.js mantiene juntas la página que posiciona y la cuenta privada, así un cambio de fecha se refleja enseguida en las plazas publicadas. El pago pasa por Stripe con cuenta propia de la empresa. Como muchos participantes reservan desde fuera, los correos y la cuenta salen en su idioma, y la hora se muestra siempre en la de aquí.',
        noConviene:
          'Pocas noches al mes y grupos cerrados de un mismo hotel se resuelven con un calendario y un enlace de pago. La cuenta de cliente tiene sentido con reservas sueltas y cambios frecuentes.',
        codigo: [
          'export async function suspender(id) {',
          '  const n = await noches.cerrar(id)',
          '  const otras = await noches.libres()',
          '  await ofrecer(n.reservas, otras)',
          "  revalidatePath('/sesiones')",
        ],
        flujo: ['Reserva', 'Parte del cielo', 'Cambio', 'Nueva noche'],
        preguntas: [
          {
            q: '¿La web puede suspender sola la sesión según la previsión de nubes?',
            a: 'Puede avisar al guía cuando la previsión supere el umbral que elijas, usando datos de AEMET u otro servicio. La decisión la dejaríamos en manos de una persona: a veces se abre un claro y la noche sale bien. El botón de suspender está para eso.',
          },
          {
            q: '¿Se pueden devolver los pagos de forma automática si se anula?',
            a: 'Sí, Stripe permite reembolsar desde código. Lo habitual es ofrecer primero un cambio de noche y lanzar la devolución si el cliente la pide o no contesta en el plazo que marques. Cada movimiento queda anotado en su reserva, y tú puedes revisarlo antes de que salga.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Un buscador de localizaciones con filtros y mapa dentro de la web que ya enseñas.',
        description:
          'Programador JavaScript en Tabernas: mapa y filtros de localizaciones para rodajes en tu web actual, con accesos, orientación y ficha descargable.',
        negocio: 'Finca que alquila localizaciones',
        encargo:
          'Alquilo terrenos y un decorado para rodajes. Las productoras me piden fotos por correo de cada rincón, preguntan si entra un camión y acabo mandando las mismas carpetas.',
        solucion: [
          'Cargaríamos los rincones en un fichero con coordenadas, tipo de paisaje, acceso, toma eléctrica y horas de luz, editable por ti.',
          'El filtro cruzaría varias condiciones a la vez, por ejemplo rambla con paso para camión y sol de tarde, y movería el mapa.',
          'De la selección saldría un PDF con fotos, plano de accesos y observaciones, para que la productora lo comparta con su equipo.',
        ],
        desarrollo:
          'Un localizador decide con tres datos: qué se ve, cómo se llega y a qué hora da la luz. La pieza se programa en JavaScript puro más una librería de mapas abierta como Leaflet, y se inserta en una página de tu web sin rehacer el resto. La orientación de cada punto permite estimar salida y puesta de sol para la fecha elegida. Las zonas delicadas se enseñan con ubicación aproximada hasta que haya acuerdo.',
        noConviene:
          'Ofrecer un único decorado no pide filtros: una buena galería con plano responde a todo. La pieza aporta cuando hay muchos puntos distintos y productoras que no conocen el terreno.',
        codigo: [
          'const pide = new FormData(filtros)',
          'const ok = sitios.filter(encaja, pide)',
          'capa.clearLayers()',
          'ok.forEach(ponerMarcador, capa)',
          'mapa.fitBounds(capa.getBounds())',
        ],
        flujo: ['Filtros', 'Mapa', 'Selección', 'PDF'],
        preguntas: [
          {
            q: '¿El mapa puede mostrar la posición del sol a una hora concreta?',
            a: 'Sí, se calcula con la fecha y las coordenadas, sin consultar servicios externos. Muestra azimut y altura aproximados, útiles para descartar un rincón. Las sombras de un cerro o de una fachada ya requieren un modelo del terreno, y para eso siguen siendo mejores las visitas.',
          },
          {
            q: '¿Google Maps es obligatorio para una web con localizaciones?',
            a: 'No. Con Leaflet y una cartografía abierta o del Instituto Geográfico Nacional tienes mapa y ortofoto, respetando sus condiciones de uso y la atribución. Además evitas cargar cookies de terceros. Google compensa si necesitas Street View o rutas en coche desde el aeropuerto.',
          },
        ],
      },
      python: {
        subtitulo: 'Ocupación, canales y cobros reunidos en un informe que ahora se monta con varias hojas.',
        description:
          'Programador Python en Tabernas: informes de ocupación de un glamping cruzando portales, reservas directas y cobros, a partir de tus propias hojas.',
        negocio: 'Glamping en Pago Aguilar',
        encargo:
          'Cada lunes bajo las reservas de dos portales, las sumo a las mías y comparo con el banco. Entre comisiones, impuestos y cancelaciones nunca sé qué tienda rinde más.',
        solucion: [
          'Un proceso semanal recogería las exportaciones de los portales y el extracto bancario de una carpeta, sin entrar en tus cuentas.',
          'Las reservas se igualarían por localizador, fechas e importe neto, separando cancelaciones, cambios de tienda y noches bloqueadas por mantenimiento.',
          'El informe mostraría ocupación por tienda, canal y país de origen, además de los cobros que aún no han entrado.',
        ],
        desarrollo:
          'Junto al desierto la temporada no tiene por qué seguir el calendario de la playa: cuentan los puentes, la primavera y las noches frescas, mientras que el mediodía de agosto echa para atrás. Un informe que agrupe por mes natural esconde eso. Con Python se definen vuestras propias temporadas, se compara cada una con la equivalente y se incluye el calor como una columna más, tomada de AEMET. El documento sale en Excel, con las fórmulas a la vista.',
        noConviene:
          '¿Usas un PMS que ya da informes por canal? Pide primero que te los configuren. Con tres tiendas y un solo portal, la propia extranet enseña todo lo que vas a mirar.',
        codigo: [
          'r = pd.concat([portales, directas])',
          "r = r.drop_duplicates('localizador')",
          "r['neto'] = r.bruto - r.comision",
          "grupo = r.groupby(['tienda', 'epoca'])",
          "grupo.neto.sum().to_excel('sem.xlsx')",
        ],
        flujo: ['Portales', 'Banco', 'Cruce', 'Informe lunes'],
        preguntas: [
          {
            q: '¿Necesitáis mis contraseñas de los portales para automatizar el informe?',
            a: 'No. El proceso trabaja con los ficheros que tú descargas o que el portal envía por correo. Automatizar la descarga con tu usuario suele ir contra las condiciones y se rompe a menudo. Si el portal ofrece un informe programado, se activa y llega solo a la carpeta.',
          },
          {
            q: '¿Puede un programador añadir el dato del tiempo a la ocupación?',
            a: 'Sí, con los datos abiertos de AEMET se agrega la máxima y la mínima de cada noche. Servirá para ver si hay relación con cancelaciones o estancias cortas, con prudencia: pocas temporadas no prueban nada. Es una columna informativa, y la lectura la haces tú.',
          },
        ],
      },
      genai: {
        subtitulo: 'La carta traducida en borrador, con los nombres de plato intactos y los alérgenos comprobados.',
        description:
          'IA generativa en Tabernas: borradores de traducción de la carta a varios idiomas, con glosario propio, alérgenos bloqueados y revisión antes de publicar.',
        negocio: 'Restaurante para viajeros',
        encargo:
          'Cambio platos cada poco y la carta en inglés, francés y alemán se queda atrás. El traductor del móvil hizo algo irreconocible con los gurullos y tuve que explicarlo mesa por mesa.',
        solucion: [
          'La carta se mantendría en una sola tabla, con plato, ingredientes y alérgenos, y el modelo recibiría solo las líneas cambiadas.',
          'Un glosario vuestro fijaría gurullos, migas o ajoblanco como nombres propios, seguidos de una explicación breve en cada lengua.',
          'Una persona aprobaría cada línea en pantalla, comparando idiomas; hasta entonces la web seguiría enseñando la versión anterior.',
        ],
        desarrollo:
          'Varios idiomas se cruzan en una misma mesa junto al desierto, y el peligro verdadero son los alérgenos, más que un adjetivo torcido. Por eso el modelo no los toca: salen de la tabla, con sus iconos y textos fijos, validados por cocina. Lo que redacta es la explicación del plato. El resultado se publica en la web, en el QR y en un PDF imprimible, y se anota quién dio el visto bueno y en qué fecha.',
        noConviene:
          'Una carta que cambia una vez al año se encarga a un traductor y listo. Tampoco sirve donde nadie del equipo puede leer los otros idiomas: sin alguien que revise, mejor no publicar.',
        codigo: [
          'peticion = dict(',
          "  plato='Gurullos con conejo',",
          "  conservar=['gurullos'],",
          "  idiomas=['en', 'fr', 'de'],",
          "  alergenos='NO TOCAR')",
        ],
        flujo: ['Tabla carta', 'Borrador', 'Revisión', 'QR y PDF'],
        preguntas: [
          {
            q: '¿La IA puede decidir qué alérgenos lleva un plato?',
            a: 'No, y no la dejaríamos. Los alérgenos los declara cocina según la ficha de cada proveedor y se copian tal cual en todos los idiomas. Si alguien cambia un ingrediente, la línea se bloquea hasta que esa persona confirme de nuevo la casilla. El modelo solo explica sabores.',
          },
          {
            q: '¿Qué hacemos con los platos que no tienen traducción?',
            a: 'Se deja el nombre en español y se añade una frase: qué es, con qué se cocina y cómo se come. Esa frase se guarda en vuestro glosario, así que la próxima vez no se vuelve a inventar. Un cliente agradece más eso que un equivalente forzado.',
          },
        ],
      },
    },
  },
};
