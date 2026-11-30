/* Lote 3: Adra, Berja, Huércal de Almería y Carboneras.
   Los encargos son ejemplos verosímiles: no afirman que exista ese cliente. */
import type { PuebloProg } from './tipos';

export const PROG_3: Record<string, PuebloProg> = {
  adra: {
    zona: {
      subtitulo: 'Cambios, conexiones y ampliaciones para lo que tu negocio ya usa, del puerto a La Curva.',
      description:
        'Programador web en Adra para empresas con web, tienda o programa de gestión: integraciones, automatización y desarrollo a medida para puerto y campo.',
      parrafos: [
        'Un programador web en Adra se encuentra dos relojes. El del puerto, con la subasta, las cajas y las facturas que hay que cerrar antes de que salga el camión; y el del invernadero, que acelera con la campaña y no entiende de horarios. Lo que programamos aquí suele ser un puente entre papeles que ya existen: la hoja de la lonja, el albarán del almacén o la agenda de una consulta.',
        'Trabajamos para negocios de Puente del Río, La Alquería o Guainos Bajo que ya pagan un programa y aun así apuntan en una libreta lo que el programa no recoge. Puede ser un autónomo con WordPress, un almacén con Sage o una tienda con tres Excel enlazados a mano. Antes de proponer nada miramos qué falla, quién lo usa y si basta con retocarlo en lugar de sustituirlo.',
      ],
      desarrollo: [
        'El desarrollo web a medida en Adra tiene sentido cuando el municipio impone reglas que un producto de catálogo no contempla: la tripulación que cobra a la parte, el cliente que cruza desde la costa de Granada o el comprador que pide certificados en alemán. Escribimos esa regla concreta en código, la probamos con tus datos reales y dejamos el resto de tu sistema como estaba.',
        'Estamos en Vera, en la otra punta de la provincia, así que el trabajo se organiza sobre todo por videollamada y con pantalla compartida. Te habla la misma persona que programa, sin comerciales de por medio. El alcance queda cerrado por escrito antes de empezar y el repositorio, los dominios y las contraseñas se crean a tu nombre desde el arranque, por si mañana quieres otro desarrollador.',
      ],
      encargos: [
        {
          t: 'Cuaderno de campo en el móvil',
          d: 'Una finca de La Alquería apunta tratamientos en papel y los pasa los domingos. Un formulario que funcione sin cobertura los guardaría en la parcela y los enviaría al volver la señal.',
        },
        {
          t: 'Avisos de varada por WhatsApp',
          d: 'El taller náutico llama barco por barco para confirmar fechas. Un aviso automático, conectado al calendario que ya usa, preguntaría al armador y marcaría solo las respuestas dudosas.',
        },
        {
          t: 'Calendarios de apartamentos unidos',
          d: 'Dos portales y una libreta provocan reservas dobles en agosto. Unir los calendarios iCal en una sola tabla bloquearía las noches ocupadas sin cambiar de portal ni de rutina.',
        },
        {
          t: 'Citas con pacientes de dos provincias',
          d: 'Una consulta recibe llamadas desde la costa granadina a cualquier hora. Conectar su agenda con un formulario propio permitiría pedir hueco, indicar el motivo y recibir la confirmación.',
        },
      ],
      codigo: [
        'const cajas = await leerLonja(hoy);',
        'const campo = await leerAlmacen(hoy);',
        'const dia = cajas.concat(campo);',
        'await facturacion.guardar(dia);',
        "await avisar('Jornada cuadrada');",
      ],
      flujo: ['Lonja y campo', 'Copia limpia', 'Tu programa', 'Factura'],
      preguntas: [
        {
          q: '¿Pretendéis sustituir mi programa de gestión o trabajáis sobre él?',
          a: 'Sobre él, salvo que sea imposible. Primero comprobamos si permite exportar o tiene API, y desde ahí conectamos lo que falte: la web, el almacén o la agenda. Cambiar de programa en plena campaña hortícola suele crear más trabajo que el problema que venías a resolver.',
        },
        {
          q: '¿Puede un programador freelance atender a una empresa de Adra desde Vera?',
          a: 'Sí, porque casi todo lo que tocamos está en servidores. Quedamos por videollamada, compartes pantalla y nos enseñas el papeleo tal cual. Cuando surge una duda respondemos en menos de 4 horas laborables, y quien contesta es quien ha escrito el código.',
        },
        {
          q: '¿Os encargáis de webs o integraciones que dejó a medias otro desarrollador?',
          a: 'Sí, si conservas los accesos. Hacemos una copia completa y la levantamos en un entorno aparte para ver qué hay. Con eso te contamos por escrito qué se aprovecha, qué da problemas y en qué orden convendría arreglarlo, sin obligarte a seguir con nosotros.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Tu WooCommerce, corregido para vender cabo por metros y dejar de contar solo unidades enteras.',
        description:
          'Programador WordPress en Adra para WooCommerce que ya vende: venta por metros, cortes, existencias reales y plugins propios sin rehacer toda la tienda.',
        negocio: 'Tienda de efectos navales',
        encargo:
          'Vendo cabo, cadena y cabuyería en el puerto y por internet, pero la tienda solo entiende unidades. Me piden siete metros y medio y acabo arreglándolo por teléfono con cada patrón.',
        solucion: [
          'Clonaríamos la tienda en un servidor de pruebas y revisaríamos qué plugins tocan cantidades, carrito y existencias antes de escribir una sola línea.',
          'Un plugin propio admitiría decimales por producto, con un corte mínimo y un máximo por bobina, y mostraría cuántos metros quedan en el almacén.',
          'El pedido llegaría al mostrador con las medidas de corte separadas, para que quien despacha junto al muelle no tenga que interpretar notas.',
        ],
        desarrollo:
          'Un programador WordPress trabaja aquí sobre lo que ya vende: el catálogo de defensas, grilletes y pintura se queda donde está, con sus fotos y sus direcciones. El cambio vive en un plugin independiente del tema, de modo que actualizar WordPress no lo borra. También cabría limitar los envíos de cadena pesada o reservar género para el barco que recoge en el puerto de Adra de madrugada, dos reglas que ningún complemento genérico conoce.',
        noConviene:
          'Vendiendo tres referencias por metro al mes, basta con crear tramos fijos como variaciones. Y si todo se despacha en mostrador, el problema está en el TPV y WordPress poco aporta.',
        codigo: [
          "$cant = 'woocommerce_stock_amount';",
          "remove_filter($cant, 'intval');",
          "add_filter($cant, 'floatval');",
          'function corte_min() { return 0.5; }',
          '// 7,5 m de cabo ya es una cantidad',
        ],
        flujo: ['Metros pedidos', 'Corte mínimo', 'Stock bobina', 'Mostrador'],
        preguntas: [
          {
            q: '¿Un desarrollador WooCommerce puede admitir decimales sin romper los pedidos antiguos?',
            a: 'Sí. El cambio afecta a cómo se guarda la cantidad nueva y no reescribe el histórico. Aun así lo probaríamos con una copia de tus pedidos reales, incluidos reembolsos y facturas, porque algunos plugins de envío redondean y conviene descubrirlo antes que el cliente.',
          },
          {
            q: '¿Y si prefiero que el cliente elija color, mena y longitud a la vez?',
            a: 'Se puede combinar: color y mena serían variaciones normales y la longitud, un campo medido en metros. Lo delicado es el inventario, porque cada bobina tiene su resto. Decidiríamos contigo qué hacer con los retales cortos, si venderlos sueltos o descartarlos del cálculo.',
          },
        ],
      },
      react: {
        subtitulo: 'Una pantalla React que sigue cada partida dentro del programa de almacén que ya utilizas.',
        description:
          'Programador React en Adra: paneles y pantallas de trazabilidad para almacenes hortícolas, conectados al programa de gestión que la empresa ya utiliza.',
        negocio: 'Almacén hortícola de Puente del Río',
        encargo:
          'Tenemos el programa del almacén y, además, una pizarra con lo que entra de cada finca. Cuando un comprador reclama un palé tardamos media mañana en saber de qué invernadero salió.',
        solucion: [
          'Nos sentaríamos por videollamada con la persona de recepción para dibujar el recorrido real de un palé, incluidos los atajos que nadie escribió.',
          'La interfaz React mostraría cada partida como una ficha, con finca, calibre, cámara y destino, leyendo la base que ya alimenta la báscula.',
          'Al buscar un lote, la pantalla desplegaría sus movimientos en orden y permitiría exportarlos en el idioma del cliente que los reclama.',
        ],
        desarrollo:
          'React encaja cuando varias personas miran y tocan lo mismo a la vez: la báscula, la línea de envasado y quien carga el tráiler. En vez de añadir otro programa, el panel se incrusta en la intranet y respeta los permisos de cada puesto. En plena campaña, con pepino y pimiento entrando desde las fincas del río de Adra, interesa que la tabla se actualice sola y que un dedo con guante pueda marcar una partida retenida.',
        noConviene:
          'Con una sola línea y pocos agricultores, un listado bien hecho dentro de tu programa actual basta. React añade mantenimiento y no arregla entradas que nadie registra en la báscula.',
        codigo: [
          'const [lote, ver] = useState(null);',
          'const filas = useMovimientos(lote);',
          'const cerrar = useCallback(retener);',
          'return h(Ficha, { lote, filas, cerrar,',
          '  idioma: cliente.idioma });',
        ],
        flujo: ['Báscula', 'Partida', 'Cámara', 'Palé trazado'],
        preguntas: [
          {
            q: '¿Vuestro desarrollo en React puede leer datos de un programa de almacén cerrado?',
            a: 'Depende de la puerta que deje abierta. Si hay base de datos accesible, exportación programada o API, leemos de ahí sin alterar nada. Si solo imprime informes, lo honesto es decirlo antes: habría que hablar con el fabricante o capturar el dato en la propia báscula.',
          },
          {
            q: '¿Se puede manejar desde una tableta en la zona de frío?',
            a: 'Sí, y conviene diseñarlo para eso: botones grandes, pocos pasos y avisos que se distingan con mala luz. Si la wifi no llega a las cámaras, la aplicación guardaría los movimientos en la tableta y los mandaría al recuperar conexión, señalando los pendientes.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'De la subasta a tu facturación, sin que nadie vuelva a teclear las cajas.',
        description:
          'Programador Node.js en Adra: integración entre la compra en lonja, el almacén y la facturación con API, colas y tareas programadas que no duplican datos.',
        negocio: 'Mayorista de pescado del puerto',
        encargo:
          'Compro en la subasta, vuelvo con la hoja de cajas y por la noche mi hermana la copia en el programa para facturar a los restaurantes. Cada error lo pagamos al cobrar.',
        solucion: [
          'Un servicio en Node.js recogería el fichero de compras en cuanto esté disponible y lo guardaría intacto antes de transformar nada.',
          'Cada caja pasaría por una cola que traduce especie, peso y embarcación a los códigos de tu programa, y aparta lo que no reconoce.',
          'Al cerrar la noche, los albaranes quedarían preparados por cliente y un mensaje avisaría solo de las líneas pendientes de revisar.',
        ],
        desarrollo:
          'Quien compra en la lonja de Adra no puede esperar a que un programador arregle un fallo a mano: el camión sale igual. Por eso la integración se monta con reintentos, registro de cada paso y un botón para repetir una jornada sin duplicar albaranes. Node.js va bien para este oficio de mensajero, que consiste en esperar un archivo, hablar con la API de Holded o de Sage y contestar rápido cuando llega otro pedido por WhatsApp Business.',
        noConviene:
          'Mientras la lonja solo te dé papel, primero hace falta conseguir el dato en digital. Y si facturas a cuatro clientes fijos, importar un CSV semanal sale más sencillo que mantener un servicio.',
        codigo: [
          'cola.process(async function (caja) {',
          '  const cod = especies[caja.nombre];',
          '  if (!cod) return apartar(caja);',
          '  await erp.alta(caja.cliente, cod);',
          '});',
        ],
        flujo: ['Hoja de lonja', 'Cola', 'Códigos ERP', 'Albaranes'],
        preguntas: [
          {
            q: '¿Qué pasa si la misma especie aparece escrita de tres formas distintas?',
            a: 'Es lo esperable. Llevaríamos una tabla de equivalencias que puedes ampliar tú: cuando entra un nombre desconocido, la caja se aparta y alguien la asigna una vez. A partir de ahí el sistema la reconoce. Nunca se factura con un código adivinado.',
          },
          {
            q: '¿Integráis también los pedidos que los restaurantes mandan por WhatsApp?',
            a: 'Se pueden recoger con la API de WhatsApp Business y convertirlos en borradores, siempre para que los confirme una persona. Nosotros separaríamos esa fase de la primera: antes resolveríamos la compra en lonja, que es donde ahora se teclea, y luego los mensajes.',
          },
        ],
      },
      astro: {
        subtitulo: 'Un archivo de aves que tarda en abrir, convertido en páginas estáticas y ligeras.',
        description:
          'Desarrollo Astro en Adra: migramos una web pesada con fotos y entradas a un sitio estático rápido, conservando las URLs que ya tienen visitas en Google.',
        negocio: 'Guía de aves en las Albuferas',
        encargo:
          'Llevo años publicando avistamientos de las Albuferas en un WordPress lleno de galerías. En el móvil tarda tanto que los grupos ingleses se van antes de ver las fechas de salida.',
        solucion: [
          'Exportaríamos entradas, especies y fotografías a ficheros de contenido, y haríamos un inventario de cada dirección que ahora recibe visitas o enlaces.',
          'Con Astro, cada ave tendría su ficha generada de antemano, con imágenes en varios tamaños y el nombre común en inglés y castellano.',
          'Las rutas antiguas se mantendrían iguales o con redirección permanente, y tú seguirías escribiendo desde un panel sencillo que publica al guardar.',
        ],
        desarrollo:
          'Un archivo de observaciones apenas cambia: la malvasía que anotaste hace cuatro inviernos sigue ahí. Servir esa página desde una base de datos en cada visita es pedirle esfuerzo al servidor para nada. Astro la construye una vez y la entrega ya hecha, algo que agradece quien la consulta desde el carrizal con poca cobertura. El desarrollo a medida estaría en el buscador por mes y especie, y en un calendario de salidas por el humedal de Adra que se rellena desde una hoja.',
        noConviene:
          'Cuando cada visitante ha de ver algo distinto, como su reserva o su saldo, un sitio estático se queda corto. Tampoco compensa si solo mantienes una página con teléfono.',
        codigo: [
          "const a = await getCollection('aves');",
          'const mes = Astro.params.mes;',
          'const vistas = a.filter(function (x) {',
          '  return x.data.meses.includes(mes);',
          '});',
        ],
        flujo: ['Entradas viejas', 'Colección', 'Fichas de ave', 'Web estática'],
        preguntas: [
          {
            q: '¿Perderé lo que Google ya tiene indexado de mis avistamientos?',
            a: 'El plan consiste en evitarlo: antes de migrar se listan todas las direcciones y se decide una por una si permanecen o redirigen. Después se vigilan los errores en Search Console durante unas semanas. Nadie puede asegurar posiciones, pero sí que ninguna ruta quede huérfana.',
          },
          {
            q: '¿Podré seguir subiendo fotos sin saber programar?',
            a: 'Sí. Se conecta un editor visual con campos para especie, fecha y lugar, y el sitio se regenera solo al publicar. Las fotografías pesadas se reducen en ese momento. Si prefieres seguir usando WordPress como trastienda, Astro también puede leer de él.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Catálogo público que se encuentra y área de distribuidores, dentro de un mismo proyecto.',
        description:
          'Programador Next.js en Adra: catálogo público pensado para buscadores y zona privada de distribuidores con pedidos, fichas técnicas y permisos por cuenta.',
        negocio: 'Conservera con red de distribuidores',
        encargo:
          'Nuestra web enseña las conservas, pero las condiciones y las fichas técnicas van por correo a cada distribuidor. Siempre hay alguno trabajando con el PDF de la campaña pasada.',
        solucion: [
          'Las páginas de producto se generarían en el servidor, con ingredientes, formatos y versiones en otros idiomas, para que un comprador las encuentre.',
          'Detrás del acceso, cada distribuidor vería su surtido, sus documentos vigentes y un pedido que puede repetir a partir del anterior.',
          'Administración subiría la ficha nueva una sola vez: la pública y la privada cambiarían juntas, y la versión retirada dejaría de descargarse.',
        ],
        desarrollo:
          'Next.js evita mantener dos webs. La lata de caballa que enseña el escaparate y la que pide un mayorista son el mismo registro, con más o menos datos según quién mire. Eso obliga a decidir bien los permisos, y ahí está el trabajo de programación: roles, caducidad de documentos, registro de descargas. Para una fábrica de Adra que vende fuera, además, cada mercado puede tener su etiquetado y su idioma sin duplicar el catálogo entero.',
        noConviene:
          '¿Tienes seis distribuidores y hablas con todos cada semana? Una carpeta compartida bien ordenada cumple. Montar usuarios y permisos solo compensa cuando los documentos cambian a menudo.',
        codigo: [
          'const s = await auth();',
          "if (!s) redirect('/distribuidores/');",
          'const f = await db.ficha.vigentes({',
          '  pais: s.user.pais,',
          '});',
        ],
        flujo: ['Ficha técnica', 'Catálogo', 'Acceso', 'Pedido mayor'],
        preguntas: [
          {
            q: '¿Se puede añadir el área privada a la web de la fábrica sin tirarla?',
            a: 'A veces. Si la web actual funciona y solo falta la parte de clientes, montaríamos el acceso en un subdominio con Next.js y el diseño de siempre. Cuando el catálogo también está desfasado, sale más ordenado llevar ambas cosas al mismo proyecto y redirigir lo antiguo.',
          },
          {
            q: '¿Los pedidos de distribuidores entrarían en nuestro ERP?',
            a: 'Pueden entrar como pedido pendiente, listo para que alguien lo valide antes de reservar producción. Necesitamos saber qué programa usáis y si ofrece API. De no tenerla, generaríamos un archivo con su formato de importación, que es menos elegante pero evita teclear.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Una calculadora de bandejas dentro de tu web, para que el agricultor llegue con cifras.',
        description:
          'Programador JavaScript en Adra: calculadoras, filtros y formularios que se añaden a la web que ya tienes, sin rehacerla ni cambiar de gestor de contenidos.',
        negocio: 'Semillero de plantas de La Curva',
        encargo:
          'Los agricultores me llaman para saber cuántas plantas necesitan para su invernadero. Hago la misma cuenta veinte veces por semana y encima luego cambian el marco de plantación.',
        solucion: [
          'Incrustaríamos en tu web una pieza que pide metros útiles, separación entre líneas y entre plantas, y responde con plantas y bandejas.',
          'El cálculo sumaría el margen de reposición que tú fijes y redondearía a bandeja completa, avisando cuando el marco introducido parezca un error.',
          'El resultado se enviaría a tu correo con la fecha de trasplante deseada, para que decidas si entra en ese ciclo de siembra.',
        ],
        desarrollo:
          'No hace falta cambiar de web para esto. Un fichero JavaScript de pocos kilobytes se carga en la página de contacto, respeta tus colores y sigue funcionando si mañana renuevas el resto. Lo difícil es acertar con la regla: entre La Curva y Adra no se planta igual un tomate injertado que un pepino, y el semillero conoce esas excepciones. Las escribiríamos contigo en una tabla editable, de forma que un desarrollador solo tenga que volver cuando cambie la lógica.',
        noConviene:
          'Donde cada encargo depende de variedades, portainjertos y disponibilidad diaria, la calculadora despista. En ese caso es preferible un formulario corto y que llames tú con el dato completo.',
        codigo: [
          'function bandejas(m2, marco, alv) {',
          '  const plantas = m2 / marco;',
          '  const extra = plantas * reposicion;',
          '  return Math.ceil((plantas + extra)',
          '    / alv); }',
        ],
        flujo: ['Metros útiles', 'Marco', 'Bandejas', 'Encargo'],
        preguntas: [
          {
            q: '¿La calculadora funciona en cualquier gestor, aunque mi web sea antigua?',
            a: 'En casi todos. Basta con poder insertar un bloque de código en una página, cosa que permiten WordPress, Joomla o una web hecha a mano. Si tu proveedor lo impide, se puede alojar aparte y mostrar dentro de un marco con el mismo aspecto.',
          },
          {
            q: '¿Puede un programador añadir después los plazos de entrega?',
            a: 'Sí, si existe de dónde leerlos. Un calendario de siembra en Google Sheets serviría como origen: la pieza consultaría qué semanas siguen abiertas y propondría la más cercana. Empezar por el cálculo de bandejas permite comprobar antes si la gente lo usa.',
          },
        ],
      },
      python: {
        subtitulo: 'La liquidación a la parte, calculada desde tus hojas y revisable línea por línea.',
        description:
          'Programador Python en Adra: automatización de hojas de cálculo y PDF para asesorías, con liquidaciones de pesca a la parte, cuadres e informes mensuales.',
        negocio: 'Asesoría de armadores y tripulaciones',
        encargo:
          'Llevamos las cuentas de varios barcos. Cada mes juntamos ventas, gasoil, hielo y descuentos en un Excel heredado para repartir a la parte, y nadie se atreve a tocar sus fórmulas.',
        solucion: [
          'Leeríamos las ventas y los gastos tal como llegan, en PDF, correo o Excel, y los pasaríamos a una tabla única por embarcación.',
          'Python aplicaría el reparto pactado en cada barco, con sus gastos comunes y sus partes por puesto, escritos en un archivo legible.',
          'Saldría una hoja por tripulante y un resumen para el armador, con cualquier descuadre marcado para que lo revises antes de firmar.',
        ],
        desarrollo:
          'Cobrar a la parte es una costumbre con letra pequeña: lo que se resta antes de repartir, quién lleva parte y media, qué ocurre si un marinero embarca a mitad de mes. Un Excel lo aguanta hasta que falta quien lo montó. Pasarlo a Python deja esas reglas por escrito, con pruebas que comparan el resultado con liquidaciones antiguas de la flota de Adra. La asesoría seguiría abriendo hojas de cálculo; solo cambiaría de dónde salen los números.',
        noConviene:
          'Para un único barco con reparto fijo, mejor limpiar las fórmulas que programar. Y si los gastos llegan de palabra, ningún script sabrá qué falta por anotar.',
        codigo: [
          "ventas = pd.read_excel('ventas.xlsx')",
          "neto = ventas['total'].sum() - comunes",
          "partes = barco['parte'].sum()",
          'valor = neto * reparto / partes',
          "barco['toca'] = barco['parte'] * valor",
        ],
        flujo: ['Ventas y gastos', 'Tabla por barco', 'Reparto', 'Liquidación'],
        preguntas: [
          {
            q: '¿Habría que explicaros cómo se reparte en cada barco?',
            a: 'Sí, y esa conversación es la mitad del encargo. Nos la contáis por videollamada con dos o tres liquidaciones cerradas delante, la convertimos en reglas y comprobamos que salen las mismas cantidades. Donde no coincida, averiguamos juntos si falla el programa o el Excel.',
          },
          {
            q: '¿Dónde quedan los datos de la tripulación si automatizamos esto?',
            a: 'En vuestros equipos o en un servidor contratado por la asesoría, según prefiráis. El script no necesita enviarlos fuera ni copiarlos a nuestras máquinas: para programar basta una muestra con nombres cambiados. El acceso a los ficheros reales lo administráis vosotros.',
          },
        ],
      },
      genai: {
        subtitulo: 'Correos de propietarios leídos, ordenados y con borrador de respuesta que alguien aprueba siempre.',
        description:
          'Desarrollo con IA generativa en Adra: un modelo de lenguaje lee correos de comunidades, clasifica incidencias y prepara borradores que revisa una persona.',
        negocio: 'Administración de fincas de costa',
        encargo:
          'Administro comunidades con dueños que vienen solo en verano. Escriben correos larguísimos mezclando una gotera, una derrama y una queja del garaje, y me paso la tarde separando asuntos.',
        solucion: [
          'El modelo leería cada correo entrante y propondría los asuntos que contiene, la comunidad afectada y si algo parece urgente, como una fuga.',
          'Con tus actas y normas como única fuente, redactaría una respuesta en borrador, citando de qué documento sale cada dato.',
          'Nada se enviaría solo: verías el correo original al lado, corregirías lo que haga falta y esa corrección quedaría registrada.',
        ],
        desarrollo:
          'Un modelo de lenguaje sirve aquí para la parte pesada, que es separar y resumir, y se equivoca en lo que no está escrito. Por eso el desarrollo pone límites: si el acta no dice quién paga el toldo, la respuesta debe decir que no consta. Para una oficina de Adra con vecinos franceses o ingleses en los bloques de playa, también podría preparar la traducción del borrador, con el texto en castellano delante para firmarlo con criterio.',
        noConviene:
          'Diez correos semanales se leen en menos tiempo del que lleva revisar a una máquina. Tampoco debe decidir sobre morosidad, sanciones o cualquier asunto con abogado.',
        codigo: [
          'reglas = """Separa los asuntos.',
          'Cita el acta de donde sale el dato.',
          'Si no consta, escribe NO CONSTA."""',
          'borrador = modelo(reglas, correo)',
          'revision.pendiente(borrador, correo)',
        ],
        flujo: ['Correo', 'Asuntos', 'Borrador', 'Revisión'],
        preguntas: [
          {
            q: '¿Qué ocurre si el modelo interpreta mal una incidencia?',
            a: 'Que lo verás antes de que salga, porque cada propuesta queda pendiente. Además se marcan por reglas fijas las palabras que no admiten error, como fuga, ascensor o gas, para que lleguen al principio de la bandeja aunque el resumen sea pobre.',
          },
          {
            q: '¿Los datos personales de los vecinos viajan a un servicio externo?',
            a: 'Si se usa un modelo alojado, el texto sale, y eso debe constar en tu registro de tratamiento. Se pueden borrar nombres y teléfonos antes de enviarlo, elegir proveedor con servidores europeos o valorar un modelo instalado en tu red. Lo decidirías con tu asesor.',
          },
        ],
      },
    },
  },

  berja: {
    zona: {
      subtitulo: 'Programación para negocios de cabecera: lo que ya funciona se conecta, se corrige o se amplía.',
      description:
        'Programador web en Berja para comercios, talleres y empresas agrícolas: integrar programas, automatizar papeleo y ampliar webs que ya están en marcha.',
      parrafos: [
        'Berja concentra a casi todos sus vecinos en el casco y hace de cabecera para quien viene de los anejos. Eso produce negocios con mucho mostrador y mucha memoria: la clienta de siempre, la cuenta apuntada, el recambio que se pide por teléfono. Programar aquí consiste en llevar esa memoria a un sistema que aguante cuando falta la persona que se lo sabe todo.',
        'Hay otra actividad que no se ve desde la calle: empresas auxiliares del campo, transporte, laboratorios, montadores. Suelen tener ya un programa de facturación decente y un vacío entre la finca y la oficina, que se rellena con fotos de WhatsApp. Para ellas un programador vale por lo que conecta. Empezamos por el papel que más se repite y dejamos lo demás tranquilo hasta que haga falta.',
      ],
      desarrollo: [
        'Una tienda de ropa, una correduría y un guía de la Sierra de Gádor no comparten software, pero sí un patrón: algo estándar que cubre casi todo y deja fuera lo suyo. El desarrollo a medida se ocupa de ese resto. Puede ser un plugin, una pantalla, un script nocturno o una conexión entre dos servicios, y cada pieza se documenta para que otro profesional la entienda.',
        'Nos separan más de cien kilómetros, de modo que casi todo pasa en videollamada: tú enseñas la pantalla y nosotros preguntamos por qué se hace así. De esa charla sale una propuesta escrita, con lo incluido y lo que se deja fuera. No hay permanencia: si al acabar el primer encargo prefieres continuar con un freelance de Berja, le entregamos el código y la explicación.',
      ],
      encargos: [
        {
          t: 'Mostrador y web con un stock',
          d: 'La tienda de moda vende en la calle y en internet con dos inventarios. Un enlace con el TPV descontaría cada talla al cobrarla y evitaría disculparse por pedidos imposibles.',
        },
        {
          t: 'Visitas guiadas con plazas reales',
          d: 'Quien organiza recorridos por Villavieja apunta grupos en una agenda de papel. Una reserva ligada a cada fecha mostraría huecos y mandaría el punto de encuentro.',
        },
        {
          t: 'Presupuestos de taller aprobados',
          d: 'El mecánico manda el presupuesto por mensaje y luego discute qué se aceptó. Un enlace por vehículo guardaría la conformidad, la hora y las piezas autorizadas.',
        },
        {
          t: 'Partes desde la finca',
          d: 'La cuadrilla de mantenimiento vuelve con notas mojadas. Un formulario en el móvil, con parcela y foto, llegaría a la oficina ya ordenado por agricultor y listo para facturar.',
        },
      ],
      codigo: [
        "partes = cargar_partes('finca')",
        "tienda = cargar_ventas('mostrador')",
        "libro = unir(partes, tienda, 'nif')",
        "dudas = libro[libro.estado == 'falta']",
        "avisar('oficina', dudas)",
      ],
      flujo: ['Papel o foto', 'Ficha', 'Programa', 'Aviso'],
      preguntas: [
        {
          q: '¿Merece la pena contratar desarrollo a medida siendo un comercio de barrio?',
          a: 'Solo si hay una tarea repetida que te quita horas o te hace perder ventas. Si lo tuyo se arregla con un ajuste en la tienda o un plugin mantenido por otros, te lo diremos así. El encargo más útil suele ser pequeño y muy concreto.',
        },
        {
          q: '¿Cómo se organiza el trabajo con una agencia que está en Vera?',
          a: 'Con una primera videollamada para ver tu sistema, otra para enseñarte una versión de prueba y mensajes entre medias. Cada avance se publica en una dirección privada donde puedes trastear con tus datos. Cuando lo das por bueno, se pasa a la web o al programa real.',
        },
        {
          q: '¿Programáis también para empresas auxiliares del campo con software antiguo?',
          a: 'Sí, aunque antes comprobamos por dónde se le puede entrar. Hay programas viejos que exportan de maravilla y otros nuevos que no dejan salir nada. Si existe una base de datos, un fichero o una impresora que genere PDF, normalmente hay un camino.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Formatos distintos, un mismo saco: existencias en kilos reales dentro de tu tienda WooCommerce.',
        description:
          'Programador WordPress en Berja: plugins para WooCommerce que controlan existencias en kilos, formatos y pedidos de campaña sin cambiar de tienda online.',
        negocio: 'Envasadora artesana de almendra',
        encargo:
          'Vendo almendra en bolsas de cuarto, de kilo y de cinco kilos. WooCommerce cuenta cada formato por separado y cuando se acaba el saco sigue aceptando pedidos que no puedo servir.',
        solucion: [
          'Un plugin propio guardaría los kilos por variedad y calcularía cuántas bolsas de cada formato quedan disponibles tras cada venta.',
          'Al repartir un saco nuevo anotarías solo su peso; la tienda abriría o cerraría los formatos según lo que dé de sí.',
          'Los pedidos de tiendas gourmet y particulares compartirían despensa, con un aviso al bajar del mínimo que marques antes de la próxima cosecha.',
        ],
        desarrollo:
          'En WooCommerce el stock pertenece a la variación, y quien envasa en Berja piensa en kilos de una partida. Traducir lo uno a lo otro es justo el terreno de un plugin a medida: pocas líneas, bien probadas, que se enganchan al pedido y a la devolución. Haríamos el cambio con la web duplicada y un histórico de ventas para simular una Navidad entera antes de estrenarlo en la de verdad. El diseño y las fichas quedarían igual.',
        noConviene:
          'Quien envasa todo de golpe y no intercambia formatos tiene bastante con el inventario normal. Y si las existencias reales están en otro programa, el problema pide conectarlo.',
        codigo: [
          'function bolsas($variedad, $gramos) {',
          "  $clave = 'kilos_' . $variedad;",
          '  $kg = (float) get_option($clave);',
          '  return floor($kg * 1000 / $gramos);',
          '}',
        ],
        flujo: ['Saco pesado', 'Kilos', 'Formatos', 'Pedido'],
        preguntas: [
          {
            q: '¿Un plugin así aguanta las actualizaciones de WooCommerce?',
            a: 'Está pensado para eso: usa los ganchos oficiales y no modifica archivos de la tienda. Aun así, cada versión grande conviene ensayarla aparte, sobre todo antes de que entre la cosecha y suban los pedidos. Si algo cambia, el ajuste queda localizado en un sitio.',
          },
          {
            q: 'Mi tienda la hizo otro programador, ¿podéis intervenir solo en esto?',
            a: 'Claro. No hace falta rediseñar ni volver a cargar productos. Necesitamos acceso de administrador y al alojamiento, revisamos si el tema tiene cambios raros en el carrito y escribimos el plugin aparte. Quien mantenga la web podrá desactivarlo o modificarlo más adelante.',
          },
        ],
      },
      react: {
        subtitulo: 'Un configurador React que pasa del croquis al despiece delante del agricultor.',
        description:
          'Programador React en Berja: configuradores, cuadrantes y pantallas internas para empresas auxiliares agrícolas, integrados en el sistema que ya manejan.',
        negocio: 'Montador de estructuras de invernadero',
        encargo:
          'Cuando visito una finca dibujo el invernadero en un papel y en la oficina lo rehacen para pedir tubo, alambre y malla. Entre el croquis y el pedido siempre baila algo.',
        solucion: [
          'La pantalla pediría largo, ancho, altura de canal y tipo de ventana, y dibujaría el plano en vivo mientras hablas con el agricultor.',
          'Cada cambio recalcularía el despiece: postes, arcos, ventilación y metros de malla, con las reglas de obra que ahora tienes en la cabeza.',
          'Al terminar, el despiece se guardaría en tu intranet y saldría un pedido por proveedor, con las notas del terreno adjuntas.',
        ],
        desarrollo:
          'Un formulario largo no sirve en medio de un solar con pendiente. Hace falta una interfaz que responda al instante, donde mover una fila de postes cambie el recuento sin recargar, y para eso está React. En Berja, donde el terreno sube hacia la sierra, el configurador debería admitir banqueos y esquinas cortadas. La parte visual se apoyaría en un motor de cálculo separado, probado con obras ya montadas, para que nadie discuta las cantidades.',
        noConviene:
          'Para montar siempre dos modelos iguales, una hoja de cálculo ordenada basta. React tampoco sustituye el cálculo estructural: firmar eso sigue siendo tarea de un técnico competente.',
        codigo: [
          'const [m, set] = useReducer(obra, x0);',
          'const piezas = useMemo(despiece, [m]);',
          'const plano = dibujar(m, piezas);',
          'usePedido(piezas, { finca: m.finca });',
          'return Panel({ plano, piezas, set });',
        ],
        flujo: ['Croquis', 'Medidas', 'Despiece', 'Proveedores'],
        preguntas: [
          {
            q: '¿Funcionaría en una finca sin cobertura?',
            a: 'Sí, si se prepara para ello. La aplicación se instalaría en la tableta, guardaría el proyecto en local y lo subiría al llegar a zona con señal. Lo único que esperaría es la consulta de existencias del proveedor, que se marcaría como pendiente.',
          },
          {
            q: '¿Qué diferencia hay entre pedir esto a un freelance y comprar un programa de cálculo?',
            a: 'El programa comercial trae catálogos y normativa; si el tuyo te sirve, quédatelo. Un desarrollador React entra cuando lo que falta es tu manera de montar: tus medidas habituales, tus proveedores y el pedido que sale de ahí. También pueden convivir, pasando datos de uno a otro.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Las lecturas de los contadores llegan solas al programa de recibos, con avisos y reintentos.',
        description:
          'Programador Node.js en Berja: integramos contadores, hojas de lectura y programas de recibos mediante API y tareas programadas, sin copiar datos a mano.',
        negocio: 'Comunidad de regantes',
        encargo:
          'Tenemos contadores con telelectura y un programa de recibos que no se hablan. Cada trimestre exporto, pego columnas y rezo para que ningún regante reciba el agua del vecino.',
        solucion: [
          'Una tarea programada consultaría la plataforma de telelectura cada noche y guardaría la lectura bruta con su fecha, sin sobrescribir las anteriores.',
          'Un traductor asociaría contador, toma y comunero, y detendría cualquier consumo negativo, repetido o muy alejado del habitual de esa parcela.',
          'Los consumos validados entrarían en el programa de recibos por su API o fichero, y las anomalías quedarían listadas para el guarda.',
        ],
        desarrollo:
          'Con el agua no vale acertar casi siempre. Si un contador se cambia o una toma pasa de padre a hijo, el sistema debe enterarse antes de emitir el recibo. Node.js se ocuparía de la conversación entre plataformas y dejaría rastro de quién mandó qué y cuándo, útil en la junta si un regante de Berja pregunta por su lectura. La lógica de asignación quedaría en una tabla que maneja la propia secretaría, sin depender del programador.',
        noConviene:
          'Unos pocos contadores leídos a pie piden antes una hoja móvil para el guarda. Conectar sistemas solo merece la pena cuando la lectura ya llega digital.',
        codigo: [
          'const hoy = await telelectura.dia();',
          'for (const l of hoy.lecturas) {',
          '  const d = l.m3 - previo(l.toma);',
          '  if (Math.sign(d) === -1) parar(l);',
          '  else await recibos.anotar(l); }',
        ],
        flujo: ['Contador', 'Telelectura', 'Validación', 'Recibo'],
        preguntas: [
          {
            q: '¿Y si la plataforma de telelectura no tiene API documentada?',
            a: 'Primero se pide al fabricante, porque a menudo existe y nadie la ha solicitado. Si no la hay, muchas dejan programar un envío por correo o por SFTP con las lecturas. El servicio recogería ese archivo. Lo que evitamos es robotizar su página, que se rompe con cualquier cambio.',
          },
          {
            q: '¿Puede un desarrollador automatizar los recibos sin que la junta pierda el control?',
            a: 'Sí. La automatización prepara y alguien autoriza: el lote de recibos queda en espera hasta que secretaría lo revisa y lo lanza. Cada cambio de titular o de toma guarda quién lo hizo. Así se agiliza el trimestre y la decisión sigue en la comunidad.',
          },
        ],
      },
      astro: {
        subtitulo: 'Años de artículos sobre fuentes y ruinas, en un sitio que abre sin hacerse esperar.',
        description:
          'Desarrollo Astro en Berja: pasamos webs culturales pesadas a un sitio estático, rápido y multilingüe, con las mismas URLs y un editor fácil de manejar.',
        negocio: 'Asociación de patrimonio local',
        encargo:
          'La web de la asociación la montó un voluntario hace años en Joomla. Tiene todo sobre Villavieja y las fuentes, pero cada dos por tres la hackean y nadie sabe actualizarla.',
        solucion: [
          'Rescataríamos artículos, planos y fotos del Joomla antiguo, limpiando el código inyectado y anotando qué direcciones citan otras páginas.',
          'El nuevo sitio en Astro saldría como archivos estáticos: sin base de datos ni panel expuesto, hay mucho menos que atacar.',
          'Cada fuente, casa señorial o yacimiento tendría su ficha con ubicación, bibliografía y versión en inglés, enlazada desde un índice por épocas.',
        ],
        desarrollo:
          'El patrimonio virgitano tiene lectores pacientes y visitantes con prisa: el investigador quiere la nota al pie y la familia, saber si puede entrar. Un sitio estático atiende a los dos sin servidor que vigilar. La programación propia estaría en el modelo de contenido, con campos para siglo, paraje y autor de la foto, y en un buscador que funciona dentro del navegador. Varias personas de la asociación de Berja podrían editar, con borradores que otra revisa antes de publicar.',
        noConviene:
          'Si lo que necesitáis es vender entradas con pago o gestionar socios y cuotas, Astro por sí solo se queda pequeño. Para una agenda mensual, bastan las redes.',
        codigo: [
          'const { lang, ficha } = Astro.params;',
          'const f = await getEntry(lang, ficha);',
          "const s = f.data.siglo ?? 'sin datar';",
          'const cerca = porParaje(f.data.lugar);',
          'const { Content } = await render(f);',
        ],
        flujo: ['Joomla viejo', 'Textos limpios', 'Fichas', 'Sitio estático'],
        preguntas: [
          {
            q: '¿Se puede recuperar el contenido si la web está infectada?',
            a: 'Casi siempre, porque los textos viven en la base de datos y el ataque suele esconderse en archivos o enlaces añadidos. Extraemos el contenido en un equipo aislado, lo comparamos con copias antiguas si las hay y os mostramos lo dudoso antes de publicarlo.',
          },
          {
            q: '¿Quién mantendrá la web cuando cambie la junta directiva?',
            a: 'Quien tenga las claves, que estarán a nombre de la asociación. El editor se usa como un procesador de textos y una guía breve explica lo básico. Sin plugins que actualizar, el sitio envejece despacio; lo que no conviene olvidar es renovar el dominio.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Servicios que se encuentran en Google y, tras el acceso, los boletines de cada finca.',
        description:
          'Programador Next.js en Berja: web pública de servicios y área de clientes con boletines, históricos y avisos, en el mismo proyecto y con permisos claros.',
        negocio: 'Laboratorio de análisis agrícola',
        encargo:
          'Mandamos los boletines de suelo, agua y hoja por correo. El agricultor los pierde, el técnico pide copia, y mientras tanto nuestra web ni siquiera explica qué analizamos.',
        solucion: [
          'Una página por tipo de analítica, generada en servidor, explicaría cómo tomar la muestra, qué se mide y cómo se entrega.',
          'El acceso privado agruparía los boletines por parcela y campaña, y permitiría que el agricultor autorice a su técnico asesor.',
          'Al validar un análisis en vuestro programa, el PDF aparecería en la cuenta y saldría un aviso con el enlace.',
        ],
        desarrollo:
          'Lo público y lo privado hablan de lo mismo: quien busca un análisis de agua de riego en Berja puede acabar siendo quien consulte su histórico de conductividad. Next.js permite que ambas partes compartan diseño, idioma y despliegue, y que los datos sensibles se resuelvan solo en el servidor. La medida está en los permisos: una misma finca tiene propietario, encargado y técnico, y ninguno debería ver más de lo que le toca ni quedarse sin lo suyo.',
        noConviene:
          'Con pocos clientes fijos, una carpeta compartida por finca resuelve la entrega. Y si vuestro programa de laboratorio ya incluye portal, lo sensato sería mejorar la parte pública.',
        codigo: [
          'export async function GET(req, ctx) {',
          '  const { id } = await ctx.params;',
          '  const b = await boletin(id);',
          '  if (!puedeVer(req, b)) notFound();',
          '  return new Response(b.pdf); }',
        ],
        flujo: ['Muestra', 'Boletín', 'Permisos', 'Área privada'],
        preguntas: [
          {
            q: '¿Podéis conectar el área con nuestro programa de laboratorio?',
            a: 'Es lo primero que miraríamos. Si permite consultar resultados o deja los PDF en una carpeta con nombre ordenado, el enlace es directo. Si no, se puede subir el lote a mano al principio y automatizarlo más tarde, sin cambiar lo que ve el agricultor.',
          },
          {
            q: '¿Qué gana un agricultor frente a recibir el PDF por WhatsApp?',
            a: 'El histórico. Con los boletines en una misma cuenta puede comparar campañas, descargar lo que pide una certificación y dar acceso a quien le asesora sin reenviar nada. El mensaje seguiría llegando, solo que con un enlace en lugar del documento suelto.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Un mapa con filtros dentro de tu página, para elegir salida según piernas y estación.',
        description:
          'Programador JavaScript en Berja: mapas, filtros y reservas sencillas que se insertan en la web existente, sin cambiar el diseño ni el gestor que ya usas.',
        negocio: 'Guía de rutas de montaña',
        encargo:
          'En mi web las rutas de la Sierra de Gádor son una lista interminable. La gente me escribe preguntando cuál puede hacer con niños o en enero, y la respuesta está escrita.',
        solucion: [
          'Convertiríamos tus tracks en un archivo ligero y los pintaríamos sobre un mapa abierto, cada uno con su color de dificultad.',
          'Unos filtros de desnivel, duración y meses recomendados irían ocultando rutas del mapa y del listado a la vez, sin recargar.',
          'Al pulsar una salida aparecería tu ficha de siempre con un botón de WhatsApp que ya lleva escrito el nombre elegido.',
        ],
        desarrollo:
          'La web se queda como está: tus textos, tus fotos de los calares y tu formulario. Solo se añade un guion de JavaScript que lee una hoja de rutas y la vuelve navegable para quien arranca a andar desde Berja. Esa hoja la editarías tú cuando un camino se corta o nieva arriba. Cuidaríamos dos cosas: que el mapa no se cargue hasta que alguien lo pida, para no castigar el móvil, y que funcione con teclado y lector de pantalla.',
        noConviene:
          'Con cuatro recorridos, una tabla clara se lee antes que un mapa. Si lo que buscas son reservas con pago, conviene otra pieza y no sobrecargar esta.',
        codigo: [
          'const visibles = rutas.filter(apta);',
          'function apta(r) {',
          '  const cabe = r.desnivel - tope;',
          '  return Math.sign(cabe) !== 1; }',
          'mapa.pintar(visibles);',
        ],
        flujo: ['Track GPX', 'Filtros', 'Mapa', 'Mensaje'],
        preguntas: [
          {
            q: '¿Sirve cualquier mapa o dependo de Google?',
            a: 'No dependes. Con OpenStreetMap y una biblioteca como Leaflet se dibujan rutas, paradas y perfiles sin cuenta de Google, citando siempre la fuente del mapa. Si ya usas Google Maps en la web, también puede aprovecharse, valorando antes las cookies que añade.',
          },
          {
            q: '¿Puedo actualizar yo las rutas o necesito llamar al programador?',
            a: 'Las actualizas tú en una hoja de cálculo: nombre, meses, desnivel y estado. El mapa la consulta y refleja el cambio. A nosotros nos necesitarías para añadir un filtro nuevo o un tipo de dato que todavía no exista, como pasos con cadena o transporte de vuelta.',
          },
        ],
      },
      python: {
        subtitulo: 'Albaranes, gasoil y kilómetros cruzados en un informe por viaje, sin pegar columnas.',
        description:
          'Programador Python en Berja: automatizamos informes y cuadres desde PDF, Excel y correos para empresas de transporte, agrícolas o de servicios locales.',
        negocio: 'Empresa de transporte frigorífico',
        encargo:
          'Cada camión genera albaranes en PDF, tickets de gasoil y el registro de temperatura. Para saber si un viaje salió bien, la administrativa lo junta todo los viernes en una hoja.',
        solucion: [
          'Un script recogería los PDF del correo, leería matrícula, origen, destino y carga, y apartaría los escaneos que no se entiendan.',
          'Después cruzaría cada viaje con los repostajes y los kilómetros del localizador, usando fecha y matrícula como punto de unión.',
          'El resultado sería un Excel por vehículo con coste, temperatura fuera de rango y documentos que faltan por reclamar.',
        ],
        desarrollo:
          'Un camión que carga en Berja y descarga en el norte de Europa deja papeles en tres idiomas y en formatos que cambian según el cargador. Python sirve porque permite escribir una regla de lectura por cada formato y añadir otra cuando aparece un cliente nuevo. El informe no toma decisiones: muestra qué viaje no cuadra y enlaza el documento original. Quien lleva tráfico seguiría con su Excel, ya relleno, y dedicaría el viernes a reclamar lo que falte.',
        noConviene:
          'Si tu programa de flotas ya emite ese informe y nadie lo usa, el arreglo es de configuración. Con dos camiones, una plantilla bien pensada evita mantener código.',
        codigo: [
          "viajes = leer_pdfs('albaranes/')",
          "gasoil = pd.read_csv('tarjeta.csv')",
          "cruce = viajes.merge(gasoil, 'left',",
          "  on=['matricula', 'fecha'])",
          'cruce[cruce.litros.isna()].to_excel(f)',
        ],
        flujo: ['PDF y tickets', 'Lectura', 'Cruce', 'Informe viaje'],
        preguntas: [
          {
            q: '¿Lee también albaranes escaneados o fotografiados por el conductor?',
            a: 'Con reconocimiento de texto se saca bastante de un escaneo decente; de una foto arrugada, poco. El script indicaría su confianza en cada campo y mandaría a revisión lo dudoso. A veces lo más práctico es pedir al conductor que fotografíe siempre con la misma aplicación.',
          },
          {
            q: '¿Quién ejecuta el programa: vosotros o nuestra oficina?',
            a: 'Vuestra oficina, o un servidor que lo lanza cada noche. Lo dejamos con un icono o una tarea automática, instrucciones y un registro de errores en lenguaje normal. Si cambia un formato y deja de leerse, nos mandáis el ejemplo y ampliamos la regla.',
          },
        ],
      },
      genai: {
        subtitulo: 'Un asistente que lee pólizas y partes, propone y espera a que el corredor decida.',
        description:
          'Desarrollo con IA generativa en Berja: lectura de pólizas y partes, resúmenes y borradores dentro de tu proceso, con cita del documento y revisión humana.',
        negocio: 'Correduría de seguros del casco',
        encargo:
          'Cuando el viento levanta plásticos me entran siniestros de golpe. Tengo que abrir cada condicionado para ver qué cubre, pedir lo que falta y redactar el parte a la compañía.',
        solucion: [
          'El modelo extraería de la póliza los apartados que afectan al siniestro descrito y mostraría el párrafo literal con su página.',
          'Con las fotos y el relato del asegurado armaría una lista de lo que falta, redactada como mensaje que tú apruebas.',
          'El borrador para la compañía saldría con huecos visibles donde no haya dato, en lugar de frases que suenen convincentes.',
        ],
        desarrollo:
          'Una correduría de Berja trabaja con agricultores, comercios y viviendas, y cada ramo tiene sus condicionados. Ahí un modelo de lenguaje ahorra lectura, pero interpretar una cobertura es responsabilidad del corredor. El desarrollo se encarga de que esa frontera sea visible: se busca en vuestros documentos, se cita la página, se impide responder sin fuente y se guarda quién validó. Quedaría dentro del correo o del programa que ya abrís por la mañana, sin otra pestaña que vigilar.',
        noConviene:
          'Una cartera corta que te sabes de memoria no lo necesita: basta buscar con un índice corriente. Tampoco debe usarse para aceptar o rechazar siniestros ni para tasar daños.',
        codigo: [
          'trozos = buscar(poliza, parte, k=4)',
          "orden = 'Responde solo con esto'",
          'salida = modelo(orden, trozos)',
          'if not salida.paginas:',
          "    salida = 'Sin base: a revisar'",
        ],
        flujo: ['Parte', 'Condicionado', 'Cita y dudas', 'Borrador'],
        preguntas: [
          {
            q: '¿Puede equivocarse el asistente al leer una exclusión?',
            a: 'Puede, y por eso nunca enseña una conclusión sin el texto del que sale. Antes de usarlo se prepara un juego de siniestros ya resueltos para ver dónde falla y ajustar. Si en un ramo los errores son serios, ese ramo se deja fuera.',
          },
          {
            q: '¿Es compatible con la confidencialidad de nuestros asegurados?',
            a: 'Hay que diseñarlo para que lo sea: contrato de encargo con el proveedor del modelo, sin usar los datos para entrenar, y ocultación de nombres o cuentas cuando no aportan. Tu delegado de protección de datos debería verlo antes. Te damos la descripción técnica por escrito.',
          },
        ],
      },
    },
  },

  'huercal-de-almeria': {
    zona: {
      subtitulo: 'Programamos para consultas, despachos y empresas de la A-7 que ya tienen su sistema.',
      description:
        'Programador web en Huércal de Almería: integraciones, automatización y desarrollo a medida para consultas, despachos y empresas junto a la A-7.',
      parrafos: [
        'Entre La Fuensanta-Villa Inés y La Gloria vive más gente que en el propio núcleo, y esa población compra, pide cita y reclama desde el teléfono camino de Almería. Un programador web en Huércal de Almería trabaja para quien les atiende: consultas, gimnasios, gestorías o inmobiliarias que ya usan una agenda o un programa y pierden clientes en los huecos entre uno y otro.',
        'Luego están las empresas que se instalan por la conexión con la A-7: reparto, instalaciones, almacenes, talleres. Su problema rara vez es el escaparate. Necesitan que el pedido llegue a la furgoneta, que el parte vuelva a la oficina y que administración no copie nada dos veces. Para eso hacemos integraciones, automatizaciones y pantallas internas sobre el software que la empresa ya domina.',
      ],
      desarrollo: [
        'El desarrollo a medida empieza por una pregunta incómoda: si existe ya algo hecho. En un municipio con tanto servicio de proximidad, la respuesta a veces es que sí y lo recomendamos. Lo que programamos son las excepciones, como el centro que comparte sala entre tres profesionales, la cuota familiar que ningún gimnasio en la nube contempla o el expediente que cruza por dos oficinas.',
        'Desde Vera hasta aquí hay unos sesenta y cinco kilómetros en línea recta, así que lo habitual será vernos por videollamada. Trabajas con la persona que escribe el código y puedes probar cada entrega en un entorno privado antes de que la vean tus clientes. Si algún día cambias de empresa de desarrollo, te llevas el proyecto entero, porque el código y las cuentas son tuyos.',
      ],
      encargos: [
        {
          t: 'Citas sin colapsar la centralita',
          d: 'Una consulta de La Gloria recibe las llamadas todas a las nueve. Abrir ciertos huecos de su agenda en la web repartiría la demanda sin regalar el control del día.',
        },
        {
          t: 'Reformas con fotos y medidas',
          d: 'El instalador va tres veces a mirar lo mismo. Un formulario por tipo de obra, con croquis y fotos obligatorias, llegaría a su programa como ficha preparada para valorar.',
        },
        {
          t: 'Matrículas que generan recibos',
          d: 'La academia apunta al alumno en papel y luego prepara la remesa. Conectar inscripción y banco crearía el recibo correcto, con descuentos por hermanos ya aplicados.',
        },
        {
          t: 'Coche listo, cliente avisado',
          d: 'El taller junto a la autovía gasta la tarde llamando. Al cerrar la orden en su programa, saldría un mensaje con el resumen y el horario de recogida.',
        },
      ],
      codigo: [
        'const hueco = await agenda.libre(dia);',
        'const ficha = await crm.buscar(tel);',
        'const cita = { hueco, ficha, sala };',
        'await agenda.reservar(cita);',
        'await avisos.enviar(ficha.tel, cita);',
      ],
      flujo: ['Petición', 'Agenda', 'Programa', 'Mensaje'],
      preguntas: [
        {
          q: '¿En qué os diferenciáis de contratar un programa en la nube?',
          a: 'En que no competimos con él. Si Holded o el programa de tu gremio cubren tu caso, lo conservas y conectamos lo que falte alrededor. Solo proponemos construir desde cero cuando has probado opciones serias y todas obligan a trabajar al revés.',
        },
        {
          q: '¿Cuánto tengo que saber de informática para encargar algo?',
          a: 'Nada más que tu oficio. Enséñanos cómo entra un cliente, dónde lo apuntas y en qué momento se tuerce; la traducción técnica es cosa nuestra. La propuesta que recibes está escrita para que la entienda quien la firma, con cada entrega explicada por lo que hace.',
        },
        {
          q: '¿Un programador puede mantener lo que montó otra agencia de Almería?',
          a: 'Normalmente sí, siempre que tengas los accesos o se puedan recuperar. Revisamos el estado, las copias y las licencias, y te decimos si es mantenible tal cual. Cuando el proyecto depende de claves que la agencia anterior no entrega, te ayudamos a reclamarlas con orden.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Tu WordPress deja de mandar citas al correo y las escribe en la agenda.',
        description:
          'Programador WordPress en Huércal de Almería: plugins propios, formularios conectados a tu agenda y rescate de webs que fallan o se han quedado atrás.',
        negocio: 'Clínica veterinaria de barrio',
        encargo:
          'Las citas de la web llegan al correo y las paso a la agenda entre consulta y consulta. Si es una vacuna da igual, pero una urgencia puede quedarse sin leer.',
        solucion: [
          'Sustituiríamos el formulario genérico por uno que pregunta especie, motivo y síntomas, y que ante una urgencia muestra el teléfono en grande.',
          'Un plugin escribiría la petición en tu agenda de Google o en el programa clínico, eligiendo duración según el motivo indicado.',
          'El dueño recibiría confirmación y un aviso la víspera; si responde que no puede, el hueco volvería a aparecer disponible.',
        ],
        desarrollo:
          'WordPress aguanta bien; lo que falla es el camino que recorre la petición después. Con un plugin a medida, la web de la clínica guarda lo justo, lo entrega a la agenda y borra lo que no deba conservar. La forma de trabajar del centro manda sobre los tiempos, porque una gata que no sale del transportín necesita más margen que una revisión. En Huércal de Almería mucha gente escribe por la noche, ya en casa, y a esa hora conviene contestar con huecos reales.',
        noConviene:
          '¿Tu programa clínico trae cita en línea y funciona? Enlázalo y listo. Con un solo veterinario y agenda de papel, antes toca pasar esa agenda a digital.',
        codigo: [
          "add_action('cita_nueva', 'a_agenda');",
          'function a_agenda($cita) {',
          "  if ($cita['motivo'] === 'urgencia')",
          '    return avisar_movil($cita);',
          '  crear_evento($cita); }',
        ],
        flujo: ['Formulario', 'Motivo', 'Agenda', 'Recordatorio'],
        preguntas: [
          {
            q: '¿Podéis conectar WordPress con un programa veterinario instalado en el ordenador?',
            a: 'Según el programa. Si guarda sus datos en una base accesible o sincroniza con Google Calendar, se puede. Cuando es cerrado del todo, proponemos usar un calendario intermedio que recepción mira junto al programa, y lo explicamos antes de empezar para que decidas.',
          },
          {
            q: 'La web ya tiene veinte plugins, ¿hará falta limpiarla?',
            a: 'Conviene echarle un vistazo, porque cada plugin abandonado es una puerta y un retraso. En la copia comprobaríamos cuáles se usan, cuáles se pisan y cuáles pueden sustituirse por pocas líneas propias. La limpieza iría aparte del encargo de citas, como decisión tuya.',
          },
        ],
      },
      react: {
        subtitulo: 'Profesionales, salas y bonos en una sola vista que recepción puede arrastrar y soltar.',
        description:
          'Programador React en Huércal de Almería: agendas multiprofesional, cuadrantes y paneles internos que se acoplan al programa que tu centro ya utiliza.',
        negocio: 'Centro de psicología y logopedia',
        encargo:
          'Somos seis profesionales para tres salas y cada uno lleva su calendario. Cuando logopedia alarga una sesión, psicología se queda en el pasillo y recepción se entera la última.',
        solucion: [
          'Pintaríamos la semana por salas y por persona a la vez, leyendo los calendarios que cada profesional ya mantiene en su móvil.',
          'Arrastrar una sesión comprobaría sala, duración y bono restante; si algo choca, la ficha vuelve a su sitio y dice por qué.',
          'Cada perfil vería lo necesario: recepción gestiona huecos sin leer motivos de consulta y el terapeuta accede solo a los suyos.',
        ],
        desarrollo:
          'Una agenda compartida parece sencilla hasta que entran salas, bonos y menores que solo pueden venir por la tarde. React permite que esa pantalla reaccione mientras se toca y que dos personas la tengan abierta sin pisarse. El panel no guardaría historias clínicas: se limita a tiempos, espacios y sesiones consumidas, y lo sensible sigue en el programa del centro. Para familias de Huércal de Almería con dos hijos en terapia, agrupar hermanos en horas contiguas sería otra regla fácil de añadir.',
        noConviene:
          'Con dos profesionales y sala fija, un calendario compartido de toda la vida basta. Si buscáis historia clínica y facturación, mejor un programa sanitario ya especializado.',
        codigo: [
          'const [semana, mover] = useSemana();',
          'function alSoltar(cita, sala, hora) {',
          '  const lio = choque(sala, hora);',
          '  if (lio) return avisar(lio, semana);',
          '  mover({ ...cita, sala, hora }); }',
        ],
        flujo: ['Calendarios', 'Salas', 'Comprobación', 'Sesión fijada'],
        preguntas: [
          {
            q: '¿Se sincroniza con los calendarios que ya usa cada terapeuta?',
            a: 'Sí, con Google Calendar u Outlook en ambos sentidos. Lo que hay que pactar es quién manda: si alguien mueve una cita desde el móvil y la sala está ocupada, el panel la dejaría en conflicto visible en vez de borrar o duplicar nada.',
          },
          {
            q: '¿Cómo protegéis los datos de salud si un desarrollador externo toca la agenda?',
            a: 'Programando con datos inventados. El panel puede funcionar con iniciales o códigos y dejar el nombre completo en vuestro sistema. Los accesos quedan registrados, cada rol tiene su vista y firmamos el encargo de tratamiento que exija vuestro asesor antes de entrar en producción.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'Los pedidos de tus tiendas clientes entran solos en la hoja de ruta de cada furgoneta.',
        description:
          'Programador Node.js en Huércal de Almería: API, webhooks y colas para que tiendas online, rutas de reparto y facturación compartan pedidos sin copiarlos.',
        negocio: 'Operador de reparto provincial',
        encargo:
          'Repartimos para varias tiendas de la provincia y cada una manda los pedidos a su manera: correo, Excel o captura. A las siete de la mañana alguien los está tecleando.',
        solucion: [
          'Cada tienda tendría su conector: webhook si usa Shopify o WooCommerce, lectura de Excel si lo manda, y formulario para las demás.',
          'Todas las entregas acabarían en un formato único, con dirección comprobada, franja y bultos, antes de asignarse a una ruta.',
          'Cuando el repartidor marca entregado, el estado regresaría a la tienda de origen y se acumularía para la factura del mes.',
        ],
        desarrollo:
          'El valor de estar pegado a la A-7 se pierde si la furgoneta espera a que alguien termine de copiar direcciones. Node.js es cómodo para esta integración porque atiende muchas entradas pequeñas a la vez y apenas consume mientras no llega nada. La pieza delicada sería la idempotencia: que un webhook repetido por la tienda no genere dos paquetes. Se guardaría el identificador de origen y quedaría un panel mínimo donde tráfico, en Huércal de Almería, ve lo que falta por entrar.',
        noConviene:
          'Trabajando para una sola tienda, probablemente su plataforma ya exporta a tu programa de rutas. Y si casi todo entra por teléfono, esto no quita ese trabajo.',
        codigo: [
          "app.post('/pedido/:tienda', recibir);",
          'async function recibir(req, res) {',
          '  const p = adaptar(req.body);',
          '  await db.guardarUnaVez(p.origen, p);',
          '  res.sendStatus(202); }',
        ],
        flujo: ['Tienda online', 'Formato único', 'Ruta', 'Entregado'],
        preguntas: [
          {
            q: '¿Qué pasa con las tiendas que solo saben enviar un Excel?',
            a: 'Se les respeta. Una dirección de correo recogería el adjunto, el servicio lo leería con la plantilla de esa tienda y respondería con las filas que no entiende. Si un día cambian de columnas, el archivo quedaría en espera en lugar de entrar torcido.',
          },
          {
            q: '¿Se puede integrar con la aplicación que llevan los repartidores?',
            a: 'Si ofrece API, sí: le mandaríamos paradas y recogeríamos firmas o incidencias. Varias aplicaciones de rutas la tienen solo en ciertos planes, así que lo comprobaríamos antes de comprometernos. De no haberla, una página móvil sencilla puede cubrir el marcado de entregas.',
          },
        ],
      },
      astro: {
        subtitulo: 'Fichas de vivienda ya construidas cuando alguien las abre, con las direcciones de siempre.',
        description:
          'Desarrollo Astro en Huércal de Almería: pasamos una web inmobiliaria lenta a páginas estáticas rápidas, conservando las URLs y las fotos de cada vivienda.',
        negocio: 'Inmobiliaria de zonas residenciales',
        encargo:
          'Cada piso lleva treinta fotos y la web la montaron con un constructor visual. En el portal se ven bien, pero quien entra a nuestra página se cansa antes del salón.',
        solucion: [
          'Leeríamos el fichero que ya exportas a los portales y de ahí generaríamos una página estática por vivienda, con sus imágenes recortadas.',
          'Las direcciones publicadas se conservarían y las de pisos vendidos pasarían a su zona, para no dejar enlaces rotos en cartelería.',
          'El sitio se reconstruiría al cambiar una ficha en tu programa, así la oficina no tendría que tocar nada más.',
        ],
        desarrollo:
          'Una inmobiliaria que trabaja La Gloria, El Carmen y Villa Inés vive de que la ficha abra en el coche, delante del cartel. Esa página no necesita base de datos para cada curioso: cambia cuando cambia el piso. Con Astro se publica hecha, y el único JavaScript que viaja es el del carrusel o el formulario. Nuestro trabajo estaría en el puente con tu programa inmobiliario y en las páginas de zona, escritas para alguien que compara Huércal de Almería con la capital.',
        noConviene:
          'Si tu programa ya incluye web, responde rápido y te da páginas propias, no la cambies. Un área donde cada propietario consulte visitas pide otra tecnología distinta.',
        codigo: [
          "const xml = await leer('pisos.xml');",
          'const pisos = xml.filter(enVenta);',
          'export const getStaticPaths = rutas;',
          'function rutas() {',
          '  return pisos.map(aRutaDeSiempre); }',
        ],
        flujo: ['Exportación', 'Fotos ligeras', 'Ficha', 'Publicación'],
        preguntas: [
          {
            q: '¿De dónde saldrían las viviendas si cambiamos la web?',
            a: 'Del mismo sitio que ahora. Casi todos los programas inmobiliarios generan un XML para los portales y ese archivo contiene textos, fotos y referencias. Astro lo leería en cada publicación. Lo que esté mal escrito en la ficha saldrá igual, así que conviene repasarla antes.',
          },
          {
            q: '¿Cuánto tarda en verse un piso nuevo en la página?',
            a: 'Depende de cada cuánto exporte tu programa. Con un aviso inmediato, el sitio se regenera al recibirlo; con exportación horaria, toca esperar a la siguiente. Se puede añadir un botón para forzarlo cuando urge, por ejemplo al firmar una exclusiva con el propietario.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Guías públicas que resuelven dudas y un área donde cada autónomo deja sus facturas.',
        description:
          'Programador Next.js en Huércal de Almería: web pública que responde búsquedas y área de clientes con documentos, avisos y permisos en el mismo proyecto.',
        negocio: 'Asesoría fiscal y laboral',
        encargo:
          'Los autónomos me mandan las facturas en fotos por WhatsApp al acabar el trimestre. Las guardo una a una y, mientras, nuestra web no atrae a ninguno nuevo.',
        solucion: [
          'La parte pública tendría una página por trámite, renderizada en servidor, con plazos y documentos que un instalador o una peluquera entiendan.',
          'En la privada, cada cliente subiría facturas con el móvil a su trimestre y vería qué falta según su calendario fiscal.',
          'El despacho recibiría los archivos ya nombrados por cliente y periodo, listos para arrastrar al programa contable que utiliza.',
        ],
        desarrollo:
          'Separar web y portal suele acabar con dos diseños, dos contraseñas y una guía desfasada. En Next.js el trámite que se explica en abierto es el mismo que aparece en el panel del cliente, con su fecha y su estado. Para un despacho de Huércal de Almería cuyos autónomos pasan el día en furgoneta por el Bajo Andarax, lo decisivo es subir un justificante en dos toques. Nosotros programaríamos ese recorrido, los permisos y el registro de quién descargó qué.',
        noConviene:
          'Cuando el programa contable ya trae portal y nadie lo usa, otro correría la misma suerte. Antes convendría averiguar qué estorba a tus clientes de ahora.',
        codigo: [
          'export async function subir(form) {',
          "  'use server';",
          '  const u = await exigirCliente();',
          '  const t = trimestre(new Date());',
          '  await guardar(u.nif, t, form); }',
        ],
        flujo: ['Foto factura', 'Trimestre', 'Revisión', 'Contabilidad'],
        preguntas: [
          {
            q: '¿Puede el portal avisar a quien no ha entregado documentos?',
            a: 'Sí. Una tarea programada compararía lo que esperas de cada cliente con lo recibido y mandaría un recordatorio por correo o WhatsApp, con el enlace directo. Tú fijarías los días y quedaría registrado, por si alguien asegura que nunca se le pidió.',
          },
          {
            q: '¿Qué responsabilidad tiene el programador sobre documentos tan sensibles?',
            a: 'La de construir un acceso seguro y documentarlo: contraseñas cifradas, segundo factor, permisos por cliente y copias. El alojamiento se contrataría a nombre de la asesoría, en servidores europeos. Se firma un encargo de tratamiento y se acuerda por escrito quién puede entrar y cuándo.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Una calculadora de volumen en tu web que filtra la consulta antes de la llamada.',
        description:
          'Programador JavaScript en Huércal de Almería: calculadoras, formularios por pasos y avisos dentro de la web que ya tienes, sin cambiar nada del resto.',
        negocio: 'Mantenimiento de piscinas',
        encargo:
          'Me piden presupuesto de mantenimiento sin saber ni los metros de la piscina. En Villa Inés y La Gloria hago visitas solo para medir, y muchas no siguen adelante.',
        solucion: [
          'Un asistente por pasos preguntaría forma, medidas y profundidad con dibujos, y calcularía los metros cúbicos mientras se escribe.',
          'Después pediría uso, cubierta y si hay mascotas o pinos cerca, datos que cambian la frecuencia de las visitas.',
          'El resumen entraría en tu correo como ficha ordenada; si falta algo, el propio asistente lo pediría antes de enviar.',
        ],
        desarrollo:
          'Es una pieza pequeña, encajada en la página de contacto que ya tienes, y no necesita servidor propio. JavaScript calcula en el móvil del vecino, así que la respuesta aparece al instante aunque tu web sea antigua. Lo que la hace útil es tu criterio: qué forma se aproxima, qué volumen ya no atiendes solo, qué barrio de Huércal de Almería queda fuera de la ruta del lunes. Esas decisiones las pondríamos en un archivo corto que puedas cambiar sin ayuda.',
        noConviene:
          'Visitar siempre antes de valorar, porque el estado del agua manda, la vuelve innecesaria: basta un campo para fotos. Tampoco resuelve la planificación de rutas, que es otro encargo.',
        codigo: [
          'const media = (hondo + bajo) / 2;',
          'const m2 = formas[tipo](largo, ancho);',
          'const m3 = (m2 * media).toFixed(1);',
          "salida.textContent = m3 + ' m³';",
          'ficha.volumen = Number(m3);',
        ],
        flujo: ['Forma', 'Medidas', 'Volumen', 'Ficha correo'],
        preguntas: [
          {
            q: '¿La puede instalar quien lleva mi web o tenéis que entrar vosotros?',
            a: 'Cualquiera de las dos. Entregamos un archivo y una línea para pegar, con instrucciones, de modo que tu webmaster lo coloque. Si prefieres que lo hagamos nosotros, necesitaremos acceso temporal al gestor y te avisaremos tanto al empezar como al dejarlo publicado.',
          },
          {
            q: '¿Sirve para formas raras, como riñón o escalones?',
            a: 'Sirve como aproximación. Para un riñón se usa una fórmula estimada y se advierte del margen; los escalones se descuentan con una casilla. El objetivo es que llegues sabiendo el tamaño, y si alguna forma da malos resultados se marca para medir en persona.',
          },
        ],
      },
      python: {
        subtitulo: 'Recibos devueltos, bajas y accesos al torno, cuadrados en un listado que se entiende.',
        description:
          'Programador Python en Huércal de Almería: scripts que cruzan banco, Excel y programas de gestión para cuadrar cuotas, remesas e informes sin repetir pasos.',
        negocio: 'Gimnasio de barrio con cuotas',
        encargo:
          'El banco me devuelve recibos en un fichero rarísimo, el programa de socios dice otra cosa y el torno deja pasar a todos. Cruzar los tres listados me lleva media semana.',
        solucion: [
          'Python leería el fichero bancario de devoluciones, el listado de socios y los pasos del torno, cada uno en su formato original.',
          'Uniría los registros por referencia de mandato, y para los que no casen propondría parejas por nombre con un grado de parecido.',
          'Cada mañana tendrías tres listas: socios a quienes reclamar, bajas que siguen pagando y entradas de personas sin cuota activa.',
        ],
        desarrollo:
          'Los ficheros que manda el banco siguen normas públicas, aunque parezcan jeroglíficos, y Python los lee sin problema. El trabajo fino está en tus casos: la cuota de pareja que paga uno, el alumno que congela agosto o la familia de El Carmen que cambia de cuenta en mitad del trimestre. Un gimnasio de Huércal de Almería con muchas altas y bajas agradecería que esas reglas estuvieran escritas. El script no reclama a nadie: prepara, y tú decides cómo hablarle a cada socio.',
        noConviene:
          'Si tu programa de socios importa devoluciones y solo falta activarlo, empieza por ahí. Con pocos recibos al mes, mirar el extracto es más rápido que automatizar.',
        codigo: [
          "devueltos = leer_sepa('banco.xml')",
          "socios = pd.read_csv('socios.csv')",
          'casos = devueltos.merge(socios,',
          "  on='mandato', how='outer')",
          "casos.query('activo == 0').to_csv(f)",
        ],
        flujo: ['Fichero banco', 'Socios', 'Torno', 'Tres listas'],
        preguntas: [
          {
            q: '¿Puede el script bloquear el torno automáticamente?',
            a: 'Técnicamente a veces sí, pero no es por donde empezaríamos. Un error ahí deja en la puerta a quien ha pagado. Es mejor usar las listas unas semanas, corregir los cruces dudosos y, si todo encaja, valorar el bloqueo con un aviso previo al socio.',
          },
          {
            q: '¿Qué formatos bancarios sabe procesar un programador Python?',
            a: 'Los habituales en España: extractos en Norma 43, remesas y devoluciones SEPA en XML y los CSV que ofrece cada banca en línea. Nos enseñas un ejemplo sin datos reales y te decimos qué campos trae. A partir de ahí se decide cómo unirlos.',
          },
        ],
      },
      genai: {
        subtitulo: 'Buscar en tus propias memorias y obtener un borrador con la referencia de cada párrafo.',
        description:
          'Desarrollo con IA generativa en Huércal de Almería: búsqueda en memorias e informes propios y borradores citados que un técnico revisa antes de firmar.',
        negocio: 'Estudio de arquitectura técnica',
        encargo:
          'Tenemos quince años de memorias, certificados e informes en carpetas. Cuando llega una vivienda parecida sé que ya lo redactamos, pero encontrarlo me cuesta más que escribirlo otra vez.',
        solucion: [
          'Indexaríamos los expedientes cerrados respetando carpetas y permisos, y dejaríamos fuera borradores, correos y documentos privados de terceros.',
          'Al describir el encargo nuevo, el buscador mostraría los casos parecidos y un modelo redactaría un borrador señalando de qué expediente procede.',
          'El técnico aceptaría o descartaría párrafo a párrafo; las referencias normativas quedarían resaltadas para comprobar si siguen vigentes.',
        ],
        desarrollo:
          'Las viviendas unifamiliares de un municipio que ha crecido por urbanizaciones se parecen entre sí, y los informes también. Un modelo de lenguaje aprovecha esa repetición, siempre que trabaje con vuestro archivo y no con lo que recuerde de internet. El desarrollo incluye el índice, la pantalla donde se comparan fuentes y un registro de lo aceptado. Para un estudio de Huércal de Almería la regla sería tajante: ninguna medida, cifra o artículo sale sin que una persona lo haya cotejado.',
        noConviene:
          'Un archivo de escaneos sin texto, o proyectos todos singulares, darán resultados decepcionantes. Firmar, calcular estructuras o interpretar normativa queda fuera de lo que debe hacer.',
        codigo: [
          'casos = indice.buscar(encargo, n=5)',
          "guion = f'Redacta usando: {casos}'",
          'texto = modelo.responder(guion)',
          'for p in texto.parrafos:',
          "    p.estado = 'pendiente de cotejo'",
        ],
        flujo: ['Expedientes', 'Índice', 'Borrador', 'Cotejo'],
        preguntas: [
          {
            q: '¿Se puede montar sin subir nuestros planos a internet?',
            a: 'Se puede. El índice funcionaría en un equipo del estudio y solo viajaría al modelo el fragmento necesario, o nada si se instala uno local, con peor redacción. Te enseñaríamos ambas variantes con un expediente de prueba antes de decidir qué compensa.',
          },
          {
            q: '¿Qué hace una empresa de desarrollo que no haga ya ChatGPT?',
            a: 'Conectarlo con vuestro archivo, limitar de dónde puede sacar datos y dejar constancia de cada fuente. Pegar textos en un chat funciona para una duda suelta; para trabajar a diario hace falta control de versiones, permisos y una forma de medir cuándo falla.',
          },
        ],
      },
    },
  },

  carboneras: {
    zona: {
      subtitulo: 'Ajustes y conexiones para alojamientos, talleres y comercios que no quieren empezar de cero.',
      description:
        'Programador web en Carboneras: integraciones, reservas, automatización y desarrollo a medida para negocios del puerto, el Parque y el comercio del pueblo.',
      parrafos: [
        'En Carboneras el calendario manda sobre cualquier proyecto. De mayo a octubre nadie tiene tiempo de probar nada, así que lo prudente es programar en invierno, cuando el alojamiento cierra habitaciones, el barco está en tierra y el comercio puede pensar. Un programador web aprovecha esos meses para arreglar lo que falló en agosto: reservas duplicadas, existencias que no casan, mensajes sin contestar.',
        'Al lado del pueblo turístico funciona otro que no para en enero. El puerto industrial, la desaladora y las empresas que les prestan servicio trabajan con documentación, accesos y albaranes que se piden por correo una y otra vez. También hay familias repartidas por La Serrata, El Argamasón o Los Patricios que llaman para todo. A cada público le corresponde un encargo diferente.',
      ],
      desarrollo: [
        'El desarrollo a medida en Carboneras suele ser modesto y muy preciso. Un motor de reservas que entiende puentes y estancias mínimas, una tienda cuyo inventario coincide con la estantería, un aviso que depende del viento de levante. Son reglas del lugar que un producto pensado para otra costa no trae. Las programamos aparte, con nombre y explicación, para que no se mezclen con lo que ya funciona.',
        'Estamos a unos veintiocho kilómetros en línea recta, lo bastante cerca para vernos en tu empresa, en Vera o por videollamada, según lo que haya que mirar. Un TPV raro o un cuadro de llaves se entienden antes delante. Después, el trabajo se hace sobre una copia y tú decides cuándo pasa a real, con los accesos en tu poder y la propuesta firmada en la mano.',
      ],
      encargos: [
        {
          t: 'Pescado del día en la web',
          d: 'El restaurante cambia la pizarra según la lonja y la carta digital se queda vieja. Un mensaje desde cocina actualizaría platos y agotados, sin entrar al gestor.',
        },
        {
          t: 'Casas con calendario único',
          d: 'Tres portales, una web propia y el teléfono venden las mismas noches. Un servicio que una los calendarios bloquearía fechas y dejaría constancia de cada cambio.',
        },
        {
          t: 'Salidas pendientes del viento',
          d: 'La empresa de kayak decide a primera hora y avisa persona por persona. Cruzar reservas con la previsión de AEMET prepararía los mensajes para enviarlos con un clic.',
        },
        {
          t: 'Albaranes para proveedores del puerto',
          d: 'Una suministradora repite los mismos datos en el portal de cada planta. Un programa rellenaría los formatos desde su propio pedido y guardaría el acuse.',
        },
      ],
      codigo: [
        'const mar = await aemet.costa(zona);',
        'const lista = await reservas.hoy();',
        'const ojo = lista.filter(mar.afecta);',
        'for (const r of ojo) prepararAviso(r);',
        'await panel.mostrar(ojo);',
      ],
      flujo: ['Reserva', 'Previsión', 'Aviso listo', 'Confirmación'],
      preguntas: [
        {
          q: '¿Qué meses convienen para encargar un cambio en reservas?',
          a: 'Los tranquilos: de noviembre a marzo se puede tocar un motor de reservas con margen y probarlo con pocas entradas. En plena temporada hacemos reparaciones puntuales, pero evitamos cambios grandes, porque cualquier fallo afecta a huéspedes que ya están de camino.',
        },
        {
          q: '¿Os desplazáis para ver el sistema que usamos?',
          a: 'Sí, cuando hace falta verlo funcionar: una báscula, un TPV o una recepción con prisas enseñan mucho. Para el resto bastan la videollamada y el acceso remoto. También puedes acercarte a la oficina de Vera si prefieres explicarlo con calma y los papeles en la mesa.',
        },
        {
          q: '¿Un programador freelance puede hacerse cargo de varios oficios en una web?',
          a: 'Puede, y en Carboneras tiene su lógica, porque mucha gente alterna trabajos según el mes. Se ordena la web por temporadas, cada servicio se activa o se oculta con un interruptor y los formularios llevan al sitio correcto. El código queda documentado para quien venga detrás.',
        },
      ],
    },
    tec: {
      wordpress: {
        subtitulo: 'Estancias mínimas y puentes que tu motor de reservas en WordPress por fin entiende.',
        description:
          'Programador WordPress en Carboneras: corregimos motores de reserva, añadimos reglas de temporada y rescatamos webs de alojamiento sin volver a empezar.',
        negocio: 'Hostal frente a la bahía',
        encargo:
          'El plugin de reservas me deja pedir una noche suelta en agosto o me bloquea marzo entero. Cuando alguien acierta con las fechas, la confirmación le llega en español aunque sea alemán.',
        solucion: [
          'Pasaríamos la web a un entorno de ensayo para ver qué hace el plugin actual y qué reglas están repetidas o contradictorias.',
          'Una extensión propia aplicaría estancias mínimas por tramo, días de entrada y excepciones de última hora, todo editable desde una pantalla.',
          'Los correos usarían el idioma en que se hizo la reserva, con instrucciones de llegada y aparcamiento distintas para invierno y verano.',
        ],
        desarrollo:
          'Casi ningún motor de reservas viene mal hecho; viene hecho para otro sitio. En Carboneras la ocupación de abril no se parece a la de julio, y un hueco de dos noches entre reservas largas hay que soltarlo sin que el dueño esté pendiente. Un programador WordPress puede añadir esa conducta como extensión, sin tocar el plugin original, para que siga recibiendo parches. Lo probaríamos con tus fechas del verano anterior, comparando lo que vendió con lo que habría rechazado.',
        noConviene:
          'Un plugin abandonado, o que guarda tarjetas a su manera, conviene reemplazarlo antes que ampliarlo. Con cuatro habitaciones y clientes fijos, el teléfono sigue ganando.',
        codigo: [
          'function noches_min($entrada) {',
          "  $mes = (int) date('n', $entrada);",
          '  if (hueco_corto($entrada)) return 2;',
          '  return es_verano($mes) ? 4 : 1;',
          '}',
        ],
        flujo: ['Fechas', 'Regla temporada', 'Reserva', 'Correo idioma'],
        preguntas: [
          {
            q: '¿Se pierden las reservas ya hechas al cambiar las reglas?',
            a: 'No deberían verse afectadas: las normas nuevas se aplican a peticiones posteriores y las confirmadas conservan sus condiciones. Antes de activar nada exportaríamos el calendario y compararíamos una a una las futuras. El cambio se haría en un rato de poco movimiento, contigo delante o avisado.',
          },
          {
            q: '¿Podéis arreglar una web de hostal que hizo un sobrino y ya nadie toca?',
            a: 'Sí, es un rescate clásico. Recuperamos accesos, actualizamos en el entorno de ensayo y vemos qué se rompe. A veces basta con sustituir dos piezas; otras, el tema está tan retocado que interesa rehacerlo conservando textos y direcciones. Lo sabrías con un diagnóstico escrito.',
          },
        ],
      },
      react: {
        subtitulo: 'Entradas, salidas y equipos de limpieza en un cuadrante React que se mueve con el dedo.',
        description:
          'Programador React en Carboneras: cuadrantes, paneles y pantallas de trabajo para empresas de servicios turísticos, sobre los calendarios que ya utilizan.',
        negocio: 'Limpieza y llaves de apartamentos',
        encargo:
          'Los sábados de julio salen y entran huéspedes en todos los pisos a la vez. Reparto a las limpiadoras con un grupo de WhatsApp y siempre hay una puerta sin abrir.',
        solucion: [
          'El cuadrante leería los calendarios de los propietarios y mostraría cada piso con hora de salida, de entrada y margen disponible.',
          'Asignarías equipo arrastrando; la pantalla avisaría si dos pisos seguidos están en puntas opuestas del pueblo o falta un juego de llaves.',
          'Cada persona vería en el móvil solo su lista y marcaría empezado, terminado o incidencia con foto, sin más conversaciones.',
        ],
        desarrollo:
          'Lo complicado de un sábado es el cambio: el huésped que alarga, la lavadora averiada, la familia que llega antes desde Agua Amarga y pregunta por su casa. Una interfaz React puede recolocar las tareas y repintar las de todo el equipo al momento. El panel se apoyaría en los calendarios existentes y en un tablón de llaves sencillo, con registro de quién tiene cada juego. Para una empresa de Carboneras que refuerza plantilla en verano, la pantalla debe entenderse sin formación.',
        noConviene:
          'Con ocho pisos y la misma persona todo el año, una hoja compartida vale. Si los dueños no actualizan sus calendarios, ningún panel adivinará la salida.',
        codigo: [
          'const pisos = useCalendarios(propios);',
          'const [turno, asignar] = useState({});',
          'const huecos = margenes(pisos, turno);',
          'useEffect(avisarEquipo, [turno]);',
          'return Cuadrante({ huecos, asignar });',
        ],
        flujo: ['Calendarios', 'Cuadrante', 'Móvil equipo', 'Piso listo'],
        preguntas: [
          {
            q: '¿Hace falta instalar una aplicación en el móvil de cada limpiadora?',
            a: 'No es necesario. Se abre con un enlace personal y puede guardarse en la pantalla de inicio como si fuera una app. Quien se incorpora para un mes recibe su acceso y, cuando termina, se le retira sin cambiar contraseñas a los demás.',
          },
          {
            q: '¿El cuadrante puede integrar reservas de Airbnb y Booking?',
            a: 'Por los calendarios iCal que ofrecen ambos, sí, sabiendo que solo dan fechas y se refrescan con retraso. Para la hora exacta de llegada haría falta que el propietario la indique o que el huésped la escriba en un formulario enlazado al piso.',
          },
        ],
      },
      nodejs: {
        subtitulo: 'El TPV del mostrador y la tienda online cuentan por fin las mismas aletas.',
        description:
          'Programador Node.js en Carboneras: sincronización entre TPV, tienda online y contabilidad con webhooks y colas, para no copiar existencias ni pedidos.',
        negocio: 'Tienda de equipo de mar',
        encargo:
          'Vendo gafas, neoprenos y cañas en el pueblo y por internet. En agosto despacho sin parar y por la noche descubro que la web ha vendido la última talla que ya cobré.',
        solucion: [
          'El TPV avisaría a un servicio Node.js por cada ticket, o este lo consultaría cada poco si no admite avisos.',
          'Una cola descontaría la unidad en la tienda online, y en sentido contrario reservaría en el TPV lo que se venda en la web.',
          'De madrugada, una comparación completa listaría diferencias por talla y almacén, para corregirlas con el recuento en la mano.',
        ],
        desarrollo:
          'Dos inventarios que se actualizan solos acaban discutiendo, y la integración tiene que saber quién manda. En una tienda de Carboneras con bañistas en la puerta lo lógico es que gane el mostrador: lo que está en la mano de un cliente ya no existe para la web. Programaríamos ese criterio, un colchón mínimo para tallas sueltas y el caso de la conexión caída, que con el comercio lleno no puede detener la caja. Cada movimiento quedaría anotado con su origen.',
        noConviene:
          '¿TPV y tienda son de la misma marca y existe conexión oficial? Úsala. Y si el recuento físico lleva años sin hacerse, toca contar antes de sincronizar.',
        codigo: [
          "tpv.on('ticket', async function (t) {",
          '  for (const u of t.lineas)',
          "    await cola.add('restar', u, {",
          '      jobId: t.id + u.sku });',
          '});',
        ],
        flujo: ['Ticket TPV', 'Cola', 'Stock web', 'Recuento'],
        preguntas: [
          {
            q: '¿Qué pasa si se corta internet con la tienda llena?',
            a: 'La caja sigue cobrando y los tickets se acumulan. Al volver la línea, la cola los procesa en orden y la web se pone al día. Durante ese rato podría entrar un pedido de algo agotado; por eso se deja un margen en las referencias delicadas.',
          },
          {
            q: '¿Qué TPV o tiendas online se pueden integrar?',
            a: 'Los que tengan API, webhooks o, al menos, una exportación automática. Shopify, WooCommerce y PrestaShop lo permiten; en los TPV hay de todo. Dinos marca y versión y te contestamos si se puede, con qué límites y si el proveedor exige un módulo aparte.',
          },
        ],
      },
      astro: {
        subtitulo: 'Un catálogo de parajes con mucha fotografía que se abre igual de bien desde una productora.',
        description:
          'Desarrollo Astro en Carboneras: convertimos portfolios y catálogos pesados en sitios estáticos veloces, en varios idiomas y sin perder las URLs actuales.',
        negocio: 'Localizaciones y servicios de rodaje',
        encargo:
          'Enseñamos calas, ramblas y naves a productoras de fuera. Nuestra galería pesa una barbaridad, carga a trompicones y al final acabo mandando enlaces de descarga que caducan.',
        solucion: [
          'Ordenaríamos el archivo de imágenes por paraje, acceso, luz y permisos necesarios, en fichas de texto que el equipo pueda ampliar.',
          'Astro generaría cada localización con fotos en el tamaño justo, carga progresiva y versión inglesa, a partir de esas mismas fichas.',
          'Las páginas que ya circulan entre productoras mantendrían su dirección; las selecciones privadas tendrían un enlace propio fuera de buscadores.',
        ],
        desarrollo:
          'Desde que Lawrence de Arabia pasó por El Algarrobico, este tramo de costa de Carboneras se vende en imágenes, y eso en una web significa megas. El desarrollo consiste en servir cada foto a la medida de la pantalla y en construir las fichas una vez, de manera que un jefe de localizaciones en Londres no espere. Añadiríamos un filtro por tipo de paisaje y orientación que funciona sin servidor, y un aviso claro de que dentro del Parque Natural rodar exige autorización.',
        noConviene:
          'Si necesitas que cada productora entre con usuario, comente y apruebe tomas, eso pide una aplicación. Con diez parajes fijos, un dosier cuidado en PDF cumple.',
        codigo: [
          'const { id } = Astro.params;',
          "const f = await getEntry('calas', id);",
          'const foto = await getImage({',
          '  src: f.data.portada, width: 1600 });',
          'const permiso = f.data.autorizacion;',
        ],
        flujo: ['Archivo fotos', 'Fichas', 'Tamaños', 'Catálogo'],
        preguntas: [
          {
            q: '¿Se puede publicar un paraje sin indicar su ubicación exacta?',
            a: 'Sí. La ficha distingue entre datos visibles e internos: el acceso en coche, la distancia al pueblo o el nombre pueden mostrarse y las coordenadas quedar fuera del sitio. Como las páginas se generan de antemano, lo que no se incluye no viaja escondido en el código.',
          },
          {
            q: 'Hablamos con equipos extranjeros, ¿cómo se traduce el catálogo?',
            a: 'Cada ficha tendría un archivo por idioma y el sistema avisa cuando uno se queda atrasado respecto al original. La traducción puede hacerla tu equipo o un profesional. También se guardan términos fijos, como rambla o cortijo, para que no se traduzcan cada vez distinto.',
          },
        ],
      },
      nextjs: {
        subtitulo: 'Página de servicios para compras y zona con la documentación que exige cada planta.',
        description:
          'Programador Next.js en Carboneras: web de servicios que posiciona y zona privada con documentación, trabajadores y caducidades para empresas industriales.',
        negocio: 'Montajes y mantenimiento industrial',
        encargo:
          'Trabajamos en plantas donde cada parada nos piden seguros, formación y reconocimientos de todo el personal. Lo mando por correo y siempre hay un certificado que venció la semana anterior.',
        solucion: [
          'La cara pública explicaría cada especialidad, soldadura, montaje o andamios, con páginas propias que un responsable de compras pueda localizar y reenviar.',
          'La zona privada reuniría trabajadores, equipos y documentos con su vencimiento, y permitiría abrir una carpeta temporal por planta y parada.',
          'Una tarea diaria revisaría fechas y avisaría a quien corresponda antes de que caduque algo, sin perseguir a nadie por teléfono.',
        ],
        desarrollo:
          'La misma empresa necesita que la encuentren y que la dejen entrar. Con Next.js ambas cosas salen de un único proyecto: el escaparate usa datos generales y la zona interna, los de cada persona, protegidos en el servidor. En Carboneras, con el puerto industrial y la desaladora a un paso, una parada puede concentrar mucho personal eventual, y el alta de un trabajador debería poder hacerse desde la furgoneta. La carpeta compartida con la planta se cerraría sola al terminar los trabajos.',
        noConviene:
          'Cuando todas tus plantas obligan a usar su propia plataforma de coordinación, un repositorio más duplica tareas. En ese caso encaja mejor automatizar la subida de documentos.',
        codigo: [
          'const gente = await db.turno(parada);',
          'const faltan = gente.filter(caducado);',
          'if (faltan[0]) return Aviso(faltan);',
          'const url = await carpeta(parada);',
          'return Acceso({ gente, url, hasta });',
        ],
        flujo: ['Documento', 'Caducidad', 'Carpeta planta', 'Acceso'],
        preguntas: [
          {
            q: '¿Puede la planta ver los documentos sin crear usuarios?',
            a: 'Sí, mediante un enlace que caduca y que solo muestra lo de esa parada. Quedaría anotado cuándo se abrió y qué se descargó. Para información médica se enseñaría únicamente el apto y su fecha, nunca el informe, salvo que vuestro servicio de prevención indique otra cosa.',
          },
          {
            q: '¿Es mejor una aplicación comercial de CAE o un desarrollo propio?',
            a: 'Si vuestros clientes ya imponen una, hay que usarla. Lo propio sirve cuando trabajáis con varias y falta un sitio de donde copiar todo ordenado, o cuando además queréis que la web traiga trabajo. Podemos revisar juntos el listado de plantas y ver qué predomina.',
          },
        ],
      },
      javascript: {
        subtitulo: 'Un configurador en tu página que descarta combinaciones imposibles antes de que te escriban.',
        description:
          'Programador JavaScript en Carboneras: configuradores, simuladores y formularios con reglas que se incrustan en tu web actual sin tocar el resto del sitio.',
        negocio: 'Toldos y carpintería de aluminio',
        encargo:
          'Me piden por la web toldos que con este viento no puedo montar, o ventanas sin medidas. Contesto cada mensaje explicando lo mismo y muchos ni responden.',
        solucion: [
          'El visitante elegiría tipo, medidas, orientación y distancia al mar, con un dibujo que cambia mientras marca cada opción.',
          'Las reglas ocultarían lo que no corresponde: ciertos brazos según la salida, acabados lacados para primera línea, motor a partir de cierto ancho.',
          'El resultado te llegaría resumido con una referencia y fotos del hueco, y el cliente conservaría un enlace para retomarlo después.',
        ],
        desarrollo:
          'Es JavaScript sin armazón: un archivo que se carga en la página del producto y convive con tu gestor. Las dependencias entre opciones vendrían de una tabla que mantienes tú, porque sabes qué aluminio aguanta el salitre de la bahía y qué lona se rinde en un ático de Carboneras abierto a levante. Nuestro trabajo es que la tabla mande, que funcione con el pulgar y que no bloquee al que solo quiere preguntar. Tampoco daría importes: prepararía una visita con fundamento.',
        noConviene:
          'Quien fabrica todo a medida sin patrones repetidos notará que un configurador encorseta. Para tres modelos con dos colores, unas buenas fotos y un formulario breve funcionan igual.',
        codigo: [
          "const reglas = await cargar('toldos');",
          'function opciones(el) {',
          '  const r = reglas[el.tipo][el.zona];',
          '  return r.brazos.concat(r.acabados);',
          '}',
        ],
        flujo: ['Medidas', 'Reglas', 'Dibujo', 'Visita'],
        preguntas: [
          {
            q: '¿Puedo cambiar las opciones cuando el fabricante renueva catálogo?',
            a: 'Sí, esa es la idea de separar las reglas del código. Editas una hoja con modelos, límites y acabados, y el configurador se adapta. Si el fabricante introduce algo que depende de un dato nuevo, como el tipo de anclaje, habría que programar ese campo.',
          },
          {
            q: '¿Un desarrollador puede añadirlo a una web de Wix o PrestaShop?',
            a: 'En PrestaShop sí, como módulo o bloque. En Wix hay restricciones, pero permite incrustar código en un recuadro, con menos control sobre la altura y la medición. Mirando tu plan actual sabremos si compensa o si es mejor enlazar a una página aparte.',
          },
        ],
      },
      python: {
        subtitulo: 'Reservas, patrones y estado del mar cruzados en la hoja que miras cada mañana.',
        description:
          'Programador Python en Carboneras: informes y cuadres automáticos con Excel, correo y datos de AEMET para empresas de actividades, comercio y servicios.',
        negocio: 'Paseos en barco por la costa',
        encargo:
          'Apunto salidas en un Excel, otras entran por la web y el resto por teléfono. A las ocho intento casar pasajeros, patrón y parte del mar antes de que lleguen al muelle.',
        solucion: [
          'Un script reuniría Excel, correos de reserva y lista telefónica en una tabla por salida, señalando nombres repetidos o plazas de más.',
          'Descargaría la predicción marítima de AEMET y la pondría junto a cada horario, con los umbrales de viento y ola que fijes.',
          'A primera hora saldría una hoja imprimible con pasajeros, patrón asignado y salidas en duda; cancelar seguiría siendo decisión tuya.',
        ],
        desarrollo:
          'En un negocio que navega frente a la isla de San Andrés y la Playa de los Muertos, el dato llega por cuatro caminos y se decide en diez minutos. Python junta esos caminos sin obligarte a cambiar de herramienta: respeta el Excel, lee el correo y consulta la fuente oficial. Con los cierres de cada jornada se formaría además un histórico propio de Carboneras, útil para ver qué franjas se caen por levante y planificar turnos de la siguiente temporada.',
        noConviene:
          'Con todas las plazas en un único sistema de reservas, pide su informe antes de programar. Ningún script sustituye el criterio del patrón sobre la mar.',
        codigo: [
          'salidas = unir(excel, correo, tel)',
          "mar = aemet.costera(zona='Almería')",
          "salidas['viento'] = mar.a_las(salidas)",
          'duda = salidas.viento.gt(tope)',
          "salidas[duda].to_excel('revisar.xlsx')",
        ],
        flujo: ['Tres listas', 'Cruce', 'Estado del mar', 'Hoja del día'],
        preguntas: [
          {
            q: '¿Los datos de AEMET se pueden usar en un programa propio?',
            a: 'Sí, AEMET ofrece un servicio de datos abiertos con clave, y pide citar la fuente. El script descargaría el boletín y lo guardaría con su hora, para saber qué información tenías al decidir. Si el servicio no responde, la hoja lo dirá en vez de inventarlo.',
          },
          {
            q: '¿Puede avisar él mismo a los pasajeros si se suspende?',
            a: 'Puede preparar los mensajes y dejarlos listos; enviarlos exige que alguien confirme. Suspender tiene consecuencias de cobro y de imagen, así que preferimos un botón. Más adelante, si todo va fino, se automatizan avisos menores, como un cambio de punto de embarque.',
          },
        ],
      },
      genai: {
        subtitulo: 'Mensajes y audios de avisos convertidos en partes ordenados, pendientes siempre de tu visto bueno.',
        description:
          'Desarrollo con IA generativa en Carboneras: lectura de mensajes y audios, clasificación de avisos y borradores de respuesta con revisión humana obligatoria.',
        negocio: 'Fontanería y averías del hogar',
        encargo:
          'Entre averías escucho audios de tres minutos para saber si es una cisterna o un calentador, y si está en La Serrata o en Los Patricios. Algunos los oigo tarde.',
        solucion: [
          'Cada audio o mensaje se transcribiría y un modelo sacaría núcleo, tipo de avería, material probable y teléfono, marcando lo que no conste.',
          'El parte propuesto entraría en tu lista junto al original; con un toque lo confirmas, lo corriges o pides el dato que falta.',
          'Los avisos con agua corriendo, olor a gas o una persona mayor sola subirían arriba por reglas fijas, sin depender del modelo.',
        ],
        desarrollo:
          'El tiempo se va en el trayecto: ir a El Argamasón sin la pieza supone volver. Un modelo de lenguaje no arregla grifos, pero puede leer lo que el vecino cuenta a trozos y preparar la lista de lo que conviene cargar. Programaríamos la recogida desde WhatsApp Business, la transcripción y una ficha pensada para mirar con las manos mojadas. Si el aviso llega en inglés desde una casa alquilada de Carboneras, la ficha mostraría ambas versiones para que contestes con seguridad.',
        noConviene:
          'Si recibes pocos avisos y casi todos por llamada, contestar sigue siendo mejor. No debe diagnosticar instalaciones de gas ni prometer horas de llegada en tu nombre.',
        codigo: [
          'texto = transcribir(audio)',
          "campos = ['nucleo', 'averia', 'pieza']",
          'ficha = modelo.extraer(texto, campos)',
          "ficha['urgente'] = regla_agua(texto)",
          'partes.proponer(ficha, original=audio)',
        ],
        flujo: ['Audio', 'Transcripción', 'Parte propuesto', 'Visita'],
        preguntas: [
          {
            q: '¿Entiende acentos, ruido de calle y mensajes a medias?',
            a: 'Lo intenta y no siempre acierta. Con viento o voces superpuestas la transcripción empeora, y por eso el audio original queda a un toque. Antes de usarlo a diario lo probaríamos con mensajes tuyos antiguos para saber en qué casos conviene ignorar la propuesta.',
          },
          {
            q: '¿Qué necesito para conectar WhatsApp con este sistema?',
            a: 'Una cuenta de WhatsApp Business con acceso a su API y un número dado de alta en ella. Es un trámite con Meta a tu nombre. Mientras se resuelve, puedes reenviar los audios a un correo y el resto funcionaría igual, con un paso más.',
          },
        ],
      },
    },
  },
};
