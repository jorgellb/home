/* Contenido de /diseno-web/<pueblo>/. Lo pinta PlantillaPuebloWeb.astro.

   Fuentes, por prioridad:
   1. pueblos-web/lote-*.ts — texto escrito a mano para la página de 2026-11
      (40 municipios indexables): una intención de búsqueda por bloque.
   2. textos-pueblos.ts — entradilla y bloque local del municipio.
   3. landings.ts — datos heredados: sectores y descripción, solo en los
      municipios sin texto propio (noindex). Sus «lugares» no se publican:
      llevaban récords y cifras sin fuente.
   Los testimonios heredados no se publican: no hay forma de verificarlos. */
import type { NombreIcono } from '../../components/sitio/iconos';
import type { Pueblo } from '../pueblos-almeria';
import type { Plataforma } from '../pueblos-web/tipos';
import { getLanding } from '../landings';
import { esPuebloIndexable } from '../pueblos-indexables';
import { BASE, cercanosWeb, territorioDe } from '../territorio';
import { codigoPostalDe } from '../codigos-postales';
import { getPuebloIT, HUB_IT } from '../servicios-it';
import { proyectos } from '../proyectos';
import { TEXTOS_PUEBLOS } from '../textos-pueblos';
import { oficial } from '../municipios-oficiales';
import { WEB_LOCAL, sectoresDe } from '../pueblos-web';
import { anclaPueblo, titulares, tituloSeo } from '../pueblos-web/titulares';
import { sinPrecios, preguntasSinPrecios } from '../../lib/pueblo';

export interface ContenidoPuebloWeb {
  ruta: string;
  slug: string;
  nombre: string;
  comarca: string;
  km: number | null;
  noindex: boolean;
  seo: { title: string; description: string };
  t: ReturnType<typeof titulares>;
  subtitulo: string;
  entradilla: string;
  puntos: string[];
  datos: { k: string; v: string; nota?: string }[];
  nucleos: string[];
  profesional: string[];
  negocios: string[];
  estructuras: { negocio: string; icono: NombreIcono; paginas: string[]; clave: string }[];
  sectores: { t: string; d: string }[];
  diferencia: { t: string; d: string }[];
  desarrollo: string[];
  plataformas: { nombre: Plataforma; caso: string }[];
  tienda: { parrafos: string[]; productos: string[]; destinos: string[] };
  seoLocal: { parrafos: string[]; busquedas: string[] };
  local?: { titulo: string; parrafos: string[] };
  cerca: string[];
  casos: string[];
  preguntas: { q: string; a: string }[];
  servicios: { nombre: string; href: string; d: string }[];
  vecinos: { nombre: string; href: string; km: number }[];
}

const enMinuscula = (t: string, propios: string[] = []) =>
  propios.reduce((s, p) => s.replace(p.toLowerCase(), p), t.toLowerCase());
