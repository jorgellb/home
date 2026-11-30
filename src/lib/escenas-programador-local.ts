/* Escenas del clúster local de programación. Cada cruce tecnología × pueblo
   tiene las suyas: la máquina de la tecnología trabajando en el diorama del
   municipio, el editor con el código de ESE encargo, el recorrido del dato con
   sus etapas y el antes/después. Se sirven como SVG independientes. */
import { Escena, type Punto3 } from './iso';
import {
  PIEZAS, VEHICULOS, VERDE, VERDE_2, PLATANO, CORAL, CIELO, BLANCO, GRIS, GRIS_2,
  monte, casaBlanca, casaTeja, iglesia, copa, type NombrePieza,
} from './piezas';
import { MAQUINAS, COLOR_TEC } from './maquinas';
import type { Receta } from '../data/pueblos-web/recetas';
import type { TecLocal } from '../data/programador-local/tipos';

export interface FichaProg {
  slug: string;
  nombre: string;
  comarca: string;
  semilla: number;
  receta: Receta;
  tec: TecLocal | 'zona';
  etiqueta: string;
  /** Posición de la tecnología: decide qué pieza del pueblo protagoniza. */
  orden: number;
  negocio: string;
  flujo: string[];
  codigo: string[];
}

const ACENTOS = ['verde', 'coral', 'azul', 'platano', 'lila', 'menta'] as const;
const corto = (t: string, max: number) => (t.length <= max ? t : `${t.slice(0, max - 1).trimEnd()}…`);
const acento = (f: FichaProg, n = 0) => ACENTOS[(f.semilla + f.orden + n) % ACENTOS.length];
const suya = (f: FichaProg, n = 0): NombrePieza => f.receta.piezas[(f.orden + n) % 3];
const TECS = Object.keys(MAQUINAS) as TecLocal[];

function azar(semilla: number) {
  let x = semilla || 1;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
}

const pieza = (e: Escena, n: NombrePieza, x: number, y: number, z: number, k: number) => e.en(x, y, z, k, (g) => PIEZAS[n](g));
const maquina = (e: Escena, t: TecLocal, x: number, y: number, z: number, k: number) => e.en(x, y, z, k, (g) => MAQUINAS[t](g));

function zocalo(e: Escena, f: FichaProg, w: number, d: number) {
  e.sombraCaja(0, 0, -2, w, d, 14, 0.05);
  e.caja({ x: 0, y: 0, w, d, h: 15, m: 'tinta', brillo: false });
  e.caja({ x: 0, y: 0, z: 15, w, d, h: 6, m: 'blanco' });
  e.textoCara([12, d + 0.1, 4.6], `${f.etiqueta} · ${f.nombre}`.toUpperCase(), { tamano: 8, color: PLATANO, peso: 800 });
  e.textoCara([w + 0.1, d - 10, 4.6], f.comarca.toUpperCase(), { cara: 'x', tamano: 6.4, color: '#A9B3A0', peso: 700 });
  const z = 21;
  for (let i = 30; i < w; i += 30) e.linea([i, 4, z], [i, d - 4, z], GRIS, 1, ' stroke-dasharray="2 6"');
  for (let j = 30; j < d; j += 30) e.linea([4, j, z], [w - 4, j, z], GRIS, 1, ' stroke-dasharray="2 6"');
  return z;
}

function base(e: Escena, f: FichaProg, w: number, d: number) {
  e.sombraCaja(0, 0, -2, w, d, 10, 0.05);
  e.caja({ x: 0, y: 0, w, d, h: 8, m: 'tinta', brillo: false });
  e.textoCara([10, d + 0.1, 1.9], `${f.nombre} · ${f.etiqueta}`.toUpperCase(), { tamano: 5.6, color: PLATANO, peso: 800 });
  e.caja({ x: 0, y: 0, z: 8, w, d, h: 6, m: 'blanco' });
  for (let i = 30; i < w; i += 30) e.linea([i, 4, 14], [i, d - 4, 14], GRIS, 1, ' stroke-dasharray="2 6"');
  for (let j = 30; j < d; j += 30) e.linea([4, j, 14], [w - 4, j, 14], GRIS, 1, ' stroke-dasharray="2 6"');
  return 14;
}

