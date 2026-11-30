/* Máquinas isométricas del clúster de programación: una por tecnología, con su
   propia mecánica animada. Se dibujan en coordenadas locales (unos 160 × 120 de
   planta) y se colocan con Escena.en(), a tamaño grande o en miniatura. */
import type { Escena, Material, Punto3 } from './iso';
import { TINTA, VERDE, VERDE_2, PLATANO, CORAL, CIELO, BLANCO, GRIS, GRIS_2 } from './piezas';
import type { TecLocal } from '../data/programador-local/tipos';

const ACERO: Material = { arriba: '#C9D1CB', izquierda: '#A7B1AA', derecha: '#87928B', borde: '#6B766F' };
const NOCHE: Material = { arriba: '#3A4356', izquierda: '#262D3D', derecha: '#181D29', borde: '#10141D' };
const HIELO: Material = { arriba: '#E9F6FF', izquierda: '#CFE8F8', derecha: '#AFD5EE', borde: '#8BBBDB' };

/** Circunferencia en un plano: `xy` (suelo), `xz` (frente) o `yz` (lado). */
function aro(c: Punto3, radio: number, plano: 'xy' | 'xz' | 'yz', n = 28, giro = 0, aplastado = 1): Punto3[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + giro;
    const [u, v] = [Math.cos(a) * radio, Math.sin(a) * radio * aplastado];
    return plano === 'xy' ? [c[0] + u, c[1] + v, c[2]] : plano === 'xz' ? [c[0] + u, c[1], c[2] + v] : [c[0], c[1] + u, c[2] + v];
  });
}

/** Rueda dentada de frente (plano y constante). */
function rueda(e: Escena, c: Punto3, radio: number, dientes: number, relleno: string, borde: string, dur: number) {
  const pts = (y: number): Punto3[] =>
    Array.from({ length: dientes * 4 }, (_, i) => {
      const a = (i / (dientes * 4)) * Math.PI * 2;
      const rr = i % 4 < 2 ? radio : radio * 0.82;
      return [c[0] + Math.cos(a) * rr, y, c[2] + Math.sin(a) * rr];
    });
  e.grupo({ clase: 'iso-gira', duracion: dur }, (g) => {
    g.poli(pts(c[1] - 6), borde);
    g.poli(pts(c[1]), relleno, ` stroke="${borde}" stroke-width="1" stroke-linejoin="round"`);
    g.poli(aro([c[0], c[1] + 0.1, c[2]], radio * 0.42, 'xz', 20), borde);
    g.poli(aro([c[0], c[1] + 0.2, c[2]], radio * 0.26, 'xz', 16), '#FAFAF7');
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      g.esfera([c[0] + Math.cos(a) * radio * 0.62, c[1] + 0.3, c[2] + Math.sin(a) * radio * 0.62], radio * 0.07, borde, 'transparent');
    }
  });
}

/** Ventana web de pie. Devuelve la cota de su cara. */
function ventana(e: Escena, x: number, y: number, z: number, w: number, h: number, color: string, m: 'blanco' | 'tinta' = 'blanco') {
  e.caja({ x, y, z, w, d: 7, h, m, sombra: true });
  const f = y + 7.02;
  e.caraY(x + 3, f, z + h - 10, w - 6, 7.5, color);
  [CORAL, PLATANO, '#7FD1A2'].forEach((c, i) => e.caraY(x + 6 + i * 6, f + 0.05, z + h - 8, 3.4, 3.4, c));
  return f + 0.05;
}

const documento = (e: Escena, x: number, y: number, z: number, color = BLANCO) => {
  e.caja({ x, y, z, w: 20, d: 2, h: 26, m: { arriba: '#FFFFFF', izquierda: color, derecha: GRIS_2 }, brillo: false });
  [19, 14, 9].forEach((h, i) => e.caraY(x + 3, y + 2.02, z + h, 14 - i * 3, 2, GRIS_2));
};

/* ── WordPress: bloques que se enchufan a una web que ya existe ───── */

