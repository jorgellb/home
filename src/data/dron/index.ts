/* Contenido local de grabación con dron y ficha que usan sus ilustraciones. */
import { movimientosDe, type FichaDron } from '../../lib/escenas-dron';
import { semilla } from '../../lib/pueblo';
import { pueblos, type Pueblo } from '../pueblos-almeria';
import { oficial } from '../municipios-oficiales';
import { RECETAS } from '../pueblos-web/recetas';
import { BASE } from '../territorio';
import { AEROPUERTO, ESPACIO_PROTEGIDO, kmEntre } from './espacios';
import type { DronLocal } from './tipos';
import { DRON_1 } from './lote-1';
import { DRON_2 } from './lote-2';
import { DRON_3 } from './lote-3';
import { DRON_4 } from './lote-4';
import { DRON_5 } from './lote-5';
import { DRON_6 } from './lote-6';

export const DRON: Record<string, DronLocal> = { ...DRON_1, ...DRON_2, ...DRON_3, ...DRON_4, ...DRON_5, ...DRON_6 };

/** Municipios más cercanos de los 97, por distancia real. */
export function cercanosDron(slug: string, maximo: number): { pueblo: Pueblo; km: number }[] {
  const p = pueblos.find((x) => x.slug === slug)!;
  return pueblos
    .filter((x) => x.slug !== slug && x.coords)
    .map((x) => ({ pueblo: x, km: kmEntre(p.coords!, x.coords!) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, maximo);
}

export function fichaDron(slug: string): FichaDron {
  const p = pueblos.find((x) => x.slug === slug)!;
  const d = DRON[slug];
  const coords = p.coords!;
  return {
    slug,
    nombre: p.nombre,
    comarca: p.comarca,
    semilla: semilla(slug),
    receta: RECETAS[slug],
    altitud: oficial(slug)?.altitud ?? 10,
    planos: d.planos.map((x) => x.t),
    movimientos: movimientosDe(d.planos),
    paradas: d.negocios.map((x) => x.t),
    coords,
    vecinos: cercanosDron(slug, 4).map((v) => ({ nombre: v.pueblo.nombre, coords: v.pueblo.coords! })),
    base: { nombre: BASE.nombre, coords: BASE.coords },
    aeropuerto: kmEntre(coords, AEROPUERTO) <= 35 ? AEROPUERTO : undefined,
    protegido: ESPACIO_PROTEGIDO[slug],
  };
}