const lista = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} y ${l.at(-1)}` : (l[0] ?? ''));

/* Redacción de reserva para los municipios sin texto escrito a mano. Son
   noindex: se construye con sus datos propios y no pretende posicionar. */
function reserva(p: Pueblo, km: number | null, vecinos: string[], sectores: { t: string; d: string }[]) {
  const n = p.nombre;
  const of = oficial(p.slug);
  const nombres = sectores.map((s) => enMinuscula(s.t, [n, p.comarca, 'Almería', 'Alpujarra', 'Filabres', 'Andarax', 'Almanzora', 'Sierra Nevada']));
  const gente = of?.poblacion ? `${of.poblacion.toLocaleString('es-ES')} habitantes` : 'pocos habitantes';
  const par = (p.slug.length + n.length) % 2 === 0;
  const landing = getLanding(p);
  const panorama = landing.panorama.map(sinPrecios).filter(Boolean);
  const distancia = km === null ? 'Trabajamos desde Vera' : `Trabajamos desde Vera, a unos ${km} km en línea recta`;
  return {
    subtitulo: par ? `Creación de páginas web para ${lista(nombres.slice(0, 2)) || 'negocios locales'}` : `Desarrollo de páginas web para ${lista(nombres.slice(0, 2)) || 'empresas y autónomos'}`,
    profesional: [
      ...(panorama.slice(0, 1).length ? panorama.slice(0, 1) : [`${n} pertenece a ${p.comarca} y tiene ${gente}${of?.altitud ? `, a ${of.altitud} metros de altitud` : ''}. ${sinPrecios(p.descripcion)}.`]),
      `En un municipio de ${gente} casi nadie llega por casualidad: quien busca ${nombres[0] ?? 'un servicio'} lo hace desde ${lista(vecinos.slice(0, 2)) || 'fuera'} o desde más lejos. Por eso una web de ${n} tiene que decir pronto qué ofreces, cómo se llega y cómo se contacta.`,
    ],
    diferencia: [
      { t: 'Un estudio de la provincia', d: `${distancia}. Conocemos ${p.comarca} y no hace falta explicarnos dónde queda ${n}.` },
      { t: 'Hablas con quien la hace', d: 'La persona que te atiende diseña y programa la web. Sin comerciales de por medio.' },
      { t: 'Tamaño adecuado', d: `Para un negocio de ${n} suelen bastar pocas páginas bien escritas. No vendemos secciones que nadie va a leer.` },
      { t: 'Todo a tu nombre', d: 'Dominio, código y contenidos quedan registrados a nombre de tu negocio, sin permanencia.' },
    ],
    desarrollo: [
      `Crear una página web en ${n} empieza por una conversación: a qué te dedicas, quién te compra y qué tiene que pasar cuando alguien entra en la web. Con eso preparamos el mapa de páginas y una propuesta cerrada por escrito.`,
      `${panorama[1] ?? `Después recogemos fotos y textos, apruebas el diseño y la programamos para que cargue rápido en el móvil, también con la cobertura irregular de ${p.comarca}.`}`,
    ],
    plataformas: [
      { nombre: 'Astro' as Plataforma, caso: `Para presentar un negocio de ${n} con pocas páginas y sin mantenimiento. Muy rápida; no es la opción si publicas a diario.` },
      { nombre: 'WordPress' as Plataforma, caso: 'Cuando quieres escribir noticias o cambiar textos tú. Pide actualizaciones regulares, que podemos llevar nosotros.' },
      { nombre: 'WooCommerce' as Plataforma, caso: `Para vender producto de ${p.comarca} con un catálogo corto y envíos a la península.` },
      { nombre: 'App web a medida' as Plataforma, caso: 'Reservas, fichas de clientes o rutas que no caben en una web normal. Solo si la gestión diaria lo justifica.' },
    ],
    tienda: [
      `Quien produce o elabora en ${n} no depende del paso por la puerta si puede enviar. Una tienda online pequeña, con fichas que cuenten el origen y unos gastos de envío claros, abre mercado fuera de ${p.comarca}.`,
    ],
    seo: [
      `Las búsquedas sobre ${n} mezclan el nombre del pueblo con un servicio o una actividad. Trabajamos una página por cada cosa que ofreces, la ficha de Google y los datos de contacto coherentes en toda la red.`,
    ],
    cerca: [
      `${distancia}${km !== null && km < 45 ? ', así que podemos vernos en persona o por videollamada' : '; lo habitual es llevar el proyecto por videollamada'}. También rediseñamos páginas web antiguas y nos ocupamos del mantenimiento.`,
    ],
  };
}

export function contenidoWebPueblo(p: Pueblo): ContenidoPuebloWeb {
  const n = p.nombre;
  const l = getLanding(p);
  const texto = TEXTOS_PUEBLOS[p.slug];
  const web = WEB_LOCAL[p.slug];
  const of = oficial(p.slug);
  const km = territorioDe(p.slug)?.kmDesdeBase ?? null;
  const cp = codigoPostalDe(p.slug);
  const it = getPuebloIT(p.slug);
  const cercanos = cercanosWeb(p.slug, 8);
  const sectores = sectoresDe(p).map((s) => ({ t: s.nombre, d: s.d }));
  const r = reserva(p, km, cercanos.map((v) => v.pueblo.nombre), sectores);

  const datos: ContenidoPuebloWeb['datos'] = [];
  if (of?.poblacion) datos.push({ k: 'Población', v: `${of.poblacion.toLocaleString('es-ES')} hab.`, nota: `INE ${of.anio}` });
  if (cp) datos.push({ k: 'Código postal', v: cp });
  if (of?.altitud) datos.push({ k: 'Altitud', v: `${of.altitud.toLocaleString('es-ES')} m` });
  if (of?.superficie) datos.push({ k: 'Término municipal', v: `${of.superficie} km²` });
  datos.push({ k: 'Desde nuestro estudio', v: p.slug === BASE.slug ? 'Aquí mismo' : `${km} km`, nota: p.slug === BASE.slug ? 'Ctra. de Ronda, 82' : 'en línea recta' });

  // Casos: primero los del municipio; después, los de municipios cercanos.
  const orden = [p.slug, ...cercanos.map((v) => v.pueblo.slug)];
  const casos = proyectos
    .map((c) => ({ id: c.id, pos: c.municipio ? orden.indexOf(c.municipio) : -1 }))
    .sort((a, b) => (a.pos < 0 ? 99 : a.pos) - (b.pos < 0 ? 99 : b.pos))
    .slice(0, 3)
    .map((c) => c.id);

  const preguntas = web
    ? preguntasSinPrecios([...web.preguntas, ...(texto?.preguntas ?? [])]).slice(0, 7)
    : preguntasSinPrecios([...(texto?.preguntas ?? []), ...l.faq]).slice(0, 5);

  const servicios = [
    ...(it ? [{ nombre: `Informático en ${n}`, href: `${HUB_IT}${p.slug}/`, d: 'Equipos, redes y copias con visita el mismo día' }] : []),
    ...(esPuebloIndexable(p.slug) ? [{ nombre: p.slug === 'almeria' ? 'Programador web en Almería' : `Programador web en ${n}`, href: p.slug === 'almeria' ? '/programador-web/' : `/programador-web/zona/${p.slug}/`, d: 'Cambios y desarrollo sobre la web que ya tienes' }] : []),
    { nombre: `Grabación con dron en ${n}`, href: `/audiovisual/grabacion-dron/${p.slug}/`, d: 'Fotografía y vídeo aéreo' },
    { nombre: 'Desarrollo web a medida', href: '/desarrollo-web/', d: 'Qué incluye una web hecha con nosotros' },
    { nombre: 'Tiendas online', href: '/soluciones/ecommerce/', d: 'Catálogo, pagos y envíos' },
    { nombre: 'Marketing y SEO', href: '/marketing/', d: 'Posicionamiento y fichas de Google' },
    { nombre: 'Mantenimiento web', href: '/soporte/', d: 'Copias, seguridad y cambios' },
  ].slice(0, 6);

  return {
    ruta: `/diseno-web/${p.slug}/`,
    slug: p.slug,
    nombre: n,
    comarca: p.comarca,
    km,
    noindex: !l.indexable,
    seo: {
      title: tituloSeo(p.slug, n),
      description: web?.description ?? texto?.description ?? `Diseño web en ${n} (${p.comarca}) y creación de páginas web para empresas y autónomos. Estudio en Vera, trato directo y sin permanencia.`,
    },
    t: titulares(p.slug, n),
    subtitulo: web?.subtitulo ?? r.subtitulo,
    entradilla: sinPrecios(texto?.entradilla ?? l.lead),
    puntos: texto?.puntos ?? [`Pensada para quien busca en ${n} desde el móvil`, 'Diseño a medida, sin plantillas', 'Dominio, código y contenidos a tu nombre'],
    datos,
    nucleos: (of?.nucleos ?? []).map((x) => x.n).filter((x) => x !== n).slice(0, 7),
    profesional: web?.profesional ?? r.profesional,
    negocios: web ? [] : sectores.map((s) => s.t),
    estructuras: web?.estructuras ?? [],
    sectores: web ? [] : sectores,
    diferencia: web?.diferencia ?? r.diferencia,
    desarrollo: web?.desarrollo ?? r.desarrollo,
    plataformas: web?.plataformas ?? r.plataformas,
    tienda: web?.tienda ?? { parrafos: r.tienda, productos: [], destinos: [] },
    seoLocal: web?.seo ?? { parrafos: r.seo, busquedas: [] },
    local: texto ? { titulo: texto.tituloLocal ?? `${n}, de cerca`, parrafos: texto.local.map(sinPrecios).filter(Boolean) } : undefined,
    cerca: web?.cerca ?? r.cerca,
    casos,
    preguntas,
    servicios,
    vecinos: cercanos.map((v, i) => ({ nombre: anclaPueblo(v.pueblo.slug, v.pueblo.nombre, i), href: `/diseno-web/${v.pueblo.slug}/`, km: v.km })),
  };
}