function wordpress(e: Escena) {
  e.caja({ x: 0, y: 0, z: 0, w: 168, d: 120, h: 8, m: 'tinta', sombra: true });
  e.losa(5, 5, 8.2, 158, 110, '#2C3128');
  const f = ventana(e, 14, 14, 8, 100, 78, '#2F5DB8');
  e.caraY(20, f, 42, 88, 22, '#DDE7F8');
  e.caraY(20, f, 14, 40, 22, '#FFF4CC');
  e.caraY(66, f, 14, 42, 22, '#DDF4E7');
  // Zócalo de conexiones: huecos y bloques
  const tonos = ['verde', 'platano', 'coral', 'azul', 'lila', 'menta'] as const;
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 3; i++) {
      const [x, y] = [20 + i * 34, 48 + j * 34];
      e.losa(x, y, 8.4, 28, 28, '#1C211A', ' stroke="#5A6153" stroke-width="1" stroke-dasharray="3 3"');
      const k = j * 3 + i;
      const bloque = (g: Escena, zz: number) => {
        g.caja({ x: x + 2, y: y + 2, z: zz, w: 24, d: 24, h: 14, m: tonos[k] });
        [[8, 8], [20, 8], [8, 20], [20, 20]].forEach(([a, b]) => g.cilindro(x + a, y + b, zz + 14, 3, 3, tonos[k]));
      };
      if (k === 4) e.grupo({ clase: 'iso-encaja', duracion: 5 }, (g) => bloque(g, 8.4));
      else if (k === 2) e.grupo({ clase: 'iso-encaja', retraso: 2.5, duracion: 5 }, (g) => bloque(g, 8.4));
      else bloque(e, 8.4);
      e.flujo([[x + 14, y + 2, 8.8], [x + 14, 44, 8.8], [64, 44, 8.8], [64, 22, 8.8]], PLATANO, { n: 1, duracion: 3 + k * 0.4, radio: 2.2 });
    }
  // Brazo que coloca
  e.caja({ x: 132, y: 34, z: 8, w: 24, d: 24, h: 12, m: ACERO });
  e.linea([144, 46, 20], [144, 46, 66], '#F0B82A', 6);
  e.grupo({ clase: 'iso-balanceo', duracion: 5 }, (g) => {
    g.linea([144, 46, 66], [112, 84, 72], '#F0B82A', 5);
    g.linea([112, 84, 72], [102, 96, 50], TINTA, 3);
    g.esfera([144, 46, 66], 5, TINTA);
    g.esfera([112, 84, 72], 4, TINTA);
  });
}

/* ── React: componentes que orbitan un estado común ───────────────── */

function react(e: Escena) {
  e.cilindro(80, 60, 0, 58, 8, NOCHE);
  e.cilindro(80, 60, 8, 50, 2, 'cielo');
  const c: Punto3 = [80, 60, 76];
  e.linea([80, 60, 10], [80, 60, 62], '#7DB2D8', 4);
  e.ondas(80, 60, 10, 40, '#6DB6E0');
  // Tres órbitas en planos distintos
  const orbitas: [Punto3[], string][] = [0, 1, 2].map((i) => {
    const a = (i * Math.PI) / 3;
    const pts: Punto3[] = Array.from({ length: 33 }, (_, k) => {
      const t = (k / 32) * Math.PI * 2;
      const [u, v] = [Math.cos(t) * 64, Math.sin(t) * 22];
      const [p, q] = [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)];
      return [c[0] + p * 0.72, c[1] - p * 0.72, c[2] + q];
    });
    return [pts, ['#4678DB', VERDE_2, CORAL][i]];
  });
  orbitas.forEach(([pts, color], i) => {
    e.ruta(pts, color, 2.2, ' stroke-opacity=".7"');
    e.flujo(pts, color, { n: 2, duracion: 5 + i, radio: 4.6 });
  });
  e.grupo({ clase: 'iso-latido', duracion: 3 }, (g) => g.esfera(c, 14, '#6DB6E0'));
  // Componentes: losetas que suben y bajan
  [[22, 96, 'azul'], [56, 112, 'platano'], [118, 92, 'verde'], [134, 46, 'coral']].forEach(([x, y, m], i) =>
    e.grupo({ clase: 'iso-salta', retraso: i * 0.7, duracion: 4 }, (g) => {
      g.caja({ x: x as number, y: y as number, z: 0, w: 34, d: 20, h: 12, m: m as 'azul', sombra: true });
      g.caraY((x as number) + 5, (y as number) + 20.02, 4, 18, 3, 'rgba(255,255,255,.85)');
    }),
  );
}

