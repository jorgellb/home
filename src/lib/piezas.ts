/* Biblioteca de piezas isométricas de la provincia: monumentos, oficios,
   paisajes y vehículos. Cada pieza se dibuja en coordenadas locales (unos
   100 × 90 de planta) y se coloca con Escena.en(), así sirve igual de
   monumento en la portada que de maqueta en las demás secciones. */
import type { Escena, Material, Punto3 } from './iso';

export const TINTA = '#14160F';
export const VERDE = '#0E5B3A';
export const VERDE_2 = '#3A9A6B';
export const PLATANO = '#FFCF3F';
export const CORAL = '#FF7F5C';
export const CIELO = '#BFDFF4';
export const BLANCO = '#FFFFFF';
export const GRIS = '#E9EAE3';
export const GRIS_2 = '#D7D9CF';

const TEJA: Material = { arriba: '#E39A6F', izquierda: '#CF7A4E', derecha: '#B5623A', borde: '#994F2C' };
const ROCA: Material = { arriba: '#D9CDB4', izquierda: '#BFAF8F', derecha: '#A39273', borde: '#86775B' };
const TIERRA: Material = { arriba: '#E6CFA3', izquierda: '#D2B57F', derecha: '#B99962', borde: '#9A7E4C' };
const MADERA: Material = { arriba: '#C99A66', izquierda: '#A97A48', derecha: '#8B6035', borde: '#6E4A27' };
const HIERRO: Material = { arriba: '#8C9389', izquierda: '#6B7268', derecha: '#51574E', borde: '#3D4339' };
const MARMOL: Material = { arriba: '#FFFFFF', izquierda: '#F1F3F3', derecha: '#DDE2E3', borde: '#C2CACC' };
const AGUA = '#9FD0EC';
const AGUA_2 = '#CFE6F5';

export type Dibujo = (e: Escena) => void;

/* ── Elementos básicos ────────────────────────────────────────────── */

/** Montaña de dos caras, con nieve opcional. */
export function monte(e: Escena, x: number, y: number, z: number, w: number, d: number, h: number, { a = '#A9CDB4', b = '#86B596', nieve = false }: { a?: string; b?: string; nieve?: boolean } = {}) {
  const c: Punto3 = [x + w * 0.45, y + d * 0.45, z + h];
  const p1: Punto3 = [x, y + d, z];
  const p2: Punto3 = [x + w, y + d, z];
  const p3: Punto3 = [x + w, y, z];
  e.poli([p1, p2, c], a);
  e.poli([p2, p3, c], b);
  if (nieve) {
    const t = 0.34;
    const m = (p: Punto3): Punto3 => [c[0] + (p[0] - c[0]) * t, c[1] + (p[1] - c[1]) * t, c[2] + (p[2] - c[2]) * t];
    const [n1, n2, n3] = [m(p1), m(p2), m(p3)];
    const z1: Punto3 = [(n1[0] + n2[0]) / 2, (n1[1] + n2[1]) / 2, n1[2] + h * 0.08];
    e.poli([n1, z1, n2, c], '#FFFFFF');
    e.poli([n2, n3, c], '#E6EEF2');
  }
}

/** Tejado a dos aguas sobre una planta rectangular (cumbrera a lo largo de x). */
export function tejado(e: Escena, x: number, y: number, z: number, w: number, d: number, h: number, m: Material = TEJA) {
  const c1: Punto3 = [x, y + d / 2, z + h];
  const c2: Punto3 = [x + w, y + d / 2, z + h];
  const t = ` stroke="${m.borde}" stroke-width=".8" stroke-linejoin="round"`;
  e.poli([[x + w, y, z], [x + w, y + d, z], c2], m.derecha, t);
  e.poli([[x, y + d, z], [x + w, y + d, z], c2, c1], m.izquierda, t);
}

/** Muro o torre con almenas en las dos aristas visibles. */
function almenas(e: Escena, x: number, y: number, z: number, w: number, d: number, m: Material | 'arena' = 'arena', paso = 8) {
  for (let j = 0; j + 4 <= d - 4; j += paso) e.caja({ x: x + w - 4, y: y + j, z, w: 4, d: 4, h: 5, m, brillo: false });
  for (let i = 0; i + 4 <= w; i += paso) e.caja({ x: x + i, y: y + d - 4, z, w: 4, d: 4, h: 5, m, brillo: false });
}

function torre(e: Escena, x: number, y: number, z: number, w: number, h: number, m: Material | 'arena' = 'arena') {
  e.caja({ x, y, z, w, d: w, h, m, sombra: true });
  e.caraY(x + w / 2 - 2, y + w + 0.01, z + h * 0.6, 4, 8, '#6E5F45');
  e.caraX(x + w + 0.01, y + w / 2 - 2, z + h * 0.6, 4, 8, '#6E5F45');
  almenas(e, x, y, z + h, w, w, m);
}

export function palmera(e: Escena, x: number, y: number, z: number, k = 1, retraso = 0) {
  e.sombra(x + 4, y, z, 12 * k, 0.06);
  e.linea([x, y, z], [x + 2, y - 1, z + 34 * k], '#A97A48', 3.4 * k);
  e.grupo({ clase: 'iso-balanceo', retraso }, (g) => {
    const c: Punto3 = [x + 2, y - 1, z + 34 * k];
    const hojas: [number, number][] = [[14, 0], [-14, 0], [0, 14], [0, -14], [11, -11], [-11, 11]];
    hojas.forEach(([a, b], i) =>
      g.ruta([c, [c[0] + a * 0.6 * k, c[1] + b * 0.6 * k, c[2] + 7 * k], [c[0] + a * k, c[1] + b * k, c[2] - 3 * k]], i % 2 ? '#45AE77' : '#2E8A5F', 3 * k),
    );
  });
}

export function cipres(e: Escena, x: number, y: number, z: number, k = 1) {
  e.cilindro(x, y, z, 2 * k, 4 * k, MADERA);
  e.poli([[x - 5 * k, y + 5 * k, z + 4 * k], [x + 5 * k, y - 5 * k, z + 4 * k], [x, y, z + 34 * k]], '#2E7A55');
  e.poli([[x, y, z + 4 * k], [x + 5 * k, y - 5 * k, z + 4 * k], [x, y, z + 34 * k]], '#1F5E40');
}

export function copa(e: Escena, x: number, y: number, z: number, k: number, color: string, claro: string, retraso = 0) {
  e.sombra(x + 3, y, z, 9 * k, 0.06);
  e.cilindro(x, y, z, 2.4 * k, 8 * k, MADERA);
  e.grupo({ clase: 'iso-balanceo', retraso }, (g) => {
    g.esfera([x, y, z + 16 * k], 10 * k, color);
    g.esfera([x + 3 * k, y - 3 * k, z + 22 * k], 6.5 * k, claro);
  });
}

export function casaBlanca(e: Escena, x: number, y: number, z: number, w = 30, d = 28, h = 26, puerta = '#93C3E5') {
  e.caja({ x, y, z, w, d, h, m: 'blanco', sombra: true });
  e.caraY(x + w / 2 - 3.5, y + d + 0.01, z, 7, 12, puerta);
  e.caraY(x + 4, y + d + 0.01, z + h - 11, 6, 6, CIELO);
  e.caraX(x + w + 0.01, y + d / 2 - 3, z + h - 12, 6, 7, CIELO);
  if (w > 26) e.caja({ x: x + 4, y: y + 4, z: z + h, w: w * 0.36, d: d * 0.4, h: 5, m: 'blanco' });
}

export function casaTeja(e: Escena, x: number, y: number, z: number, w = 30, d = 28, h = 20, puerta = '#A97A48') {
  e.caja({ x, y, z, w, d, h, m: 'papel', sombra: true });
  e.caraY(x + w / 2 - 3.5, y + d + 0.01, z, 7, 12, puerta);
  e.caraY(x + 4, y + d + 0.01, z + h - 10, 6, 6, '#8FB7CF');
  e.caraX(x + w + 0.01, y + d / 2 - 3, z + 8, 6, 7, '#8FB7CF');
  tejado(e, x - 2, y - 2, z + h, w + 4, d + 4, 11);
}

export function iglesia(e: Escena, x: number, y: number, z: number, k = 1, m: Material | 'arena' | 'blanco' = 'arena') {
  e.en(x, y, z, k, (g) => {
    g.caja({ x: 0, y: 0, z: 0, w: 22, d: 22, h: 62, m, sombra: true });
    g.caraY(7, 22.01, 44, 8, 11, '#5B5140');
    g.caraX(22.01, 7, 44, 8, 11, '#5B5140');
    g.caja({ x: 2, y: 2, z: 62, w: 18, d: 18, h: 5, m });
    g.poli([[2, 20, 67], [20, 20, 67], [11, 11, 84]], TEJA.izquierda);
    g.poli([[20, 20, 67], [20, 2, 67], [11, 11, 84]], TEJA.derecha);
    g.linea([11, 11, 84], [11, 11, 92], TINTA, 1.4);
    g.linea([8, 14, 89], [14, 8, 89], TINTA, 1.4);
    g.caja({ x: 22, y: 2, z: 0, w: 48, d: 26, h: 28, m, sombra: true });
    tejado(g, 22, 0, 28, 50, 30, 13);
    [32, 46, 60].forEach((i) => g.caraY(i, 28.01, 11, 4, 9, '#5B5140'));
    g.caraY(26, 28.01, 0, 8, 12, '#6E4A27');
  });
}

const bandera = (e: Escena, x: number, y: number, z: number, color = CORAL) => {
  e.linea([x, y, z], [x, y, z + 20], TINTA, 1.4);
  e.grupo({ clase: 'iso-balanceo', duracion: 3 }, (g) => g.poli([[x, y, z + 20], [x + 14, y, z + 17], [x, y, z + 12]], color));
};

const cajon = (e: Escena, x: number, y: number, z: number, frutos: string) => {
  e.caja({ x, y, z, w: 20, d: 14, h: 8, m: MADERA, brillo: false });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) e.esfera([x + 4 + i * 6, y + 4 + j * 6, z + 9], 3.4, frutos);
};

/* ── Monumentos y pueblos ─────────────────────────────────────────── */

const alcazaba: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 110, d: 84, h: 12, m: TIERRA, brillo: false });
  e.caja({ x: 8, y: 6, z: 12, w: 94, d: 66, h: 10, m: ROCA, brillo: false });
  torre(e, 12, 10, 22, 18, 46);
  e.caja({ x: 30, y: 14, z: 22, w: 56, d: 8, h: 26, m: 'arena' });
  almenas(e, 30, 14, 48, 56, 8);
  torre(e, 82, 8, 22, 18, 40);
  e.caja({ x: 14, y: 30, z: 22, w: 8, d: 28, h: 24, m: 'arena' });
  cipres(e, 44, 36, 22, 0.9);
  cipres(e, 56, 34, 22, 0.75);
  e.caja({ x: 34, y: 42, z: 22, w: 26, d: 16, h: 14, m: 'papel' });
  tejado(e, 33, 41, 36, 28, 18, 7);
  e.caja({ x: 22, y: 60, z: 22, w: 62, d: 8, h: 22, m: 'arena' });
  almenas(e, 22, 60, 44, 62, 8);
  torre(e, 10, 56, 22, 16, 34);
  torre(e, 82, 54, 22, 18, 36);
  e.caraY(46, 68.01, 22, 10, 15, '#6E5F45');
  bandera(e, 91, 17, 67);
};

