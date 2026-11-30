/* Ilustraciones de cada municipio como SVG independientes: una por sección. */
import type { APIRoute } from 'astro';
import { pueblos, type Pueblo } from '../../../../data/pueblos-almeria';
import { escenasDe, fichaEscena } from '../../../../data/pueblos-web';
import { dibujarEscenaPueblo, type NombreEscenaPueblo } from '../../../../lib/escenas-pueblos';

export function getStaticPaths() {
  return pueblos.flatMap((p) => escenasDe(p).map((escena) => ({ params: { slug: p.slug, escena }, props: { p, escena } })));
}

export const GET: APIRoute = ({ props }) => {
  const { p, escena } = props as { p: Pueblo; escena: NombreEscenaPueblo };
  const { html } = dibujarEscenaPueblo(escena, fichaEscena(p), true);
  return new Response(html, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