/* ── Node.js: el bucle de eventos entre dos sistemas ──────────────── */

function nodejs(e: Escena) {
  e.caja({ x: 0, y: 0, z: 0, w: 170, d: 118, h: 6, m: 'papel', sombra: true });
  // Pista del bucle
  const centro: Punto3 = [84, 62, 8];
  e.poli(aro([84, 62, 6.3], 50, 'xy', 36), '#16724A');
  e.poli(aro([84, 62, 6.5], 34, 'xy', 36), '#F6F5EF');
  e.ruta(aro(centro, 42, 'xy', 36), '#7CC4A0', 1.4, ' stroke-dasharray="4 6"');
  e.flujo(aro(centro, 42, 'xy', 36), PLATANO, { n: 5, duracion: 4.4, radio: 4.4 });
  // Dos sistemas a los lados
  e.caja({ x: 8, y: 8, z: 6, w: 36, d: 26, h: 52, m: 'tinta', sombra: true });
  [12, 26, 40].forEach((h, i) => {
    e.caraY(12, 34.02, h + 2, 28, 9, '#2C3128');
    e.grupo({ clase: 'iso-parpadeo', retraso: i * 0.4, duracion: 1.4 }, (g) => g.caraY(34, 34.05, h + 5, 3.4, 3.4, i % 2 ? '#45AE77' : PLATANO));
  });
  [0, 1, 2].forEach((i) => e.cilindro(150, 30, 6 + i * 13, 16, 11, i === 2 ? 'menta' : 'blanco'));
  // Núcleo hexagonal
  const hex = (zz: number, rr: number): Punto3[] => Array.from({ length: 6 }, (_, i) => [84 + Math.cos((i * Math.PI) / 3) * rr, 62 + Math.sin((i * Math.PI) / 3) * rr, zz]);
  const [bajo, alto] = [hex(8, 22), hex(62, 22)];
  [0, 1, 2].forEach((i) => e.poli([bajo[i], bajo[i + 1], alto[i + 1], alto[i]], ['#16724A', '#1E8A5A', '#0E5B3A'][i]));
  e.poli([bajo[5], bajo[0], alto[0], alto[5]], '#0E5B3A');
  e.poli(alto, '#3A9A6B', ' stroke="#8FD6B2" stroke-width="1"');
  e.grupo({ clase: 'iso-latido', duracion: 2.4 }, (g) => g.esfera([84, 62, 72], 9, PLATANO));
  e.arco([26, 22, 60], [78, 56, 66], 34, VERDE, { n: 3, duracion: 2.2 });
  e.arco([90, 66, 66], [150, 30, 48], 34, CORAL, { n: 3, duracion: 2.4 });
  // Cola de mensajes
  [0, 1, 2, 3].forEach((i) => e.grupo({ clase: 'iso-salta', retraso: i * 0.35, duracion: 3 }, (g) => g.caja({ x: 112 + i * 14, y: 96, z: 6, w: 11, d: 14, h: 9, m: (['platano', 'coral', 'azul', 'verde'] as const)[i] })));
}

/* ── Astro: un cohete ligero y sus islas ──────────────────────────── */

function astro(e: Escena) {
  e.cilindro(84, 64, 0, 46, 7, ACERO);
  e.cilindro(84, 64, 7, 34, 2, 'tinta');
  [[10, 20, 0], [128, 10, 0.8], [140, 84, 1.6], [16, 96, 2.2]].forEach(([x, y, t], i) =>
    e.grupo({ clase: 'iso-flota', retraso: t, duracion: 5 + i * 0.4 }, (g) => {
      g.poli([[x, y + 24, 26], [x + 30, y + 24, 26], [x + 15, y + 12, 8]], '#A39273');
      g.poli([[x + 30, y + 24, 26], [x + 30, y, 26], [x + 15, y + 12, 8]], '#86775B');
      g.caja({ x, y, z: 26, w: 30, d: 24, h: 5, m: { arriba: '#A9CB8B', izquierda: '#8DB56F', derecha: '#74995A' }, brillo: false });
      g.caja({ x: x + 6, y: y + 5, z: 31, w: 18, d: 12, h: 9, m: (['platano', 'verde', 'coral', 'azul'] as const)[i] });
    }),
  );
  e.grupo({ clase: 'iso-flota', duracion: 3.6 }, (g) => {
    g.grupo({ clase: 'iso-pulso', duracion: 0.7 }, (f) => {
      f.poli([[74, 74, 34], [94, 54, 34], [84, 64, 10]], '#FF9A2E');
      f.poli([[78, 70, 34], [90, 58, 34], [84, 64, 18]], '#FFE16B');
    });
    g.poli([[66, 82, 34], [74, 74, 34], [74, 74, 64]], '#C95432');
    g.poli([[94, 54, 34], [102, 46, 34], [94, 54, 64]], '#E86A47');
    g.cilindro(84, 64, 34, 13, 64, 'blanco');
    g.cilindro(84, 64, 44, 13.4, 6, 'coral');
    g.cilindro(84, 64, 84, 13.4, 4, 'verde');
    g.poli([[71, 77, 98], [97, 51, 98], [84, 64, 128]], '#FF8A68');
    g.poli([[84, 64, 94], [97, 51, 98], [84, 64, 128]], '#E86A47');
    g.esfera([88, 70, 74], 6.4, '#8FC1E0');
    g.poli([[80, 76, 34], [88, 70, 34], [84, 73, 60]], '#B5442A');
  });
}

