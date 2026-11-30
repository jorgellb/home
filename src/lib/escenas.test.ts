import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { escena, ESCENAS } from './escenas';
import { dibujarEscenaPueblo } from './escenas-pueblos';
import { pueblos } from '../data/pueblos-almeria';
import { escenasDe, fichaEscena, WEB_LOCAL } from '../data/pueblos-web';
import { RECETAS } from '../data/pueblos-web/recetas';
import { titulares, tituloSeo } from '../data/pueblos-web/titulares';
import { PUEBLOS_WEB } from '../data/pueblos-indexables';
import { dibujarEscenaProg, ESCENAS_PROG, type NombreEscenaProg } from './escenas-programador-local';
import { fichaProg, PROG_LOCAL, TECS_LOCALES } from '../data/programador-local';
import { contenidoTecnologia, contenidoZona } from '../data/servicios/programador-local';
import { dibujarEscenaDron, ESCENAS_DRON, type NombreEscenaDron } from './escenas-dron';
import { DRON, fichaDron } from '../data/dron';
import { contenidoDron } from '../data/servicios/dron-local';
import { VIDEOS_DRON } from '../data/dron/videos';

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
      expect(html).toMatch(/<defs><style>/);
      // Cada animación usada lleva su regla y sus fotogramas, y ninguna de más.
      for (const c of ['iso-flota', 'iso-sube', 'iso-crece', 'iso-parpadeo', 'iso-balanceo', 'iso-aparece']) {
        expect(html.includes(`@keyframes ${c}`), `${nombre}/${c}`).toBe(new RegExp(`class="${c}"`).test(html));
      }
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

describe('páginas locales de programación', () => {
  const slugs = Object.keys(PROG_LOCAL);

  it('hay 24 municipios con las ocho tecnologías y un negocio distinto en cada una', () => {
    expect(slugs).toHaveLength(24);
    for (const slug of slugs) {
      const negocios = TECS_LOCALES.map((t) => PROG_LOCAL[slug].tec[t].negocio.toLowerCase());
      expect(new Set(negocios).size, slug).toBe(8);
    }
  });

  it('todas las escenas son distintas y válidas', () => {
    const vistas = new Map<string, string>();
    for (const tec of [...TECS_LOCALES, 'zona' as const])
      for (const slug of slugs)
        for (const nombre of Object.keys(ESCENAS_PROG) as NombreEscenaProg[]) {
          const { html } = dibujarEscenaProg(nombre, fichaProg(tec, slug), true);
          expect(html, `${tec}/${slug}/${nombre}`).not.toMatch(/NaN|undefined/);
          expect(html).not.toMatch(/&(?!amp;|lt;|gt;|quot;|#)/);
          const dibujo = nombre + html.replace(/i[0-9a-z]+-[a-z]+\d+/g, '');
          expect(vistas.get(dibujo), `${tec}/${slug}/${nombre}`).toBeUndefined();
          vistas.set(dibujo, `${tec}/${slug}`);
        }
  });

  it('dos H1 distintos, título que cabe y descripción única', () => {
    const textos = new Set<string>();
    for (const slug of slugs)
      for (const d of [contenidoZona(slug), ...TECS_LOCALES.map((t) => contenidoTecnologia(t, slug))]) {
        expect(d.h1).not.toBe(d.h1Desarrollo);
        expect(d.h1).toContain(d.nombre);
        expect(d.h1Desarrollo).toContain(d.nombre);
        expect(`${d.seo.title} | Platanito Rico`.length, d.seo.title).toBeLessThanOrEqual(67);
        for (const t of [d.seo.title, d.seo.description]) {
          expect(textos.has(t), t).toBe(false);
          textos.add(t);
        }
      }
  });
});

describe('grabación con dron por municipio', () => {
  it('los 97 municipios tienen texto propio completo', () => {
    for (const p of pueblos) {
      const d = DRON[p.slug];
      expect(d, p.slug).toBeDefined();
      expect(d.planos).toHaveLength(3);
      expect(d.negocios).toHaveLength(3);
      expect(d.preguntas.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('todas las escenas son distintas y válidas', () => {
    const vistas = new Map<string, string>();
    for (const p of pueblos)
      for (const nombre of Object.keys(ESCENAS_DRON) as NombreEscenaDron[]) {
        const { html } = dibujarEscenaDron(nombre, fichaDron(p.slug), true);
        expect(html, `${p.slug}/${nombre}`).not.toMatch(/NaN|undefined/);
        expect(html).not.toMatch(/&(?!amp;|lt;|gt;|quot;|#)/);
        const dibujo = nombre + html.replace(/i[0-9a-z]+-[a-z]+\d+/g, '');
        expect(vistas.get(dibujo), `${p.slug}/${nombre}`).toBeUndefined();
        vistas.set(dibujo, p.slug);
      }
  });

  it('ningún par de municipios comparte maqueta', () => {
    const maquetas = pueblos.map((p) => JSON.stringify(contenidoDron(p).diseno));
    expect(new Set(maquetas).size).toBe(pueblos.length);
  });

  it('dos H1 acordados, título que cabe y textos sin repetir', () => {
    const vistos = new Set<string>();
    for (const p of pueblos) {
      const d = contenidoDron(p);
      expect(d.h1).toBe(`Grabación con Dron en ${p.nombre}`);
      expect(d.h1Video).toBe(`Fotografía y Vídeo Aéreo en ${p.nombre}`);
      expect(`${d.seo.title} | Platanito Rico`.length, d.seo.title).toBeLessThanOrEqual(62);
      for (const t of [d.seo.title, d.seo.description, d.texto.entradilla, d.texto.vuelo]) {
        expect(vistos.has(t), t).toBe(false);
        vistos.add(t);
      }
    }
  });
});

describe('vídeos con dron', () => {
  it('apuntan a municipios reales y ninguno enseña dos muestras', () => {
    const slugs = new Set(pueblos.map((p) => p.slug));
    const usados = VIDEOS_DRON.flatMap((v) => [...(v.slug ? [v.slug] : []), ...Object.keys(v.cerca)]);
    for (const s of usados) expect(slugs.has(s), s).toBe(true);
    expect(new Set(usados).size).toBe(usados.length);
  });

  it('tienen sus miniaturas', () => {
    for (const v of VIDEOS_DRON)
      for (const f of ['.jpg', '-640.avif', '-1280.avif', '-640.webp', '-1280.webp']) expect(existsSync(`public/imagenes/dron/${v.imagen}${f}`), v.imagen + f).toBe(true);
  });
});