const castillo: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 96, d: 84, h: 8, m: TIERRA, brillo: false });
  torre(e, 8, 8, 8, 22, 52);
  e.caja({ x: 30, y: 12, z: 8, w: 42, d: 10, h: 32, m: 'arena' });
  almenas(e, 30, 12, 40, 42, 10);
  torre(e, 68, 8, 8, 18, 40);
  e.caja({ x: 12, y: 30, z: 8, w: 10, d: 30, h: 30, m: 'arena' });
  e.caja({ x: 36, y: 32, z: 8, w: 28, d: 22, h: 46, m: 'arena', sombra: true });
  almenas(e, 36, 32, 54, 28, 22);
  e.caraY(47, 54.01, 32, 6, 10, '#6E5F45');
  e.caja({ x: 26, y: 60, z: 8, w: 46, d: 10, h: 28, m: 'arena' });
  almenas(e, 26, 60, 36, 46, 10);
  torre(e, 8, 56, 8, 18, 36);
  torre(e, 68, 56, 8, 18, 40);
  e.caraY(44, 70.01, 8, 12, 17, '#6E4A27');
  bandera(e, 50, 43, 54, PLATANO);
};

const torreon: Dibujo = (e) => {
  monte(e, 0, 0, 0, 100, 86, 36, { a: ROCA.izquierda, b: ROCA.derecha });
  e.caja({ x: 22, y: 20, z: 22, w: 50, d: 44, h: 8, m: ROCA, brillo: false });
  torre(e, 32, 24, 30, 28, 62);
  e.caraY(43, 52.01, 34, 7, 14, '#6E4A27');
  e.caja({ x: 22, y: 54, z: 30, w: 16, d: 10, h: 10, m: 'arena' });
  e.caja({ x: 58, y: 50, z: 30, w: 14, d: 12, h: 14, m: 'arena' });
  bandera(e, 46, 38, 92);
};

const castilloMarinero: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 96, d: 80, h: 8, m: ROCA, brillo: false });
  e.cilindro(16, 14, 8, 13, 34, 'arena');
  e.caja({ x: 14, y: 12, z: 8, w: 64, d: 52, h: 28, m: 'arena', sombra: true });
  almenas(e, 14, 12, 36, 64, 52);
  e.cilindro(78, 14, 8, 13, 34, 'arena');
  e.cilindro(16, 64, 8, 13, 34, 'arena');
  e.cilindro(78, 64, 8, 13, 36, 'arena');
  e.caraY(38, 64.01, 8, 14, 18, '#6E4A27');
  [26, 58].forEach((x) => e.caraY(x, 64.01, 22, 4, 6, '#6E5F45'));
  bandera(e, 46, 38, 36);
};

const palacioVelez: Dibujo = (e) => {
  monte(e, -6, -6, 0, 118, 100, 40, { a: ROCA.izquierda, b: ROCA.derecha });
  e.caja({ x: 14, y: 12, z: 18, w: 74, d: 60, h: 10, m: ROCA, brillo: false });
  torre(e, 18, 14, 28, 18, 46);
  torre(e, 48, 14, 28, 22, 66);
  e.caja({ x: 26, y: 32, z: 28, w: 46, d: 26, h: 34, m: 'arena', sombra: true });
  almenas(e, 26, 32, 62, 46, 26);
  [32, 44, 56].forEach((x) => e.caraY(x, 58.01, 44, 6, 11, '#6E5F45'));
  torre(e, 70, 26, 28, 18, 50);
  torre(e, 18, 50, 28, 16, 38);
  torre(e, 66, 52, 28, 16, 36);
  bandera(e, 59, 25, 94, PLATANO);
};

const puebloBlanco: Dibujo = (e) => {
  monte(e, -4, -6, 0, 120, 100, 30, { a: '#CFC2A0', b: '#B7A781' });
  const niveles: [number, number, number, number, number, number][] = [
    [46, 8, 54, 22, 20, 18], [66, 14, 44, 24, 20, 20], [26, 20, 40, 24, 22, 18],
    [84, 34, 28, 22, 22, 20], [50, 34, 32, 26, 22, 22], [16, 42, 24, 24, 22, 20],
    [74, 56, 14, 26, 22, 20], [42, 60, 14, 26, 22, 22], [10, 66, 8, 24, 20, 18],
  ];
  niveles.forEach(([x, y, z, w, d, h], i) => {
    e.caja({ x, y, z: 0, w, d, h: z, m: TIERRA, brillo: false, trazo: false });
    casaBlanca(e, x, y, z, w, d, h, i % 3 === 0 ? '#7FB8A0' : i % 3 === 1 ? '#93C3E5' : '#E7A07E');
  });
  e.caja({ x: 52, y: 14, z: 72, w: 10, d: 10, h: 18, m: 'blanco' });
  e.linea([57, 19, 90], [57, 19, 98], TINTA, 1.2);
};

const indalo: Dibujo = (e) => {
  e.caja({ x: 10, y: 24, z: 0, w: 74, d: 36, h: 8, m: ROCA, sombra: true });
  e.caja({ x: 18, y: 34, z: 8, w: 58, d: 12, h: 78, m: TIERRA, sombra: true });
  const y = 46.02;
  const c = '#8F3B1E';
  const L = (a: [number, number], b: [number, number], w = 3.2) => e.linea([a[0], y, a[1]], [b[0], y, b[1]], c, w);
  e.esfera([47, y, 58], 5, c, 'transparent');
  L([47, 54], [47, 34]);
  L([47, 34], [36, 16]);
  L([47, 34], [58, 16]);
  L([36, 16], [31, 16]);
  L([58, 16], [63, 16]);
  L([47, 48], [30, 46]);
  L([47, 48], [64, 46]);
  e.grupo({ clase: 'iso-latido', duracion: 4 }, (g) => g.ruta([[30, y, 46], [31, y, 60], [38, y, 70], [47, y, 74], [56, y, 70], [63, y, 60], [64, y, 46]], PLATANO, 3.4));
};

const iglesiaFortaleza: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 92, d: 78, h: 5, m: 'papel', brillo: false });
  torre(e, 8, 8, 5, 18, 50);
  torre(e, 64, 8, 5, 18, 50);
  e.caja({ x: 18, y: 16, z: 5, w: 56, d: 44, h: 38, m: 'arena', sombra: true });
  tejado(e, 18, 16, 43, 56, 44, 14);
  torre(e, 8, 50, 5, 18, 50);
  torre(e, 64, 50, 5, 18, 50);
  e.caraY(38, 60.01, 5, 14, 20, '#6E4A27');
  e.caraY(41, 60.01, 29, 8, 8, '#5B5140');
  e.linea([46, 38, 57], [46, 38, 68], TINTA, 1.4);
  e.linea([43, 41, 64], [49, 35, 64], TINTA, 1.4);
};

const plazaToros: Dibujo = (e) => {
  e.sombra(52, 46, 0, 46, 0.07);
  e.cilindro(48, 42, 0, 42, 26, 'blanco');
  e.cilindro(48, 42, 26, 36, 0.5, { arriba: '#E7A07E', izquierda: '#E7A07E', derecha: '#E7A07E' });
  e.cilindro(48, 42, 26.5, 27, 0.5, { arriba: '#F4DDA0', izquierda: '#F4DDA0', derecha: '#F4DDA0' });
  e.cilindro(48, 42, 27, 25, 0.4, { arriba: '#E9C877', izquierda: '#E9C877', derecha: '#E9C877' });
  for (let a = -0.15; a < 1.75; a += 0.27) {
    const x = 48 + Math.cos(a) * 42;
    const y = 42 + Math.sin(a) * 42;
    e.ruta([[x, y, 3], [x, y, 13]], '#C9803A', 4.5);
  }
  bandera(e, 18, 72, 26, CORAL);
  bandera(e, 78, 12, 26, PLATANO);
  e.grupo({ clase: 'iso-aparece', duracion: 6 }, (g) => g.esfera([48, 42, 34], 4, PLATANO));
};

const santuario: Dibujo = (e) => {
  monte(e, -8, -8, 0, 124, 106, 62, { a: '#B9B58E', b: '#9C966F' });
  e.caja({ x: 26, y: 22, z: 40, w: 48, d: 40, h: 8, m: ROCA, brillo: false });
  e.caja({ x: 32, y: 26, z: 48, w: 34, d: 28, h: 24, m: 'blanco', sombra: true });
  tejado(e, 30, 25, 72, 38, 30, 10);
  e.caja({ x: 56, y: 22, z: 48, w: 12, d: 12, h: 38, m: 'blanco' });
  e.poli([[56, 34, 86], [68, 34, 86], [62, 28, 98]], TEJA.izquierda);
  e.poli([[68, 34, 86], [68, 22, 86], [62, 28, 98]], TEJA.derecha);
  [38, 48, 56].forEach((x) => e.caraY(x, 54.01, 56, 4, 8, '#5B5140'));
  e.flujo([[8, 100, 2], [40, 88, 12], [20, 78, 22], [52, 70, 34], [48, 58, 46]], PLATANO, { n: 4, duracion: 7, guia: '#F4E7C0', radio: 2.6 });
};

const cabezaMarmol: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 96, d: 80, h: 6, m: 'papel', brillo: false });
  e.caja({ x: 8, y: 8, z: 6, w: 46, d: 30, h: 34, m: 'blanco', sombra: true });
  [14, 26, 38].forEach((x) => e.caraY(x, 38.01, 14, 7, 18, CIELO));
  e.caja({ x: 6, y: 6, z: 40, w: 50, d: 34, h: 4, m: 'verde' });
  e.caja({ x: 52, y: 44, z: 6, w: 30, d: 28, h: 12, m: MARMOL, sombra: true });
  e.cilindro(67, 58, 18, 9, 10, MARMOL);
  e.esfera([67, 58, 42], 17, '#F4F6F6');
  e.esfera([64, 55, 50], 13, '#E6EAEB');
  e.esfera([72, 63, 40], 2.2, '#C2CACC', 'transparent');
  e.ruta([[60, 66, 40], [66, 66, 37], [72, 60, 37]], '#C2CACC', 1.6);
  e.grupo({ clase: 'iso-latido', duracion: 4 }, (g) => g.esfera([67, 58, 62], 3, PLATANO));
};

const torreReloj: Dibujo = (e) => {
  e.caja({ x: 10, y: 10, z: 0, w: 76, d: 66, h: 5, m: 'papel', brillo: false });
  e.caja({ x: 36, y: 28, z: 5, w: 26, d: 26, h: 70, m: 'papel', sombra: true });
  e.caja({ x: 34, y: 26, z: 75, w: 30, d: 30, h: 4, m: TEJA });
  e.caja({ x: 38, y: 30, z: 79, w: 22, d: 22, h: 14, m: 'papel' });
  e.poli([[38, 52, 93], [60, 52, 93], [49, 41, 110]], TEJA.izquierda);
  e.poli([[60, 52, 93], [60, 30, 93], [49, 41, 110]], TEJA.derecha);
  e.caja({ x: 41, y: 54, z: 52, w: 16, d: 0.6, h: 16, m: 'blanco', brillo: false });
  e.linea([49, 54.7, 60], [49, 54.7, 66], TINTA, 1.6);
  e.grupo({ clase: 'iso-gira', duracion: 12 }, (g) => g.ruta([[43, 54.8, 60], [55, 54.8, 60]], CORAL, 1.6));
  e.caraY(45, 54.01, 5, 9, 14, '#6E4A27');
  e.caraX(62.01, 37, 54, 8, 12, '#5B5140');
  e.persona(22, 60, 5, 'verde', 0.6);
  e.persona(76, 64, 5, 'coral', 0.6);
};

/* ── Mar ──────────────────────────────────────────────────────────── */