/* ── Next.js: capas, del servidor a la pantalla ───────────────────── */

function nextjs(e: Escena) {
  const capa = (z: number, m: Material | 'tinta' | 'blanco', t: number, contenido: (g: Escena) => void) =>
    e.grupo({ clase: 'iso-flota', retraso: t, duracion: 5 }, (g) => {
      g.caja({ x: 22, y: 10, z, w: 124, d: 92, h: 7, m });
      contenido(g);
    });
  e.sombra(84, 58, 0, 70, 0.1);
  [[26, 98], [142, 98], [142, 14]].forEach(([x, y]) => e.linea([x, y, 4], [x, y, 118], '#8FA6B5', 1.6, ' stroke-dasharray="3 5"'));
  capa(2, 'tinta', 0, (g) => {
    for (let i = 0; i < 3; i++) {
      g.caja({ x: 34 + i * 36, y: 30, z: 9, w: 24, d: 40, h: 18, m: NOCHE });
      g.grupo({ clase: 'iso-parpadeo', retraso: i * 0.5, duracion: 1.5 }, (p) => p.caraY(38 + i * 36, 70.02, 16, 5, 5, i % 2 ? PLATANO : '#45AE77'));
    }
  });
  capa(48, HIELO, 0.7, (g) => {
    [0, 1, 2, 3].forEach((i) => g.caja({ x: 34 + i * 27, y: 26 + (i % 2) * 26, z: 55, w: 20, d: 20, h: 8, m: (['verde', 'platano', 'coral', 'azul'] as const)[i] }));
    g.ruta([[44, 46, 55.4], [72, 60, 55.4], [100, 46, 55.4], [126, 60, 55.4]], '#4678DB', 1.6, ' stroke-dasharray="3 4"');
  });
  capa(94, 'blanco', 1.4, (g) => {
    const f = ventana(g, 34, 26, 101, 58, 44, TINTA);
    g.caraY(39, f, 116, 46, 14, CIELO);
    g.caraY(39, f, 106, 24, 6, PLATANO);
    g.caja({ x: 104, y: 46, z: 101, w: 28, d: 8, h: 30, m: 'verde' });
    g.ruta([[110, 54.1, 131], [110, 54.1, 140], [118, 54.1, 144], [126, 54.1, 140], [126, 54.1, 131]], VERDE, 3.4);
    g.caraY(115, 54.2, 110, 6, 10, PLATANO);
  });
  [[50, 84], [84, 92], [118, 84]].forEach(([x, y], i) => e.flujo([[x, y, 12], [x, y, 56], [x, y, 102]], [VERDE, CORAL, '#4678DB'][i], { n: 3, duracion: 2.6 + i * 0.4, radio: 3 }));
}

/* ── JavaScript: engranajes dentro de la pieza ────────────────────── */

