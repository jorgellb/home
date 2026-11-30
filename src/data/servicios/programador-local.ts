/* Contenido de /programador-web/<tecnología>/<pueblo>/ y /programador-web/zona/<pueblo>/.
   Lo pinta PlantillaProgramador.astro. Dos H1 por página, como en /diseno-web/
   (decisión del cliente); los H2 rotan entre sinónimos. */
import { getPuebloBySlug, pueblos } from '../pueblos-almeria';
import { esPuebloIndexable, esPuebloWebIndexable } from '../pueblos-indexables';
import { cercanosWeb, territorioDe } from '../territorio';
import { TECNOLOGIAS, rutaLocal, rutaTecnologia } from '../tecnologias';
import { casosDe, objecionesDe } from '../programador-gate';
import { getPuebloIT, HUB_IT } from '../servicios-it';
import { NOMBRE_TEC, PROG_LOCAL, TECS_LOCALES } from '../programador-local';
import type { TecLocal } from '../programador-local/tipos';

export interface ContenidoProgramador {
  tipo: 'tec' | 'zona';
  tec: TecLocal | 'zona';
  slug: string;
  nombre: string;
  comarca: string;
  etiqueta: string;
  ruta: string;
  seo: { title: string; description: string };
  h1: string;
  h1Desarrollo: string;
  t: { encargo: string; recorrido: string; noConviene: string; otras: string; cerca: string; faq: string };
  subtitulo: string;
  parrafos: string[];
  ejemplo?: { negocio: string; encargo: string; solucion: string[] };
  encargos: { t: string; d: string }[];
  desarrollo: string[];
  codigo: string[];
  flujo: string[];
  noConviene?: string;
  servicios: string[];
  hub: { href: string; texto: string };
  casos: string[];
  otras: { href: string; nombre: string; d: string }[];
  vecinos: { href: string; nombre: string; km: number }[];
  enlaces: { href: string; nombre: string; d: string }[];
  preguntas: { q: string; a: string }[];
}

const ORDEN = new Map([...pueblos].sort((a, b) => a.slug.localeCompare(b.slug)).map((p, i) => [p.slug, i]));

type V = (t: string, n: string) => string;
const ENCARGO: V[] = [
  (t, n) => `Un encargo de ${t} en ${n}, paso a paso`,
  (t, n) => `Qué haría un programador ${t} en ${n}`,
  (t, n) => `Ejemplo de trabajo con ${t} para una empresa de ${n}`,
  (t, n) => `Un caso de desarrollo ${t} pensado para ${n}`,
  (t, n) => `Cómo se resuelve con ${t} un problema de ${n}`,
  (t) => `De la llamada al código: un encargo de ${t}`,
  (t, n) => `${t} aplicado a un negocio de ${n}`,
];
const RECORRIDO: V[] = [
  () => 'Por dónde pasa el dato',
  (t, n) => `El recorrido, de ${n} a la pantalla`,
  () => 'Antes y después del desarrollo',
  (t) => `Qué se automatiza con ${t}`,
  () => 'De hacerlo a mano a que salga solo',
];
const NO: V[] = [
  (t) => `Cuándo no te conviene ${t}`,
  (t, n) => `Si tu caso en ${n} no es este`,
  (t) => `Cuándo no usaríamos ${t}`,
  (t) => `Lo que ${t} no arregla`,
];
const OTRAS: V[] = [
  (_t, n) => `Otros desarrollos para empresas de ${n}`,
  (_t, n) => `Más programación a medida en ${n}`,
  (_t, n) => `Otras tecnologías con las que programamos en ${n}`,
  (_t, n) => `Programadores en ${n} para otros encargos`,
  (_t, n) => `Si en ${n} necesitas otra cosa`,
];
const CERCA: V[] = [
  (t, n) => `Programador ${t} cerca de ${n}`,
  (t, n) => `Desarrollador ${t} para ${n} y alrededores`,
  (t, n) => `${t} en los pueblos cercanos a ${n}`,
  (t, n) => `Desarrollo ${t} alrededor de ${n}`,
  (t, n) => `Empresa de desarrollo ${t} que trabaja en ${n}`,
];
const FAQ: V[] = [
  (t, n) => `Preguntas sobre ${t} en ${n}`,
  (t, n) => `Dudas al buscar programador ${t} en ${n}`,
  (t) => `FAQ: lo que se pregunta antes de programar con ${t}`,
  (t, n) => `Preguntas frecuentes de empresas de ${n}`,
  (t) => `Preguntas frecuentes sobre desarrollo ${t}`,
];