function sierra(e: Escena, f: FichaProg, z: number, w: number, a: () => number) {
  const c = {
    sierra: ['#A9CDB4', '#86B596', 64], colinas: ['#C9D3A6', '#AEBB87', 32], desierto: ['#E3C08D', '#C79F68', 44], nieve: ['#9DB2BF', '#7F96A5', 84], llano: ['#D6E5C6', '#BDD2A8', 16],
  }[f.receta.fondo] as [string, string, number];
  for (let i = 3; i >= 0; i--) monte(e, Math.max(0, Math.min(i * (w / 4) - 6, w - w * 0.32)), 0, z, w * 0.32, 34 + a() * 10, c[2] * (0.6 + a() * 0.5), { a: c[0], b: c[1], nieve: f.receta.fondo === 'nieve' });
}

/* ── Portada: la máquina trabajando en el pueblo ──────────────────── */

const COMPOSICIONES: { m: [number, number]; p: [number, number, number]; s: [number, number, number] }[] = [
  { m: [150, 120], p: [16, 46, 1.02], s: [240, 34, 0.72] },
  { m: [30, 130], p: [214, 46, 1.02], s: [104, 34, 0.74] },
  { m: [176, 96], p: [26, 150, 1], s: [34, 40, 0.8] },
  { m: [44, 92], p: [226, 132, 1], s: [206, 34, 0.74] },
];

function heroe(e: Escena, f: FichaProg) {
  const W = 360;
  const D = 290;
  const z = zocalo(e, f, W, D);
  const a = azar(f.semilla + f.orden * 97);
  sierra(e, f, z, W, a);
  const comp = COMPOSICIONES[(f.semilla + f.orden) % COMPOSICIONES.length];
  const cosas: { orden: number; fn: () => void }[] = [];
  const ocupado: number[][] = [];
  const poner = (x: number, y: number, w: number, d: number, fn: () => void) => {
    cosas.push({ orden: x + y + (w + d) / 2, fn });
    ocupado.push([x - 6, y - 4, x + w + 4, y + d + 4]);
  };
  const t = f.tec as TecLocal;
  poner(comp.m[0], comp.m[1], 172, 120, () => maquina(e, t, comp.m[0], comp.m[1], z, 1));
  poner(comp.p[0], comp.p[1], 104 * comp.p[2], 88 * comp.p[2], () => pieza(e, suya(f), comp.p[0], comp.p[1], z, comp.p[2]));
  poner(comp.s[0], comp.s[1], 104 * comp.s[2], 88 * comp.s[2], () => pieza(e, suya(f, 1), comp.s[0], comp.s[1], z, comp.s[2]));

  const blancas = f.receta.frente === 'mar' || f.receta.fondo === 'desierto';
  let n = 0;
  const huecos: [number, number][] = [];
  for (let y = 52; y < 206; y += 38) for (let x = 8; x < W - 36; x += 42) huecos.push([x, y]);
  huecos.sort(() => a() - 0.5);
  for (const [cx, cy] of huecos) {
    const [x, y] = [cx + a() * 6, cy + a() * 5];
    const [w, d] = [25 + a() * 8, 23 + a() * 6];
    if (!ocupado.every(([x0, y0, x1, y1]) => x + w < x0 || x > x1 || y + d < y0 || y > y1)) continue;
    const k = n++;
    const h = 16 + a() * 12;
    poner(x, y, w, d, () => {
      if (k === 0) iglesia(e, x - 8, y, z, 0.6, blancas ? 'blanco' : 'arena');
      else if (k % 3 === 2) copa(e, x + w / 2, y + d / 2, z, 1.1, '#2E8A5F', '#45AE77', k * 0.3);
      else if (blancas || k % 2) casaBlanca(e, x, y, z, w, d, h);
      else casaTeja(e, x, y, z, w, d, h);
    });
    if (n >= 6) break;
  }
  cosas.sort((p, q) => p.orden - q.orden).forEach((c) => c.fn());

  // Frente: camino de datos o agua según el pueblo, con su vehículo
  const y0 = 254;
  if (f.receta.frente === 'mar') {
    e.losa(0, y0, z + 0.2, W, D - y0, '#BFE0F3');
    e.losa(0, y0, z + 0.3, W, 6, '#F7E8BF');
  } else {
    e.losa(0, y0 + 4, z + 0.2, W, 26, f.receta.frente === 'rio' ? '#CFE6F5' : f.receta.frente === 'vega' || f.receta.frente === 'campo' ? '#E6D9B0' : '#5A6153');
    if (f.receta.frente === 'carretera') e.linea([6, y0 + 17, z + 0.5], [W - 6, y0 + 17, z + 0.5], '#FFE68F', 1.4, ' stroke-dasharray="8 8"');
  }
  const v = VEHICULOS[f.receta.vehiculo];
  e.recorte([[0, D, z - 2], [W, D, z - 2], [W, D, z + 4], [W, y0 - 8, z + 54], [0, y0 - 8, z + 54]], (r) =>
    r.viajero([[-70, y0 + 12, z + 1], [W + 40, y0 + 12, z + 1]], { duracion: 15 + (f.semilla % 7), retraso: -(f.orden * 2 + (f.semilla % 5)) }, (g) => g.en(0, 0, 0, 0.85, (c) => v(c))),
  );

  // Datos: del negocio a la máquina y de la máquina al segundo punto
  const col = COLOR_TEC[f.tec];
  const centro: Punto3 = [comp.m[0] + 84, comp.m[1] + 56, z + 70];
  e.arco([comp.p[0] + 52, comp.p[1] + 44, z + 76], centro, 34, PLATANO, { n: 3, duracion: 2.8 });
  e.arco(centro, [comp.s[0] + 36, comp.s[1] + 30, z + 58], 34, col, { n: 2, duracion: 3.2 });
  e.nube(120, 10, z + 112, z, { duracion: 36, retraso: -(f.orden * 3) });
  e.cartel([comp.p[0] + 52, comp.p[1] + 44, z + 118], corto(f.negocio, 24));
  e.cartel([comp.m[0] + 84, comp.m[1] + 60, z + 150], f.etiqueta, { color: '#fff', fondo: col });
}

