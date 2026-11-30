/* Ilustraciones de las páginas locales de programación. */
import type { APIRoute } from 'astro';
import { PROG_LOCAL, TECS_LOCALES, fichaProg } from '../../../../../data/programador-local';
import type { TecLocal } from '../../../../../data/programador-local/tipos';
import { dibujarEscenaProg, ESCENAS_PROG, type NombreEscenaProg } from '../../../../../lib/escenas-programador-local';

export function getStaticPaths() {
  return [...TECS_LOCALES, 'zona' as const].flatMap((tec) =>
    Object.keys(PROG_LOCAL).flatMap((slug) => Object.keys(ESCENAS_PROG).map((escena) => ({ params: { tec, slug, escena } }))),
  );
}

export const GET: APIRoute = ({ params }) => {
  const { html } = dibujarEscenaProg(params.escena as NombreEscenaProg, fichaProg(params.tec as TecLocal | 'zona', params.slug!), true);
  return new Response(html, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