function javascript(e: Escena) {
  e.caja({ x: 0, y: 14, z: 0, w: 168, d: 80, h: 8, m: 'papel', sombra: true });
  e.caja({ x: 8, y: 24, z: 8, w: 152, d: 14, h: 100, m: 'platano', sombra: true });
  e.caraY(14, 38.02, 14, 140, 88, '#FFF8E0');
  e.textoCara([24, 38.1, 92], '{', { tamano: 46, color: '#D39C12', peso: 800 });
  e.textoCara([130, 38.1, 22], '}', { tamano: 46, color: '#D39C12', peso: 800 });
  rueda(e, [62, 44, 62], 30, 10, VERDE_2, '#0E5B3A', 9);
  rueda(e, [106, 46, 84], 19, 8, CORAL, '#C95432', 6);
  rueda(e, [104, 46, 40], 22, 8, '#4678DB', '#22479A', 7);
  [[78, 80], [120, 60], [40, 34]].forEach(([x, z], i) => e.grupo({ clase: 'iso-parpadeo', retraso: i * 0.4, duracion: 1.2 }, (g) => g.esfera([x, 50, z], 3, '#FFE16B')));
  // Palanca e interruptores
  e.caja({ x: 20, y: 62, z: 8, w: 40, d: 22, h: 10, m: 'tinta' });
  e.grupo({ clase: 'iso-balanceo', duracion: 2.6 }, (g) => {
    g.linea([40, 72, 18], [52, 68, 42], TINTA, 3.4);
    g.esfera([52, 68, 44], 6, CORAL);
  });
  [0, 1, 2].forEach((i) => {
    e.caja({ x: 82 + i * 24, y: 64, z: 8, w: 18, d: 18, h: 5, m: 'blanco' });
    e.grupo({ clase: 'iso-salta', retraso: i * 0.8, duracion: 3 }, (g) => g.caja({ x: 86 + i * 24, y: 68, z: 13, w: 10, d: 10, h: 7, m: (['verde', 'coral', 'azul'] as const)[i] }));
  });
}

/* ── Python: papeles que entran, informe que sale ─────────────────── */

function python(e: Escena) {
  e.caja({ x: 0, y: 48, z: 0, w: 176, d: 34, h: 12, m: 'tinta', sombra: true });
  e.losa(3, 51, 12.2, 170, 28, '#4A5245');
  for (let x = 10; x < 172; x += 14) e.linea([x, 51, 12.4], [x, 79, 12.4], '#5A6153', 1.2);
  e.recorte([[-6, 90, 10], [62, 90, 10], [62, 40, 10], [62, 40, 60], [-6, 40, 60], [-6, 90, 60]], (r) =>
    [0, 1].forEach((i) => r.viajero([[-26, 60, 13], [66, 60, 13]], { duracion: 5, retraso: -i * 2.5 }, (v) => documento(v, 0, 0, 0, i ? '#FFE2D8' : '#FFFFFF'))),
  );
  // Máquina con dos tubos entrelazados
  e.caja({ x: 60, y: 36, z: 0, w: 56, d: 58, h: 66, m: 'azul', sombra: true });
  e.caja({ x: 60, y: 36, z: 66, w: 56, d: 58, h: 8, m: 'platano' });
  e.caraY(68, 94.02, 12, 40, 26, '#1B2A4A');
  [0, 1, 2, 3].forEach((i) => e.grupo({ clase: 'iso-crece', retraso: i * 0.3, duracion: 3 }, (g) => g.caraY(72 + i * 9, 94.05, 14, 6, 8 + i * 4, i % 2 ? PLATANO : '#8FC1F0')));
  const helice = (fase: number): Punto3[] => Array.from({ length: 25 }, (_, i) => [88 + Math.cos(i * 0.55 + fase) * 15, 65 + Math.sin(i * 0.55 + fase) * 15, 76 + i * 2.2]);
  e.ruta(helice(0), '#4678DB', 5);
  e.ruta(helice(Math.PI), '#F0B82A', 5);
  e.flujo(helice(0), BLANCO, { n: 2, duracion: 3, radio: 2.4 });
  e.esfera([88 + Math.cos(13.2) * 15, 65 + Math.sin(13.2) * 15, 130], 5, '#4678DB');
  // Salida: gráfica e informe
  e.caja({ x: 128, y: 50, z: 12, w: 42, d: 30, h: 4, m: 'blanco' });
  [10, 18, 14, 26].forEach((h, i) => e.grupo({ clase: 'iso-crece', retraso: i * 0.4, duracion: 4 }, (g) => g.caja({ x: 131 + i * 10, y: 58, z: 16, w: 8, d: 10, h, m: (['menta', 'verde', 'platano', 'coral'] as const)[i] })));
  e.grupo({ clase: 'iso-aparece', duracion: 5 }, (g) => {
    g.caja({ x: 130, y: 92, z: 24, w: 38, d: 3, h: 26, m: 'blanco' });
    g.caraY(135, 95.1, 40, 26, 3, VERDE);
    [34, 29].forEach((h, i) => g.caraY(135, 95.1, h, 22 - i * 6, 2.2, GRIS_2));
  });
}

