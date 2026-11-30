/* Une el contenido escrito a mano de cada municipio y prepara la ficha que
   usan las ilustraciones (src/lib/escenas-pueblos.ts). */
import type { FichaEscena, NombreEscenaPueblo } from '../../lib/escenas-pueblos';
import { semilla, sinPrecios } from '../../lib/pueblo';
import type { Pueblo } from '../pueblos-almeria';
import { getLanding } from '../landings';
import { BASE, cercanosWeb } from '../territorio';
import { PRODUCTO_DE, RECETAS } from './recetas';
import type { WebLocal } from './tipos';
import { LOTE_1 } from './lote-1';
import { LOTE_2 } from './lote-2';
import { LOTE_3 } from './lote-3';
import { LOTE_4 } from './lote-4';
import { LOTE_5 } from './lote-5';

export const WEB_LOCAL: Record<string, WebLocal> = { ...LOTE_1, ...LOTE_2, ...LOTE_3, ...LOTE_4, ...LOTE_5 };

/** Primera parte de un nombre largo («Hostelería y Restauración» → «Hostelería»). */
const breve = (t: string) => sinPrecios(t).split(/ y | e |, | & | \/ |:| \(| — | – /)[0].trim();

const unicos = (l: string[]) => [...new Set(l.filter(Boolean))];

export function sectoresDe(p: Pueblo) {
  return getLanding(p).sectores.map((s) => ({ nombre: sinPrecios(s.nombre), d: sinPrecios(s.desc), etiquetas: s.tags.map(sinPrecios).filter(Boolean) }));
}

export function fichaEscena(p: Pueblo): FichaEscena {
  const web = WEB_LOCAL[p.slug];
  const receta = RECETAS[p.slug];
  const n = p.nombre;
  const sectores = sectoresDe(p);
  const vecinos = cercanosWeb(p.slug, 5).map((v) => v.pueblo);
  const negocios = unicos([...(web ? web.estructuras.map((x) => breve(x.negocio).split(/ (?:o|en|con|para|del?|al?) /)[0]) : sectores.map((s) => breve(s.nombre))), ...(web ? ['Autónomos'] : []), 'Comercio', 'Autónomos', 'Servicios', 'Hostelería']).slice(0, 4);
  const deLaReceta = unicos(receta.piezas.map((x) => PRODUCTO_DE[x] ?? ''));
  return {
    slug: p.slug,
    nombre: n,
    comarca: p.comarca,
    semilla: semilla(p.slug),
    receta,
    negocios,
    busquedas: web?.seo.busquedas ?? unicos([`casa rural en ${n}`, `dónde comer en ${n}`, `${breve(sectores[0]?.nombre ?? 'tienda').toLowerCase()} ${n}`, `qué ver en ${n}`]).map((t) => t.toLowerCase().replace(n.toLowerCase(), n)),
    productos: web?.tienda.productos ?? unicos([...deLaReceta, 'Artesanía', 'Regalos', 'Conservas']).slice(0, 4),
    destinos: web?.tienda.destinos ?? ['Almería', 'Murcia', 'Madrid'],
    plataformas: web?.plataformas.map((x) => x.nombre) ?? ['WordPress', 'WooCommerce', 'Astro', 'App web a medida'],
    estructuras: web?.estructuras ?? [],
    coords: p.coords ?? BASE.coords,
    poblacion: p.poblacion ?? 500,
    base: { nombre: BASE.nombre, coords: BASE.coords },
    vecinos: vecinos.map((v) => ({ nombre: v.nombre, coords: v.coords ?? BASE.coords, poblacion: v.poblacion ?? 500 })),
  };
}

/** Escenas que tiene cada municipio: las de estructura, solo si hay ejemplos escritos. */
export function escenasDe(p: Pueblo): NombreEscenaPueblo[] {
  const comunes: NombreEscenaPueblo[] = ['heroe', 'calle', 'resenas', 'diferencia', 'taller', 'plataformas', 'tienda', 'buscador', 'mapa', 'dudas'];
  return WEB_LOCAL[p.slug] ? [...comunes, 'estructura-1', 'estructura-2', 'estructura-3'] : comunes;
}