/* La página de zona habla de programación en general: sus titulares van aparte. */
const ZONA: Record<'encargo' | 'recorrido' | 'otras' | 'cerca' | 'faq', ((n: string) => string)[]> = {
  encargo: [
    (n) => `Qué encargan las empresas de ${n}`,
    (n) => `Trabajos de programación que salen en ${n}`,
    (n) => `Desarrollo web para empresas de ${n}: encargos típicos`,
    (n) => `Qué programamos para negocios de ${n}`,
    (n) => `Lo que se le pide a un programador web en ${n}`,
  ],
  recorrido: [
    () => 'De copiar a mano a que salga solo',
    (n) => `Así se automatiza una tarea en ${n}`,
    () => 'Antes y después de programarlo',
    () => 'El camino del dato, sin copiar ni pegar',
  ],
  otras: [
    (n) => `Programadores en ${n}, por tecnología`,
    (n) => `Elige la tecnología: programación en ${n}`,
    (n) => `Desarrolladores para cada encargo en ${n}`,
  ],
  cerca: [
    (n) => `Programador web cerca de ${n}`,
    (n) => `Desarrollador web para ${n} y alrededores`,
    (n) => `Empresa de desarrollo web que trabaja en ${n}`,
    (n) => `Programación web en los pueblos cercanos a ${n}`,
  ],
  faq: [
    (n) => `Dudas al buscar programador web en ${n}`,
    (n) => `Preguntas frecuentes sobre desarrollo web en ${n}`,
    (n) => `FAQ: programación a medida en ${n}`,
    (n) => `Preguntas de empresas de ${n} sobre programación`,
  ],
};

function titulares(tec: TecLocal | 'zona', slug: string, n: string) {
  const i = ORDEN.get(slug) ?? 0;
  if (tec === 'zona') {
    const z = (l: ((n: string) => string)[], a: number) => l[(i * a) % l.length](n);
    return { encargo: z(ZONA.encargo, 2), recorrido: z(ZONA.recorrido, 3), noConviene: '', otras: z(ZONA.otras, 1), cerca: z(ZONA.cerca, 1).replace('cerca de Vera', 'en Vera'), faq: z(ZONA.faq, 3) };
  }
  const k = TECS_LOCALES.indexOf(tec);
  const t = tec === 'genai' ? 'IA generativa' : NOMBRE_TEC[tec];
  const elegir = (l: V[], a: number, b: number) => l[(i * a + k * b) % l.length](t, n);
  return {
    encargo: elegir(ENCARGO, 3, 2).replace('programador IA generativa', 'programador de IA'),
    recorrido: elegir(RECORRIDO, 2, 3),
    noConviene: elegir(NO, 1, 3),
    otras: elegir(OTRAS, 3, 1),
    cerca: elegir(CERCA, 2, 1).replace('cerca de Vera', 'en Vera').replace(/(Programador|Desarrollador) IA generativa/, '$1 de IA'),
    faq: elegir(FAQ, 1, 2).replace('programador IA generativa', 'programador de IA'),
  };
}

const h1s = (tec: TecLocal | 'zona', n: string): [string, string] => {
  if (tec === 'zona') return [`Programador Web en ${n}`, `Desarrollo Web a Medida en ${n}`];
  if (tec === 'genai') return [`Programador de IA en ${n}`, `Desarrollo de Inteligencia Artificial en ${n}`];
  return [`Programador ${NOMBRE_TEC[tec]} en ${n}`, `Desarrollo ${NOMBRE_TEC[tec]} a Medida en ${n}`];
};

/** Título con la búsqueda principal y, si cabe, un sinónimo (62 con la marca). */
function titulo(tec: TecLocal | 'zona', slug: string, n: string) {
  const [h1] = h1s(tec, n);
  const i = (ORDEN.get(slug) ?? 0) + (tec === 'zona' ? 0 : TECS_LOCALES.indexOf(tec));
  const colas = [
    [': desarrollo a medida', ' a medida'],
    [' | Desarrollo web', ' y desarrollo'],
    [': integraciones', ' a medida'],
  ][i % 3];
  const cola = [...colas, ''].find((c) => `${h1}${c}`.length + 17 <= 62) ?? '';
  return `${h1}${cola}`;
}

