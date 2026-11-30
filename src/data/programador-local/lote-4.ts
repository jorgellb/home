/* Lote 4: Huércal-Overa, Cuevas del Almanzora, Pulpí y San Juan de los Terreros. */
import type { PuebloProg } from './tipos';

export const PROG_4: Record<string, PuebloProg> = {
  'huercal-overa': {
    zona: {
      subtitulo:
        'Modificamos, conectamos y ampliamos lo que tu empresa ya usa para vender, gestionar o atender.',
      description:
        'Programador web en Huércal-Overa: desarrollo a medida, integraciones y automatización para comercios, despachos, granjas y empresas de la comarca.',
      parrafos: [
        'A Huércal-Overa se viene a comprar, a firmar, al médico o al taller, y muchas de esas empresas funcionan con una web de hace años, un programa de gestión heredado y varias hojas de cálculo. Un programador web entra ahí a arreglar lo que falla y a unir lo que va suelto. Puede ser la tienda que no cuadra existencias, el transportista que planifica a mano o la gestoría que persigue papeles.',
        'El término es ancho, con El Saltador, Úrcal, San Francisco o Santa María de Nieva lejos unos de otros, y eso explica muchos encargos: rutas de reparto, avisos por pedanía, partes escritos en el campo. También programamos para quien vende a otras empresas: la web de Metales del Sureste es nuestra y está hecha en Astro. Trabajamos desde Vera, a 17 kilómetros en línea recta, y la primera reunión puede ser allí, en tu nave o por videollamada.',
      ],
      desarrollo: [
        'Un desarrollo web a medida empieza por ver cómo trabajáis un día normal. Miramos el programa que factura, quién toca cada dato y en qué punto se copia a mano. Con eso escribimos una propuesta cerrada que dice qué se hace, qué se deja igual y qué necesita el fabricante de tu software. Si basta con cambiar un ajuste, lo decimos; no todo problema de oficina merece código nuevo.',
        'Luego se programa sobre una copia, se prueba con vuestros datos y se publica por partes, empezando por la que menos moleste. Una empresa de desarrollo pequeña tiene aquí una ventaja concreta: quien pregunta es quien escribe el código. Repositorio, servidor y claves quedan a nombre de tu negocio, sin permanencia, de manera que mañana puedas seguir con nosotros, con un técnico interno o con otro freelance.',
      ],
      encargos: [
        {
          t: 'Tarifas distintas para cada profesional',
          d: 'Un almacén de materiales con web abierta al público quiere que el fontanero o el reformista entren con su clave, vean sus condiciones y repitan el pedido de la obra anterior.',
        },
        {
          t: 'Recordatorios de cita por SMS',
          d: 'Una consulta con agenda en Google Calendar necesitaría confirmar hora a pacientes de Zurgena o Arboleas y liberar el hueco cuando alguien contesta que no llega.',
        },
        {
          t: 'Etiquetas y lotes de obrador',
          d: 'Un obrador de embutidos apunta lotes en papel. Se programaría una pantalla sencilla que imprima la etiqueta, guarde el lote y permita buscarlo si un cliente reclama.',
        },
        {
          t: 'Rescate de una web huérfana',
          d: 'El anterior informático desapareció y nadie tiene las claves. Se recuperarían dominio y hosting con el titular, se sanearía el sitio y se documentaría todo para la próxima vez.',
        },
      ],
      codigo: [
        "app.get('/tarifa/:sku', ver);",
        'async function ver(req, res) {',
        '  const grupo = req.cliente.grupo;',
        '  res.json(await tarifas(grupo));',
        '}',
      ],
      flujo: ['Lo que usas', 'Copia', 'Cambio probado', 'Publicado'],
      preguntas: [
        {
          q: '¿Qué tipo de programador necesito si mi tienda usa WooCommerce y facturo con Sage?',
          a: 'Uno que conozca ambos lados y sepa construir el puente. Normalmente se combina un plugin pequeño en WordPress con un servicio que habla con Sage y controla errores. No hace falta sustituir ninguno: basta decidir qué programa manda en artículos, clientes, existencias y cobros.',
        },
        {
          q: '¿Merece la pena contratar desarrollo a medida siendo autónomo en una pedanía?',
          a: 'A veces sí y a veces no. Un electricista de San Francisco que pierde avisos puede resolverlo con un formulario bien hecho; una aplicación completa le sobraría. Preferimos decírtelo al principio y proponer la pieza pequeña, con opción de crecer si el trabajo lo pide.',
        },
        {
          q: 'Tenemos un informático para los ordenadores, ¿podéis trabajar junto a él?',
          a: 'Claro, y suele venir bien. Él conoce la red, las copias y los equipos; nosotros aportamos la parte de código. Acordamos quién toca cada servidor, compartimos la documentación y le dejamos instrucciones para reinicios o cambios de contraseña. Así nadie descubre sorpresas un lunes.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo:
          'Reformamos por dentro la tienda WooCommerce que ya tienes, sin mover tus fichas ni tus pedidos.',
        description:
          'Programador WordPress en Huércal-Overa para tiendas que ya venden: plugins propios, reserva de tallas, arreglos en WooCommerce y pruebas en una copia.',
        negocio: 'Zapatería de calle con WooCommerce',
        encargo:
          'Tengo WooCommerce desde hace años y vienen clientas de Zurgena o Arboleas a probarse un número que en la web salía disponible y ya no está. Quiero que puedan apartarlo antes.',
        solucion: [
          'Clonar la tienda en un entorno de pruebas, revisar qué plugins tocan existencias y desactivar allí los que se pisan entre sí.',
          'Escribir un plugin pequeño que añada «apártame mi talla» en cada par, descuente una unidad y avise a la dependienta por correo.',
          'Programar la caducidad de la reserva: si nadie pasa por la tienda, el número vuelve a venta sin que tú lo recuerdes.',
        ],
        desarrollo:
          'En una cabecera comarcal la compra empieza en el móvil y termina en el probador, así que el desarrollo WordPress a medida se centra en ese salto. No cambiaríamos de tema ni rehacemos el catálogo: el plugin vive en su propia carpeta, con su código documentado, y sobrevive a las actualizaciones de WooCommerce. Si más adelante vendes por encargo o abres otra tienda, se amplía esa pieza. Los accesos quedan a tu nombre desde el primer día.',
        noConviene:
          'Una tienda que solo vende en mostrador y usa la web como escaparate, con horario y teléfono, no necesita reservas ni WooCommerce; una página clara y Google Maps al día le bastan.',
        codigo: [
          "add_action('wc_ajax_par', 'apartar');",
          'function apartar() {',
          "  $par = absint($_POST['par']);",
          '  wc_update_product_stock($par, 1,',
          "    'decrease'); }",
        ],
        flujo: ['Ficha del par', 'Reserva', 'Aviso a tienda', 'Probador'],
        preguntas: [
          {
            q: '¿Puede un programador WordPress añadir reservas sin cambiarme el diseño de la tienda?',
            a: 'Sí. El botón se engancha a la ficha mediante los puntos que WooCommerce deja previstos, de modo que colores, menús y fotos siguen igual. Lo probaríamos con tu catálogo copiado y tú validarías el recorrido desde el móvil antes de publicarlo en la tienda abierta.',
          },
          {
            q: 'Mi hosting me avisa de que la versión de PHP está obsoleta, ¿lo revisáis también?',
            a: 'Entra en el mismo trabajo, porque el plugin nuevo necesita una base sana. Comprobamos qué extensiones fallarían con la versión reciente, sustituimos las abandonadas y dejamos la subida hecha por fases. Si alguna pieza obliga a decidir, te lo contamos antes de tocarla.',
          },
        ],
      },
      react: {
        subtitulo:
          'Pantallas rápidas para planificar cargas, turnos o pedidos dentro del programa que tu equipo ya usa.',
        description:
          'Desarrollo React en Huércal-Overa: tableros y paneles conectados a tu programa actual para planificar camiones, cargas y conductores sin un Excel común.',
        negocio: 'Transportista con flota propia',
        encargo:
          'Salen camiones hacia Murcia y hacia el Almanzora, y la planificación está en un Excel que abrimos tres a la vez. Cuando uno mueve una carga, los demás se enteran por teléfono.',
        solucion: [
          'Leer los viajes desde tu base de datos o desde el propio Excel compartido, para no obligar a nadie a teclear dos veces.',
          'Montar un tablero donde cada camión es una fila y las cargas se arrastran, con aviso si chocan horas o remolque.',
          'Dar al conductor una vista corta en el teléfono: recogida, muelle, contacto y botón de entregado que actualiza la pantalla de oficina.',
        ],
        desarrollo:
          'El trabajo de React aquí sería la interfaz, no el negocio entero. Tu programa de facturación seguiría mandando en clientes y tarifas; el tablero se colocaría encima y hablaría con él. Desarrollo a medida significa que las columnas son las tuyas: frigorífico, jaula de ganado, plataforma, vuelta en vacío. También que dos personas puedan mover viajes sin pisarse mientras otra mira desde el patio. El código queda en un repositorio de la empresa, listo para que otro programador lo siga.',
        noConviene:
          'Con dos camiones y un solo jefe de tráfico, una aplicación propia sería demasiado: una hoja compartida bien ordenada y un grupo de mensajes resuelven el reparto sin añadir otra pantalla que cuidar.',
        codigo: [
          'const [plan, setPlan] = useState([]);',
          'function soltar(carga, camion) {',
          '  if (chocan(carga, camion)) return;',
          '  setPlan(mover(plan, carga, camion));',
          '}',
        ],
        flujo: ['Viajes del día', 'Tablero', 'Móvil chófer', 'Entrega'],
        preguntas: [
          {
            q: '¿Se puede conectar una aplicación React con nuestro programa de transporte de siempre?',
            a: 'Normalmente sí, si ofrece base de datos, API o exportación programada. Miramos primero qué deja leer y qué deja escribir. Cuando solo permite consulta, el tablero guarda la planificación aparte y el programa antiguo continúa emitiendo albaranes y facturas como hasta ahora.',
          },
          {
            q: '¿Hablaríamos con el desarrollador o con un comercial que traslada los cambios?',
            a: 'Con la persona que programa. Al mover cargas aparecen detalles que se pierden por el camino: una espera en muelle, un chófer que duerme fuera, una granja con paso estrecho. Preferimos oírlos contigo, en tu oficina o por videollamada, y ajustar el tablero después.',
          },
        ],
      },
      nodejs: {
        subtitulo:
          'Procesos que pasan cada dato de un sistema a otro sin que nadie lo vuelva a escribir.',
        description:
          'Programador Node.js en Huércal-Overa: integraciones, API y tareas automáticas para que tu gestor, tu web y los portales manejen la misma información.',
        negocio: 'Inmobiliaria de cortijos y viviendas',
        encargo:
          'Un cortijo cerca de Úrcal lo damos de alta en el gestor, en la web, en Idealista y en un portal inglés. Cuando el dueño cambia condiciones, siempre queda un anuncio viejo.',
        solucion: [
          'Tomar el gestor de cartera como fuente buena y detectar cada noche, o al guardar, qué fichas han cambiado de verdad.',
          'Traducir esa ficha al formato que pide cada destino: XML para los portales, JSON para la web, textos en inglés aparte.',
          'Encolar los envíos, reintentar los fallidos y mandar un resumen con los inmuebles rechazados y el motivo que da el portal.',
        ],
        desarrollo:
          'Quien busca casa en el interior del Levante suele mirar desde fuera, a veces desde el Reino Unido, y compara el mismo anuncio en varias webs. Un servicio Node.js a medida mantiene esas copias iguales. Se instala en un servidor tuyo, registra cada envío y avisa si un portal cambia sus reglas. Además puede recoger los contactos que llegan por correo y abrirlos como oportunidad en el gestor, con la referencia de la finca y el idioma ya puestos.',
        noConviene:
          'Para pocas viviendas que cambian de tarde en tarde, el módulo de exportación del propio gestor basta. Un servicio aparte solo compensa cuando los destinos son varios y las fichas se mueven.',
        codigo: [
          "import cron from 'node-cron';",
          "cron.schedule('0 3 * * *', publicar);",
          'async function publicar() {',
          '  for (const f of await cambiadas())',
          "    await cola.add('portal', f.ref); }",
        ],
        flujo: ['Gestor', 'Cambios', 'Cola de envío', 'Portales'],
        preguntas: [
          {
            q: '¿Cómo integráis nuestro gestor si el fabricante no publica una API?',
            a: 'Buscamos otra puerta: fichero XML programado, acceso de lectura a la base de datos o exportación automática. Casi todos los gestores inmobiliarios ofrecen alguna. Si no existiera ninguna estable, te lo diríamos en la propuesta y no montaríamos algo que se rompa a la primera actualización.',
          },
          {
            q: '¿Qué ocurre si el portal inglés está caído cuando se envía una ficha?',
            a: 'El envío espera en cola y se repite con pausas crecientes. Mientras, los demás destinos reciben su versión con normalidad. Si pasado un margen sigue sin responder, te llega un aviso con las referencias pendientes, de modo que puedes llamar al portal sabiendo qué falta.',
          },
        ],
      },
      astro: {
        subtitulo:
          'Tu web pesada convertida en páginas estáticas que abren rápido y conservan sus direcciones de siempre.',
        description:
          'Desarrollo Astro en Huércal-Overa: migramos webs lentas a un sitio estático y ligero, con las mismas URLs, redirecciones revisadas y edición sencilla.',
        negocio: 'Autoescuela con alumnos de pedanías',
        encargo:
          'La web de la autoescuela tarda tanto que los chavales de La Molineta y San Francisco acaban preguntando horarios por Instagram. Tiene páginas que posicionan y no quiero perderlas.',
        solucion: [
          'Inventariar todas las direcciones actuales y anotar cuáles reciben visitas, para que ninguna página de permiso desaparezca en el traslado.',
          'Rehacer las plantillas en Astro, con fotos recomprimidas y sin carrusel, y pasar textos de carnés, CAP y cursos tal cual.',
          'Dejar horarios de prácticas y fechas de examen en un fichero fácil de editar, que publica la web al guardar.',
        ],
        desarrollo:
          'Un alumno de pedanía consulta la web entre clase y clase, con los datos justos en el móvil, y busca dos cosas: qué papeles lleva y cuándo puede empezar. El desarrollo con Astro le entrega HTML ya montado, sin esperar a que cargue un constructor visual. Respetaríamos las rutas de cada permiso y pondríamos redirecciones donde haga falta. Como referencia real en el municipio, la web de Metales del Sureste es nuestra y usa esta misma base.',
        noConviene:
          'Si lo que buscas es que cada alumno vea sus prácticas y pague la matrícula desde su cuenta, un sitio estático se queda corto: eso pide una aplicación con usuarios y base de datos.',
        codigo: [
          'export default defineConfig({',
          '  redirects: {',
          "    '/carnet-b.php': '/permiso-b/',",
          "    '/cap.php': '/cursos/cap/',",
          '  }, });',
        ],
        flujo: ['Web antigua', 'Mapa de URLs', 'Astro', 'Sitio ligero'],
        preguntas: [
          {
            q: '¿Perderemos posiciones en Google al pasar la web de WordPress a Astro?',
            a: 'El riesgo está en cambiar direcciones o textos sin control, por eso se conservan. Comparamos el mapa del sitio anterior con el nuevo, comprobamos títulos y redirecciones, y vigilamos Search Console después del cambio. Nadie puede garantizar posiciones, pero sí un traslado ordenado y reversible.',
          },
          {
            q: '¿Quién cambia las fechas de examen cuando no hay panel de WordPress?',
            a: 'Vosotros. Preparamos un archivo de texto o un editor sencillo donde la secretaria escribe la fecha y guarda; la página se regenera sola. Si un día preferís no tocar nada, nos mandáis el cambio y recibís contestación en menos de cuatro horas laborables.',
          },
        ],
      },
      nextjs: {
        subtitulo:
          'Páginas públicas que Google lee y, detrás del acceso, un área privada para cada cliente.',
        description:
          'Desarrollador Next.js en Huércal-Overa para asesorías y despachos: servicios que posicionan y área de clientes con documentos y permisos, todo unido.',
        negocio: 'Asesoría fiscal y laboral',
        encargo:
          'Los clientes nos mandan nóminas, tickets y modelos por WhatsApp, y luego piden otra vez lo mismo. Queremos que cada empresa entre en nuestra web y encuentre sus papeles.',
        solucion: [
          'Separar la parte abierta, con una página por servicio y colectivo, del área con contraseña, compartiendo diseño y dominio.',
          'Crear usuarios por empresa y por persona: el ganadero ve sus modelos, su encargado solo las nóminas que tú autorices.',
          'Permitir subida de facturas desde el móvil, con aviso al asesor que lleva esa cuenta y registro de quién abrió qué.',
        ],
        desarrollo:
          'A una asesoría de cabecera le llegan autónomos de Santa María de Nieva, comercios del centro y granjas de medio término. Con Next.js, los artículos sobre altas, módulos o ayudas se generan en el servidor para que un buscador los lea, y la carpeta de cada cliente se sirve solo tras comprobar su sesión. El desarrollo a medida incluye enlazar con tu programa contable si lo permite, para que el documento aparezca donde toca sin arrastrar archivos.',
        noConviene:
          '¿Tu programa de gestión ya trae un portal de clientes que funciona? Duplicarlo sería un esfuerzo inútil; mejor retocar la web que tienes y enlazar allí ese acceso.',
        codigo: [
          'export default async function Docs() {',
          '  const sesion = await auth();',
          "  if (!sesion) redirect('/entrar');",
          '  return ver(await docs(sesion.nif));',
          '}',
        ],
        flujo: ['Factura móvil', 'Acceso', 'Carpeta', 'Asesor'],
        preguntas: [
          {
            q: '¿Qué seguridad tiene un área de clientes programada a medida para nóminas y declaraciones?',
            a: 'La que se diseñe desde el principio: contraseñas cifradas, segundo factor, permisos por documento, copias y registro de accesos. El servidor estaría contratado a nombre de la asesoría, en la Unión Europea, y el tratamiento de datos se documenta con vosotros antes de subir un solo archivo.',
          },
          {
            q: '¿Se puede mantener nuestra web actual y añadirle solo el acceso de clientes?',
            a: 'También es una vía. El área privada puede vivir en un subdominio con Next.js mientras la web actual sigue donde está. Tiene sentido si vuestras páginas ya traen visitas; si están abandonadas, juntar ambas cosas evita cuidar dos sitios distintos. Lo decidiríamos viendo datos.',
          },
        ],
      },
      javascript: {
        subtitulo:
          'Una calculadora, un filtro o un formulario hecho con código propio dentro de tu web actual.',
        description:
          'Programador JavaScript en Huércal-Overa: calculadoras, filtros y formularios propios que se insertan en tu web sin cambiar de plataforma ni de diseño.',
        negocio: 'Tienda de piscinas y riego',
        encargo:
          'Me llaman desde cortijos de La Atalaya y Los Menas para saber cuántos litros tiene su piscina y qué producto les hace falta. Repito la misma cuenta cada mañana.',
        solucion: [
          'Dibujar con vosotros la cuenta real: forma, largo, ancho, fondo con pendiente y sistema de sal o cloro que usa la casa.',
          'Programar un cuadro que calcule mientras se escribe, con dibujo de la planta y textos que entienda quien no sabe de química.',
          'Enviar el resultado a la tienda con la pedanía, para que preparéis el pedido o avancéis el reparto de esa zona.',
        ],
        desarrollo:
          'Este encargo cabe en un solo archivo de JavaScript, sin biblioteca externa, que se carga únicamente en la página de la calculadora. Da igual que tu sitio sea WordPress, Wix o un HTML antiguo: se incrusta y hereda tus colores. El desarrollo a medida está en las reglas, porque el agua de pozo de un cortijo y la de red no piden lo mismo. Dejaríamos esos valores en una tabla que puedas cambiar tú.',
        noConviene:
          'Cuando el cálculo necesita guardar historiales, usuarios y visitas técnicas, ya no hablamos de una pieza suelta. Ahí convendría una aplicación con base de datos, no más guiones pegados a la página.',
        codigo: [
          'const fondo = (min + max) / 2;',
          'const m3 = largo * ancho * fondo;',
          'const litros = Math.round(m3 * 1000);',
          "salida.textContent = litros + ' L';",
          'aviso.hidden = !pozo.checked;',
        ],
        flujo: ['Medidas', 'Cálculo', 'Producto', 'Pedido'],
        preguntas: [
          {
            q: '¿Funciona una calculadora JavaScript dentro de una web hecha con Wix?',
            a: 'Sí, mientras el plan permita insertar código propio, cosa que comprobamos primero. La calculadora se aloja aparte y se muestra dentro de la página. Si algún día cambias de plataforma, te la llevas, porque el archivo es tuyo y no depende de la anterior.',
          },
          {
            q: '¿Puedo modificar yo las dosis si cambio de proveedor de productos?',
            a: 'La idea es esa. Separamos el cálculo de los datos y dejamos las dosis en una hoja o un archivo corto con instrucciones. Antes de dar por bueno un cambio, la propia herramienta comprueba que los valores sean números razonables y avisa si falta alguno.',
          },
        ],
      },
      python: {
        subtitulo:
          'Excel, PDF y partes sueltos convertidos en un informe que se prepara solo y puedes comprobar.',
        description:
          'Programador Python en Huércal-Overa: scripts que leen pesadas, partes de granja y hojas de Excel, cuadran los datos y preparan el informe semanal.',
        negocio: 'Explotación porcina con varias naves',
        encargo:
          'Cada encargado me pasa su hoja de bajas y pienso, el matadero manda un PDF con las pesadas y yo lo cruzo todo los domingos. Siempre descuadra algún lote.',
        solucion: [
          'Leer las hojas de cada nave tal como llegan, aunque cambien columnas de sitio, y anotar las celdas vacías o imposibles.',
          'Extraer del PDF del matadero fecha, lote, cabezas y kilos, y casarlos con las salidas que apuntó la granja.',
          'Generar un Excel con consumo, bajas y diferencias por lote, más una pestaña de dudas para que decidas tú.',
        ],
        desarrollo:
          'En ganadería el dato nace en una libreta manchada y acaba en tres sitios. Nuestro desarrollo Python a medida no intentaría cambiar cómo apunta cada encargado; adaptaría el programa a esas hojas y lo dejaría corriendo en un ordenador de la oficina o en un servidor propio. Cada cifra del informe guardaría de qué archivo salió, para discutirla con el matadero o con el veterinario. Si entra una nave nueva, se añade a una lista.',
        noConviene:
          'Con una sola nave y pocos movimientos, un Excel con fórmulas bien protegidas es suficiente. Programar tiene sentido cuando hay varias fuentes, formatos que no coinciden y alguien gastando tardes en cuadrarlos.',
        codigo: [
          'import pandas as pd',
          "granja = pd.read_excel('naves.xlsx')",
          "mata = pd.read_csv('pesadas.csv')",
          "dif = granja.merge(mata, on='lote')",
          "dif['falta'] = dif.salen - dif.pesan",
        ],
        flujo: ['Hojas de nave', 'PDF matadero', 'Cruce', 'Informe'],
        preguntas: [
          {
            q: '¿Puede automatizarse un PDF de matadero que viene escaneado?',
            a: 'Depende de la calidad. Si el texto está incrustado, la lectura es fiable; si es una foto torcida, hace falta reconocimiento óptico y habrá líneas dudosas. El programa las apartaría para revisión en lugar de inventarlas. Con tres o cuatro ejemplos vuestros sabríamos qué esperar.',
          },
          {
            q: '¿Necesitamos saber Python para usarlo en la oficina?',
            a: 'No hace falta. Quien lleva las cuentas deja los archivos en una carpeta y recibe el informe en otra, o pulsa un icono. El código queda comentado y guardado en una cuenta de la empresa, de forma que cualquier desarrollador pueda retocarlo sin depender de nosotros. El manual ocupa una página, con capturas.',
          },
        ],
      },
      genai: {
        subtitulo:
          'Un modelo de lenguaje dentro de tu papeleo, con fuentes a la vista y una persona decidiendo.',
        description:
          'IA generativa en Huércal-Overa: búsqueda en documentos, resúmenes y borradores integrados en tu despacho o empresa, con citas y revisión de una persona.',
        negocio: 'Despacho de abogados del partido judicial',
        encargo:
          'Entre demandas, escrituras y correos de clientes de media comarca, localizar una cláusula nos lleva media mañana. Nos gustaría preguntar a nuestro archivo y ver en qué página está la respuesta.',
        solucion: [
          'Indexar solo las carpetas que autorice el despacho, separadas por expediente, con los mismos permisos que ya tiene cada persona.',
          'Hacer que el modelo responda con fragmentos citados y enlace al documento, o diga que no lo encuentra si falta.',
          'Preparar borradores de resumen para el abogado responsable, marcados como tales y sin salida al cliente hasta que él los apruebe.',
        ],
        desarrollo:
          'Ser sede de juzgados llena los archivos de resoluciones, contratos de fincas y escritos repetidos. La integración de IA a medida no sustituiría tu criterio: pondría un buscador encima de lo que ya guardas, con un modelo que redacta y un filtro que impide contestar sin fuente. Elegiríamos proveedor revisando dónde se procesan los datos y con qué contrato, algo que en un bufete va antes que la comodidad. Plazos y firmas seguirían fuera del sistema.',
        noConviene:
          'Un archivo en papel o en escaneos sin texto pide primero digitalizar y ordenar. Poner un modelo encima de carpetas revueltas daría respuestas pobres y una falsa sensación de control.',
        codigo: [
          'citas = archivo.buscar(duda, n=6)',
          'if not citas:',
          "  return 'No consta en el archivo'",
          'borrador = redactar(duda, citas)',
          'return pendiente_revision(borrador)',
        ],
        flujo: ['Pregunta', 'Archivo propio', 'Borrador', 'Abogado'],
        preguntas: [
          {
            q: '¿Acabarán nuestros expedientes entrenando el modelo de otra empresa?',
            a: 'Se contrata una modalidad profesional cuyas condiciones excluyan ese uso, o se instala un modelo en un servidor vuestro si el expediente lo exige. Lo dejaríamos por escrito con el encargo de tratamiento, y los documentos especialmente sensibles podrían quedar fuera del índice.',
          },
          {
            q: '¿Un desarrollador puede asegurar que la IA no se equivoque de artículo?',
            a: 'No, y desconfía de quien lo prometa. Por eso cada respuesta lleva el fragmento original al lado y nadie la usa sin leerlo. También guardamos las consultas falladas para ajustar la búsqueda, y puedes desactivar la redacción y quedarte únicamente con el localizador.',
          },
        ],
      },
    },
  },

  'cuevas-del-almanzora': {
    zona: {
      subtitulo:
        'Cambios de código, conexiones y herramientas propias para negocios de costa, huerta y casco.',
      description:
        'Programador web en Cuevas del Almanzora: arreglos, integraciones y desarrollo a medida para comercios, alojamientos, empresas agrícolas y autónomos.',
      parrafos: [
        'En Cuevas del Almanzora conviven tres ritmos. El casco, con comercio, clínicas y despachos que atienden a la comarca; la vega y los campos, donde la campaña de hortaliza marca el horario; y el litoral de Villaricos, con viajeros que reservan en otra lengua. Cada uno acumula programas que no se hablan. Nuestro trabajo como programador web es entrar en lo que ya existe y dejarlo conectado, ordenado o ampliado.',
        'Pensamos en la empresa que tiene web, pero nadie sabe tocarla; en la tienda con TPV y catálogo online que discrepan; en el almacén que apunta entradas en papel y las pasa por la noche. También en autónomos de Guazamara, El Morro o Palomares que quieren una herramienta concreta y poco más. Vera queda a 6 kilómetros en línea recta, así que es sencillo sentarse con vosotros, mirar la pantalla y ver el problema en directo.',
      ],
      desarrollo: [
        'Desarrollar a medida no siempre significa empezar de cero. Muchas veces son cuarenta líneas que enlazan dos sistemas, un campo nuevo en un formulario o una consulta que sustituye un listado impreso. Por eso primero revisamos qué tienes contratado, qué licencias permiten conexión y qué sabe hacer tu programa sin que nadie lo haya activado. La propuesta llega por escrito, con alcance y límites, para que compares con calma.',
        'Cuando el encargo sí pide software propio, avanzamos por entregas que puedas usar: primero la pantalla que quita más trabajo, luego el resto. Los textos pueden ir en inglés si atiendes a residentes extranjeros, y la herramienta se prepara para teléfono porque en las pedanías nadie vuelve a la oficina a apuntar. Al acabar recibes código, manual breve y claves. El soporte posterior es voluntario y se puede dejar cuando quieras.',
      ],
      encargos: [
        {
          t: 'Cita en dos idiomas para clínica',
          d: 'Una clínica dental del casco con agenda cerrada querría que el residente inglés pida hora, indique molestia y reciba instrucciones en su lengua, sin abrir el historial a internet.',
        },
        {
          t: 'Cuaderno de campo sin papeles',
          d: 'Un productor de El Realengo anota riegos y tratamientos en libreta. Se plantearía una entrada por voz o móvil que ordene los datos según lo que le pide su técnico.',
        },
        {
          t: 'Ocupación de varias casas',
          d: 'Quien alquila viviendas en la playa podría ver entradas, salidas y limpiezas de distintos portales en un calendario propio, con permisos limitados para la persona que limpia.',
        },
        {
          t: 'Encargos de pescado por WhatsApp',
          d: 'Una pescadería con clientes de confianza recibe audios y mensajes sueltos. Una herramienta pequeña los reuniría por día de recogida, para preparar cajas sin releer todo el chat.',
        },
      ],
      codigo: [
        'const cal = await leerICal(casa.url);',
        'const sem = cal.filter(deEstaSemana);',
        'for (const r of sem) {',
        "  await tarea('limpieza', r.salida);",
        '}',
      ],
      flujo: ['Portales', 'Calendario', 'Limpiezas', 'Aviso al móvil'],
      preguntas: [
        {
          q: '¿Sois una agencia o un programador freelance que trabaja por su cuenta?',
          a: 'Somos un estudio pequeño de Vera. Eso se parece a un freelance en el trato, porque hablas con quien escribe el código, y a una empresa en lo demás: contrato, factura y documentación. Si el proyecto necesita un perfil que no tenemos, te lo avisamos antes.',
        },
        {
          q: '¿Podéis mejorar una web que montó otro desarrollador hace años?',
          a: 'Sí. Pedimos accesos, clonamos el sitio y leemos el código antes de opinar. A veces conviene continuar sobre esa base y otras sustituir una parte. En ambos casos explicamos el porqué con ejemplos de tu propia web, y tú eliges hasta dónde llegar.',
        },
        {
          q: '¿Qué debemos tener preparado antes de la primera reunión?',
          a: 'Con una lista de programas que usáis y un ejemplo del problema es suficiente: un Excel, una captura, un pedido mal pasado. Si hay accesos perdidos, dilo también. Podemos vernos en tu negocio, en nuestra oficina de Vera o por videollamada, según os venga mejor.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo:
          'Rescatamos webs WordPress con plugins abandonados, errores tras actualizar o reservas que ya no cuadran.',
        description:
          'Programador WordPress en Cuevas del Almanzora: arreglamos webs rotas, sustituimos plugins abandonados y programamos reservas sobre lo que ya tienes.',
        negocio: 'Centro de buceo en Villaricos',
        encargo:
          'El plugin con el que reservábamos bautismos dejó de actualizarse. Si toco algo se cae la web, y hay días que salen dos personas más de las que caben en la barca.',
        solucion: [
          'Levantar una réplica privada del sitio, localizar qué funciones dependen del plugin muerto y extraer las reservas futuras antes de nada.',
          'Sustituirlo por un módulo propio con salidas, plazas por embarcación, nivel exigido y documento que el buceador debe traer firmado.',
          'Añadir un botón de «mar malo» que anule la salida, escriba a los apuntados y ofrezca las fechas libres siguientes.',
        ],
        desarrollo:
          'Quien bucea en Villaricos reserva desde fuera y muchas veces en inglés, mira el viento la víspera y pregunta si la salida sigue en pie. Un WordPress bien programado puede contestar eso sin cambiar de plataforma. Aprovecharíamos las páginas y fotos que tenéis, quitaríamos los plugins sobrantes y escribiríamos el código de reservas en un repositorio que os pertenece. El desarrollo a medida también contemplaría el alquiler de equipo por tallas, que los calendarios genéricos no entienden.',
        noConviene:
          'Si las plazas se agotan por un portal de experiencias que ya gestiona cobros y cancelaciones, otro motor dentro de WordPress añadiría trabajo. Bastaría enlazar bien y limpiar la web.',
        codigo: [
          'function plazas_libres($salida) {',
          "  $max = get_field('plazas', $salida);",
          '  $van = contar_apuntados($salida);',
          '  return max(0, $max - $van);',
          '}',
        ],
        flujo: ['Reserva', 'Plazas de barca', 'Parte de mar', 'Aviso'],
        preguntas: [
          {
            q: 'La web muestra un error crítico desde la última actualización, ¿se puede recuperar?',
            a: 'En general sí, mientras exista acceso al hosting o una copia reciente. Se mira el registro de errores, se aísla la extensión culpable y se devuelve el sitio a un estado estable en privado. Después decidimos juntos si conviene arreglarla, cambiarla o prescindir de ella.',
          },
          {
            q: '¿El programador puede conservar las reservas que ya están cobradas?',
            a: 'Es lo primero que se protege. Exportamos pedidos, nombres y fechas desde la base de datos, los cargamos en el módulo nuevo y comparamos ambos listados contigo. Hasta que coincidan, la web antigua sigue atendiendo y nadie se queda sin inmersión por culpa del cambio.',
          },
        ],
      },
      react: {
        subtitulo:
          'Aplicaciones de uso diario para el móvil del equipo: partes, fotos, materiales y firma del cliente.',
        description:
          'Desarrollo React en Cuevas del Almanzora: aplicaciones internas para obra, taller o almacén, con partes en el móvil y datos unidos a tu facturación.',
        negocio: 'Reformas en casco y pedanías',
        encargo:
          'Tengo una cuadrilla en Guazamara, otra en El Rulador y yo de presupuesto en presupuesto. Los partes llegan en fotos de papel por WhatsApp y al facturar faltan horas y sacos.',
        solucion: [
          'Diseñar con tus oficiales una pantalla que se rellene de pie: obra, horas, material gastado, foto y una observación dictada.',
          'Guardar el parte en el teléfono cuando no haya cobertura y subirlo solo en cuanto el oficial vuelva a tener datos.',
          'Reunir los partes por obra en la oficina y pasarlos como líneas revisables a Holded o al programa que facture.',
        ],
        desarrollo:
          'En un término tan repartido, la furgoneta es la oficina. React encaja porque permite una aplicación instalable desde el navegador, sin pasar por tiendas de aplicaciones, con botones grandes y lectura a pleno sol. Haríamos primero el parte y luego, si convence, certificaciones y mediciones con croquis. El desarrollo a medida respeta tus capítulos de obra y tus nombres: lo que tu gente llama «regola» no aparecería como «canalización tipo B». El histórico de cada vivienda quedaría disponible para otra reforma.',
        noConviene:
          'Dos personas que hablan cada tarde en el bar no necesitan más que una plantilla compartida en el teléfono. La aplicación compensa con varias cuadrillas y partes que pasan por más manos.',
        codigo: [
          'function useParte(obra) {',
          '  const [p, poner] = useState(obra);',
          '  useEffect(subirPendientes, [p]);',
          '  return { p, poner, red: hayRed() };',
          '}',
        ],
        flujo: ['Obra', 'Parte móvil', 'Revisión', 'Factura'],
        preguntas: [
          {
            q: '¿Una app en React para partes de obra funciona sin cobertura en las pedanías?',
            a: 'Puede funcionar si se programa para ello. El parte y las fotos quedan guardados en el aparato y viajan al servidor cuando vuelve la conexión. El oficial ve un aviso de pendiente, y la oficina distingue lo recibido de lo que aún está en camino.',
          },
          {
            q: '¿Cómo pasan las horas al programa de facturación sin volver a teclearlas?',
            a: 'Mediante la API de tu programa, cuando existe, o con un fichero que importa sin retoques. Nada se factura automáticamente: las líneas aparecen en borrador para que revises la obra, corrijas un material o agrupes conceptos antes de enviar el documento al vecino.',
          },
        ],
      },
      nodejs: {
        subtitulo:
          'Pedidos, básculas y albaranes conectados entre sí, con registro de cada envío y aviso si falla.',
        description:
          'Desarrollador Node.js en Cuevas del Almanzora: conectamos pedidos, ERP, transporte y facturación mediante API y colas para no copiar datos a mano.',
        negocio: 'Almacén confeccionador de lechuga y brócoli',
        encargo:
          'Las cadenas cambian el pedido a media tarde por correo. Lo escribimos en el programa, lo cantamos a confección y llamamos al camión. Basta un despiste para cargar palés de más.',
        solucion: [
          'Recibir los cambios desde el buzón, un CSV o EDI, identificar cliente y pedido, y guardar versión anterior y nueva.',
          'Comparar ambas y publicar solo la diferencia en el ERP, en la pantalla de confección y en el mensaje al transporte.',
          'Exigir confirmación humana cuando el cambio afecta a palés ya cargados, y dejar constancia de quién lo aceptó y cuándo.',
        ],
        desarrollo:
          'Una campaña de hoja en el valle no espera: lo que se corta por la mañana en El Realengo puede salir a carretera con el pedido retocado dos veces. Un servicio Node.js a medida actuaría de mensajero entre sistemas que no se conocen. No sustituiría tu ERP ni la báscula; escucharía, traduciría y repartiría. El mantenimiento se pacta aparte y puedes rescindirlo, porque no hay permanencia y el servidor figura a nombre de la empresa.',
        noConviene:
          'Cuando todos tus clientes piden por un portal que ya vuelca en el ERP y los cambios son raros, otro intermediario complica. Mejor revisar antes la configuración de lo que tienes.',
        codigo: [
          "app.post('/pedido', recibir);",
          'async function recibir(req, res) {',
          '  const dif = comparar(req.body);',
          "  await cola.add('confeccion', dif);",
          '  res.sendStatus(202); }',
        ],
        flujo: ['Correo o EDI', 'Comparación', 'ERP', 'Muelle'],
        preguntas: [
          {
            q: '¿Integráis EDI con nuestro ERP o hace falta un operador externo?',
            a: 'Según la cadena. Muchas exigen pasar por un operador EDI y nosotros conectaríamos ese operador con tu programa, validando referencias y unidades. Cuando el cliente acepta correo o CSV, se procesa directamente. En los dos casos queda archivo de lo recibido por si hay discusión.',
          },
          {
            q: '¿Quién vigila el servicio una madrugada de carga?',
            a: 'El sistema se vigila solo y avisa a quien digas: por correo, SMS o mensaje. Si un pedido se atasca, la persona de turno ve el motivo y puede introducirlo a mano sin romper nada. Las guardias fuera de horario se acuerdan por escrito, no se dan por supuestas.',
          },
        ],
      },
      astro: {
        subtitulo:
          'Migraciones a sitio estático para webs con mucho texto, muchas fotos y varias lenguas.',
        description:
          'Desarrollo Astro en Cuevas del Almanzora: pasamos tu web pesada a páginas estáticas en varios idiomas, con fotos ligeras y las direcciones de siempre.',
        negocio: 'Guías de rutas por Sierra Almagrera',
        encargo:
          'Nuestra web tiene rutas mineras, historia del Jaroso y fotos enormes, en español e inglés. Tarda una eternidad y en la sierra, con poca cobertura, nadie consigue abrir el punto de encuentro.',
        solucion: [
          'Extraer los artículos de la base de datos a ficheros de texto ordenados por ruta e idioma, sin perder autoría ni fechas.',
          'Generar cada foto en varios tamaños y servir al móvil la pequeña, reservando la grande para quien la pida.',
          'Enlazar versiones española e inglesa entre sí y mantener las URL antiguas, con una tabla de redirecciones revisada a mano.',
        ],
        desarrollo:
          'El pasado minero de Cuevas da para contenidos largos: pozos, fundiciones, el barranco del Jaroso, Baria junto al mar. Ese tipo de web gana con Astro porque se lee, no se opera. Al publicarse como HTML estático, el visitante que ha dejado el coche en la pista recibe un mapa ligero y el teléfono del guía. A medida montaríamos fichas de ruta con dificultad, sombra, duración y calzado, y un formato fácil para añadir otra salida.',
        noConviene:
          'Vender plazas, cobrar y mover grupos a diario es otra cosa: lo estático cubre solo la mitad. Convendría combinarlo con un motor de reservas o elegir otra base desde el inicio.',
        codigo: [
          '---',
          'const { ruta } = Astro.props;',
          'const mapa = await getImage({',
          '  src: ruta.data.mapa, width: 640 });',
          '---',
        ],
        flujo: ['Textos y fotos', 'Astro', 'HTML por idioma', 'Móvil en ruta'],
        preguntas: [
          {
            q: '¿Podemos seguir escribiendo artículos nosotros después de migrar a Astro?',
            a: 'Sí. Se deja un editor ligero o archivos de texto con una plantilla: título, resumen, fotos y cuerpo. Al guardar, el sitio se vuelve a generar. Os enseñaríamos el proceso con dos artículos reales y quedaría una guía breve para quien entre en el equipo.',
          },
          {
            q: '¿Las páginas en inglés se duplican o Google las entiende como la misma ruta?',
            a: 'Cada versión lleva su propia dirección y una marca que indica a los buscadores que son equivalentes en otra lengua. Si el inglés actual es una traducción automática, convendría revisarlo antes, porque un texto mal vertido en una senda minera puede confundir sobre seguridad.',
          },
        ],
      },
      nextjs: {
        subtitulo:
          'Web visible en buscadores y portal con contraseña, dentro de un mismo desarrollo y dominio.',
        description:
          'Desarrollador Next.js en Cuevas del Almanzora: web pública bilingüe y portal privado para propietarios o clientes, con permisos y documentos al día.',
        negocio: 'Administrador de fincas de costa',
        encargo:
          'Llevo comunidades en Villaricos, Palomares y el pueblo. Muchos propietarios viven fuera, bastantes en Inglaterra, y me piden por correo actas, recibos y el estado de la avería.',
        solucion: [
          'Abrir páginas públicas por servicio, en español e inglés, que expliquen cómo trabajas con comunidades pequeñas y urbanizaciones de playa.',
          'Crear el portal: cada propietario entra, ve solo su finca, descarga actas y consulta recibos en su idioma.',
          'Añadir incidencias con foto y estado, visibles para el presidente, el fontanero asignado y el vecino que las abrió.',
        ],
        desarrollo:
          'Entre la costa y el casco hay comunidades que nunca se juntan enteras: unos duermen aquí todo el año y otros aparecen en agosto. Con Next.js se resuelven ambas caras en un proyecto: lo que quieres que encuentren en Google se genera en el servidor, y lo reservado exige sesión y permiso. El desarrollo a medida conectaría con tu programa de administración de fincas para leer cuotas y remesas, sin abrir a nadie tu base de datos completa.',
        noConviene:
          'Para dos o tres comunidades, una carpeta compartida por finca y un buen correo circular cumplen. Un portal con usuarios exige altas, bajas y soporte, y hay que querer mantenerlo.',
        codigo: [
          'export async function GET(req) {',
          '  const p = await propietario(req);',
          "  if (!p) return new Response('', {",
          '    status: 401 });',
          '  return Response.json(actas(p)); }',
        ],
        flujo: ['Propietario', 'Sesión', 'Su finca', 'Acta o recibo'],
        preguntas: [
          {
            q: '¿Cómo entraría un propietario inglés que no quiere recordar otra contraseña?',
            a: 'Con un enlace de entrada por correo, sin contraseña que recordar, y pantallas cortas en inglés. El despacho puede reenviarlo o anularlo. Para quien no quiera portal se mantiene el envío por carta o correo, y la ficha indica qué vía prefiere cada cual.',
          },
          {
            q: '¿Se integra con el programa de fincas que ya usamos en el despacho?',
            a: 'Depende de qué deje leer. Si ofrece API o exportación periódica, el portal mostraría cuotas y saldos actualizados; si no, empezaríamos por documentos e incidencias, que no necesitan esa conexión. Preferimos averiguarlo con el fabricante antes de escribir la propuesta, para no prometer de más.',
          },
        ],
      },
      javascript: {
        subtitulo:
          'Piezas de código pequeñas que resuelven una cuenta o una consulta dentro de la página existente.',
        description:
          'Programador JavaScript en Cuevas del Almanzora: calculadoras de pedido, mapas y formularios insertados en tu web actual, sin rehacerla ni migrarla.',
        negocio: 'Semillero de planta hortícola',
        encargo:
          'El agricultor me dice las hectáreas y el marco, y yo calculo bandejas con la calculadora del móvil. Quisiera que lo pudiera hacer en nuestra web y enviarme la reserva.',
        solucion: [
          'Recoger tus marcos habituales por cultivo, los alvéolos de cada bandeja y el margen de reposición que sueles añadir.',
          'Programar un formulario que pase tahúllas o hectáreas a plantas y bandejas enteras, enseñando la cuenta paso por paso.',
          'Mandar la solicitud al semillero con cultivo, fecha deseada y paraje, para que confirmes disponibilidad antes de comprometer siembra.',
        ],
        desarrollo:
          'De Guazamara a El Martinete se planta con marcos distintos y cada finca habla en su medida. Esta pieza de JavaScript traduciría esas costumbres a bandejas, dentro de la web que ya tenéis y sin instalar nada en ella salvo un archivo. El código funcionaría en teléfonos modestos, con números grandes, y recordaría la última consulta del agricultor en su propio aparato. A medida significa que el redondeo, la merma y los meses de siembra son los vuestros.',
        noConviene:
          'Reservar cámara, controlar lotes de semilla y planificar siembras entre varias personas excede a la calculadora. Eso es gestión de producción y pide un programa con base de datos.',
        codigo: [
          'const m2 = tahullas * 1118;',
          'const plantas = m2 * porMetro * merma;',
          'const band = plantas / alveolos;',
          'resultado.value = Math.ceil(band);',
          'enviar.disabled = !fecha.value;',
        ],
        flujo: ['Superficie', 'Plantas', 'Bandejas', 'Reserva'],
        preguntas: [
          {
            q: '¿La calculadora puede admitir tahúllas además de hectáreas y metros?',
            a: 'Sin problema: se elige la unidad y el programa convierte por dentro, mostrando siempre la equivalencia para evitar malentendidos. Si en vuestra zona redondeáis la tahúlla de otra manera, se pone vuestro valor y queda escrito junto al resultado que recibe el cliente. Lo comprobaríamos con dos parcelas que conozcáis bien.',
          },
          {
            q: '¿Qué pasa si piden plantas para una semana que tenemos completa?',
            a: 'El formulario no confirma nada por su cuenta. Llega como solicitud, con un aviso claro de que falta vuestra respuesta, y podéis bloquear semanas desde una lista. Si más tarde queréis que lea la ocupación real del invernadero, habría que enlazarlo con vuestro programa.',
          },
        ],
      },
      python: {
        subtitulo:
          'Tarifas, listados y cierres que ahora se repasan fila a fila, procesados con un programa propio.',
        description:
          'Programador Python en Cuevas del Almanzora: automatizamos tarifas de proveedor, Excel y listados para que tu TPV reciba datos limpios y revisados.',
        negocio: 'Ferretería y menaje del centro',
        encargo:
          'Recibo tarifas de muchos proveedores: unas en PDF, otras en Excel y alguna por foto. Actualizar el TPV me ocupa semanas y acabo vendiendo tornillería con el coste del año pasado.',
        solucion: [
          'Escribir un lector por proveedor que reconozca sus columnas, códigos y descuentos, y avise cuando cambien el diseño del catálogo.',
          'Casar cada referencia con tu artículo del TPV por código de barras y, en su defecto, por descripción con propuesta dudosa aparte.',
          'Producir el fichero de importación y un listado de subidas llamativas, margen negativo y artículos descatalogados para que lo repases.',
        ],
        desarrollo:
          'Una ferretería de pueblo atiende al albañil de La Portilla, al vecino que cambia un grifo y al alojamiento de la costa, con miles de referencias pequeñas. Python es la herramienta cómoda para ese trabajo: abre hojas torcidas, ordena y compara. El desarrollo a medida se haría proveedor por proveedor, empezando por los que más te hacen perder, y sin conectarse directamente al TPV hasta que confíes. Tú decides el margen por familia; el programa aplica y explica.',
        noConviene:
          'Si tu central de compras ya envía un fichero común que el TPV importa bien, programar otro lector sobra. Tendría sentido solo para los proveedores sueltos que quedan fuera.',
        codigo: [
          "for linea in leer_pdf('griferia.pdf'):",
          '  ean, coste = separar(linea)',
          '  if ean in tpv: poner(ean, coste)',
          '  else: dudas.append(linea)',
          "guardar('revisar.xlsx', dudas)",
        ],
        flujo: ['Tarifa PDF', 'Lector', 'Cruce con TPV', 'Revisión'],
        preguntas: [
          {
            q: '¿Podría el programa equivocarse y cambiar el coste de todo el almacén?',
            a: 'Está pensado para que no pueda hacerlo solo. Genera una propuesta, separa los cambios bruscos y espera tu visto bueno antes de producir el archivo que importas. Además conserva la tarifa anterior, de manera que volver atrás es cargar otra vez el fichero previo.',
          },
          {
            q: 'Cada proveedor me manda algo distinto, ¿por cuántos conviene empezar?',
            a: 'Por dos o tres, los que concentren más referencias o cambien con mayor frecuencia. Así se ve cuánto ayuda antes de ampliar. Los siguientes aprovechan la misma base y solo necesitan su lector. Nos bastarían sus últimos catálogos y una exportación de tus artículos.',
          },
        ],
      },
      genai: {
        subtitulo:
          'Respuestas, resúmenes y clasificaciones en borrador, hechas con tus normas y aprobadas por tu equipo.',
        description:
          'IA generativa en Cuevas del Almanzora: borradores de respuesta en varios idiomas y clasificación de mensajes dentro de tu correo, revisados por ti.',
        negocio: 'Alojamiento en casa cueva',
        encargo:
          'Nos preguntan lo mismo en inglés, francés y español: si hay humedad, dónde se aparca, si cabe una silla de ruedas. Contesto tarde y cada vez de una manera.',
        solucion: [
          'Escribir con vosotros una ficha de verdades de la casa: accesos, escalones, temperatura interior, mascotas, llegada nocturna y lo no permitido.',
          'Conectar el buzón de Booking y el correo para que el modelo proponga respuesta en la lengua del huésped usando esa ficha.',
          'Enviar solo tras vuestro visto bueno, y apartar quejas, temas médicos o dinero para contestarlos personalmente desde el principio.',
        ],
        desarrollo:
          'Dormir en una casa excavada despierta dudas que un hotel no tiene: techos bajos, luz, fresco en verano, el paso por la cuesta. La integración de IA a medida trabajaría sobre vuestras respuestas buenas, no sobre lo que el modelo crea saber de vivir bajo tierra. Se instalaría donde ya leéis los mensajes, sin otra pantalla. Si un dato falta en la ficha, el borrador lo pregunta en vez de rellenarlo, y esa laguna queda apuntada para completar.',
        noConviene:
          'Con pocas reservas al mes, una plantilla por idioma guardada en el teléfono resuelve lo mismo. Un modelo merece la pena cuando llegan muchos mensajes y se mezclan lenguas y temas.',
        codigo: [
          'Responde en el idioma del huésped.',
          'Usa solo la ficha de la casa.',
          'Si falta el dato, escribe: PREGUNTAR.',
          'No prometas horas ni descuentos.',
          'Firma como borrador para revisar.',
        ],
        flujo: ['Mensaje', 'Ficha de casa', 'Borrador', 'Tu visto bueno'],
        preguntas: [
          {
            q: '¿La IA contestaría sola a los huéspedes mientras dormimos?',
            a: 'No lo plantearíamos así. Podría enviar un acuse de recibo fijo, escrito por vosotros, y dejar el borrador preparado para la mañana. Las decisiones sobre llegadas tardías, cambios o molestias implican compromisos, y esos los toma quien conoce la casa y responde por ella.',
          },
          {
            q: '¿Qué tal escribe francés o alemán un modelo integrado por vuestra agencia?',
            a: 'Suele redactar con corrección en lenguas muy habladas, aunque puede suavizar una norma o escoger mal un término. Pediríamos a alguien que domine el idioma que valide las frases delicadas una vez, y esas quedarían fijadas como texto obligatorio en la ficha.',
          },
        ],
      },
    },
  },

  pulpi: {
    zona: {
      subtitulo:
        'Código para empresas que compran, venden y reparten a los dos lados del límite provincial.',
      description:
        'Programador web en Pulpí: desarrollo a medida, integración de sistemas y automatización para agricultura, turismo, comercio y servicios de frontera.',
      parrafos: [
        'Trabajar en Pulpí es tratar con Almería y con Murcia en la misma mañana: proveedor en Lorca, cliente en Águilas, visitante que viene por la Geoda y finca que exporta. Los programas rara vez están hechos para ese cruce. Un programador web ajusta la tienda a tus rutas, conecta el mostrador con el almacén o saca del correo los pedidos que hoy se transcriben. Partimos de lo que ya usas, aunque sea un Excel.',
        'Entre La Fuente, La Estación, El Convoy y el casco hay talleres, comercios y autónomos con necesidades pequeñas y precisas; alrededor, empresas agrícolas con oficina, cuadrillas y camiones. Unos piden un formulario que funcione, otros que tres sistemas dejen de contradecirse. Estamos en Vera, a 21 kilómetros en línea recta. Podemos ir a la finca o al mostrador, recibirte allí o vernos por videollamada si andas en ruta.',
      ],
      desarrollo: [
        'El desarrollo web a medida aquí suele ir de reglas: qué día sale la furgoneta, qué cliente compra con otra tarifa, cuántas plazas quedan en un grupo, qué finca riega con qué sector. Son reglas que tu gente sabe y el software de catálogo ignora. Las escribimos contigo en lenguaje llano, las convertimos en código con pruebas y las dejamos editables, para que un cambio de campaña no dependa de llamarnos.',
        'Antes de empezar verás una propuesta cerrada con lo incluido y lo que queda fuera. Se avanza en un entorno paralelo, con copia de tus datos, y el cambio se publica cuando lo has probado. Si atiendes a extranjeros, los textos van en inglés desde el diseño y no como añadido. Contratas a un estudio que programa y te contesta en menos de cuatro horas laborables, sin centralita ni intermediarios.',
      ],
      encargos: [
        {
          t: 'Avisos en inglés para visitantes',
          d: 'Un alojamiento cercano a la mina podría mandar, tras la reserva, indicaciones en inglés sobre horarios, llegada y visita con cita, según el día que elija cada huésped.',
        },
        {
          t: 'Partes de taller desde el campo',
          d: 'El mecánico que repara tractores en la parcela anotaría piezas y horas en el teléfono, con firma del agricultor, y la oficina recibiría el parte listo para facturar.',
        },
        {
          t: 'Fichajes de una plantilla dispersa',
          d: 'Una empresa con gente en oficina, almacén y fincas reuniría entradas de varios relojes y un móvil en un solo registro, con incidencias visibles para el encargado.',
        },
        {
          t: 'Cuadre de cajas entre tiendas',
          d: 'Un comercio con local en el casco y otro en la costa compararía cierres de TPV, cobros con tarjeta y efectivo en una hoja común cada noche.',
        },
      ],
      codigo: [
        'const marcas = [...reloj, ...movil];',
        'marcas.sort(porFecha);',
        'const dia = Object.groupBy(marcas,',
        '  function (m) { return m.persona; });',
        'avisar(sinSalida(dia));',
      ],
      flujo: ['Relojes', 'Móvil', 'Registro común', 'Incidencias'],
      preguntas: [
        {
          q: '¿Un programador web de Almería puede atender también mi local de Águilas?',
          a: 'Sí. La distancia es corta y casi todo el trabajo se hace en remoto, sobre una copia de tu sistema. Si conviene ver cómo funciona cada local, organizamos visitas. Lo importante es que ambos usen los mismos datos y que decidas cuál de ellos manda.',
        },
        {
          q: 'Nuestra empresa agrícola ya tiene un ERP, ¿qué aporta un desarrollo aparte?',
          a: 'Cubrir los bordes que el ERP no alcanza: un parte de campo, una conexión con la báscula, un informe que el cliente extranjero exige en su formato. Si la función existe dentro y está sin activar, lo sensato es pedirla al fabricante y así te lo diremos.',
        },
        {
          q: '¿Qué ocurre si dentro de un año queremos cambiar de desarrollador?',
          a: 'Te llevas todo. El repositorio, el dominio, el servidor y las claves están a nombre de la empresa desde el comienzo, con un documento que explica cómo arrancar y publicar. No hay permanencia que liquidar; quien continúe podrá leer el código y sus pruebas.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo:
          'Plugins y ajustes propios para tiendas que reparten en dos provincias con reglas distintas.',
        description:
          'Programador WordPress en Pulpí: plugins propios, reglas de envío por código postal y mejoras en WooCommerce para comercios que reparten hasta Murcia.',
        negocio: 'Tienda de muebles y colchones',
        encargo:
          'Vendo en Pulpí, Terreros, Águilas y Lorca, y cada sitio tiene su día de furgoneta. WooCommerce ofrece a todos el mismo plazo y luego toca llamar a disculparse.',
        solucion: [
          'Reunir en una tabla los códigos postales que cubres, con día de ruta, montaje posible y horario límite del pedido.',
          'Programar un método de envío que lea esa tabla y muestre solo fechas reales según dirección y volumen del mueble.',
          'Pintar en el panel una hoja de carga por ruta, ordenada por población, para quien sube los bultos al camión.',
        ],
        desarrollo:
          'Vivir pegado a la raya con Murcia obliga a pensar en rutas, no en provincias. WooCommerce agrupa por zonas grandes y ahí se queda corto: el mismo cliente puede estar más cerca de Águilas que del almacén. Un programador WordPress a medida añade esa lógica con un plugin independiente, probado en una copia de la tienda y sin tocar el núcleo. Las rutas las editarías tú, por ejemplo al abrir Terreros los sábados en verano.',
        noConviene:
          'Si entregas siempre con agencia y ella fija los plazos, bastan las zonas que WooCommerce trae de serie o el módulo del transportista. Un plugin propio sería código que mantener porque sí.',
        codigo: [
          '// 30880 Águilas, 04648 Terreros',
          'function dia_de_ruta($cp) {',
          "  $rutas = get_option('rutas_cp');",
          "  return $rutas[$cp] ?? 'consultar';",
          '}',
        ],
        flujo: ['Código postal', 'Ruta', 'Fecha válida', 'Hoja de carga'],
        preguntas: [
          {
            q: '¿Puede WooCommerce distinguir Lorca de una pedanía lejana con el mismo código?',
            a: 'Con el código postal solo, no. Se puede pedir también la localidad en un desplegable o permitir excepciones por cliente, y dejar esos casos pendientes de confirmación. El plugin marcaría el pedido en el panel para que alguien lo mire antes de prometer una entrega.',
          },
          {
            q: '¿Qué pasa con el plugin de rutas cuando WooCommerce saque otra versión grande?',
            a: 'Se construye con las funciones públicas previstas para extensiones, que cambian poco. Antes de cada actualización importante se prueba en la réplica y se corrige si hiciera falta. Ese cuidado puede contratarse o llevarlo tu informático, pues el plugin incluye instrucciones y pruebas.',
          },
        ],
      },
      react: {
        subtitulo:
          'Interfaces de trabajo que muestran parcela, semana y tarea de un vistazo, también en tableta.',
        description:
          'Desarrollo React en Pulpí: paneles para planificar parcelas, siembras y cortes, conectados a tus hojas o a tu programa agrícola y usables en el campo.',
        negocio: 'Productor hortícola con varias parcelas',
        encargo:
          'El plan de plantación es una pared llena de papelitos. Si se adelanta un corte de brócoli, hay que rehacer cinco semanas y avisar al semillero, al riego y a las cuadrillas.',
        solucion: [
          'Cargar parcelas, variedades y ciclos desde tus hojas actuales, con las fechas de trasplante y corte que manejáis de memoria.',
          'Dibujar un calendario por semanas donde alargar o mover un bloque recoloque lo siguiente y señale huecos o solapes.',
          'Separar vistas: el técnico edita, el encargado consulta en tableta y el semillero recibe un enlace con sus pedidos.',
        ],
        desarrollo:
          'El Campo de Pulpí se planifica por semanas de plantación, y esa rejilla es justo lo que React pinta bien: muchas celdas que cambian a la vez sin recargar. No tocaríamos tu contabilidad ni el cuaderno de explotación; leeríamos lo necesario y guardaríamos el plan aparte. Un panel a medida usa vuestros nombres de parcela y vuestros ciclos de invierno o primavera. Si una helada obliga a rehacerlo, se guarda la versión anterior para comparar campañas.',
        noConviene:
          'Con pocas parcelas y un cultivo por campaña, la pared de papelitos es honesta y rápida. Un panel compensa cuando varias personas deciden a la vez y el error llega al muelle.',
        codigo: [
          'const semanas = useMemo(function () {',
          '  return repartir(parcelas, ciclos);',
          '}, [parcelas, ciclos]);',
          'const cruces = solapes(semanas);',
          'return Rejilla({ semanas, cruces });',
        ],
        flujo: ['Hojas de plan', 'Calendario', 'Cambio', 'Cuadrillas'],
        preguntas: [
          {
            q: '¿Habría que abandonar el Excel del plan de plantación?',
            a: 'No de golpe. El panel puede importar tu hoja, trabajar en paralelo unas semanas y exportar el resultado con idéntico formato. Cuando el equipo se fíe, el Excel pasa a ser copia. Si al final no convence, sigues donde estabas y conservas lo que se haya programado.',
          },
          {
            q: '¿Un desarrollador de Vera entiende cómo funciona una finca de exportación?',
            a: 'Entiende de datos y pregunta por lo demás. Iríamos a la finca a ver cómo se decide un corte, quién avisa al almacén y qué ocurre cuando el comprador cambia la semana. El panel nace de esa visita, y lo prueban primero quienes plantan.',
          },
        ],
      },
      nodejs: {
        subtitulo:
          'Integraciones entre almacén, web y proveedores para que las existencias coincidan en todas partes.',
        description:
          'Programador Node.js en Pulpí: sincronizamos existencias, pedidos y proveedores entre tu programa y tu tienda, con API, webhooks y control de errores.',
        negocio: 'Recambios para maquinaria agrícola',
        encargo:
          'Un mecánico de Lorca compra en la web un latiguillo que acabo de vender en mostrador. Tengo tres sitios con existencias y ninguno coincide con la estantería.',
        solucion: [
          'Nombrar un solo dueño del dato: el programa del mostrador resta y los demás canales preguntan o reciben el cambio.',
          'Emitir un aviso por cada venta, entrada o devolución, y actualizar tienda web y portal de recambios sin esperar al cierre.',
          'Reservar la pieza mientras el comprador paga y soltarla si abandona, para que el mostrador vea la unidad comprometida.',
        ],
        desarrollo:
          'Una avería en plena recolección no admite «te lo confirmo mañana»: quien llama desde Lorca, Águilas o La Estación necesita saber si la pieza está. El desarrollo Node.js a medida uniría mostrador, web y tarifa del fabricante con referencias cruzadas, ya que el mismo filtro tiene códigos distintos según la marca del tractor. Cada movimiento dejaría rastro, y un repaso nocturno compararía cantidades para enseñarte lo que no cuadra antes de abrir.',
        noConviene:
          'Donde casi todo se despacha en mostrador y la web recibe consultas, no ventas, basta con mostrar «pregunta disponibilidad». Sincronizar en directo solo interesa cuando hay compra real por varios canales.',
        codigo: [
          "mostrador.on('venta', restar);",
          'async function restar({ ref, uds }) {',
          '  const queda = await bajar(ref, uds);',
          '  await tienda.put(ref, { queda });',
          '}',
        ],
        flujo: ['Venta mostrador', 'Evento', 'Existencias', 'Tienda web'],
        preguntas: [
          {
            q: '¿Sirve si el programa de mostrador es antiguo y está instalado en un PC?',
            a: 'A menudo sí. Un pequeño agente leería sus tablas desde ese mismo equipo y comunicaría los cambios hacia fuera, sin abrir el ordenador a internet. Antes comprobamos licencia, tipo de base de datos y qué pasa si el aparato se apaga un domingo. Con eso sabrías si compensa conectarlo o conviene cambiarlo.',
          },
          {
            q: '¿Cómo integráis catálogos de fabricantes con referencias que no coinciden?',
            a: 'Con una tabla de equivalencias que crece con el uso. El programa propone la pareja por medida, marca y código original, y tu mecánico confirma o corrige. Lo no confirmado nunca se vende en automático: aparece como consulta y alguien lo atiende. La tabla se puede exportar cuando quieras, porque es tuya.',
          },
        ],
      },
      astro: {
        subtitulo:
          'Menos peso, mismas direcciones y la carta legible para quien busca mesa desde la carretera.',
        description:
          'Desarrollo Astro en Pulpí: convertimos webs lentas de restaurantes, comercios y servicios en sitios estáticos que cargan bien con poca cobertura.',
        negocio: 'Restaurante en Pilar de Jaravia',
        encargo:
          'La gente sale de ver la Geoda, nos busca en el móvil y la carta es un PDF de muchos megas. Cuando por fin se abre, ya han arrancado hacia la playa.',
        solucion: [
          'Pasar la carta del PDF a texto real, por secciones, con alérgenos legibles y versión inglesa revisada por una persona.',
          'Reconstruir las páginas en Astro manteniendo la dirección que enlazan guías y reseñas, y redirigir el PDF antiguo a la nueva.',
          'Poner arriba lo que se pregunta en carretera: si hay cocina abierta, cómo llegar, teléfono y mesas grandes para grupos.',
        ],
        desarrollo:
          'Las visitas a la Geoda van por turnos, así que el hambre también llega por turnos. Una página estática en Astro pesa poco y se pinta antes de que el visitante cambie de idea. El desarrollo a medida incluiría un archivo de carta que cualquiera del comedor pueda editar, horario según temporada y datos estructurados de restaurante para buscadores. Sin constructor, sin carrusel y sin vídeo de fondo. La dirección que ya imprimiste en las tarjetas seguiría sirviendo.',
        noConviene:
          'Un comedor que vive de reservas con señal, turnos y lista de espera no lo resuelve con Astro a solas. Habría que sumarle un sistema de reservas o plantear otra arquitectura.',
        codigo: [
          '---',
          "import carta from '../carta.json';",
          'const hoy = carta.filter(seSirveHoy);',
          'const lang = Astro.currentLocale;',
          '---',
        ],
        flujo: ['Carta en PDF', 'Texto real', 'Astro', 'Mesa'],
        preguntas: [
          {
            q: '¿Pasar la carta a HTML nos complica cambiar un plato cada semana?',
            a: 'Al contrario que con el PDF, no tienes que maquetar. Se abre una hoja con nombre, descripción y alérgenos, se corrige la línea y la web se publica de nuevo. Si un plato se acaba en mitad del servicio, basta marcarlo como agotado.',
          },
          {
            q: '¿Google notará que hemos cambiado de WordPress a un sitio estático?',
            a: 'Notará un código más limpio y, probablemente, tiempos de carga distintos; la dirección y el contenido seguirán. Revisaríamos el informe de páginas antes y después, y mantendríamos la ficha de Google enlazando al mismo sitio. Lo que no podemos prometerte son posiciones concretas.',
          },
        ],
      },
      nextjs: {
        subtitulo:
          'Páginas que encuentran en el buscador y zona con usuario para coordinar grupos, plazas o documentos.',
        description:
          'Desarrollo Next.js en Pulpí: web pública y zona privada para grupos, agencias o centros escolares, con plazas, listados y documentos en un proyecto.',
        negocio: 'Excursiones geológicas para colegios',
        encargo:
          'Combinamos rutas por la costa con la visita a la mina. Los profesores reservan por teléfono y después llegan listas, alergias y autorizaciones en quince correos. El día antes es un caos.',
        solucion: [
          'Publicar cada itinerario con edades, contenidos de aula, accesibilidad y lo que debe reservarse aparte por cita previa.',
          'Dar al profesor una cuenta donde elegir fecha, subir el listado de alumnos y ver qué autorización le falta.',
          'Ofrecer a los guías una hoja del grupo con teléfonos, alergias y puntos de encuentro, disponible solo los días necesarios.',
        ],
        desarrollo:
          'La Geoda puede interesar a centros de Almería y de Murcia, y el curso escolar llena justo los meses sin playa. Con Next.js, cada ruta tendría su página rápida y bien descrita, mientras los datos de menores quedarían detrás de un acceso con permisos estrictos y borrado programado. El desarrollo a medida no sustituiría la reserva oficial de la mina: guardaría la hora concedida y construiría el resto de la jornada alrededor, desde el autobús hasta la comida.',
        noConviene:
          'Recibir un puñado de grupos al año no justifica cuentas de usuario, que piden mantenimiento y responsabilidad sobre datos. Un formulario bien planteado y una hoja compartida con cada centro bastan.',
        codigo: [
          "'use server';",
          'export async function subir(lista) {',
          '  const g = await grupoDe(sesion());',
          '  const faltan = sinPermiso(lista);',
          '  return guardar(g, lista, faltan); }',
        ],
        flujo: ['Itinerario', 'Cuenta docente', 'Listado', 'Hoja de guía'],
        preguntas: [
          {
            q: '¿Cómo tratáis las alergias y los nombres de menores en un desarrollo así?',
            a: 'Con los datos mínimos, acceso limitado al guía asignado y eliminación automática tras la salida. El centro sube su listado y puede corregirlo. Antes de programar se define con vuestro asesor de protección de datos qué se guarda, durante cuánto y quién responde.',
          },
          {
            q: '¿Se puede vender también a familias desde la misma web?',
            a: 'Sí, la parte abierta admite salidas para particulares con pago mediante Stripe y plazas limitadas. Convendría separar los calendarios: un grupo escolar bloquea al guía entero y una familia ocupa sitios sueltos. Esa regla se programa una vez y evita cruces. Los textos para familias y para centros también irían separados.',
          },
        ],
      },
      javascript: {
        subtitulo:
          'Configuradores y formularios que piden los datos correctos antes de que suene el teléfono.',
        description:
          'Programador JavaScript en Pulpí: configuradores, calculadoras y formularios que se añaden a tu web actual y filtran cada solicitud antes de la llamada.',
        negocio: 'Cerramientos de aluminio en La Fuente',
        encargo:
          'Me piden presupuesto con una foto borrosa de una ventana. Luego resulta que era corredera, que está en un tercero sin ascensor en Águilas y que medía otra cosa.',
        solucion: [
          'Ordenar las preguntas como las harías en persona: tipo de hueco, medidas, apertura, color, persiana y dónde se monta.',
          'Ocultar opciones incompatibles según lo elegido, con un dibujo que cambia para confirmar que hablamos de idéntica ventana.',
          'Entregarte un resumen limpio con fotos, planta, población y distancia, listo para pegar en tu programa de presupuestos.',
        ],
        desarrollo:
          'Un taller de La Fuente atiende pisos de playa en Terreros, naves del campo y reformas al otro lado del límite provincial. El configurador en JavaScript iría en tu página actual, como un bloque más, y no enseñaría tarifas si no quieres. Lo valioso está en las dependencias: una abatible no admite ciertas medidas, la primera línea de mar pide otro acabado. Ese conocimiento lo pones tú y nosotros lo convertimos en reglas revisables.',
        noConviene:
          'Cuando cada trabajo es singular y siempre acudes a medir, un configurador puede espantar. Mejor un formulario corto con foto obligatoria, población y franja para llamar; lo demás se habla.',
        codigo: [
          'tipo.onchange = function () {',
          '  const f = reglas[tipo.value];',
          '  ancho.max = f.anchoMax;',
          '  color.hidden = !f.admiteColor;',
          '};',
        ],
        flujo: ['Tipo de hueco', 'Reglas', 'Dibujo', 'Solicitud'],
        preguntas: [
          {
            q: '¿El configurador puede enviar los datos a mi programa de presupuestos?',
            a: 'Si tu programa importa ficheros o tiene API, se prepara la salida con sus campos. Si no, el resumen llega por correo en un formato fácil de copiar. Empezar por lo sencillo permite comprobar si los clientes completan el recorrido antes de integrar más. El formato lo fijaríamos mirando dos presupuestos tuyos recientes.',
          },
          {
            q: '¿Cómo evitáis que alguien introduzca medidas imposibles?',
            a: 'Cada campo tiene límites según el sistema elegido y explica con un dibujo dónde poner el metro. Si el número es raro, se permite continuar, pero la solicitud llega marcada. Nadie pierde un encargo por un centímetro y tú sabes qué conviene remedir. Esos límites los cambias tú desde una lista corta.',
          },
        ],
      },
      python: {
        subtitulo:
          'Lecturas, registros y hojas dispersas reunidas en un informe que se explica y se comprueba.',
        description:
          'Programador Python en Pulpí: unimos registros de riego, hojas de Excel y lecturas de sondas en informes por finca, con avisos cuando un dato no encaja.',
        negocio: 'Servicio técnico de fertirrigación',
        encargo:
          'Llevo el riego de varias fincas y cada programador exporta a su manera. Los lunes abro archivos, corrijo fechas y hago una gráfica por cliente antes de salir al campo.',
        solucion: [
          'Unificar los archivos de cada equipo en una tabla común: sector, hora, caudal, pH y conductividad, con unidades iguales.',
          'Señalar lecturas imposibles, huecos y riegos que no arrancaron, distinguiendo el fallo de sonda del problema de la parcela.',
          'Montar un PDF por finca con gráficas y comentarios editables, más el clima de AEMET de la semana para interpretarlas.',
        ],
        desarrollo:
          'En un campo seco como este, el agua se mide con lupa y el agricultor quiere entender por qué un sector gastó más. Un programa Python a medida haría la parte ingrata: abrir, limpiar, comparar y dibujar. La interpretación seguiría siendo tuya, con un hueco para escribirla antes de mandar el informe. Se ejecutaría en tu ordenador o en un servidor a tu nombre, y admitiría otra marca de controlador añadiendo su lector.',
        noConviene:
          'Con todos tus clientes en el mismo fabricante y una plataforma que ya saca informes decentes, no merece programar otro. Lo útil sería automatizar solo la descarga y el envío.',
        codigo: [
          "riego = limpiar(cargar('exportados/'))",
          'raro = ~riego.ph.between(4, 9)',
          "riego[raro].to_excel('revisar.xlsx')",
          "m3 = riego.groupby('finca').m3.sum()",
          "grafica(m3).savefig('lunes.pdf')",
        ],
        flujo: ['CSV de riego', 'Limpieza', 'Gráficas', 'PDF por finca'],
        preguntas: [
          {
            q: '¿Puede un programa juntar controladores de riego de marcas distintas?',
            a: 'Sí, siempre que cada uno permita sacar sus datos por archivo, correo o API. Se escribe un traductor por marca hacia una tabla común. Los equipos que solo muestran valores en pantalla quedarían fuera o con entrada manual, y así constaría en el informe. Nos haría falta un archivo de muestra por fabricante.',
          },
          {
            q: '¿Qué hace el script cuando una sonda falla varios días?',
            a: 'Lo dice. No rellena huecos con promedios ni dibuja una línea inventada: marca el tramo, te avisa y excluye esos valores del resumen. Puedes añadir una nota para el agricultor explicando la causa, por ejemplo una batería agotada o un cable mordido. La nota viaja con el documento y queda archivada.',
          },
        ],
      },
      genai: {
        subtitulo:
          'Lectura asistida de correos y documentos, con datos propuestos por el modelo y confirmados por personas.',
        description:
          'IA generativa en Pulpí: lectura de pedidos y correos en varios idiomas, extracción de datos y borradores integrados en tu programa, con revisión humana.',
        negocio: 'Agencia de transporte frigorífico',
        encargo:
          'Nos entran instrucciones de carga en inglés, alemán o francés, cada cliente con su estilo. Pasamos a mano referencias, temperaturas y plataformas, y un número bailado cuesta un viaje.',
        solucion: [
          'Leer los correos de un buzón concreto y pedir al modelo que rellene una plantilla fija, sin interpretar lo ausente.',
          'Comprobar con código lo comprobable: matrícula, código postal, rango de temperatura, fecha posible y cliente existente en tu programa.',
          'Mostrar correo y datos lado a lado; tráfico confirma o corrige, y solo entonces se crea la orden.',
        ],
        desarrollo:
          'La verdura del Campo de Pulpí sale hacia plataformas europeas y la conversación comercial llega en lenguas mezcladas, con adjuntos y respuestas encadenadas. Una integración de IA a medida serviría para transcribir eso a campos, nunca para decidir. El modelo propone, las reglas programadas filtran y el responsable firma. Guardaríamos el texto original junto a la orden, con la frase de donde salió cada dato, para resolver discusiones con el cargador o el destino.',
        noConviene:
          'Si tus clientes ya envían pedidos estructurados por EDI o plataforma, un modelo de lenguaje añade incertidumbre donde no la había. Conéctalo por integración clásica y deja la IA aparte.',
        codigo: [
          'datos = modelo.extraer(correo, CAMPOS)',
          "ok = datos['temp'] in range(-25, 16)",
          "ok = ok and existe(datos['cliente'])",
          "estado = 'revisar' if ok else 'parar'",
          'bandeja.poner(correo, datos, estado)',
        ],
        flujo: ['Correo', 'Campos', 'Comprobación', 'Orden firmada'],
        preguntas: [
          {
            q: '¿Qué errores comete la IA al leer órdenes de carga?',
            a: 'Puede confundir fecha de recogida con entrega, tomar una referencia antigua del hilo o leer mal una tabla pegada como imagen. Por eso hay comprobaciones fijas y confirmación de tráfico. Con correos reales vuestros mediríamos antes dónde falla y si compensa seguir. Esa prueba se hace con nombres tapados.',
          },
          {
            q: '¿Se integra con nuestro programa de tráfico o trabaja fuera?',
            a: 'Lo razonable es que termine dentro, creando la orden en estado pendiente por API o importación. Si el programa no lo permite, la bandeja exporta un archivo. En la fase de prueba conviene que vaya aparte, para que el trabajo diario siga igual. Cuando tráfico dé por buena la lectura, se engancha.',
          },
        ],
      },
    },
  },

  'san-juan-de-los-terreros': {
    zona: {
      subtitulo:
        'Programación para negocios que trabajan por temporadas y no pueden parar en pleno verano.',
      description:
        'Programador web en San Juan de los Terreros: cambios en tu web, integraciones y desarrollo a medida para alquiler, hostelería, actividades y servicios.',
      parrafos: [
        'En Terreros casi todo el mundo tiene ya algo montado: una web hecha deprisa antes de un verano, un calendario en el móvil, reservas en portales y un grupo de WhatsApp por bloque. Funciona hasta que julio lo desborda. Entonces hace falta un programador web que mire qué se repite, qué se pierde y qué puede enlazarse. No proponemos tirar lo anterior; lo reparamos, lo conectamos o le añadimos la pieza que falta.',
        'El pueblo pertenece a Pulpí y mira tanto a Águilas como al resto del Levante. Por eso muchos clientes llaman con prefijo de Murcia o Madrid, y el software debe contemplar dueños ausentes, llaves compartidas y llegadas un viernes por la noche. Quien vive aquí en enero también cuenta: comercio, mantenimiento y obra siguen abiertos. Nosotros estamos en Vera, a 22 kilómetros en línea recta, y nos reunimos allí, en tu local o por videollamada.',
      ],
      desarrollo: [
        'El calendario decide cómo se desarrolla. Lo que toca reservas o cobros se programa y se prueba en los meses tranquilos, sobre una copia, y se publica con margen antes de la temporada. En pleno agosto solo se arreglan averías. Si un encargo no cabe en ese hueco, preferimos dividirlo y entregar primero la parte que más alivia, en vez de correr y dejarte una sorpresa un sábado de entradas.',
        'Un desarrollo a medida en la costa debe durar varias campañas sin nosotros. Las fechas de apertura, los cupos y los textos quedan editables desde una pantalla corta; el código, comentado y en tu cuenta. La propuesta se firma cerrada, con lo que entra y lo que no. Y como contratas a quien programa, cualquier duda sobre un cambio se resuelve hablando con la persona que lo hizo.',
      ],
      encargos: [
        {
          t: 'Audioguía ligera del castillo',
          d: 'Una empresa de visitas querría que el código QR de un cartel abra la parada correspondiente, con texto y audio por idioma, sin instalar ninguna aplicación en el teléfono.',
        },
        {
          t: 'Liquidación mensual a propietarios',
          d: 'Quien gestiona pisos de otros reuniría noches, gastos y reparaciones en un documento por vivienda, preparado a fin de mes y revisado siempre por el gestor antes de enviarlo.',
        },
        {
          t: 'Turnos del personal de verano',
          d: 'Una heladería con contratos de temporada podría publicar cuadrantes, recibir cambios pedidos por el equipo y conservar el registro de horas que le reclama cada mes su gestoría.',
        },
        {
          t: 'Averías comunes con código QR',
          d: 'Una urbanización con piscina y ascensor recibiría los avisos con foto y portal, repartidos según el oficio y visibles tanto para el administrador como para el presidente.',
        },
      ],
      codigo: [
        'const noches = reservas.map(contar);',
        'const bruto = suma(noches.map(valor));',
        'const neto = bruto - suma(gastos);',
        'await crearPdf(piso, { bruto, neto });',
        'revisar.push(piso);',
      ],
      flujo: ['Reservas', 'Gastos', 'Liquidación', 'Propietario'],
      preguntas: [
        {
          q: '¿Podemos encargar un cambio a mitad de agosto?',
          a: 'Podemos atender averías y ajustes pequeños que no comprometan las reservas. Lo demás se prepara aparte y se publica cuando baje el ritmo. Contestamos en menos de cuatro horas laborables y, si el arreglo tiene riesgo, te explicamos las opciones antes de tocar producción.',
        },
        {
          q: 'Vivo en Madrid y mi negocio está en Terreros, ¿cómo trabajaríamos?',
          a: 'Por videollamada y con una dirección de pruebas donde ves los avances desde casa. Si hay que comprobar algo en el local, lo coordinamos con quien esté allí. La propuesta, los accesos y las decisiones quedan por escrito, así no dependes de estar presente.',
        },
        {
          q: '¿Qué le interesa a un negocio pequeño, un freelance suelto o un estudio de desarrollo?',
          a: 'Depende de quién responda cuando falle. Un buen freelance resuelve muy bien encargos acotados. Un estudio aporta continuidad y documentación, aunque sea pequeño como el nuestro. Pide en ambos casos que el código y las cuentas estén a tu nombre; eso vale más que el tamaño.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo:
          'Fichas, estados y formularios de tu WordPress programados para que la web diga siempre la verdad.',
        description:
          'Programador WordPress en San Juan de los Terreros: fichas de vivienda, plugins propios y arreglos en webs inmobiliarias o de temporada ya publicadas.',
        negocio: 'Inmobiliaria de segundas residencias',
        encargo:
          'En julio nos llaman por áticos vendidos en marzo, porque la ficha sigue publicada. Cada comercial apunta las bajas en su hoja y nadie entra luego en WordPress a quitarlas.',
        solucion: [
          'Definir estados claros para cada vivienda, libre, apalabrada, vendida o solo alquiler de verano, y guardarlos como dato propio de WordPress.',
          'Leer la hoja compartida del equipo, cambiar el estado cada hora y ocultar lo cerrado sin borrar su dirección.',
          'Ofrecer en la ficha vendida otras parecidas, para que quien llega desde Google no encuentre una página rota.',
        ],
        desarrollo:
          'Quien busca piso aquí suele hacerlo lejos del mar, en Murcia, Madrid o Castilla, y decide qué visitar un fin de semana. Una ficha equivocada le hace perder el viaje. Programaríamos en WordPress un plugin con los campos que importan en Terreros: distancia a la arena, garaje, comunidad con piscina, vivienda con o sin licencia turística. El desarrollo a medida respeta tu tema actual y deja un registro de quién cambió qué ficha.',
        noConviene:
          'Si ya trabajas con un CRM inmobiliario que publica la web por ti, un plugin paralelo duplicaría la cartera. Lo prudente sería corregir esa conexión y dejar un solo sitio de edición.',
        codigo: [
          "add_action('bajas_hora', 'marcar');",
          'function marcar() {',
          '  foreach (leer_hoja() as $f)',
          "    update_post_meta($f['id'],",
          "      'estado', $f['estado']); }",
        ],
        flujo: ['Hoja de bajas', 'WordPress', 'Estado', 'Ficha al día'],
        preguntas: [
          {
            q: '¿No es peor para Google ocultar las viviendas vendidas?',
            a: 'Depende de cómo se haga. Borrar de golpe deja enlaces muertos; mantener todo confunde al comprador. Proponemos conservar la dirección, indicar que ya no está disponible y enlazar alternativas durante un tiempo. Pasado ese periodo, la página se redirige a su zona o tipo. Todo queda anotado para poder deshacerlo.',
          },
          {
            q: '¿Puede el programador añadir visitas por videollamada a nuestro WordPress?',
            a: 'Sí, con un formulario que proponga huecos según el calendario del comercial y genere el enlace. Resulta útil si el comprador vive a horas de coche. Conviene pedir antes dos datos, fecha del viaje y tipo de vivienda, para que la charla no sea en vano.',
          },
        ],
      },
      react: {
        subtitulo:
          'Pantallas pensadas para usarse de pie, con prisa y en el teléfono de cada persona.',
        description:
          'Desarrollo React en San Juan de los Terreros: tableros móviles para limpiezas, entradas y salidas, unidos al calendario que ya usas y fáciles de manejar.',
        negocio: 'Limpieza y lavandería de apartamentos',
        encargo:
          'Los sábados de agosto salen y entran familias en todos los bloques. Mando el orden por audios, me cambian una salida y alguien aparece con las sábanas donde no toca.',
        solucion: [
          'Traer las salidas y entradas del calendario de cada propietario y convertirlas en tareas con hora, juego de ropa y llave.',
          'Enseñar a cada equipo su lista del día, ordenada por bloque, con estados de un toque y foto final.',
          'Reordenar desde la oficina cuando alguien se retrasa, avisando solo a quien le afecta y sin volver a mandar todo.',
        ],
        desarrollo:
          'En temporada, Terreros cambia de inquilinos casi a la vez y la ropa manda: sin toallas secas no hay entrada. React permite que la lista se actualice en todos los teléfonos sin recargar, incluso con la cobertura floja de un portal. La aplicación a medida sabría cosas que un gestor de tareas común ignora, como quién tiene la llave, qué piso lleva cuna o dónde hay que revisar el aire. En invierno serviría para repasos mensuales.',
        noConviene:
          'Limpiar para un solo propietario con pocas viviendas se lleva bien con la agenda compartida del teléfono. Una aplicación propia se justifica con varios equipos, llaves cruzadas y cambios de última hora.',
        codigo: [
          'function Turno({ tareas, marcar }) {',
          '  const hoy = tareas.filter(esMia);',
          '  hoy.sort(porBloque);',
          '  return Lista({ hoy, marcar });',
          '}',
        ],
        flujo: ['Salida', 'Limpieza', 'Foto final', 'Entrada'],
        preguntas: [
          {
            q: '¿Las personas que limpian tendrían que descargar una app de la tienda?',
            a: 'No. Se abre con un enlace y puede quedarse como icono en la pantalla de inicio. Cada persona entra con un código, ve sus pisos y nada más. Al terminar la campaña se da de baja el acceso, sin perseguir teléfonos ni contraseñas.',
          },
          {
            q: '¿Cómo conecta el tablero con Booking o con el calendario de un dueño?',
            a: 'Leyendo el calendario exportable que ofrecen esos portales o el que lleve el propietario en Google. Con eso se sabe cuándo queda vacío un piso, no quién lo ocupa. Para datos como la hora exacta de llegada, el dueño los añadiría en un formulario.',
          },
        ],
      },
      nodejs: {
        subtitulo:
          'Reservas, fichas de viajero y llaves circulando entre sistemas sin copiar nombres a mano.',
        description:
          'Programador Node.js en San Juan de los Terreros: conectamos reservas, registro de viajeros y calendarios para que cada dato se escriba una sola vez.',
        negocio: 'Apartamentos anunciados en varios portales',
        encargo:
          'La reserva entra por Booking o por teléfono, luego pido los DNI por WhatsApp y los copio en el registro de viajeros. En agosto voy con retraso y con miedo a equivocarme.',
        solucion: [
          'Juntar las reservas de portales y teléfono en una sola lista, sin fechas cruzadas y con un identificador propio.',
          'Enviar al huésped un formulario para que rellene los datos de su grupo antes de llegar, desde el móvil.',
          'Preparar la comunicación al registro oficial, validar los campos y dejarla en espera hasta que tú la confirmes.',
        ],
        desarrollo:
          'Quien lleva apartamentos en la costa copia el mismo nombre cuatro veces: portal, contrato, registro y mensaje de bienvenida. El trabajo de Node.js sería pasar ese nombre de un sitio a otro con sus comprobaciones. Cada conexión se programa aparte, de forma que si un portal cambia, las demás siguen. El desarrollo a medida contemplaría tus casos: familias que llegan en dos coches, estancias de un mes, dueños que reservan para sus primos.',
        noConviene:
          'Tu gestor de alquiler quizá ya envía los partes y sincroniza calendarios; entonces no programes lo mismo. Un servicio propio interesa cuando usas herramientas sueltas o tienes reservas por teléfono.',
        codigo: [
          'const r = await booking.nuevas();',
          'await Promise.all(r.map(pedirDatos));',
          'const listos = r.filter(completos);',
          'await registro.preparar(listos);',
          "await avisar('Partes por confirmar');",
        ],
        flujo: ['Reserva', 'Formulario', 'Validación', 'Registro'],
        preguntas: [
          {
            q: '¿Podéis integrar directamente con SES.Hospedajes?',
            a: 'El Ministerio del Interior ofrece una vía de envío para programas, además de la web manual. Estudiaríamos tu alta y sus requisitos antes de proponerla. Mientras tanto, el servicio puede generar el archivo revisado y que tú lo presentes, que ya evita el copiado. Así la conexión directa puede llegar después, sin prisa.',
          },
          {
            q: '¿Qué pasa con los DNI y datos personales que recoge el formulario?',
            a: 'Se guardan cifrados, con acceso restringido, y se eliminan según el plazo legal que marque tu asesor. No hacen falta fotos del documento rodando por chats. El servidor estaría contratado a tu nombre y te quedarías con las claves y el código. Al huésped se le explica para qué se usan.',
          },
        ],
      },
      astro: {
        subtitulo:
          'Sitios estáticos que se abren con una raya de cobertura y el sol en la pantalla.',
        description:
          'Desarrollo Astro en San Juan de los Terreros: pasamos tu web lenta a páginas estáticas, con carta, horarios y direcciones intactas para abrir en la arena.',
        negocio: 'Chiringuito abierto por temporada',
        encargo:
          'La web la hizo mi sobrino con un constructor lleno de animaciones. En la arena no carga, sigue poniendo el horario de octubre y la gente pregunta si hay sitio.',
        solucion: [
          'Guardar lo que sirve, fotos y direcciones conocidas, y descartar efectos, tipografías externas y vídeos que cargan antes que el menú.',
          'Montar en Astro una portada con abierto o cerrado según calendario, carta en texto, mapa sin incrustar y teléfono fijo abajo.',
          'Preparar una versión de invierno que anuncie la reapertura y recoja celebraciones, para no desaparecer del buscador fuera de temporada.',
        ],
        desarrollo:
          'Desde la toalla, en Mar Serena o en la playa de al lado, la cobertura de agosto se reparte entre mucha gente. Una web en Astro llega casi como un mensaje de texto: poco peso y nada que esperar. Programaríamos el calendario de apertura como dato, para que cambiarlo sea editar una fecha y no rediseñar. El desarrollo a medida añadiría el parte de viento para decidir terraza, si te interesa, leído de AEMET al publicar.',
        noConviene:
          'Pedir desde la hamaca, con pago y comanda en cocina, queda fuera de un sitio estático. Para eso hay sistemas de mesa o un desarrollo distinto con servidor detrás.',
        codigo: [
          'const apertura = z.object({',
          '  desde: z.coerce.date(),',
          '  hasta: z.coerce.date(),',
          '  cocina: z.string(),',
          '});',
        ],
        flujo: ['Web pesada', 'Carta en texto', 'Astro', 'Abierto o no'],
        preguntas: [
          {
            q: '¿Una web estática puede decir si el chiringuito está abierto ahora?',
            a: 'Sí, con unas líneas que comparan la hora del teléfono con tu calendario. El resto de la página no depende de ello, así que nunca se queda en blanco. Si un día cierras por levante, marcas la excepción y aparece el aviso. Funciona también con el horario partido de entre semana.',
          },
          {
            q: '¿Merece migrar ahora o esperar a que acabe el verano?',
            a: 'El momento tranquilo es fuera de temporada, cuando un fallo no cuesta mesas. Si la web actual está rota, podría hacerse primero una portada mínima con carta y teléfono, y dejar el traslado completo para después. Lo acordaríamos mirando tus fechas reales.',
          },
        ],
      },
      nextjs: {
        subtitulo:
          'Reserva pública con pago y panel privado para quienes organizan salidas, material y monitores.',
        description:
          'Desarrollador Next.js en San Juan de los Terreros: web que se encuentra, reserva con pago y panel interno de salidas para actividades en el mar.',
        negocio: 'Rutas en kayak y snorkel',
        encargo:
          'Cobramos las salidas en la playa y apuntamos en una libreta. Con poniente se suspende y toca llamar a todos; y hay turnos con más gente que chalecos.',
        solucion: [
          'Crear una página por ruta que Google entienda, con nivel, duración, edad mínima y qué ocurre si el mar no deja.',
          'Vender plazas por turno con Stripe, contando kayaks dobles, individuales y chalecos por talla en lugar de un número redondo.',
          'Abrir un panel para monitores: lista de asistentes, autorizaciones de menores y suspensión que ofrece cambio de día o devolución.',
        ],
        desarrollo:
          'Los islotes de Terreros son espacio protegido y la costa hacia Los Cocedores tiene sus normas, de modo que la información de cada salida debe ser clara antes de pagar. Next.js permite reunir esa parte divulgativa, que posiciona todo el año, con la venta y el panel de equipo. A medida programaríamos las reglas de material y de tiempo, junto con la devolución cuando suspendes tú. Los cobros irían directos a tu cuenta de Stripe.',
        noConviene:
          'Si vendes casi todo a través de hoteles o portales de actividades, tu web puede limitarse a explicar y enlazar. Cobro propio y panel tienen sentido si quieres vender de forma directa.',
        codigo: [
          'async function reservar(turno, n) {',
          '  const quedan = await plazas(turno);',
          '  if (Math.min(quedan, n) !== n)',
          "    return { error: 'Turno lleno' };",
          '  return pagar(turno, n); }',
        ],
        flujo: ['Ruta', 'Plaza y chaleco', 'Pago', 'Lista de mar'],
        preguntas: [
          {
            q: '¿Cómo gestiona el sistema una suspensión por mal tiempo?',
            a: 'El responsable marca el turno y escribe el motivo. Cada reserva recibe un enlace para elegir otra salida o pedir el reembolso, según las condiciones que tú publiques. La decisión de salir al mar nunca se automatiza: el sistema solo ejecuta lo que el monitor decide.',
          },
          {
            q: '¿Hace falta Next.js o bastaría una agenda de reservas comercial?',
            a: 'Una agenda comercial puede bastar si tus salidas son iguales. Se queda corta al repartir material por tallas, mezclar grupos con menores o querer que cada ruta posicione con su propio texto. Si no aparecen esas necesidades, te recomendaríamos lo sencillo y conectarlo a tu web.',
          },
        ],
      },
      javascript: {
        subtitulo:
          'Un formulario listo para usar dentro de tu página, con reglas claras y sin panel complicado.',
        description:
          'Programador JavaScript en San Juan de los Terreros: formularios de pedido, reservas sencillas y filtros añadidos a tu web sin cambiarla de plataforma.',
        negocio: 'Supermercado con reparto a apartamentos',
        encargo:
          'Las familias nos mandan la lista de la compra por WhatsApp para encontrarla al llegar. Unos ponen «lo de siempre», otros olvidan el portal, y el viernes no hay quien se aclare.',
        solucion: [
          'Reducir el pedido a lo que vendéis para una llegada: agua, desayuno, hielo, carbón, pañales y un campo libre corto.',
          'Pedir urbanización, bloque, persona y franja, con validación antes de enviar y horas que se cierran al llenarse.',
          'Entregar en tienda una nota imprimible por reparto y mandar al cliente un mensaje con lo que ha pedido.',
        ],
        desarrollo:
          'En Terreros la semana empieza el día en que se abre el maletero, y quien viene desde Castilla agradece encontrar la nevera encaminada. Una pieza de JavaScript dentro de vuestra web bastaría: sin cobro online, sin cuentas y sin tienda entera que mantener. Se programaría para que cargue rápido, funcione con una mano y recuerde el apartamento del año pasado en ese mismo teléfono. En septiembre se apaga con una fecha, y en primavera vuelve.',
        noConviene:
          'Vender todo el lineal con existencias y pago desborda un formulario, y acabarías parcheándolo. En ese caso conviene una tienda completa, conectada al programa de caja.',
        codigo: [
          'const llena = cupo[franja] === 0;',
          'opcion.disabled = llena;',
          'form.onsubmit = function (e) {',
          '  if (!bloque.value) pedirBloque(e);',
          '};',
        ],
        flujo: ['Lista', 'Franja y bloque', 'Nota en tienda', 'Nevera'],
        preguntas: [
          {
            q: '¿Se puede automatizar el pedido sin montar una tienda online completa?',
            a: 'Esa es la idea. El formulario ordena la petición y la tienda confirma productos sueltos o cambios por teléfono. Se cobra al entregar, como ahora. Si con el tiempo el volumen lo justifica, esos mismos campos servirían de base para una tienda con catálogo. De momento, nadie tiene que mantener existencias.',
          },
          {
            q: '¿Cómo evitáis que entren más repartos de los que podemos hacer?',
            a: 'Cada franja tiene un cupo que fijáis vosotros. Al completarse desaparece del desplegable y se ofrece la siguiente. Podéis cerrar un tramo desde el móvil si falta personal. El recuento vive en un servicio pequeño, porque con el navegador solo no sería fiable.',
          },
        ],
      },
      python: {
        subtitulo:
          'Tickets, albaranes y veranos anteriores ordenados para decidir el próximo pedido con datos a la vista.',
        description:
          'Programador Python en San Juan de los Terreros: informes de temporada, previsión de pedidos y limpieza de datos del TPV para comercios de costa.',
        negocio: 'Tienda de artículos de playa',
        encargo:
          'En abril encargo sombrillas, flotadores y protector solar a ojo. Tengo los tickets de otros veranos en el TPV, pero exporta unas hojas infinitas y nunca saco nada en claro.',
        solucion: [
          'Juntar las exportaciones de cada verano, corregir artículos que cambiaron de nombre y agruparlos por familia, talla o tamaño.',
          'Calcular ventas por semana y señalar roturas: días en que algo dejó de venderse porque se había acabado.',
          'Proponer una cantidad por artículo con su explicación, editable por ti, y sacar el pedido por proveedor en Excel.',
        ],
        desarrollo:
          'Una tienda de Terreros se juega la compra del año antes de ver al primer bañista. El desarrollo Python a medida pondría al lado tres cosas que ahora están separadas: lo vendido, lo que sobró y el calendario de puentes y fines de semana. No adivina el tiempo ni promete acertar; enseña qué pasó y deja la decisión en tu mano. El informe se generaría al inicio de primavera y otra vez a mitad de campaña.',
        noConviene:
          'Con el comercio recién abierto, o un TPV que solo guarda totales sin artículo, no hay historia que analizar. Primero convendría apuntar bien una temporada y programar después.',
        codigo: [
          'ventas = pd.concat([ver25, ver26])',
          'sem = ventas.fecha.dt.isocalendar()',
          "ventas['semana'] = sem.week",
          "t = ventas.pivot_table('uds',",
          "    'familia', 'semana', 'sum')",
        ],
        flujo: ['Tickets TPV', 'Familias', 'Semanas', 'Pedido'],
        preguntas: [
          {
            q: '¿Cuántos veranos hacen falta para que la previsión tenga sentido?',
            a: 'Con dos ya se compara, y con tres se distingue mejor lo raro de lo habitual. Con uno solo haríamos un informe descriptivo, sin propuesta de cantidades. En cualquier caso, el programa muestra con cuántos datos trabaja para que sepas cuánto fiarte. Un verano anómalo se puede excluir a mano.',
          },
          {
            q: '¿Podéis trabajar con las exportaciones de un TPV antiguo?',
            a: 'Habitualmente sí. Nos sirve un CSV, un Excel o incluso un listado en PDF con texto. Probamos con un mes de ejemplo y vemos qué columnas son útiles. Si falta el código de artículo, se reconstruye por descripción y lo dudoso se deja para revisar. La caja no se toca.',
          },
        ],
      },
      genai: {
        subtitulo:
          'Mensajes largos convertidos en avisos ordenados, con la última palabra siempre de tu equipo.',
        description:
          'IA generativa en San Juan de los Terreros: clasificar mensajes, resumir audios y preparar respuestas dentro de tu gestión diaria, con revisión humana.',
        negocio: 'Mantenimiento de piscinas y jardines',
        encargo:
          'Los dueños viven en Lorca o en Madrid y me mandan audios larguísimos: que si el agua está verde, que si una tubería, que si llegan el viernes. Se me escapan cosas.',
        solucion: [
          'Transcribir los audios y separar de cada mensaje vivienda, problema, fecha de llegada y si hay riesgo de daños.',
          'Crear un aviso en borrador por cada asunto, aunque vengan tres mezclados, con la frase original pegada debajo.',
          'Sugerir contestación al propietario usando tu calendario, que tú corriges y envías; lo urgente suena aparte y sin redactar nada.',
        ],
        desarrollo:
          'Cuidar casas cerradas consiste en leer entre líneas lo que cuenta alguien que no las ve. El modelo de lenguaje ayudaría a ordenar ese relato, no a diagnosticar una bomba. La integración a medida se enlazaría con WhatsApp Business a través de su API oficial o, si prefieres, con un correo al que reenvías los audios. Las urgencias, como una fuga o un cuadro que salta, se detectarían además con palabras fijas, por si el modelo falla.',
        noConviene:
          'Con una veintena de clientes que conoces por la voz, escuchar los audios sigue siendo más fiable. Esto aporta cuando el volumen de verano supera lo que una persona puede atender.',
        codigo: [
          "URGE = {'fuga', 'humo', 'inundado'}",
          'texto = transcribir(audio)',
          'if URGE.intersection(texto.split()):',
          '  llamar_guardia(texto)',
          'avisos = separar_asuntos(texto)',
        ],
        flujo: ['Audio', 'Transcripción', 'Avisos', 'Respuesta tuya'],
        preguntas: [
          {
            q: '¿Entiende la IA un audio con viento, acento murciano y dos temas a la vez?',
            a: 'Muchas veces sí, otras no del todo. La transcripción puede perder palabras con ruido, y entonces el aviso aparece marcado como dudoso junto al audio para escucharlo. Haríamos una prueba con mensajes tuyos, borrando datos personales, antes de decidir si interesa integrarlo.',
          },
          {
            q: '¿Tengo que avisar a los propietarios de que un modelo lee sus mensajes?',
            a: 'Sí, conviene informarles de que usas una herramienta para transcribir y ordenar mensajes, y recogerlo en tu política de privacidad. Elegiríamos un proveedor con contrato de encargo de tratamiento. Quien no quiera puede seguir llamando, y su ficha quedaría excluida del proceso.',
          },
        ],
      },
    },
  },
};