const faro: Dibujo = (e) => {
  monte(e, 4, 4, 0, 88, 80, 20, { a: ROCA.izquierda, b: ROCA.derecha });
  e.caja({ x: 26, y: 24, z: 8, w: 40, d: 36, h: 10, m: ROCA, brillo: false });
  e.caja({ x: 30, y: 40, z: 18, w: 22, d: 16, h: 12, m: 'blanco', sombra: true });
  tejado(e, 29, 39, 30, 24, 18, 6);
  e.cilindro(52, 34, 18, 10, 20, 'blanco');
  e.cilindro(52, 34, 38, 9, 14, 'coral');
  e.cilindro(52, 34, 52, 8, 18, 'blanco');
  e.cilindro(52, 34, 70, 11, 3, 'tinta');
  e.cilindro(52, 34, 73, 6, 9, 'platano');
  e.cilindro(52, 34, 82, 8, 3, 'coral');
  e.grupo({ clase: 'iso-pulso', duracion: 3.4 }, (g) => {
    g.poli([[52, 34, 79], [150, 10, 96], [150, 10, 62]], PLATANO, ' opacity=".28"');
    g.poli([[52, 34, 79], [-30, 96, 96], [-30, 96, 62]], PLATANO, ' opacity=".2"');
  });
};

const puerto: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 34, h: 8, m: 'papel', sombra: true });
  e.caja({ x: 8, y: 6, z: 8, w: 40, d: 20, h: 22, m: 'blanco', sombra: true });
  tejado(e, 6, 4, 30, 44, 24, 8);
  [14, 26, 38].forEach((x) => e.caraY(x, 26.01, 8, 7, 13, '#6BA3C4'));
  e.linea([72, 14, 8], [72, 14, 62], HIERRO.derecha, 3.4);
  e.linea([72, 14, 58], [98, 40, 66], HIERRO.izquierda, 3);
  e.grupo({ clase: 'iso-flota', duracion: 5 }, (g) => {
    g.linea([98, 40, 66], [98, 40, 34], TINTA, 1.2);
    cajon(g, 90, 36, 24, CORAL);
  });
  cajon(e, 56, 18, 8, CIELO);
  [[8, 46, 'coral'], [58, 54, 'azul']].forEach(([x, y, m], i) =>
    e.grupo({ clase: 'iso-flota', retraso: i * 0.8, duracion: 4.5 }, (g) => barco(g, x as number, y as number, 1, m as 'coral' | 'azul')),
  );
};

function barco(e: Escena, x: number, y: number, z: number, m: 'coral' | 'azul' | 'verde' | 'platano') {
  e.poli([[x, y + 2, z + 7], [x + 34, y + 2, z + 7], [x + 42, y + 7, z + 9], [x + 34, y + 12, z + 7], [x, y + 12, z + 7]], '#E9E5D7');
  e.caja({ x: x + 2, y: y + 2, z, w: 32, d: 10, h: 7, m });
  e.poli([[x + 34, y + 12, z], [x + 42, y + 7, z + 9], [x + 34, y + 12, z + 7]], '#B5623A');
  e.caja({ x: x + 6, y: y + 4, z: z + 7, w: 11, d: 7, h: 9, m: 'blanco' });
  e.caraY(x + 8, y + 11.02, z + 11, 7, 3.5, '#8FB7CF');
  e.linea([x + 22, y + 7, z + 7], [x + 22, y + 7, z + 30], TINTA, 1.6);
  e.linea([x + 22, y + 7, z + 28], [x + 36, y + 7, z + 9], TINTA, 0.8);
}

const velero = (e: Escena, x: number, y: number, z: number, color = BLANCO) => {
  e.caja({ x, y, z, w: 26, d: 8, h: 5, m: 'blanco' });
  e.linea([x + 13, y + 4, z + 5], [x + 13, y + 4, z + 44], TINTA, 1.6);
  e.poli([[x + 14, y + 4, z + 8], [x + 28, y + 4, z + 8], [x + 14, y + 4, z + 42]], color, ` stroke="${GRIS_2}" stroke-width=".8"`);
  e.poli([[x + 12, y + 4, z + 8], [x + 2, y + 4, z + 8], [x + 12, y + 4, z + 34]], '#EAF3F9', ` stroke="${GRIS_2}" stroke-width=".8"`);
};

const marina: Dibujo = (e) => {
  e.losa(-4, 18, 0.3, 112, 72, AGUA_2);
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 16, h: 6, m: 'papel', sombra: true });
  e.caja({ x: 34, y: 16, z: 0, w: 7, d: 62, h: 4, m: MADERA });
  e.caja({ x: 80, y: 16, z: 0, w: 7, d: 62, h: 4, m: MADERA });
  [[2, 26], [2, 52], [48, 24], [48, 50]].forEach(([x, y], i) =>
    e.grupo({ clase: 'iso-flota', retraso: i * 0.5, duracion: 5 }, (g) => velero(g, x, y, 1, i % 2 ? '#FFE7A6' : BLANCO)),
  );
  e.caja({ x: 70, y: 2, z: 6, w: 26, d: 12, h: 16, m: 'blanco' });
  e.caja({ x: 68, y: 0, z: 22, w: 30, d: 16, h: 3, m: 'azul' });
};

const playa: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 84, h: 3, m: { arriba: '#F7E8BF', izquierda: '#EAD6A0', derecha: '#DDC58A', borde: '#CBB078' }, brillo: false });
  const sombrilla = (x: number, y: number, c: string, c2: string, i: number) => {
    e.sombra(x + 6, y, 3, 14, 0.08);
    e.linea([x, y, 3], [x, y, 34], '#8B6035', 1.8);
    e.grupo({ clase: 'iso-balanceo', retraso: i * 0.6 }, (g) => {
      g.poli([[x - 16, y + 16, 26], [x + 2, y + 16, 24], [x, y, 40]], c);
      g.poli([[x + 2, y + 16, 24], [x + 16, y + 2, 24], [x, y, 40]], c2);
      g.poli([[x + 16, y + 2, 24], [x + 16, y - 16, 26], [x, y, 40]], c);
    });
    e.caja({ x: x + 6, y: y + 14, z: 3, w: 24, d: 8, h: 3, m: 'cielo' });
  };
  sombrilla(26, 22, CORAL, '#FFE3D8', 0);
  sombrilla(70, 30, VERDE_2, '#DDF4E7', 1);
  sombrilla(34, 62, '#F0B82A', '#FFF3C9', 2);
  palmera(e, 90, 72, 3, 0.9, 0.4);
};

const hotel: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 108, d: 84, h: 3, m: 'papel', brillo: false });
  [0, 1, 2, 3].forEach((n) => {
    e.caja({ x: 8 + n * 5, y: 6, z: 3 + n * 17, w: 84 - n * 14, d: 36 - n * 5, h: 17, m: 'blanco', sombra: n === 0 });
    for (let i = 0; i < 5 - n; i++) {
      e.caraY(14 + n * 5 + i * 15, 42.01 - n * 5, 8 + n * 17, 8, 8, i % 2 ? CIELO : '#8FC1E0');
      e.caraY(12 + n * 5 + i * 15, 42.02 - n * 5, 6 + n * 17, 12, 2.5, GRIS_2);
    }
  });
  e.caja({ x: 14, y: 54, z: 3, w: 54, d: 24, h: 2, m: 'blanco' });
  e.losa(17, 57, 5.2, 48, 18, AGUA);
  e.grupo({ clase: 'iso-ola' }, (g) => {
    g.linea([24, 62, 5.4], [36, 62, 5.4], BLANCO, 1.6);
    g.linea([44, 69, 5.4], [56, 69, 5.4], BLANCO, 1.6);
  });
  palmera(e, 82, 62, 3, 0.8, 0.3);
  palmera(e, 96, 74, 3, 0.7, 0.9);
};

const gamba: Dibujo = (e) => {
  e.sombra(48, 44, 0, 44, 0.08);
  e.cilindro(48, 42, 0, 42, 4, 'blanco');
  e.cilindro(48, 42, 4, 33, 1, { arriba: '#EAF3F9', izquierda: '#DCE8F0', derecha: '#CFDFE9', borde: '#BFD2DE' });
  e.grupo({ clase: 'iso-salta', duracion: 5 }, (g) => {
    const seg: [number, number, number, number][] = [[26, 58, 10, 4], [28, 50, 15, 6], [33, 42, 21, 8], [41, 35, 26, 10], [51, 31, 28, 12], [62, 32, 26, 13]];
    seg.forEach(([x, y, z, rr], i) => g.esfera([x, y, z], rr, i % 2 ? '#F0583A' : '#FF7350'));
    g.poli([[26, 58, 12], [16, 68, 12], [22, 70, 8]], '#E04A2E');
    g.poli([[26, 58, 10], [30, 70, 10], [22, 70, 6]], '#FF8A68');
    g.esfera([68, 34, 32], 2.4, TINTA);
    g.ruta([[70, 32, 34], [88, 22, 52], [104, 26, 50]], '#E04A2E', 1.6);
    g.ruta([[70, 34, 32], [92, 36, 46], [106, 46, 36]], '#E04A2E', 1.6);
    [[44, 46], [52, 44], [60, 44]].forEach(([x, y]) => g.linea([x, y - 8, 18], [x + 3, y + 4, 6], '#E04A2E', 1.8));
  });
  e.esfera([66, 64, 8], 7, '#FFE16B');
};

const salinas: Dibujo = (e) => {
  ['#F6C9C0', '#F2B7B0', '#F9DAD2', '#EBA8A4'].forEach((c, i) => e.losa(4 + (i % 2) * 50, 4 + Math.floor(i / 2) * 42, 0.4, 46, 38, c));
  e.poli([[70, 34, 0], [100, 34, 0], [86, 22, 22]], '#FFFFFF');
  e.poli([[100, 34, 0], [100, 10, 0], [86, 22, 22]], '#E6EAEB');
  const flamenco = (x: number, y: number, i: number) => {
    e.grupo({ clase: 'iso-salta', retraso: i * 1.3, duracion: 5 }, (g) => {
      g.linea([x, y, 1], [x, y, 18], '#E8737A', 1.4);
      g.linea([x + 4, y - 2, 1], [x + 3, y - 1, 18], '#E8737A', 1.4);
      g.esfera([x + 1, y, 22], 7, '#FFA9A6');
      g.ruta([[x + 5, y - 3, 25], [x + 10, y - 8, 32], [x + 7, y - 6, 40]], '#FFA9A6', 2.8);
      g.esfera([x + 7, y - 6, 41], 2.8, '#FFA9A6');
      g.linea([x + 9, y - 7, 41], [x + 13, y - 8, 38], TINTA, 1.8);
    });
  };
  flamenco(24, 26, 0);
  flamenco(62, 62, 1);
  flamenco(30, 70, 2);
};

const molino: Dibujo = (e) => {
  e.sombra(50, 46, 0, 36, 0.07);
  e.cilindro(48, 44, 0, 24, 54, 'blanco');
  e.poli([[18, 74, 54], [60, 74, 46], [48, 44, 84]], MADERA.izquierda);
  e.poli([[60, 74, 46], [78, 14, 54], [48, 44, 84]], MADERA.derecha);
  e.ruta([[43, 66, 2], [43, 66, 18]], '#6E4A27', 8);
  e.grupo({ clase: 'iso-gira', duracion: 14 }, (g) => {
    const c: Punto3 = [52, 72, 52];
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const [dx, dz] = [Math.cos(a) * 46, Math.sin(a) * 46];
      const [px, pz] = [-Math.sin(a) * 9, Math.cos(a) * 9];
      g.poli([[c[0] + dx * 0.25, c[1], c[2] + dz * 0.25], [c[0] + dx, c[1], c[2] + dz], [c[0] + dx + px, c[1], c[2] + dz + pz], [c[0] + dx * 0.25 + px, c[1], c[2] + dz * 0.25 + pz]], '#F8F6EE', ' stroke="#8B6035" stroke-width="1"');
      g.linea(c, [c[0] + dx, c[1], c[2] + dz], '#6E4A27', 2);
    }
  });
  e.esfera([52, 73, 52], 3.5, '#6E4A27');
};