/* ── Zona: todas las máquinas alrededor del pueblo ────────────────── */

function ecosistema(e: Escena, f: FichaProg) {
  const W = 360;
  const D = 320;
  const z = zocalo(e, f, W, D);
  const a = azar(f.semilla + 5);
  sierra(e, f, z, W, a);
  const sitios: [number, number][] = [[66, 54], [176, 48], [276, 66], [290, 152], [270, 240], [166, 258], [60, 240], [30, 148]];
  const giro = f.semilla % TECS.length;
  const cosas: { orden: number; fn: () => void }[] = [];
  const centro: Punto3 = [180, 152, z + 0.8];
  sitios.forEach(([x, y], i) => {
    const t = TECS[(i + giro) % TECS.length];
    cosas.push({ orden: x + y, fn: () => {
      e.flujo([[x, y + 4, z + 0.8], [x, 152, z + 0.8], centro], COLOR_TEC[t], { n: 1, duracion: 3 + i * 0.35, guia: '#D6E5DB', radio: 2.8 });
      e.caja({ x: x - 34, y: y - 26, z, w: 68, d: 52, h: 5, m: ACENTOS[(i + f.semilla) % ACENTOS.length], sombra: true });
      maquina(e, t, x - 30, y - 22, z + 5, 0.36);
    } });
  });
  cosas.push({ orden: 300, fn: () => {
    e.caja({ x: 118, y: 98, z, w: 124, d: 108, h: 8, m: 'platano', sombra: true });
    e.caja({ x: 123, y: 103, z: z + 8, w: 114, d: 98, h: 3, m: 'blanco' });
    pieza(e, f.receta.piezas[0], 126, 106, z + 11, 1.02);
  } });
  cosas.sort((p, q) => p.orden - q.orden).forEach((c) => c.fn());
  e.ondas(180, 152, z + 11, 60, VERDE_2);
  e.nube(90, 20, z + 112, z, { duracion: 38, retraso: -9 });
  e.cartel([180, 152, z + 128], f.nombre, { fondo: PLATANO });
}

/* ── Editor con el código del encargo ─────────────────────────────── */

