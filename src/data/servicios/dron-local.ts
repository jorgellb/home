/* Contenido de /audiovisual/grabacion-dron/<pueblo>/ (lo pinta PlantillaDron).
   Dos H1 por página y H2 que rotan entre las búsquedas objetivo: empresa de
   drones, piloto de drones, vídeo aéreo, presupuesto de grabación con dron. */
import { semilla } from '../../lib/pueblo';
import { luzDe, type Luz } from '../../lib/escenas-dron';
import { pueblos, type Pueblo } from '../pueblos-almeria';
import { esPuebloWebIndexable } from '../pueblos-indexables';
import { oficial } from '../municipios-oficiales';
import { BASE, territorioDe } from '../territorio';
import { getPuebloIT, HUB_IT } from '../servicios-it';
import { DRON, cercanosDron } from '../dron';
import { videoDe } from '../dron/videos';
import { AEROPUERTO, COSTA, ESPACIO_PROTEGIDO, kmEntre } from '../dron/espacios';
import type { DronLocal } from '../dron/tipos';

export const HUB_DRON = '/audiovisual/grabacion-dron/';

export type Bloque = 'planos' | 'empresa' | 'piloto' | 'video' | 'presupuesto';

export interface ContenidoDron {
  slug: string;
  nombre: string;
  comarca: string;
  ruta: string;
  seo: { title: string; description: string };
  h1: string;
  h1Video: string;
  t: Record<'planos' | 'empresa' | 'piloto' | 'mapa' | 'montaje' | 'presupuesto' | 'cerca' | 'faq', string>;
  /** Diseño propio: portada, orden de los bloques, rejilla de planos y luz. */
  diseno: { portada: 'lado' | 'inverso' | 'centro' | 'tarjeta'; orden: Bloque[]; planos: 'rejilla' | 'zigzag' | 'protagonista'; luz: Luz };
  texto: DronLocal;
  video: ReturnType<typeof videoDe>;
  datos: { k: string; v: string }[];
  vecinos: { href: string; nombre: string; km: number }[];
  enlaces: { href: string; nombre: string; d: string }[];
}

const ORDEN = new Map([...pueblos].sort((a, b) => a.slug.localeCompare(b.slug)).map((p, i) => [p.slug, i]));
type V = (n: string) => string;

const PLANOS: V[] = [
  (n) => `Qué grabaríamos con dron en ${n}`,
  (n) => `Tres tomas aéreas de ${n}`,
  (n) => `Planos con dron en ${n}, uno a uno`,
  (n) => `Filmación aérea en ${n}: por dónde empezar`,
  (n) => `Ideas para un vídeo con dron en ${n}`,
  (n) => `Tu vídeo aéreo de ${n}, plano a plano`,
  (n) => `Grabar ${n} desde el aire`,
];
const EMPRESA: V[] = [
  (n) => `Quién contrata una empresa de drones en ${n}`,
  (n) => `Empresa de drones para negocios de ${n}`,
  (n) => `Tu empresa de grabación con dron en ${n}`,
  (n) => `Empresa de vídeo con drones en ${n}`,
  (n) => `Servicios con drones para empresas de ${n}`,
];
const PILOTO: V[] = [
  (n) => `Cómo vuela un piloto de drones en ${n}`,
  (n) => `Piloto de drones para volar en ${n}`,
  (n) => `Qué mira un piloto de drones en ${n}`,
  (n) => `Operador y piloto de drones en ${n}`,
  (n) => `Un piloto de drones que conoce ${n}`,
  (n) => `Dronista en ${n}: volar con criterio`,
];
const MAPA: V[] = [
  (n) => `¿Dónde se puede volar un dron en ${n}?`,
  (n) => `Zona de vuelo y permisos en ${n}`,
  (n) => `Volar un dron en ${n}: antes de despegar`,
  () => 'La zona, en el mapa',
];
const MONTAJE: V[] = [
  () => 'Del vuelo al vídeo terminado',
  () => 'Qué te entregamos',
  (n) => `Vídeo vertical y horizontal de ${n}`,
  () => 'Edición, color y versiones',
];
const PRESUPUESTO: V[] = [
  (n) => `Presupuesto de grabación con dron en ${n}`,
  (n) => `Pide presupuesto para grabar con dron en ${n}`,
  (n) => `Presupuesto de vídeo con dron en ${n}`,
  (n) => `Presupuesto de dron en ${n}: de qué depende`,
  (n) => `Presupuesto para fotografía y vídeo aéreo en ${n}`,
];
const CERCA: V[] = [
  (n) => `Grabación con dron cerca de ${n}`,
  (n) => `Drones en los pueblos vecinos de ${n}`,
  (n) => `También volamos alrededor de ${n}`,
  (n) => `Vídeo aéreo en la zona de ${n}`,
];
const FAQ: V[] = [
  (n) => `Preguntas sobre grabación con dron en ${n}`,
  (n) => `Dudas al contratar un dron en ${n}`,
  (n) => `FAQ: vídeo y fotografía con dron en ${n}`,
  (n) => `Antes de grabar con dron en ${n}`,
  (n) => `Preguntas frecuentes sobre drones en ${n}`,
];

const ORDENES: Bloque[][] = [
  ['planos', 'empresa', 'video', 'piloto', 'presupuesto'],
  ['empresa', 'planos', 'piloto', 'video', 'presupuesto'],
  ['planos', 'video', 'piloto', 'empresa', 'presupuesto'],
  ['piloto', 'planos', 'empresa', 'video', 'presupuesto'],
  ['planos', 'piloto', 'presupuesto', 'video', 'empresa'],
  ['empresa', 'video', 'planos', 'presupuesto', 'piloto'],
];