const ceramica: Dibujo = (e) => {
  e.caja({ x: 4, y: 14, z: 0, w: 90, d: 26, h: 18, m: MADERA, sombra: true });
  const jarra = (x: number, y: number, z: number, k: number, c: string, franja: string) => {
    e.esfera([x, y, z + 9 * k], 10 * k, c);
    e.cilindro(x, y, z + 16 * k, 4.5 * k, 8 * k, { arriba: '#5B3B24', izquierda: c, derecha: franja });
    e.ruta([[x - 7 * k, y + 7 * k, z + 11 * k], [x, y + 8 * k, z + 8 * k], [x + 8 * k, y + 2 * k, z + 9 * k]], franja, 2.4 * k);
  };
  jarra(18, 26, 18, 1, '#E7C18B', '#2F7F7A');
  jarra(46, 26, 18, 1.25, '#D98B5F', '#F5E6C4');
  jarra(76, 26, 18, 0.95, '#8FC1B5', '#1F5E40');
  e.cilindro(34, 66, 0, 15, 10, HIERRO);
  e.grupo({ clase: 'iso-pulso', duracion: 2 }, (g) => {
    g.cilindro(34, 66, 10, 13, 2, 'papel');
    g.esfera([34, 66, 18], 9, '#D98B5F');
    g.cilindro(34, 66, 22, 4, 8, { arriba: '#5B3B24', izquierda: '#D98B5F', derecha: '#B86D44' });
  });
  e.persona(66, 70, 0, 'azul', 0.8);
};

/* ── Campo ────────────────────────────────────────────────────────── */

const invernaderos: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 108, d: 88, h: 2, m: TIERRA, brillo: false });
  [0, 1, 2].forEach((i) => {
    const y = 4 + i * 28;
    for (let k = 0; k < 8; k++) e.esfera([10 + k * 12, y + 12, 8], 4.6, k % 3 ? '#45AE77' : '#E04A2E');
    const c1: Punto3 = [4, y + 12, 24];
    const c2: Punto3 = [102, y + 12, 24];
    e.poli([[4, y + 24, 2], [102, y + 24, 2], [102, y + 24, 14], c2, c1, [4, y + 24, 14]], 'rgba(220,238,248,.78)', ' stroke="#9BC9E8" stroke-width=".8"');
    e.poli([[102, y, 2], [102, y + 24, 2], [102, y + 24, 14], c2, [102, y, 14]], 'rgba(191,223,244,.85)', ' stroke="#9BC9E8" stroke-width=".8"');
    [28, 53, 78].forEach((x) => e.linea([x, y + 24, 2], [x, y + 24, 14], '#9BC9E8', 0.9));
    e.grupo({ clase: 'iso-parpadeo', retraso: i * 0.5, duracion: 3 }, (g) => g.poli([[30, y + 24.1, 8], [46, y + 24.1, 8], [42, y + 22, 18], [34, y + 22, 18]], 'rgba(255,255,255,.7)'));
  });
};

const hortalizas: Dibujo = (e) => {
  e.caja({ x: 8, y: 8, z: 0, w: 84, d: 66, h: 4, m: MADERA, sombra: true });
  const fr: [number, number, number, string][] = [[14, 14, 4, '#E04A2E'], [40, 14, 4, '#45AE77'], [66, 14, 4, '#F0B82A'], [14, 34, 4, '#8E44AD'], [40, 34, 4, '#E04A2E'], [66, 34, 4, '#45AE77'], [26, 54, 4, '#F0B82A'], [54, 54, 4, '#E04A2E'], [28, 16, 17, '#45AE77'], [54, 16, 17, '#E04A2E'], [40, 36, 17, '#F0B82A']];
  fr.forEach(([x, y, z, c], i) => e.grupo({ clase: 'iso-sube', retraso: i * 0.08 }, (g) => cajon(g, x, y, z, c)));
};

const vinedo: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 100, d: 84, h: 3, m: TIERRA, brillo: false });
  for (let j = 0; j < 4; j++) {
    e.linea([4, 10 + j * 18, 16], [70, 10 + j * 18, 16], '#8B6035', 1);
    for (let i = 0; i < 5; i++) {
      const [x, y] = [8 + i * 14, 10 + j * 18];
      e.linea([x, y, 3], [x, y, 16], '#8B6035', 2);
      e.esfera([x, y, 16], 6.5, i % 2 ? '#5FA873' : '#3F8F5B');
      e.esfera([x + 3, y + 3, 11], 2.6, '#6B3B7A');
    }
  }
  [[86, 26, 0], [86, 50, 0], [86, 38, 20]].forEach(([x, y, z], i) =>
    e.grupo({ clase: 'iso-sube', retraso: i * 0.2 }, (g) => {
      g.cilindro(x, y, z + 3, 10, 18, MADERA);
      g.cilindro(x, y, z + 8, 10.4, 2, HIERRO);
      g.cilindro(x, y, z + 16, 10.4, 2, HIERRO);
    }),
  );
};

const bodega: Dibujo = (e) => {
  casaTeja(e, 8, 6, 0, 64, 36, 28, '#6E4A27');
  e.caraY(16, 42.02, 0, 16, 20, '#5B3B24');
  [0, 1, 2].forEach((i) => {
    e.cilindro(20 + i * 24, 64, 0, 11, 22, MADERA);
    e.cilindro(20 + i * 24, 64, 5, 11.4, 2, HIERRO);
    e.cilindro(20 + i * 24, 64, 16, 11.4, 2, HIERRO);
  });
  e.grupo({ clase: 'iso-flota', duracion: 4 }, (g) => {
    g.cilindro(92, 46, 0, 6, 22, { arriba: '#2E7A55', izquierda: '#1F5E40', derecha: '#14452E' });
    g.cilindro(92, 46, 22, 2.4, 12, { arriba: '#14452E', izquierda: '#1F5E40', derecha: '#14452E' });
    g.caraY(86, 52, 6, 10, 9, '#F8F6EE');
  });
};

const almendros: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 88, h: 3, m: { arriba: '#DDE7BF', izquierda: '#C6D3A0', derecha: '#B0BE87' }, brillo: false });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) copa(e, 14 + i * 26, 14 + j * 28, 3, 1, i % 2 ? '#F9C6CF' : '#FADADF', '#FFF0F2', (i + j) * 0.3);
  [[30, 20], [60, 44], [80, 66]].forEach(([x, y], i) => e.flujo([[x, y, 34], [x + 14, y + 10, 18], [x + 22, y + 22, 4]], '#F9C6CF', { n: 2, duracion: 5 + i, radio: 2 }));
};

const olivos: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 88, h: 3, m: TIERRA, brillo: false });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) copa(e, 14 + i * 26, 14 + j * 28, 3, 1.05, '#8FA36B', '#AFC08C', (i + j) * 0.3);
  e.grupo({ clase: 'iso-flota', duracion: 4.5 }, (g) => {
    g.cilindro(92, 62, 3, 8, 24, { arriba: '#E8C24A', izquierda: '#D9AE2F', derecha: '#B88F1E' });
    g.cilindro(92, 62, 27, 3, 9, 'tinta');
    g.caraY(86, 69, 10, 10, 10, '#F8F6EE');
  });
};

const naranjos: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 88, h: 3, m: { arriba: '#CFE3B4', izquierda: '#B6CF95', derecha: '#9EBB7C' }, brillo: false });
  e.losa(0, 40, 3.2, 104, 6, AGUA);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 4; i++) {
      const [x, y] = [14 + i * 25, 18 + j * 50];
      copa(e, x, y, 3, 1.15, '#2E8A5F', '#45AE77', (i + j) * 0.2);
      [[-5, 5, 16], [5, 4, 20], [2, 7, 14], [7, -2, 24]].forEach(([a, b, c]) => e.esfera([x + a, y + b, 3 + c], 2.2, '#FF9A2E'));
    }
  e.flujo([[0, 43, 4], [104, 43, 4]], BLANCO, { n: 5, duracion: 5, radio: 2 });
  cajon(e, 78, 52, 3, '#FF9A2E');
};

const terrazas: Dibujo = (e) => {
  [0, 1, 2, 3].forEach((n) => {
    const w = 104 - n * 18;
    const d = 86 - n * 18;
    e.caja({ x: 0, y: 0, z: n * 12, w, d, h: 12, m: { arriba: n % 2 ? '#BFD9A0' : '#A9CB8B', izquierda: ROCA.izquierda, derecha: ROCA.derecha, borde: ROCA.borde }, brillo: false });
    for (let i = 10; i < w - 10; i += 16) copa(e, i, d - 8, n * 12 + 12, 0.5, '#3F8F5B', '#6BB585');
  });
  casaBlanca(e, 8, 6, 48, 28, 22, 18);
  e.flujo([[42, 20, 50], [52, 34, 40], [64, 46, 28], [78, 60, 16], [92, 74, 2]], AGUA, { n: 4, duracion: 4, guia: AGUA_2, radio: 2.6 });
};

const ovejas: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 100, d: 84, h: 3, m: { arriba: '#CFE3B4', izquierda: '#B6CF95', derecha: '#9EBB7C' }, brillo: false });
  const oveja = (x: number, y: number, i: number) => {
    e.sombra(x, y, 3, 10, 0.08);
    e.grupo({ clase: 'iso-salta', retraso: i * 1.1, duracion: 5 + i }, (g) => {
      [[-4, 3], [4, 3], [-3, -3], [5, -2]].forEach(([a, b]) => g.linea([x + a, y + b, 3], [x + a, y + b, 9], TINTA, 1.8));
      g.esfera([x, y, 14], 9, '#F8F6EE');
      g.esfera([x - 5, y + 2, 16], 6, '#FFFFFF');
      g.esfera([x + 9, y - 1, 17], 4.4, '#3D2B1F');
    });
  };
  oveja(24, 24, 0);
  oveja(58, 20, 1);
  oveja(40, 50, 2);
  oveja(74, 48, 3);
  e.cilindro(22, 72, 3, 12, 9, 'platano');
  e.cilindro(44, 76, 3, 9, 7, 'papel');
  e.linea([4, 4, 3], [96, 4, 3], '#8B6035', 1);
  for (let i = 4; i < 100; i += 15) e.linea([i, 4, 3], [i, 4, 13], '#8B6035', 2);
  e.linea([4, 4, 10], [96, 4, 10], '#8B6035', 1.6);
};

const jamones: Dibujo = (e) => {
  e.caja({ x: 6, y: 16, z: 0, w: 88, d: 52, h: 4, m: MADERA, sombra: true });
  [[10, 20], [90, 20], [10, 62], [90, 62]].forEach(([x, y]) => e.linea([x, y, 4], [x, y, 74], '#6E4A27', 3.6));
  [20, 41, 62].forEach((y) => e.linea([10, y, 72], [90, y, 72], '#8B6035', 3));
  [20, 41, 62].forEach((y, j) =>
    [24, 46, 68].forEach((x, i) =>
      e.grupo({ clase: 'iso-balanceo', retraso: (i + j) * 0.35, duracion: 4 }, (g) => {
        g.linea([x, y, 72], [x, y, 62], TINTA, 1.2);
        g.poli([[x, y, 63], [x + 4, y, 54], [x + 9, y, 40], [x + 5, y, 28], [x - 3, y, 28], [x - 7, y, 40], [x - 3, y, 54]], '#B4552F', ' stroke="#8F3B1E" stroke-width=".8"');
        g.poli([[x + 5, y, 28], [x - 3, y, 28], [x - 6, y, 36], [x + 8, y, 36]], '#F1C9A0');
      }),
    ),
  );
  tejado(e, 4, 14, 74, 92, 54, 16);
};

/* ── Piedra, mina e industria ─────────────────────────────────────── */

