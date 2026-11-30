/* Contenido local de programación y ficha que usan sus ilustraciones. */
import type { FichaProg } from '../../lib/escenas-programador-local';
import { semilla } from '../../lib/pueblo';
import { getPuebloBySlug } from '../pueblos-almeria';
import { RECETAS } from '../pueblos-web/recetas';
import type { PuebloProg, TecLocal } from './tipos';
import { PROG_1 } from './lote-1';
import { PROG_2 } from './lote-2';
import { PROG_3 } from './lote-3';
import { PROG_4 } from './lote-4';
import { PROG_5 } from './lote-5';
import { PROG_6 } from './lote-6';

export const PROG_LOCAL: Record<string, PuebloProg> = { ...PROG_1, ...PROG_2, ...PROG_3, ...PROG_4, ...PROG_5, ...PROG_6 };

export const TECS_LOCALES: TecLocal[] = ['wordpress', 'react', 'nodejs', 'astro', 'nextjs', 'javascript', 'python', 'genai'];

/** Nombre corto que llevan los rótulos y los titulares. */
export const NOMBRE_TEC: Record<TecLocal, string> = {
  wordpress: 'WordPress', react: 'React', nodejs: 'Node.js', astro: 'Astro', nextjs: 'Next.js', javascript: 'JavaScript', python: 'Python', genai: 'IA',
};

export function fichaProg(tec: TecLocal | 'zona', slug: string): FichaProg {
  const p = getPuebloBySlug(slug)!;
  const local = PROG_LOCAL[slug];
  const datos = tec === 'zona' ? local.zona : local.tec[tec];
  return {
    slug,
    nombre: p.nombre,
    comarca: p.comarca,
    semilla: semilla(slug),
    receta: RECETAS[slug],
    tec,
    etiqueta: tec === 'zona' ? 'Programador web' : tec === 'genai' ? 'IA generativa' : NOMBRE_TEC[tec],
    orden: tec === 'zona' ? 8 : TECS_LOCALES.indexOf(tec),
    negocio: 'negocio' in datos ? datos.negocio : 'Empresas del municipio',
    flujo: datos.flujo,
    codigo: datos.codigo,
  };
}
