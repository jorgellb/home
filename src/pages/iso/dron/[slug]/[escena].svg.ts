/* Ilustraciones de las páginas de grabación con dron. */
import type { APIRoute } from 'astro';
import { DRON, fichaDron } from '../../../../data/dron';
import { dibujarEscenaDron, ESCENAS_DRON, type NombreEscenaDron } from '../../../../lib/escenas-dron';

export function getStaticPaths() {
  return Object.keys(DRON).flatMap((slug) => Object.keys(ESCENAS_DRON).map((escena) => ({ params: { slug, escena } })));
}

export const GET: APIRoute = ({ params }) => {
  const { html } = dibujarEscenaDron(params.escena as NombreEscenaDron, fichaDron(params.slug!), true);
  return new Response(html, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