const cantera: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 110, d: 90, h: 3, m: ROCA, brillo: false });
  [[0, 0, 70, 30, 54], [0, 0, 92, 46, 36], [0, 0, 106, 62, 18]].forEach(([x, y, w, d, h]) => {
    e.caja({ x, y, z: 3, w, d, h, m: MARMOL });
    for (let i = 14; i < w; i += 18) e.linea([i, d + 0.1, 3], [i, d + 0.1, 3 + h], '#D3DADB', 0.8);
  });
  e.linea([88, 72, 3], [88, 72, 78], '#F0B82A', 4);
  e.linea([88, 72, 76], [44, 72, 84], '#F0B82A', 3);
  e.linea([88, 72, 78], [104, 72, 74], '#F0B82A', 3);
  e.grupo({ clase: 'iso-flota', duracion: 5 }, (g) => {
    g.linea([50, 72, 83], [50, 72, 52], TINTA, 1.2);
    g.caja({ x: 40, y: 64, z: 34, w: 22, d: 16, h: 18, m: MARMOL });
  });
  e.caja({ x: 14, y: 68, z: 3, w: 18, d: 14, h: 14, m: MARMOL, sombra: true });
};

const telar: Dibujo = (e) => {
  e.caja({ x: 0, y: 10, z: 0, w: 100, d: 66, h: 4, m: 'papel', brillo: false });
  e.caja({ x: 18, y: 30, z: 4, w: 60, d: 28, h: 24, m: MARMOL, sombra: true });
  [28, 38, 48].forEach((x) => e.linea([x, 58.1, 4], [x, 58.1, 28], '#C2CACC', 1));
  e.caja({ x: 10, y: 16, z: 4, w: 8, d: 8, h: 60, m: 'verde' });
  e.caja({ x: 80, y: 16, z: 4, w: 8, d: 8, h: 60, m: 'verde' });
  e.caja({ x: 10, y: 16, z: 60, w: 78, d: 8, h: 8, m: 'verde' });
  e.grupo({ clase: 'iso-gira', duracion: 2.4 }, (g) => {
    const pts: Punto3[] = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const rr = i % 2 ? 25 : 21;
      pts.push([56 + Math.cos(a) * rr, 46, 42 + Math.sin(a) * rr]);
    }
    g.poli(pts, '#B8C0BB', ' stroke="#6B7268" stroke-width="1"');
    g.esfera([56, 46, 42], 5, '#6B7268');
  });
  e.flujo([[70, 60, 24], [86, 70, 10], [98, 74, 4]], AGUA, { n: 4, duracion: 1.6, radio: 2 });
  e.persona(20, 72, 4, 'platano', 0.7);
};

const losas: Dibujo = (e) => {
  const tonos: Material[] = [MARMOL, { arriba: '#E8DEC7', izquierda: '#D6C9AB', derecha: '#C2B38F' }, { arriba: '#5F6860', izquierda: '#485049', derecha: '#353C36' }, { arriba: '#C6DCC9', izquierda: '#A9C6AE', derecha: '#8DAE93' }];
  tonos.forEach((m, i) => {
    for (let k = 0; k < 4; k++) e.caja({ x: 6 + i * 25, y: 12 + k * 5, z: 0, w: 20, d: 3, h: 44 - k * 3, m, sombra: k === 3 });
  });
  e.grupo({ clase: 'iso-flota', duracion: 5 }, (g) => {
    g.caja({ x: 30, y: 56, z: 18, w: 44, d: 26, h: 4, m: MARMOL });
    g.ruta([[36, 62, 22.2], [50, 70, 22.2], [58, 66, 22.2], [70, 76, 22.2]], '#C2CACC', 1.2);
  });
  e.sombra(52, 68, 0, 26, 0.1);
};

const fuente: Dibujo = (e) => {
  e.sombra(50, 46, 0, 44, 0.06);
  e.cilindro(48, 44, 0, 40, 8, MARMOL);
  e.cilindro(48, 44, 8, 36, 0.6, { arriba: AGUA, izquierda: AGUA, derecha: AGUA });
  e.cilindro(48, 44, 8, 8, 22, MARMOL);
  e.cilindro(48, 44, 30, 22, 5, MARMOL);
  e.cilindro(48, 44, 35, 19, 0.6, { arriba: AGUA, izquierda: AGUA, derecha: AGUA });
  e.cilindro(48, 44, 35, 5, 12, MARMOL);
  e.cilindro(48, 44, 47, 10, 4, MARMOL);
  [[30, 0], [-30, 0], [0, 30], [0, -30]].forEach(([a, b], i) =>
    e.arco([48, 44, 50], [48 + a, 44 + b, 9], 16, '#6DB6E0', { n: 3, duracion: 1.8, guia: false, retraso: -i * 0.2 }),
  );
};

const naves: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 110, d: 88, h: 2, m: 'papel', brillo: false });
  [0, 1, 2].forEach((i) => {
    e.caja({ x: 6 + i * 34, y: 6, z: 2, w: 32, d: 44, h: 26, m: 'blanco', sombra: true });
    e.poli([[6 + i * 34, 50, 28], [38 + i * 34, 50, 28], [6 + i * 34, 50, 42]], '#D7D9CF');
    e.poli([[6 + i * 34, 50, 42], [38 + i * 34, 50, 28], [38 + i * 34, 6, 28], [6 + i * 34, 6, 42]], i % 2 ? '#8FC3A8' : '#6FB08E');
    e.caraY(13 + i * 34, 50.02, 2, 17, 17, i === 1 ? PLATANO : GRIS_2);
    [5, 9, 13].forEach((z) => e.linea([13 + i * 34, 50.1, 2 + z], [30 + i * 34, 50.1, 2 + z], 'rgba(20,22,15,.18)', 0.8));
  });
  e.grupo({ clase: 'iso-ola', duracion: 7 }, (g) => g.en(34, 66, 2, 0.8, (c) => camion(c)));
};

const mercado: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 108, d: 88, h: 2, m: 'papel', brillo: false });
  const puesto = (x: number, y: number, c: string, c2: string, fr: string, i: number) => {
    e.caja({ x, y: y + 6, z: 2, w: 40, d: 16, h: 12, m: MADERA, sombra: true });
    for (let k = 0; k < 6; k++) e.esfera([x + 5 + k * 6, y + 14, 16], 3.4, k % 2 ? fr : '#45AE77');
    [x + 1, x + 39].forEach((a) => e.linea([a, y + 22, 2], [a, y + 22, 32], '#8B6035', 1.8));
    e.grupo({ clase: 'iso-balanceo', retraso: i * 0.5, duracion: 6 }, (g) => {
      for (let k = 0; k < 5; k++) g.poli([[x - 2 + k * 9, y + 26, 30], [x + 7 + k * 9, y + 26, 30], [x + 7 + k * 9, y + 2, 40], [x - 2 + k * 9, y + 2, 40]], k % 2 ? c2 : c);
    });
  };
  puesto(6, 4, CORAL, '#FFF0EA', '#E04A2E', 0);
  puesto(60, 4, VERDE_2, '#EAF7F0', '#FF9A2E', 1);
  puesto(14, 46, '#F0B82A', '#FFF8E0', '#8E44AD', 2);
  e.persona(72, 52, 2, 'azul', 0.7);
  e.persona(88, 66, 2, 'coral', 0.7);
  e.persona(62, 74, 2, 'verde', 0.7);
};

const mina: Dibujo = (e) => {
  monte(e, -6, -8, 0, 104, 70, 44, { a: '#C79A78', b: '#A97B5B' });
  e.caja({ x: 16, y: 46, z: 0, w: 22, d: 16, h: 20, m: MADERA });
  e.caraY(20, 62.01, 0, 14, 16, '#2A211A');
  const H = HIERRO.derecha;
  [[58, 40], [84, 40], [58, 66], [84, 66]].forEach(([x, y]) => e.linea([x, y, 0], [71, 53, 70], H, 2.8));
  [18, 38].forEach((z) => {
    const f = 1 - z / 70;
    e.ruta([[71 - 13 * f, 53 + 13 * f, z], [71 + 13 * f, 53 + 13 * f, z], [71 + 13 * f, 53 - 13 * f, z]], H, 1.8);
  });
  e.grupo({ clase: 'iso-gira', duracion: 5 }, (g) => {
    const pts: Punto3[] = [];
    for (let i = 0; i <= 16; i++) pts.push([71 + Math.cos((i / 16) * Math.PI * 2) * 13, 54, 72 + Math.sin((i / 16) * Math.PI * 2) * 13]);
    g.ruta(pts, TINTA, 2.6);
    g.linea([58, 54, 72], [84, 54, 72], TINTA, 1.6);
    g.linea([71, 54, 59], [71, 54, 85], TINTA, 1.6);
  });
  e.ruta([[26, 64, 0.6], [26, 92, 0.6]], '#8C9389', 1.8);
  e.ruta([[34, 64, 0.6], [34, 92, 0.6]], '#8C9389', 1.8);
  e.grupo({ clase: 'iso-ola', duracion: 4 }, (g) => {
    g.caja({ x: 22, y: 72, z: 3, w: 16, d: 12, h: 10, m: HIERRO });
    g.esfera([27, 77, 14], 4, '#A35F3A');
    g.esfera([34, 79, 14], 4, '#8F4F2E');
  });
};

const centro: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 108, d: 86, h: 2, m: 'papel', brillo: false });
  const bloque = (x: number, y: number, w: number, d: number, h: number, m: 'blanco' | 'cielo' | 'tinta' | 'menta', luz: string) => {
    e.caja({ x, y, z: 2, w, d, h, m, sombra: true });
    for (let z = 8; z < h - 4; z += 11) {
      for (let i = 4; i < w - 4; i += 9) e.caraY(x + i, y + d + 0.01, z + 2, 5, 6, (i + z) % 2 ? CIELO : luz);
      for (let j = 4; j < d - 4; j += 9) e.caraX(x + w + 0.01, y + j, z + 2, 5, 6, (j + z) % 3 ? '#9BC9E8' : luz);
    }
  };
  bloque(10, 8, 26, 26, 84, 'blanco', '#FFE68F');
  bloque(44, 6, 30, 26, 58, 'menta', '#FFFFFF');
  bloque(80, 14, 22, 28, 72, 'blanco', '#FFE68F');
  bloque(12, 46, 30, 26, 40, 'cielo', '#FFFFFF');
  bloque(54, 48, 28, 26, 48, 'blanco', '#FFE68F');
  e.grupo({ clase: 'iso-parpadeo', duracion: 2.4 }, (g) => g.caraY(59, 74.02, 23, 5, 6, PLATANO));
  e.grupo({ clase: 'iso-parpadeo', retraso: 0.9, duracion: 3 }, (g) => g.caraY(17, 72.02, 12, 5, 6, PLATANO));
};

const hospital: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 84, h: 2, m: 'papel', brillo: false });
  e.caja({ x: 8, y: 8, z: 2, w: 84, d: 34, h: 46, m: 'blanco', sombra: true });
  for (let z = 10; z < 42; z += 13) for (let i = 14; i < 86; i += 12) e.caraY(i, 42.01, z + 2, 7, 7, CIELO);
  e.caja({ x: 34, y: 42, z: 2, w: 32, d: 20, h: 22, m: 'menta', sombra: true });
  e.caraY(44, 62.01, 2, 12, 14, CIELO);
  e.grupo({ clase: 'iso-latido', duracion: 2.6 }, (g) => {
    g.caja({ x: 42, y: 24, z: 48, w: 16, d: 4, h: 22, m: 'verde' });
    g.caraY(48, 28.1, 52, 4, 14, BLANCO);
    g.caraY(45, 28.1, 57, 10, 4, BLANCO);
  });
  e.grupo({ clase: 'iso-ola', duracion: 5 }, (g) => {
    g.caja({ x: 70, y: 66, z: 4, w: 24, d: 11, h: 12, m: 'blanco' });
    g.caraY(74, 77.02, 8, 12, 3, CORAL);
    g.cilindro(75, 77, 2, 3, 2, 'tinta');
    g.cilindro(89, 77, 2, 3, 2, 'tinta');
  });
};