function editor(e: Escena, f: FichaProg) {
  const z = base(e, f, 300, 190);
  const col = COLOR_TEC[f.tec];
  e.caja({ x: 18, y: 40, z, w: 250, d: 12, h: 122, m: 'tinta', sombra: true });
  const y = 52.02;
  e.caraY(24, y, z + 6, 238, 110, '#1B1F18');
  e.caraY(24, y + 0.02, z + 104, 238, 12, '#2C3128');
  [CORAL, PLATANO, '#7FD1A2'].forEach((c, i) => e.caraY(30 + i * 8, y + 0.04, z + 108, 4.5, 4.5, c));
  e.textoCara([62, y + 0.06, z + 107.4], corto(f.negocio, 34), { tamano: 7, color: '#A9B3A0', peso: 600 });
  const tonos = ['#8FD6B2', '#FFE68F', '#E9EAE3', '#A9D0F5', '#FFB199'];
  f.codigo.slice(0, 5).forEach((l, i) => {
    const zz = z + 86 - i * 17;
    e.textoCara([32, y + 0.06, zz], String(i + 1), { tamano: 7.6, color: '#5A6153', mono: true, peso: 500 });
    e.grupo({ clase: 'iso-teclea', retraso: i * 0.9 }, (g) => g.textoCara([44, y + 0.06, zz], l, { tamano: 8.6, color: tonos[(i + f.semilla) % 5], mono: true, peso: 500 }));
  });
  e.grupo({ clase: 'iso-parpadeo', duracion: 1 }, (g) => g.caraY(44, y + 0.06, z + 9, 5, 8, PLATANO));
  e.caja({ x: 96, y: 92, z, w: 110, d: 40, h: 4, m: 'papel', sombra: true });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) e.grupo({ clase: (i * 3 + j + f.semilla) % 7 === 0 ? 'iso-salta' : '', retraso: i * 0.3, duracion: 3 }, (g) => g.caja({ x: 101 + i * 11.4, y: 97 + j * 11, z: z + 4, w: 9, d: 8.4, h: 3, m: (i + j) % 8 === 0 ? acento(f) : 'blanco', brillo: false }));
  pieza(e, suya(f, 2), 222, 92, z, 0.66);
  e.persona(60, 138, z, 'verde', 0.95);
  e.arco([60, 138, z + 46], [110, 54, z + 70], 26, PLATANO, { n: 2, duracion: 2.4 });
  e.cartel([44, 46, z + 138], f.etiqueta, { color: '#fff', fondo: col });
}

/* ── Recorrido del dato ───────────────────────────────────────────── */

function recorrido(e: Escena, f: FichaProg) {
  const z = base(e, f, 370, 170);
  const col = COLOR_TEC[f.tec];
  const ruta: Punto3[] = [[56, 112, z + 0.8], [146, 112, z + 0.8], [146, 86, z + 0.8], [238, 86, z + 0.8], [238, 112, z + 0.8], [330, 112, z + 0.8]];
  e.ruta(ruta, '#D6E5DB', 9);
  e.flujo(ruta, col, { n: 5, duracion: 6, radio: 4.2 });
  const estacion = (x: number, y: number, m: (typeof ACENTOS)[number]) => e.caja({ x, y, z, w: 70, d: 62, h: 6, m, sombra: true });
  estacion(20, 30, acento(f));
  pieza(e, suya(f), 24, 32, z + 6, 0.6);
  estacion(108, 20, acento(f, 1));
  for (let i = 0; i < 3; i++) {
    e.grupo({ clase: 'iso-salta', retraso: i * 0.6, duracion: 3.4 }, (g) => {
      g.caja({ x: 114 + i * 20, y: 34 + (i % 2) * 14, z: z + 6, w: 16, d: 14, h: 18 + ((f.semilla + i) % 3) * 6, m: ACENTOS[(f.orden + i + 2) % 6] });
    });
  }
  estacion(196, 12, acento(f, 2));
  if (f.tec === 'zona') maquina(e, TECS[f.semilla % TECS.length], 198, 16, z + 6, 0.38);
  else maquina(e, f.tec, 198, 16, z + 6, 0.38);
  estacion(288, 30, acento(f, 3));
  e.caja({ x: 298, y: 44, z: z + 6, w: 48, d: 8, h: 44, m: 'blanco' });
  e.caraY(301, 52.02, z + 40, 42, 7, col);
  [33, 27, 21].forEach((h, i) => e.caraY(303, 52.02, z + h, 32 - i * 7, 3, GRIS_2));
  e.grupo({ clase: 'iso-latido', duracion: 2.6 }, (g) => {
    g.caja({ x: 320, y: 62, z: z + 20, w: 24, d: 4, h: 22, m: 'verde' });
    g.textoCara([332, 66.1, z + 26], '✓', { tamano: 15, color: PLATANO, peso: 800, ancla: 'middle' });
  });
  e.persona(318, 146, z, 'coral', 0.7);
  const sitios: Punto3[] = [[56, 60, z + 84], [142, 52, z + 78], [230, 44, z + 92], [322, 60, z + 80]];
  f.flujo.slice(0, 4).forEach((t, i) => e.cartel(sitios[i], corto(t, 16), i === 2 ? { color: '#fff', fondo: col } : {}));
}