const ANCLAS: V[] = [
  (n) => `Grabación con dron en ${n}`,
  (n) => `Vídeo con dron en ${n}`,
  (n) => `Piloto de drones en ${n}`,
  (n) => `Empresa de drones en ${n}`,
  (n) => `Fotografía aérea en ${n}`,
  (n) => `Vídeo aéreo en ${n}`,
];
export const anclaDron = (slug: string, n: string, k = 0) => ANCLAS[((ORDEN.get(slug) ?? 0) + k) % ANCLAS.length](n);

/** Título con la búsqueda principal y un sinónimo si cabe (62 con la marca). */
export function tituloDron(slug: string, n: string): string {
  const i = ORDEN.get(slug) ?? 0;
  const colas = [
    [' | Empresa de drones', ' | Drones', ''],
    [' | Vídeo aéreo', ' | Drones', ''],
    [' | Piloto de drones', ' | Drones', ''],
    [': foto y vídeo aéreo', ' | Drones', ''],
  ][i % 4];
  const cola = colas.find((c) => `Grabación con Dron ${n}${c}`.length + 17 <= 62) ?? '';
  return `Grabación con Dron ${n}${cola}`;
}

const PORTADAS = ['lado', 'tarjeta', 'inverso', 'centro'] as const;
const REJILLAS = ['rejilla', 'zigzag', 'protagonista'] as const;

/* Reparto de maquetas: 4 portadas × 3 rejillas × 6 órdenes, sin que dos pueblos
   con la misma luz compartan combinación. Determinista: sale del slug. */
const MAQUETAS = (() => {
  const usadas = new Set<string>();
  const reparto = new Map<string, { portada: (typeof PORTADAS)[number]; planos: (typeof REJILLAS)[number]; orden: Bloque[] }>();
  for (const slug of ORDEN.keys()) {
    const luz = luzDe(semilla(slug));
    for (let k = 0, n = semilla(slug) % 72; k < 72; k++, n = (n + 31) % 72) {
      const clave = `${luz}:${n}`;
      if (usadas.has(clave)) continue;
      usadas.add(clave);
      reparto.set(slug, { portada: PORTADAS[n % 4], planos: REJILLAS[Math.floor(n / 4) % 3], orden: ORDENES[Math.floor(n / 12)] });
      break;
    }
  }
  return reparto;
})();

export function contenidoDron(p: Pueblo): ContenidoDron {
  const n = p.nombre;
  const texto = DRON[p.slug];
  const i = ORDEN.get(p.slug) ?? 0;
  const s = semilla(p.slug);
  const of = oficial(p.slug);
  const km = territorioDe(p.slug)?.kmDesdeBase ?? null;
  const kmAero = kmEntre(p.coords!, AEROPUERTO);
  const el = (l: V[], a: number, b = 0) => l[(i * a + b) % l.length](n);
  const datos = [
    ...(of?.altitud ? [{ k: 'Cota del casco', v: `${of.altitud.toLocaleString('es-ES')} m` }] : []),
    ...(of?.superficie ? [{ k: 'Término', v: `${of.superficie} km²` }] : []),
    { k: 'Litoral', v: COSTA.has(p.slug) ? 'Con costa' : 'Interior' },
    ...(ESPACIO_PROTEGIDO[p.slug] ? [{ k: 'Espacio protegido', v: ESPACIO_PROTEGIDO[p.slug] }] : []),
    ...(kmAero <= 35 ? [{ k: 'Aeropuerto de Almería', v: `a ${kmAero} km` }] : []),
    { k: 'Desde nuestro estudio', v: p.slug === BASE.slug ? 'Aquí mismo' : `${km} km` },
  ].slice(0, 5);

  return {
    slug: p.slug,
    nombre: n,
    comarca: p.comarca,
    ruta: `${HUB_DRON}${p.slug}/`,
    seo: { title: tituloDron(p.slug, n), description: texto.description },
    h1: `Grabación con Dron en ${n}`,
    h1Video: `Fotografía y Vídeo Aéreo en ${n}`,
    t: {
      planos: el(PLANOS, 3),
      empresa: el(EMPRESA, 2, 1),
      piloto: el(PILOTO, 5, 2),
      mapa: el(MAPA, 3, 1),
      montaje: el(MONTAJE, 1, 2),
      presupuesto: el(PRESUPUESTO, 3, 2),
      cerca: el(CERCA, 3),
      faq: el(FAQ, 2, 3),
    },
    diseno: {
      ...MAQUETAS.get(p.slug)!,
      luz: luzDe(s),
    },
    texto,
    video: videoDe(p.slug),
    datos,
    vecinos: cercanosDron(p.slug, 8).map((v, k) => ({ href: `${HUB_DRON}${v.pueblo.slug}/`, nombre: anclaDron(v.pueblo.slug, v.pueblo.nombre, k), km: v.km })),
    enlaces: [
      ...(esPuebloWebIndexable(p.slug) ? [{ href: `/diseno-web/${p.slug}/`, nombre: `Diseño web en ${n}`, d: 'Una web donde enseñar el vídeo' }] : []),
      ...(getPuebloIT(p.slug) ? [{ href: `${HUB_IT}${p.slug}/`, nombre: `Informático en ${n}`, d: 'Equipos, redes y copias' }] : []),
      { href: '/audiovisual/', nombre: 'Vídeo corporativo y tours 360°', d: 'Todo lo audiovisual' },
      { href: '/marketing/', nombre: 'Marketing y SEO local', d: 'Para que el vídeo lo vea quien compra' },
    ].slice(0, 4),
  };
}