/* ── Interior singular ────────────────────────────────────────────── */

const oeste: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 112, d: 90, h: 2, m: TIERRA, brillo: false });
  const fachada = (x: number, w: number, h: number, m: Material, txt: string) => {
    e.caja({ x, y: 10, z: 2, w, d: 30, h: h - 8, m, sombra: true });
    e.caja({ x: x - 1, y: 38, z: 2, w: w + 2, d: 3, h, m });
    e.caja({ x: x - 1, y: 41, z: 2, w: w + 2, d: 12, h: 3, m: MADERA });
    [x, x + w - 2].forEach((a) => e.linea([a + 1, 52, 5], [a + 1, 52, 22], '#6E4A27', 2));
    e.poli([[x - 2, 41, 25], [x + w + 2, 41, 25], [x + w + 2, 54, 21], [x - 2, 54, 21]], '#8B6035');
    e.caraY(x + w / 2 - 4, 41.1, 5, 8, 14, '#5B3B24');
    e.textoCara([x + w / 2, 41.2, h - 5], txt, { tamano: 7, color: '#5B3B24', ancla: 'middle', peso: 800 });
  };
  fachada(8, 34, 46, MADERA, 'SALOON');
  fachada(46, 26, 38, { arriba: '#D9B98A', izquierda: '#C79F68', derecha: '#A98450', borde: '#8B6A3C' }, 'BANK');
  fachada(76, 28, 42, MADERA, 'HOTEL');
  e.linea([16, 70, 2], [16, 70, 26], '#3F8F5B', 5);
  e.ruta([[16, 70, 14], [24, 62, 14], [24, 62, 22]], '#3F8F5B', 4);
  e.ruta([[16, 70, 10], [8, 78, 10], [8, 78, 18]], '#2E7A55', 4);
  e.viajero([[-10, 78, 5], [30, 76, 8], [60, 80, 5], [100, 76, 8], [124, 78, 5]], { duracion: 9 }, (g) => {
    g.esfera([0, 0, 0], 6, '#C9A25E');
    g.ruta([[-4, 4, 1], [0, 0, 4], [4, -4, -1]], '#8B6035', 1.2);
  });
};

const solar: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 108, d: 88, h: 2, m: TIERRA, brillo: false });
  e.caja({ x: 14, y: 10, z: 2, w: 12, d: 12, h: 78, m: 'blanco', sombra: true });
  e.grupo({ clase: 'iso-latido', duracion: 3 }, (g) => g.esfera([20, 16, 86], 9, '#FFE16B'));
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 3; i++) {
      const [x, y] = [44 + i * 22, 12 + j * 26];
      e.linea([x + 6, y + 6, 2], [x + 6, y + 6, 12], HIERRO.derecha, 2);
      e.poli([[x - 2, y + 14, 8], [x + 14, y + 14, 8], [x + 14, y - 2, 20], [x - 2, y - 2, 20]], '#4678DB', ' stroke="#E3F2FC" stroke-width="1"');
      e.linea([x + 6, y + 14, 8], [x + 6, y - 2, 20], '#BFDFF4', 0.8);
      if ((i + j) % 2 === 0) e.flujo([[x + 6, y + 4, 16], [20, 16, 86]], '#FFD34D', { n: 1, duracion: 2.4 + i * 0.4 + j * 0.3, radio: 2.2 });
    }
};

const geoda: Dibujo = (e) => {
  e.poli([[4, 50, 0], [50, 84, 0], [60, 80, 30], [40, 66, 66], [8, 44, 46]], ROCA.izquierda, ` stroke="${ROCA.borde}" stroke-width="1"`);
  e.poli([[50, 84, 0], [100, 40, 0], [98, 30, 40], [72, 30, 74], [40, 66, 66], [60, 80, 30]], ROCA.derecha, ` stroke="${ROCA.borde}" stroke-width="1"`);
  e.poli([[40, 66, 66], [72, 30, 74], [40, 14, 70], [12, 34, 58], [8, 44, 46]], ROCA.arriba);
  e.poli([[58, 76, 8], [92, 46, 8], [90, 40, 34], [72, 46, 54], [58, 62, 46]], '#3B3550');
  const cristal = (x: number, y: number, z: number, h: number, a: string, b: string, i: number, inc = 0) =>
    e.grupo({ clase: i % 2 ? 'iso-parpadeo' : 'iso-latido', retraso: i * 0.4, duracion: 3 + (i % 3) }, (g) => {
      g.poli([[x - 3, y + 3, z], [x, y, z], [x + inc, y - inc, z + h], [x - 3 + inc, y + 3 - inc, z + h - 4]], a);
      g.poli([[x, y, z], [x + 3, y - 3, z], [x + 3 + inc, y - 3 - inc, z + h - 4], [x + inc, y - inc, z + h]], b);
    });
  [[64, 70, 10, 26, 3], [70, 64, 10, 34, -2], [76, 60, 10, 24, 4], [82, 54, 10, 30, -3], [87, 50, 10, 20, 2], [72, 66, 8, 18, 6]].forEach(([x, y, z, h, inc], i) =>
    cristal(x, y, z, h, i % 2 ? '#E9F6FF' : '#D9CFF8', i % 2 ? '#BFDFF4' : '#B0A2EA', i, inc),
  );
  e.persona(34, 92, 0, 'coral', 0.6);
};

const estacion: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 108, d: 50, h: 5, m: 'papel', brillo: false });
  e.caja({ x: 14, y: 8, z: 5, w: 70, d: 28, h: 32, m: { arriba: '#F3E3C4', izquierda: '#E9D3A8', derecha: '#D6BD8A', borde: '#B89C66' }, sombra: true });
  tejado(e, 11, 5, 37, 76, 34, 13);
  [20, 36, 52, 68].forEach((x) => e.caraY(x, 36.01, 6, 8, 16, '#6E4A27'));
  e.cilindro(49, 36.5, 29, 4.5, 0.8, 'blanco');
  e.poli([[10, 36, 24], [88, 36, 24], [88, 48, 20], [10, 48, 20]], '#B5623A');
  [14, 49, 84].forEach((x) => e.linea([x, 47, 5], [x, 47, 20], '#6E4A27', 2));
  for (let i = -6; i < 116; i += 9) e.caja({ x: i, y: 60, z: 0, w: 3.5, d: 22, h: 1.5, m: MADERA, brillo: false, trazo: false });
  e.ruta([[-6, 65, 2], [116, 65, 2]], '#6B7268', 1.8);
  e.ruta([[-6, 77, 2], [116, 77, 2]], '#6B7268', 1.8);
  e.grupo({ clase: 'iso-ola', duracion: 6 }, (g) => g.en(10, 64, 2, 0.9, (c) => tren(c)));
};

const viaducto: Dibujo = (e) => {
  e.losa(-6, 30, 0.4, 118, 26, AGUA_2);
  [0, 1, 2, 3].forEach((i) => {
    e.caja({ x: 4 + i * 28, y: 36, z: 0, w: 10, d: 14, h: 44, m: ROCA, sombra: true });
    if (i < 3) e.ruta([[14 + i * 28, 50, 26], [18 + i * 28, 50, 38], [28 + i * 28, 50, 42], [32 + i * 28, 50, 34], [32 + i * 28, 50, 26]], ROCA.borde ?? '#86775B', 2.4);
  });
  e.caja({ x: -4, y: 34, z: 44, w: 112, d: 18, h: 8, m: ROCA });
  e.ruta([[-4, 40, 52.4], [108, 40, 52.4]], '#6B7268', 1.4);
  e.ruta([[-4, 46, 52.4], [108, 46, 52.4]], '#6B7268', 1.4);
  e.grupo({ clase: 'iso-ola', duracion: 7 }, (g) => g.en(18, 38, 52, 0.7, (c) => bicicleta(c)));
  e.flujo([[-6, 43, 1], [112, 43, 1]], BLANCO, { n: 5, duracion: 6, radio: 2 });
};

const observatorio: Dibujo = (e) => {
  monte(e, -8, -8, 0, 124, 108, 34, { a: '#9FB59B', b: '#7F987E' });
  const cupula = (x: number, y: number, z: number, k: number, i: number) => {
    e.cilindro(x, y, z, 15 * k, 16 * k, 'blanco');
    e.esfera([x, y, z + 16 * k], 18 * k, '#F4F6F6');
    e.grupo({ clase: 'iso-pulso', retraso: i, duracion: 5 }, (g) => g.poli([[x - 2, y + 2, z + 34 * k], [x + 4, y - 4, z + 34 * k], [x + 26 * k, y - 14 * k, z + 86 * k], [x + 4 * k, y + 8 * k, z + 90 * k]], PLATANO, ' opacity=".26"'));
    e.ruta([[x - 4 * k, y + 10 * k, z + 20 * k], [x - 1 * k, y + 4 * k, z + 32 * k], [x + 1, y - 1, z + 35 * k]], '#3D4339', 3.4 * k);
  };
  cupula(58, 30, 24, 1, 0);
  cupula(28, 58, 14, 0.7, 1);
  cupula(84, 60, 10, 0.6, 2);
  [[10, 10, 92], [96, 6, 104], [60, 4, 112], [110, 40, 84], [24, 30, 100]].forEach(([x, y, z], i) =>
    e.grupo({ clase: 'iso-parpadeo', retraso: i * 0.5, duracion: 2 + (i % 3) * 0.6 }, (g) => g.esfera([x, y, z], 2.4, '#F0B82A')),
  );
};

const karst: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 106, d: 34, h: 48, m: { arriba: '#E9E4DA', izquierda: '#D3CCBE', derecha: '#B8B0A0', borde: '#9A917F' }, sombra: true });
  e.poli([[14, 34.1, 0], [92, 34.1, 0], [86, 34.1, 26], [70, 34.1, 36], [36, 34.1, 38], [20, 34.1, 24]], '#3A3A4A');
  [24, 34, 44, 54, 64, 74].forEach((x, i) => e.poli([[x, 34.2, 36 - (i % 2) * 2], [x + 6, 34.2, 36 - (i % 2) * 2], [x + 3, 34.2, 18 + (i % 3) * 4]], '#E9F0F2'));
  [30, 50, 68].forEach((x, i) => e.poli([[x, 34.2, 0], [x + 7, 34.2, 0], [x + 3.5, 34.2, 10 + i * 2]], '#D5DEE2'));
  [[10, 6], [36, 4], [64, 8], [84, 4]].forEach(([x, y], i) => casaBlanca(e, x, y, 48, 20, 18, 16 + (i % 2) * 5));
  e.losa(0, 46, 0.4, 106, 30, AGUA_2);
  e.flujo([[10, 60, 1], [60, 56, 1], [106, 64, 1]], BLANCO, { n: 4, duracion: 5, radio: 2 });
  [44, 62].forEach((x, i) => e.flujo([[x, 35, 22], [x, 35, 2]], AGUA, { n: 2, duracion: 1.8 + i * 0.4, radio: 1.8 }));
  e.persona(24, 84, 0, 'coral', 0.55);
};