/* ── Antes y después ──────────────────────────────────────────────── */

function antes(e: Escena, f: FichaProg) {
  const z = base(e, f, 340, 190);
  const col = COLOR_TEC[f.tec];
  // A mano: papeles, reloj y una persona agobiada
  e.caja({ x: 20, y: 62, z, w: 92, d: 46, h: 22, m: 'arena', sombra: true });
  for (let k = 0; k < 4; k++) {
    const h = 8 + ((f.semilla + k * 3 + f.orden) % 5) * 5;
    for (let i = 0; i < h / 4; i++) e.caja({ x: 26 + k * 21 + (i % 2), y: 70 + (k % 2) * 12, z: z + 22 + i * 4, w: 17, d: 18, h: 3.4, m: i % 3 ? 'blanco' : 'papel', brillo: false });
  }
  e.grupo({ clase: 'iso-balanceo', duracion: 3 }, (g) => g.persona(66, 128, z, 'coral', 0.9));
  [[40, 40], [78, 34], [104, 48]].forEach(([x, y], i) =>
    e.grupo({ clase: 'iso-aparece', retraso: i * 1.4, duracion: 5 }, (g) => {
      g.caja({ x, y, z: z + 70 + i * 8, w: 22, d: 3, h: 24, m: 'blanco' });
      g.caraY(x + 4, y + 3.02, z + 84 + i * 8, 13, 2.4, CORAL);
      g.caraY(x + 4, y + 3.02, z + 78 + i * 8, 10, 2.4, GRIS_2);
    }),
  );
  // Flecha central
  e.poli([[140, 98, z + 0.6], [168, 98, z + 0.6], [168, 84, z + 0.6], [190, 106, z + 0.6], [168, 128, z + 0.6], [168, 114, z + 0.6], [140, 114, z + 0.6]], PLATANO);
  e.flujo([[138, 106, z + 1], [188, 106, z + 1]], BLANCO, { n: 3, duracion: 1.8, radio: 3 });
  // Resuelto: la máquina y el negocio del pueblo
  e.caja({ x: 200, y: 22, z, w: 130, d: 100, h: 6, m: acento(f, 2), sombra: true });
  pieza(e, suya(f, 1), 204, 26, z + 6, 0.56);
  if (f.tec === 'zona') maquina(e, TECS[(f.semilla + 3) % TECS.length], 250, 62, z + 6, 0.46);
  else maquina(e, f.tec, 250, 62, z + 6, 0.46);
  e.persona(232, 152, z, 'verde', 0.9);
  e.grupo({ clase: 'iso-aparece', duracion: 5 }, (g) => {
    g.caja({ x: 214, y: 152, z: z + 56, w: 44, d: 4, h: 22, m: 'verde' });
    g.textoCara([236, 156.1, z + 62], '✓', { tamano: 14, color: PLATANO, peso: 800, ancla: 'middle' });
  });
  e.cartel([66, 85, z + 112], `Antes: ${corto((f.flujo[0] ?? 'todo').replace(/^[A-ZÁÉÍÓÚ](?=[a-záéíóú])/, (l) => l.toLowerCase()), 15)} a mano`, { color: '#8F2C10', fondo: '#FDECE6' });
  e.cartel([266, 70, z + 122], `Después: ${corto(f.flujo[3] ?? 'hecho', 15)}`, { color: '#fff', fondo: col });
  e.losa(0, 0, 13.9, 0.1, 0.1, CIELO);
}

/* ── Registro ─────────────────────────────────────────────────────── */

export const ESCENAS_PROG = {
  heroe: (e: Escena, f: FichaProg) => (f.tec === 'zona' ? ecosistema(e, f) : heroe(e, f)),
  editor, recorrido, antes,
} satisfies Record<string, (e: Escena, f: FichaProg) => void>;

export type NombreEscenaProg = keyof typeof ESCENAS_PROG;

export function dibujarEscenaProg(nombre: NombreEscenaProg, f: FichaProg, independiente = false) {
  const e = new Escena();
  ESCENAS_PROG[nombre](e, f);
  return e.svg({ clase: `iso-prog-${nombre}`, independiente });
}
