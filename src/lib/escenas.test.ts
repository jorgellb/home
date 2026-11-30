import { describe, expect, it } from 'vitest';
import { escena, ESCENAS } from './escenas';
import { dibujarEscenaPueblo } from './escenas-pueblos';
import { pueblos } from '../data/pueblos-almeria';
import { escenasDe, fichaEscena, WEB_LOCAL } from '../data/pueblos-web';
import { RECETAS } from '../data/pueblos-web/recetas';
import { titulares, tituloSeo } from '../data/pueblos-web/titulares';
import { PUEBLOS_WEB } from '../data/pueblos-indexables';

/* Las ilustraciones isométricas sustituyen a las fotos y a los SVG hechos a
   mano de las landings antiguas: si una escena deja de generarse, la página
   se queda sin su imagen principal. */

describe('escenas isométricas', () => {
  for (const nombre of ESCENAS) {
    it(`«${nombre}» genera un SVG con viewBox y medidas válidas`, () => {
      const { html, ancho, alto } = escena(nombre);
      expect(html).toMatch(/^<svg class="iso /);
      expect(html).toMatch(/viewBox="-?\d+ -?\d+ \d+ \d+"/);
      expect(ancho).toBeGreaterThan(100);
      expect(alto).toBeGreaterThan(100);
      expect(html).not.toMatch(/NaN|undefined/);
    });
  }

  it('sin título es decorativa y con título es accesible', () => {
    expect(escena('web').html).toContain('aria-hidden="true"');
    expect(escena('web', { titulo: 'Una web' }).html).toContain('role="img" aria-label="Una web"');
  });

  it('el SVG independiente lleva su CSS y es XML válido en lo básico', () => {
    for (const nombre of ESCENAS) {
      const { html } = escena(nombre, { independiente: true });
      expect(html).toContain('xmlns="http://www.w3.org/2000/svg"');
      expect(html).toMatch(/<defs><style>[^<]*@keyframes iso-flota/);
      // Un & suelto rompe el SVG cuando se sirve como imagen.
      expect(html).not.toMatch(/&(?!amp;|lt;|gt;|quot;|#)/);
    }
  });

  it('solo anima con transform y opacity (clases iso-*)', () => {
    const { html } = escena('web');
    expect(html).toMatch(/class="iso-flota"/);
    expect(html).not.toMatch(/<animate|<script/);
  });
});

describe('ilustraciones de cada municipio', () => {
  it('cada municipio tiene receta y ninguna se repite', () => {
    const claves = pueblos.map((p) => JSON.stringify(RECETAS[p.slug]));
    expect(claves.every(Boolean)).toBe(true);
    expect(new Set(claves).size).toBe(pueblos.length);
  });

  it('cada escena de cada sección es distinta entre municipios y válida', () => {
    const vistas = new Map<string, string>();
    for (const p of pueblos) {
      for (const nombre of escenasDe(p)) {
        const { html } = dibujarEscenaPueblo(nombre, fichaEscena(p), true);
        expect(html).not.toMatch(/NaN|undefined/);
        expect(html).not.toMatch(/&(?!amp;|lt;|gt;|quot;|#)/);
        // Los ids internos cambian en cada escena: se quitan para comparar el dibujo.
        const dibujo = nombre + html.replace(/i[0-9a-z]+-[a-z]+\d+/g, '');
        expect(vistas.get(dibujo), `${p.slug}/${nombre}`).toBeUndefined();
        vistas.set(dibujo, p.slug);
      }
    }
  });
});

describe('landings de diseño web', () => {
  it('todo municipio indexable tiene contenido escrito a mano', () => {
    for (const slug of PUEBLOS_WEB) expect(WEB_LOCAL[slug], slug).toBeDefined();
  });

  it('los H1 son los acordados y el juego de titulares no se repite', () => {
    const juegos = pueblos.map((p) => {
      const t = titulares(p.slug, p.nombre);
      expect(t.h1).toBe(`Diseño Web ${p.nombre}`);
      expect(t.h1Desarrollo).toBe(`Desarrollo de Páginas Web en ${p.nombre}`);
      const { h1, h1Desarrollo, ...resto } = titulares(p.slug, 'X');
      return JSON.stringify(resto);
    });
    expect(new Set(juegos).size).toBe(pueblos.length);
  });

  it('el título cabe en el resultado de Google', () => {
    for (const p of pueblos) expect(`${tituloSeo(p.slug, p.nombre)} | Platanito Rico`.length, p.slug).toBeLessThanOrEqual(62);
  });
});