const balneario: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 108, d: 88, h: 4, m: 'papel', brillo: false });
  e.caja({ x: 8, y: 6, z: 4, w: 60, d: 28, h: 30, m: 'arena', sombra: true });
  tejado(e, 6, 4, 34, 64, 32, 12);
  [14, 28, 42, 56].forEach((x) => {
    e.caraY(x, 34.01, 4, 8, 16, '#8FB7CF');
    e.ruta([[x, 34.1, 20], [x + 4, 34.1, 24], [x + 8, 34.1, 20]], '#B89C66', 1.4);
  });
  e.caja({ x: 14, y: 46, z: 4, w: 76, d: 34, h: 3, m: MARMOL });
  e.losa(18, 50, 7.2, 68, 26, '#8FD3D1');
  [[30, 60], [52, 66], [70, 58]].forEach(([x, y], i) =>
    e.grupo({ clase: 'iso-aparece', retraso: i * 1.6, duracion: 5 }, (g) => {
      g.ruta([[x, y, 12], [x + 3, y - 3, 20], [x - 1, y + 1, 28], [x + 3, y - 3, 38]], '#FFFFFF', 4, ' opacity=".85"');
      g.ruta([[x + 8, y, 10], [x + 11, y - 3, 18], [x + 7, y + 1, 26]], '#E3F2FC', 3.4, ' opacity=".9"');
    }),
  );
  palmera(e, 92, 24, 4, 0.9);
};

const cascada: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 100, d: 30, h: 66, m: { ...ROCA, arriba: '#A9CB8B' }, sombra: true });
  e.caja({ x: 0, y: 30, z: 0, w: 34, d: 24, h: 42, m: { ...ROCA, arriba: '#A9CB8B' } });
  e.caja({ x: 68, y: 30, z: 0, w: 32, d: 20, h: 34, m: { ...ROCA, arriba: '#BFD9A0' } });
  e.poli([[40, 30.2, 66], [62, 30.2, 66], [64, 34, 2], [38, 34, 2]], '#A9D8F0');
  [44, 51, 58].forEach((x, i) => e.flujo([[x, 31, 66], [x + (i - 1), 33, 2]], BLANCO, { n: 3, duracion: 1.5 + i * 0.2, radio: 2.2 }));
  e.poli([[28, 56, 0.6], [44, 40, 0.6], [72, 40, 0.6], [84, 58, 0.6], [70, 84, 0.6], [34, 82, 0.6]], AGUA);
  e.ondas(54, 60, 1, 16, BLANCO);
  copa(e, 14, 14, 66, 0.9, '#3F8F5B', '#6BB585');
  copa(e, 82, 16, 66, 0.8, '#E0B24A', '#F0CE7A', 0.5);
  copa(e, 16, 44, 42, 0.7, '#3F8F5B', '#6BB585', 0.9);
  copa(e, 90, 74, 0, 0.8, '#6BB585', '#8FCBA8', 0.3);
};

const nevados: Dibujo = (e) => {
  monte(e, -6, -10, 0, 84, 70, 84, { a: '#8FA6B5', b: '#71899A', nieve: true });
  monte(e, 44, 4, 0, 74, 62, 66, { a: '#9DB2BF', b: '#7F96A5', nieve: true });
  monte(e, -4, 40, 0, 70, 54, 40, { a: '#A9CDB4', b: '#86B596' });
  [[58, 66], [72, 72], [86, 62], [48, 78]].forEach(([x, y], i) => cipres(e, x, y, 0, 0.75 + (i % 2) * 0.2));
  casaTeja(e, 66, 78, 0, 24, 20, 14);
  [[10, 60, 84], [40, 30, 96], [70, 50, 90], [90, 20, 80], [30, 80, 70]].forEach(([x, y, z], i) => e.flujo([[x, y, z], [x + 4, y - 4, z * 0.5], [x, y, 4]], '#FFFFFF', { n: 2, duracion: 5 + (i % 3), radio: 1.8 }));
};

const argar: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 88, h: 10, m: TIERRA, brillo: false });
  e.losa(14, 14, 10.2, 46, 56, '#C9A56C');
  e.poli([[14, 14, 10.3], [60, 14, 10.3], [60, 14, 4], [14, 14, 4]], '#A8834C');
  e.poli([[14, 14, 10.3], [14, 70, 10.3], [14, 70, 4], [14, 14, 4]], '#B99962');
  [[22, 24, 14, 10], [38, 30, 16, 18], [22, 46, 18, 14]].forEach(([x, y, w, d]) => e.caja({ x, y, z: 5, w, d, h: 5, m: ROCA }));
  [14, 37, 60].forEach((x) => e.linea([x, 14, 12], [x, 70, 12], '#FFFFFF', 0.9));
  [14, 42, 70].forEach((y) => e.linea([14, y, 12], [60, y, 12], '#FFFFFF', 0.9));
  e.grupo({ clase: 'iso-flota', duracion: 5 }, (g) => {
    g.cilindro(80, 46, 14, 11, 3, { arriba: '#8B5A3A', izquierda: '#7A4A2C', derecha: '#5E3720' });
    g.cilindro(80, 46, 17, 3.4, 20, { arriba: '#8B5A3A', izquierda: '#8B5A3A', derecha: '#6B4026' });
    g.esfera([80, 46, 46], 15, '#8B5A3A');
    g.cilindro(80, 46, 46, 14.6, 3, { arriba: '#4A2D1A', izquierda: '#8B5A3A', derecha: '#6B4026' });
  });
  e.sombra(80, 46, 10, 16, 0.12);
  e.persona(70, 78, 10, 'verde', 0.6);
};

const tholos: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 106, d: 90, h: 4, m: TIERRA, brillo: false });
  const tumba = (x: number, y: number, k: number) => {
    e.cilindro(x, y, 4, 22 * k, 8 * k, ROCA);
    e.esfera([x, y, 10 * k], 23 * k, '#CDBE9E');
    e.poli([[x - 6 * k, y + 24 * k, 4], [x + 6 * k, y + 18 * k, 4], [x + 6 * k, y + 18 * k, 20 * k], [x - 6 * k, y + 24 * k, 20 * k]], '#4A4234');
  };
  tumba(30, 28, 1);
  tumba(78, 30, 0.8);
  tumba(40, 70, 0.7);
  for (let i = 0; i < 6; i++) e.caja({ x: 58 + i * 8, y: 62 + (i % 2) * 2, z: 4, w: 7, d: 8, h: 9 - i * 0.6, m: ROCA });
};

const torreVigia: Dibujo = (e) => {
  monte(e, 6, 6, 0, 86, 78, 22, { a: ROCA.izquierda, b: ROCA.derecha });
  e.cilindro(48, 42, 14, 21, 50, 'arena');
  e.cilindro(48, 42, 64, 23, 5, 'arena');
  e.ruta([[48, 63, 40], [48, 63, 50]], '#5B5140', 6);
  e.grupo({ clase: 'iso-latido', duracion: 2 }, (g) => {
    g.poli([[42, 46, 69], [52, 38, 69], [47, 42, 86]], '#FF9A2E');
    g.poli([[45, 44, 69], [51, 39, 69], [48, 42, 79]], '#FFE16B');
  });
};

const romano: Dibujo = (e) => {
  e.caja({ x: 6, y: 10, z: 0, w: 90, d: 66, h: 5, m: MARMOL, sombra: true });
  e.caja({ x: 12, y: 16, z: 5, w: 78, d: 54, h: 4, m: MARMOL });
  const col = (x: number, y: number, h: number) => {
    e.cilindro(x, y, 9, 6, 3, MARMOL);
    e.cilindro(x, y, 12, 4.4, h, MARMOL);
    e.cilindro(x, y, 12 + h, 6, 3, MARMOL);
  };
  [22, 42, 62, 82].forEach((x) => col(x, 24, 42));
  e.caja({ x: 16, y: 18, z: 57, w: 72, d: 12, h: 7, m: MARMOL });
  col(22, 60, 42);
  col(42, 60, 26);
  col(82, 60, 34);
  e.caja({ x: 56, y: 56, z: 9, w: 16, d: 10, h: 8, m: MARMOL });
};

const cuevas: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 28, h: 64, m: TIERRA, sombra: true });
  e.caja({ x: 0, y: 28, z: 0, w: 96, d: 24, h: 34, m: TIERRA });
  [10, 36, 62].forEach((x, i) => {
    e.caraY(x, 52.01, 0, 18, 22, '#F8F6EE');
    e.caraY(x + 5, 52.02, 0, 8, 14, i % 2 ? '#93C3E5' : '#8FCBA8');
    e.caraY(x + 16, 28.01, 36, 16, 20, '#F8F6EE');
    e.caraY(x + 20, 28.02, 36, 7, 13, '#A97A48');
    e.caja({ x: x + 14, y: 12, z: 64, w: 8, d: 8, h: 12, m: 'blanco' });
    e.grupo({ clase: 'iso-aparece', retraso: i * 1.4, duracion: 5 }, (g) => g.ruta([[x + 18, 16, 78], [x + 20, 14, 86], [x + 16, 18, 94]], '#E9EAE3', 4));
  });
  e.caja({ x: 4, y: 64, z: 0, w: 70, d: 16, h: 4, m: 'papel' });
  palmera(e, 88, 72, 0, 0.8);
};

const anforas: Dibujo = (e) => {
  e.caja({ x: 2, y: 4, z: 0, w: 94, d: 42, h: 10, m: ROCA, brillo: false });
  e.caja({ x: 14, y: 10, z: 10, w: 40, d: 26, h: 14, m: ROCA });
  e.caraY(28, 36.01, 10, 12, 12, '#3A3226');
  [0, 1, 2].forEach((i) => e.caja({ x: 60, y: 14 + i * 9, z: 10 - i * 3, w: 22, d: 9, h: 4, m: ROCA }));
  [[20, 66, 1], [42, 70, 1.2], [66, 66, 0.9]].forEach(([x, y, k], i) => {
    e.grupo({ clase: 'iso-balanceo', retraso: i * 0.6 }, (g) => {
      g.esfera([x, y, 12 * k], 9 * k, '#C9814F');
      g.esfera([x, y, 20 * k], 8 * k, '#D98B5F');
      g.cilindro(x, y, 25 * k, 3.4 * k, 9 * k, { arriba: '#5B3B24', izquierda: '#D98B5F', derecha: '#B86D44' });
      g.ruta([[x - 4 * k, y + 4 * k, 33 * k], [x - 9 * k, y + 9 * k, 28 * k], [x - 6 * k, y + 6 * k, 20 * k]], '#B86D44', 2);
      g.ruta([[x + 4 * k, y - 4 * k, 33 * k], [x + 9 * k, y - 9 * k, 28 * k], [x + 6 * k, y - 6 * k, 20 * k]], '#B86D44', 2);
    });
  });
};

const fosil: Dibujo = (e) => {
  e.caja({ x: 16, y: 22, z: 0, w: 66, d: 44, h: 14, m: 'papel', sombra: true });
  e.caja({ x: 24, y: 38, z: 14, w: 50, d: 12, h: 56, m: ROCA, sombra: true });
  const pts: Punto3[] = [];
  for (let i = 0; i < 60; i++) {
    const a = i * 0.32;
    const rr = 1.5 + i * 0.36;
    pts.push([49 + Math.cos(a) * rr, 50.1, 42 + Math.sin(a) * rr]);
  }
  e.ruta(pts, '#8B5A3A', 3);
  e.grupo({ clase: 'iso-latido', duracion: 4 }, (g) => g.esfera([49, 51, 42], 3, PLATANO));
};

const molinoAgua: Dibujo = (e) => {
  casaTeja(e, 8, 10, 0, 50, 42, 32);
  e.losa(58, 0, 0.5, 26, 90, AGUA_2);
  e.grupo({ clase: 'iso-gira', duracion: 7 }, (g) => {
    const pts: Punto3[] = [];
    for (let i = 0; i <= 16; i++) pts.push([62, 34 + Math.cos((i / 16) * Math.PI * 2) * 22, 24 + Math.sin((i / 16) * Math.PI * 2) * 22]);
    g.ruta(pts, '#6E4A27', 4);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      g.linea([62, 34 + Math.cos(a) * 22, 24 + Math.sin(a) * 22], [62, 34 - Math.cos(a) * 22, 24 - Math.sin(a) * 22], '#8B6035', 2.4);
    }
  });
  e.flujo([[72, 0, 1], [72, 90, 1]], BLANCO, { n: 5, duracion: 4, radio: 2.2 });
};