function vecinosDe(slug: string, ruta: (s: string) => string, nombre: (n: string) => string) {
  return cercanosWeb(slug, 40)
    .filter((v) => esPuebloIndexable(v.pueblo.slug) && PROG_LOCAL[v.pueblo.slug])
    .slice(0, 6)
    .map((v) => ({ href: ruta(v.pueblo.slug), nombre: nombre(v.pueblo.nombre), km: v.km }));
}

function enlacesDe(slug: string, n: string) {
  return [
    ...(esPuebloWebIndexable(slug) ? [{ href: `/diseno-web/${slug}/`, nombre: `Diseño de páginas web en ${n}`, d: 'Si lo que falta es la web entera' }] : []),
    ...(getPuebloIT(slug) ? [{ href: `${HUB_IT}${slug}/`, nombre: `Informático en ${n}`, d: 'Equipos, redes y copias' }] : []),
  ];
}

export function contenidoTecnologia(tec: TecLocal, slug: string): ContenidoProgramador {
  const p = getPuebloBySlug(slug)!;
  const n = p.nombre;
  const t = TECNOLOGIAS[tec];
  const local = PROG_LOCAL[slug].tec[tec];
  const [h1, h1Desarrollo] = h1s(tec, n);
  const etiqueta = tec === 'genai' ? 'IA generativa' : NOMBRE_TEC[tec];
  return {
    tipo: 'tec', tec, slug, nombre: n, comarca: p.comarca, etiqueta,
    ruta: rutaLocal(tec, slug),
    seo: { title: titulo(tec, slug, n), description: local.description },
    h1, h1Desarrollo,
    t: titulares(tec, slug, n),
    subtitulo: local.subtitulo,
    parrafos: [],
    ejemplo: { negocio: local.negocio, encargo: local.encargo, solucion: local.solucion },
    encargos: [],
    desarrollo: [local.desarrollo],
    codigo: local.codigo,
    flujo: local.flujo,
    noConviene: local.noConviene,
    servicios: t.servicios.map((s) => s.titulo),
    hub: { href: rutaTecnologia(tec), texto: `Todo sobre ${etiqueta}` },
    casos: casosDe(slug, tec).map((c) => c.id),
    otras: [
      ...TECS_LOCALES.filter((x) => x !== tec).map((x) => ({ href: rutaLocal(x, slug), nombre: h1s(x, n)[0], d: PROG_LOCAL[slug].tec[x].negocio })),
      { href: `/programador-web/zona/${slug}/`, nombre: `Programador web en ${n}`, d: 'Todos los encargos del municipio' },
    ],
    vecinos: vecinosDe(slug, (s) => rutaLocal(tec, s), (x) => h1s(tec, x)[0]),
    enlaces: enlacesDe(slug, n),
    preguntas: local.preguntas,
  };
}

export function contenidoZona(slug: string): ContenidoProgramador {
  const p = getPuebloBySlug(slug)!;
  const n = p.nombre;
  const { zona, tec } = PROG_LOCAL[slug];
  const [h1, h1Desarrollo] = h1s('zona', n);
  return {
    tipo: 'zona', tec: 'zona', slug, nombre: n, comarca: p.comarca, etiqueta: 'Programador web',
    ruta: `/programador-web/zona/${slug}/`,
    seo: { title: titulo('zona', slug, n), description: zona.description },
    h1, h1Desarrollo,
    t: titulares('zona', slug, n),
    subtitulo: zona.subtitulo,
    parrafos: zona.parrafos,
    encargos: zona.encargos,
    desarrollo: zona.desarrollo,
    codigo: zona.codigo,
    flujo: zona.flujo,
    servicios: [],
    hub: { href: '/programador-web/', texto: 'Todas las tecnologías' },
    casos: casosDe(slug).map((c) => c.id),
    otras: TECS_LOCALES.map((x) => ({ href: rutaLocal(x, slug), nombre: h1s(x, n)[0], d: tec[x].negocio })),
    vecinos: vecinosDe(slug, (s) => `/programador-web/zona/${s}/`, (x) => `Programador web en ${x}`),
    enlaces: enlacesDe(slug, n),
    preguntas: [...zona.preguntas, ...objecionesDe(slug, 2)],
  };
}

export const kmDesdeVera = (slug: string) => territorioDe(slug)?.kmDesdeBase ?? null;