/* ── IA generativa: un modelo que propone y una persona que revisa ── */

function genai(e: Escena) {
  e.caja({ x: 0, y: 0, z: 0, w: 172, d: 118, h: 6, m: NOCHE, sombra: true });
  for (let i = 20; i < 172; i += 24) e.linea([i, 4, 6.3], [i, 114, 6.3], 'rgba(255,255,255,.12)', 1);
  for (let j = 18; j < 118; j += 24) e.linea([4, j, 6.3], [168, j, 6.3], 'rgba(255,255,255,.12)', 1);
  e.cilindro(84, 54, 6, 30, 8, 'lila');
  e.ondas(84, 54, 14, 36, '#B0A2EA');
  // Cristal facetado
  const [ax, ay] = [84, 54];
  const cintura: Punto3[] = [[ax - 22, ay + 22, 62], [ax + 4, ay + 26, 58], [ax + 26, ay + 4, 60], [ax + 22, ay - 22, 64]];
  const arriba: Punto3 = [ax, ay, 112];
  const abajo: Punto3 = [ax, ay, 26];
  e.grupo({ clase: 'iso-flota', duracion: 5 }, (g) => {
    const caras = ['#D0C6F6', '#B7A8F0', '#9584D6'];
    const bajas = ['#A898E6', '#8C7BD6', '#7463C2'];
    for (let i = 0; i < 3; i++) {
      g.poli([cintura[i], cintura[i + 1], arriba], caras[i], ' stroke="#fff" stroke-opacity=".6" stroke-width="1"');
      g.poli([cintura[i], cintura[i + 1], abajo], bajas[i], ' stroke="#fff" stroke-opacity=".35" stroke-width="1"');
    }
    g.grupo({ clase: 'iso-parpadeo', duracion: 2.6 }, (p) => p.poli([cintura[1], cintura[2], arriba], 'rgba(255,255,255,.5)'));
  });
  // Nodos alrededor
  const nodos: Punto3[] = [[34, 20, 60], [30, 84, 44], [138, 22, 72], [132, 88, 50], [84, 108, 34]];
  nodos.forEach((p, i) => {
    e.linea(p, [ax, ay, 66], 'rgba(176,162,234,.6)', 1.2, ' stroke-dasharray="3 4"');
    e.flujo([p, [ax, ay, 66]], PLATANO, { n: 1, duracion: 2.4 + i * 0.4, radio: 2.6 });
    e.grupo({ clase: 'iso-latido', retraso: i * 0.5, duracion: 3 }, (g) => g.esfera(p, 5, i % 2 ? '#8FC1F0' : '#FFCF3F'));
  });
  documento(e, 14, 30, 6);
  documento(e, 22, 40, 6, '#F3EEFF');
  // Persona que revisa y aprueba
  e.persona(140, 96, 6, 'verde', 0.8);
  e.grupo({ clase: 'iso-aparece', duracion: 5 }, (g) => {
    g.caja({ x: 112, y: 98, z: 54, w: 50, d: 4, h: 24, m: 'blanco' });
    g.caraY(118, 102.1, 68, 30, 3, GRIS);
    g.caraY(118, 102.1, 62, 22, 3, GRIS);
    g.textoCara([150, 102.2, 59], '✓', { tamano: 13, color: VERDE, peso: 800 });
  });
}

export const MAQUINAS: Record<TecLocal, (e: Escena) => void> = { wordpress, react, nodejs, astro, nextjs, javascript, python, genai };

export const COLOR_TEC: Record<TecLocal | 'zona', string> = {
  wordpress: '#2F5DB8', react: '#2C8FBF', nodejs: '#16724A', astro: '#E86A47', nextjs: '#262A22', javascript: '#B97A06', python: '#2F5DB8', genai: '#7463C2', zona: VERDE,
};