const golf: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 106, d: 86, h: 4, m: { arriba: '#BFE0A8', izquierda: '#A2C98B', derecha: '#88B272', borde: '#6F985B' }, brillo: false });
  e.cilindro(36, 40, 4, 25, 0.5, { arriba: '#A3D18A', izquierda: '#A3D18A', derecha: '#A3D18A' });
  e.cilindro(84, 62, 4, 14, 0.5, { arriba: '#F3E3B8', izquierda: '#F3E3B8', derecha: '#F3E3B8' });
  bandera(e, 36, 40, 4.5, CORAL);
  e.arco([92, 76, 6], [38, 42, 6], 44, '#0E5B3A', { n: 1, duracion: 3.4 });
  [[14, 10], [70, 12], [92, 24], [10, 72]].forEach(([x, y], i) => copa(e, x, y, 4, 0.9, '#2E8A5F', '#45AE77', i * 0.4));
  e.persona(94, 78, 4, 'blanco', 0.6);
};

const castilloPequeno: Dibujo = (e) => {
  monte(e, -4, -4, 0, 108, 92, 46, { a: ROCA.izquierda, b: ROCA.derecha });
  e.caja({ x: 28, y: 24, z: 30, w: 40, d: 32, h: 6, m: ROCA, brillo: false });
  torre(e, 32, 26, 36, 18, 36);
  e.caja({ x: 50, y: 32, z: 36, w: 16, d: 18, h: 18, m: 'arena' });
  e.caja({ x: 34, y: 46, z: 36, w: 24, d: 8, h: 14, m: 'arena' });
  e.caja({ x: 60, y: 48, z: 36, w: 6, d: 6, h: 8, m: 'arena' });
  bandera(e, 41, 35, 72);
};

const acantilado: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 60, d: 44, h: 74, m: TIERRA, sombra: true });
  e.caja({ x: 60, y: 0, z: 0, w: 44, d: 30, h: 50, m: TIERRA });
  e.caja({ x: 0, y: 44, z: 0, w: 38, d: 30, h: 44, m: TIERRA });
  [12, 30, 46, 60].forEach((z) => e.ruta([[0, 44.1, z], [20, 44.1, z + 2], [38, 44.1, z - 1]], '#A98450', 1));
  [16, 32].forEach((z) => e.ruta([[0, 74.1, z], [38, 74.1, z + 2]], '#A98450', 1));
  e.losa(40, 46, 0.4, 66, 34, AGUA_2);
  e.flujo([[44, 70, 1], [80, 58, 1], [106, 50, 1]], BLANCO, { n: 3, duracion: 4, radio: 2 });
  [[20, 16, 74], [46, 24, 74], [80, 12, 50], [16, 58, 44]].forEach(([x, y, z], i) => copa(e, x, y, z, 0.6, '#8FA36B', '#AFC08C', i * 0.3));
  e.grupo({ clase: 'iso-deriva', duracion: 14 }, (g) => g.ruta([[60, 60, 80], [66, 56, 86], [72, 54, 80], [78, 50, 86], [84, 48, 80]], TINTA, 1.6));
};

const pinar: Dibujo = (e) => {
  monte(e, -6, -8, 0, 116, 96, 34, { a: '#8FB89A', b: '#6F9C7E' });
  [[20, 20, 20], [44, 12, 28], [70, 18, 24], [30, 44, 14], [58, 40, 18], [84, 42, 10], [16, 70, 4], [46, 70, 4], [74, 70, 2], [96, 64, 0]].forEach(([x, y, z], i) => cipres(e, x, y, z, 0.95 + (i % 3) * 0.2));
  e.grupo({ clase: 'iso-salta', duracion: 6 }, (g) => {
    g.esfera([60, 84, 8], 6, '#A97A48');
    g.esfera([66, 80, 14], 4, '#C99A66');
    [[57, 86], [63, 82]].forEach(([x, y]) => g.linea([x, y, 0], [x, y, 5], '#6E4A27', 1.8));
  });
};

const depuradora: Dibujo = (e) => {
  e.caja({ x: 0, y: 0, z: 0, w: 104, d: 86, h: 3, m: 'papel', brillo: false });
  e.caja({ x: 10, y: 12, z: 3, w: 34, d: 60, h: 4, m: 'blanco' });
  for (let i = 0; i < 4; i++) e.poli([[12, 24 + i * 14, 8], [42, 24 + i * 14, 8], [42, 14 + i * 14, 18], [12, 14 + i * 14, 18]], '#4678DB', ' stroke="#E3F2FC" stroke-width="1"');
  e.linea([78, 40, 3], [78, 40, 62], '#E9EAE3', 4);
  e.grupo({ clase: 'iso-gira', duracion: 4 }, (g) => {
    [0, 1, 2].forEach((i) => {
      const a = (i * Math.PI * 2) / 3;
      g.linea([78, 41, 62], [78 + Math.cos(a) * 26, 41, 62 + Math.sin(a) * 26], '#FFFFFF', 4);
      g.linea([78, 41, 62], [78 - Math.cos(a) * 1, 41, 62 - Math.sin(a) * 1], '#FFFFFF', 4);
    });
  });
  e.esfera([78, 42, 62], 3.6, VERDE_2);
  copa(e, 60, 72, 3, 0.8, '#3F8F5B', '#6BB585');
  copa(e, 92, 68, 3, 0.9, '#3F8F5B', '#6BB585', 0.4);
};

/* ── Vehículos (se dibujan en el origen, mirando a +x) ────────────── */

export function camion(e: Escena) {
  e.caja({ x: 0, y: 0, z: 4, w: 34, d: 15, h: 20, m: 'blanco' });
  e.caraY(5, 15.02, 10, 20, 8, VERDE);
  e.caja({ x: 35, y: 1, z: 4, w: 12, d: 13, h: 15, m: 'verde' });
  e.caraX(47.02, 3, 11, 9, 6, CIELO);
  e.caraY(39, 14.02, 11, 6, 6, CIELO);
  [8, 26, 40].forEach((x) => e.cilindro(x, 15, 0, 3.6, 3, 'tinta'));
}

export function tren(e: Escena) {
  [0, 1].forEach((i) => {
    e.caja({ x: i * 34, y: 0, z: 4, w: 32, d: 15, h: 18, m: i ? 'coral' : 'papel' });
    for (let k = 0; k < 3; k++) e.caraY(i * 34 + 4 + k * 9, 15.02, 12, 6, 6, CIELO);
    e.caraY(i * 34, 15.03, 6, 32, 2, i ? '#C95432' : CORAL);
    [6, 24].forEach((x) => e.cilindro(i * 34 + x, 15, 0, 3, 4, 'tinta'));
  });
  e.caraX(66.02, 3, 13, 9, 6, CIELO);
}

export function bicicleta(e: Escena) {
  const rueda = (x: number) => {
    const pts: Punto3[] = [];
    for (let i = 0; i <= 14; i++) pts.push([x + Math.cos((i / 14) * Math.PI * 2) * 8, 0, 8 + Math.sin((i / 14) * Math.PI * 2) * 8]);
    e.ruta(pts, TINTA, 1.8);
  };
  rueda(0);
  rueda(22);
  e.ruta([[0, 0, 8], [8, 0, 18], [18, 0, 18], [10, 0, 8], [0, 0, 8]], CORAL, 2.2);
  e.ruta([[10, 0, 8], [8, 0, 20]], CORAL, 2.2);
  e.ruta([[22, 0, 8], [18, 0, 22], [21, 0, 23]], CORAL, 2.2);
  e.ruta([[8, 0, 21], [12, 0, 34], [19, 0, 25]], VERDE, 5);
  e.esfera([14, 0, 40], 4.6, '#F2C9A5');
  e.esfera([13.5, 0, 42], 4, PLATANO);
}

export function tractor(e: Escena) {
  e.caja({ x: 6, y: 2, z: 6, w: 26, d: 12, h: 10, m: 'verde' });
  e.caja({ x: 4, y: 1, z: 16, w: 14, d: 14, h: 13, m: 'cristal' });
  e.caja({ x: 3, y: 0, z: 29, w: 16, d: 16, h: 2.5, m: 'platano' });
  e.linea([28, 6, 16], [28, 6, 28], TINTA, 2);
  e.cilindro(9, 16, 0, 8, 5, 'tinta');
  e.cilindro(28, 15, 0, 5, 4, 'tinta');
}

export function coche(e: Escena, m: 'coral' | 'azul' | 'platano' | 'blanco' = 'coral') {
  e.caja({ x: 0, y: 0, z: 3, w: 30, d: 14, h: 8, m });
  e.caja({ x: 6, y: 1.5, z: 11, w: 16, d: 11, h: 7, m: 'cristal' });
  [7, 23].forEach((x) => e.cilindro(x, 14, 0, 3.4, 3, 'tinta'));
  e.caraX(30.02, 2, 5, 3, 3, PLATANO);
  e.caraX(30.02, 9, 5, 3, 3, PLATANO);
}

export function caravana(e: Escena) {
  e.caja({ x: 0, y: 0, z: 4, w: 36, d: 15, h: 19, m: 'blanco' });
  e.caraY(0, 15.02, 10, 36, 3, CORAL);
  [4, 16].forEach((x) => e.caraY(x, 15.03, 14, 8, 6, CIELO));
  e.caja({ x: 36, y: 1, z: 4, w: 10, d: 13, h: 11, m: 'blanco' });
  e.caraX(46.02, 3, 9, 9, 5, CIELO);
  [8, 38].forEach((x) => e.cilindro(x, 15, 0, 3.6, 3, 'tinta'));
}

export const barcoPesquero = (e: Escena) => barco(e, 0, 0, 0, 'coral');
export const veleroSuelto = (e: Escena) => velero(e, 0, 0, 0, '#FFE7A6');
export function carguero(e: Escena) {
  e.caja({ x: 0, y: 0, z: 0, w: 70, d: 18, h: 10, m: 'azul' });
  e.caja({ x: 2, y: 2, z: 10, w: 13, d: 14, h: 20, m: 'blanco' });
  e.caraY(4, 16.02, 22, 9, 4, CIELO);
  (['coral', 'platano', 'verde', 'lila'] as const).forEach((m, i) => e.caja({ x: 18 + i * 12, y: 3, z: 10, w: 11, d: 12, h: 8 + (i % 2) * 8, m }));
}

/* ── Registro ─────────────────────────────────────────────────────── */

export const PIEZAS = {
  alcazaba, castillo, torreon, castilloMarinero, palacioVelez, puebloBlanco, indalo, iglesiaFortaleza, plazaToros, santuario,
  cabezaMarmol, torreReloj, faro, puerto, marina, playa, hotel, gamba, salinas, molino, ceramica, invernaderos, hortalizas,
  vinedo, bodega, almendros, olivos, naranjos, terrazas, ovejas, jamones, cantera, telar, losas, fuente, naves, mercado, mina,
  centro, hospital, oeste, solar, geoda, estacion, viaducto, observatorio, karst, balneario, cascada, nevados, argar, tholos,
  torreVigia, romano, cuevas, anforas, fosil, molinoAgua, golf, castilloPequeno, acantilado, pinar, depuradora,
} satisfies Record<string, Dibujo>;

export type NombrePieza = keyof typeof PIEZAS;

export const VEHICULOS = {
  camion, tren, bicicleta, tractor, coche: (e: Escena) => coche(e), cocheAzul: (e: Escena) => coche(e, 'azul'), caravana,
  barcoPesquero, velero: veleroSuelto, carguero,
} satisfies Record<string, Dibujo>;

export type NombreVehiculo = keyof typeof VEHICULOS;
