/* Escenas de /audiovisual/grabacion-dron/<pueblo>/. Cada municipio tiene su
   diorama visto por la cámara (con HUD), tres planos dibujados según el
   movimiento que describe su texto, el mapa de vuelo con coordenadas reales, la
   ruta de rodaje, el equipo y el montaje. Se sirven como SVG independientes. */
import { Escena, type Punto3 } from './iso';
import {
  PIEZAS, VEHICULOS, TINTA, VERDE, VERDE_2, PLATANO, CORAL, CIELO, BLANCO, GRIS, GRIS_2,
  monte, casaBlanca, casaTeja, iglesia, copa, palmera, type NombrePieza,
} from './piezas';
import type { Receta } from '../data/pueblos-web/recetas';

export interface FichaDron {
  slug: string;
  nombre: string;
  comarca: string;
  semilla: number;
  receta: Receta;
  altitud: number;
  /** Rótulos de los tres planos. */
  planos: string[];
  /** Movimiento de cada plano: distintos entre sí. */
  movimientos: Movimiento[];
  /** Rótulos de las tres paradas de la ruta. */
  paradas: string[];
  coords: [number, number];
  vecinos: { nombre: string; coords: [number, number] }[];
  base: { nombre: string; coords: [number, number] };
  aeropuerto?: [number, number];
  protegido?: string;
}

/** Cinco luces: deciden el cielo, el astro y los tonos de cada página. */
export const LUCES = ['amanecer', 'manana', 'mediodia', 'atardecer', 'azul'] as const;
export type Luz = (typeof LUCES)[number];
export const luzDe = (semilla: number): Luz => LUCES[semilla % LUCES.length];

const TONO: Record<Luz, { zocalo: 'coral' | 'verde' | 'azul' | 'tinta' | 'platano'; astro: string; halo: string; hud: string; a: string; b: string }> = {
  amanecer: { zocalo: 'coral', astro: '#FFB26B', halo: '#FFD9A8', hud: '#E86A47', a: '#D9B8A0', b: '#BC957A' },
  manana: { zocalo: 'verde', astro: '#FFE16B', halo: '#FFF2B8', hud: '#0E5B3A', a: '#A9CDB4', b: '#86B596' },
  mediodia: { zocalo: 'azul', astro: '#FFD34D', halo: '#FFF0B0', hud: '#2F5DB8', a: '#A8C6DE', b: '#86A9C6' },
  atardecer: { zocalo: 'platano', astro: '#FF8A68', halo: '#FFC3A6', hud: '#B5442A', a: '#CDB0C0', b: '#AC8AA0' },
  azul: { zocalo: 'tinta', astro: '#F4F6F6', halo: '#C9D6F2', hud: '#4678DB', a: '#8FA0C0', b: '#6F82A6' },
};

const corto = (t: string, max: number) => (t.length <= max ? t : `${t.slice(0, max - 1).trimEnd()}…`);
const pieza = (e: Escena, n: NombrePieza, x: number, y: number, z: number, k: number) => e.en(x, y, z, k, (g) => PIEZAS[n](g));

function azar(semilla: number) {
  let x = semilla || 1;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
}

/** Dron de cuatro hélices con cámara estabilizada. */
export function dron(e: Escena, x: number, y: number, z: number, k = 1) {
  e.en(x, y, z, k, (g) => {
    const puntas: [number, number][] = [[-15, -15], [15, -15], [-15, 15], [15, 15]];
    puntas.forEach(([a, b]) => {
      g.linea([0, 0, 2], [a, b, 4], '#2C3128', 3);
      g.cilindro(a, b, 2, 2.2, 5, 'tinta');
    });
    g.caja({ x: -8, y: -6, z: 0, w: 16, d: 12, h: 7, m: { arriba: '#E9EAE3', izquierda: '#C9CDC2', derecha: '#A7ADA0', borde: '#6B7268' } });
    g.esfera([4, 5, -3], 4.4, '#1B1F18');
    g.esfera([5, 6.5, -3], 1.8, '#8FC1F0');
    puntas.forEach(([a, b]) => g.helice([a, b, 8], 12));
    g.grupo({ clase: 'iso-parpadeo', duracion: 1 }, (p) => p.esfera([-9, 7, 3], 1.8, '#45AE77', 'transparent'));
    g.grupo({ clase: 'iso-parpadeo', duracion: 1.3 }, (p) => p.esfera([9, 7, 3], 1.8, CORAL, 'transparent'));
  });
}

/** Haz de la cámara hacia el suelo, desde el dron en el origen. */
function haz(e: Escena, alto: number, ancho: number, color: string) {
  const base: Punto3[] = [[-ancho, ancho, -alto], [ancho, ancho, -alto], [ancho, -ancho, -alto], [-ancho, -ancho, -alto]];
  e.poli([[0, 0, -4], base[0], base[1]], color, ' opacity=".2"');
  e.poli([[0, 0, -4], base[1], base[2]], color, ' opacity=".28"');
  e.poli(base, color, ` opacity=".16" stroke="${color}" stroke-width="1.4" stroke-dasharray="4 4"`);
}

const elipse = (cx: number, cy: number, z: number, rx: number, ry: number, n = 40, desde = 0): Punto3[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = desde + (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, z];
  });

function zocalo(e: Escena, f: FichaDron, w: number, d: number, rotulo: string) {
  const t = TONO[luzDe(f.semilla)];
  e.sombraCaja(0, 0, -2, w, d, 14, 0.05);
  e.caja({ x: 0, y: 0, w, d, h: 13, m: t.zocalo, brillo: false });
  e.caja({ x: 0, y: 0, z: 13, w, d, h: 6, m: 'blanco' });
  e.textoCara([12, d + 0.1, 3.6], rotulo.toUpperCase(), { tamano: 7.6, color: t.zocalo === 'platano' ? TINTA : '#FFE68F', peso: 800 });
  return 19;
}

function astro(e: Escena, f: FichaDron, x: number, y: number, z: number) {
  const luz = luzDe(f.semilla);
  const t = TONO[luz];
  e.grupo({ clase: 'iso-latido', duracion: 5 }, (g) => g.esfera([x, y, z], 26, t.halo, 'transparent'));
  e.esfera([x, y, z], 15, t.astro, 'transparent');
  if (luz === 'azul') {
    [[40, 10, 40], [-60, 20, 20], [90, -10, 10], [-110, 40, 50], [140, 0, 44]].forEach(([a, b, c], i) =>
      e.grupo({ clase: 'iso-parpadeo', retraso: i * 0.5, duracion: 2 + (i % 3) * 0.5 }, (g) => g.esfera([x + a, y + b, z + c - 20], 1.8, '#B8C4E8', 'transparent')),
    );
  }
}

function fondo(e: Escena, f: FichaDron, z: number, w: number, a: () => number) {
  const t = TONO[luzDe(f.semilla)];
  if (f.receta.fondo === 'llano') {
    for (let i = 0; i < 4; i++) palmera(e, 40 + i * (w / 4), 14 + a() * 8, z, 0.8 + a() * 0.3, a());
    return;
  }
  const alto = { sierra: 68, colinas: 34, desierto: 44, nieve: 88, llano: 12 }[f.receta.fondo];
  const n = 4;
  for (let i = n - 1; i >= 0; i--) {
    const ww = (w / n) * (1.2 + a() * 0.3);
    monte(e, Math.max(0, Math.min(i * (w / n) - 8, w - ww)), 0, z, ww, 36 + a() * 10, alto * (0.6 + a() * 0.5), { a: t.a, b: t.b, nieve: f.receta.fondo === 'nieve' });
  }
}

/** Marco de cámara sobre la escena ya dibujada. */
function hud(e: Escena, f: FichaDron, textos: { arriba: string; abajo: string }) {
  const [x0, y0, x1, y1] = e.limites();
  const c = TONO[luzDe(f.semilla)].hud;
  const L = 22;
  const esquina = (x: number, y: number, dx: number, dy: number) => `M${x + dx * L},${y} L${x},${y} L${x},${y + dy * L}`;
  const t = (x: number, y: number, s: string, ancla = 'start', extra = '') =>
    `<text x="${x}" y="${y}" font-family="ui-monospace,Consolas,monospace" font-size="9" font-weight="700" fill="${c}" text-anchor="${ancla}"${extra}>${s.replace(/&/g, '&amp;')}</text>`;
  const [ax, ay, bx, by] = [x0 - 2, y0 - 4, x1 + 2, y1 + 4].map(Math.round);
  e.crudo(
    `<path d="${esquina(ax, ay, 1, 1)} ${esquina(bx, ay, -1, 1)} ${esquina(ax, by, 1, -1)} ${esquina(bx, by, -1, -1)}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>` +
      `<g class="iso-parpadeo" style="--dur:1.2s"><circle cx="${ax + 14}" cy="${ay + 14}" r="4.4" fill="#E04A2E"/></g>` +
      t(ax + 24, ay + 17.4, 'REC') +
      t(bx - 10, ay + 17.4, textos.arriba, 'end') +
      t(ax + 10, by - 9, textos.abajo) +
      t(bx - 10, by - 9, '4K · 25p', 'end'),
    [[ax, ay], [bx, by]],
  );
}

/* ── Portada ──────────────────────────────────────────────────────── */

const W = 350;
const D = 290;
const SITIOS: [number, number, number][][] = [
  [[126, 92, 1.16], [10, 46, 0.78], [252, 40, 0.78]],
  [[70, 96, 1.16], [232, 44, 0.84], [244, 168, 0.7]],
  [[172, 92, 1.16], [52, 44, 0.8], [8, 166, 0.76]],
  [[110, 70, 1.1], [248, 108, 0.84], [10, 160, 0.8]],
];

function heroe(e: Escena, f: FichaDron) {
  const a = azar(f.semilla + 31);
  const z = zocalo(e, f, W, D, `Dron · ${f.nombre}`);
  astro(e, f, f.semilla % 2 ? 300 : 70, 0, z + 118);
  fondo(e, f, z, W, a);
  const sitios = SITIOS[(f.semilla >> 3) % SITIOS.length];
  const cosas: { o: number; fn: () => void }[] = [];
  const ocupado: number[][] = [];
  const poner = (x: number, y: number, w: number, d: number, fn: () => void) => {
    cosas.push({ o: x + y + (w + d) / 2, fn });
    ocupado.push([x - 6, y - 4, x + w + 5, y + d + 4]);
  };
  sitios.forEach(([x, y, k], i) => poner(x, y, 106 * k, 88 * k, () => pieza(e, f.receta.piezas[i], x, y, z, k)));
  const blancas = f.receta.frente === 'mar' || f.receta.fondo === 'desierto' || f.comarca === 'Alpujarra Almeriense';
  const huecos: [number, number][] = [];
  for (let y = 54; y < 210; y += 36) for (let x = 8; x < W - 34; x += 40) huecos.push([x, y]);
  huecos.sort(() => a() - 0.5);
  let n = 0;
  for (const [cx, cy] of huecos) {
    const [x, y, w, d, h] = [cx + a() * 6, cy + a() * 5, 24 + a() * 8, 22 + a() * 6, 15 + a() * 12];
    if (!ocupado.every(([x0, y0, x1, y1]) => x + w < x0 || x > x1 || y + d < y0 || y > y1)) continue;
    const k = n++;
    poner(x, y, w, d, () => {
      if (k === 0) iglesia(e, x - 8, y, z, 0.62, blancas ? 'blanco' : 'arena');
      else if (k % 4 === 3) copa(e, x + w / 2, y + d / 2, z, 1.1, '#2E8A5F', '#45AE77', k * 0.3);
      else if (blancas || k % 2) casaBlanca(e, x, y, z, w, d, h);
      else casaTeja(e, x, y, z, w, d, h);
    });
    if (n >= 7) break;
  }
  cosas.sort((p, q) => p.o - q.o).forEach((c) => c.fn());
  // Frente
  const y0 = 246;
  const fr = f.receta.frente;
  if (fr === 'mar') {
    e.losa(0, y0 - 12, z + 0.2, W, D - y0 + 12, luzDe(f.semilla) === 'atardecer' ? '#F3CFC4' : luzDe(f.semilla) === 'azul' ? '#B4C6E8' : '#BFE0F3');
    e.losa(0, y0 - 12, z + 0.3, W, 8, '#F7E8BF');
    e.grupo({ clase: 'iso-ola' }, (g) => {
      for (let i = 0; i < 6; i++) g.linea([14 + i * 56 + a() * 10, y0 + 8 + (i % 3) * 10, z + 0.6], [38 + i * 56 + a() * 10, y0 + 8 + (i % 3) * 10, z + 0.6], BLANCO, 1.8);
    });
  } else {
    e.losa(0, y0, z + 0.2, W, 30, fr === 'rio' ? '#CFE6F5' : fr === 'vega' ? '#DCE8C2' : fr === 'campo' ? '#E6D3A6' : fr === 'via' ? '#E9E5D7' : '#5A6153');
    if (fr === 'carretera') e.linea([6, y0 + 15, z + 0.5], [W - 6, y0 + 15, z + 0.5], '#FFE68F', 1.4, ' stroke-dasharray="8 8"');
    if (fr === 'via') for (let x = 4; x < W - 6; x += 12) e.losa(x, y0 + 7, z + 0.4, 4, 16, '#A97A48');
  }
  const v = VEHICULOS[f.receta.vehiculo];
  e.recorte([[0, D, z - 2], [W, D, z - 2], [W, D, z + 4], [W, y0 - 20, z + 52], [0, y0 - 20, z + 52]], (r) =>
    r.viajero([[-70, y0 + 10, z + 1], [W + 40, y0 + 10, z + 1]], { duracion: 16 + (f.semilla % 6), retraso: -(f.semilla % 9) }, (g) => g.en(0, 0, 0, 0.85, (c) => v(c))),
  );
  // Órbita del dron alrededor del monumento
  const [px, py, pk] = sitios[0];
  const [cx, cy] = [px + 52 * pk, py + 44 * pk];
  const ruta = elipse(cx, cy, z + 128, 104, 84, 44, (f.semilla % 12) / 2);
  e.ruta(ruta, TONO[luzDe(f.semilla)].hud, 1.4, ' stroke-dasharray="5 7" stroke-opacity=".55"');
  e.ondas(cx, cy, z, 46, TONO[luzDe(f.semilla)].hud);
  e.viajero(ruta, { duracion: 18 + (f.semilla % 5) }, (g) => {
    haz(g, 108, 24, PLATANO);
    dron(g, 0, 0, 0, 1.15);
  });
  hud(e, f, { arriba: `COTA ${f.altitud} m`, abajo: `${f.coords[1].toFixed(3)}N ${Math.abs(f.coords[0]).toFixed(3)}O` });
}

/* ── Planos: cuatro movimientos posibles ──────────────────────────── */

export type Movimiento = 'orbita' | 'cenital' | 'ascenso' | 'travelling';
const PISTAS: [Movimiento, RegExp][] = [
  ['orbita', /órbita|orbit|giro|rodea|rodeo|vuelta|círculo|envolv|arco|semicírculo/i],
  ['cenital', /cenital|planta|picado|plano cero|en vertical/i],
  ['ascenso', /ascen|asciend|subida|sube|revel|descubr|eleva|grúa|despeg|aleja|descen|descien|retroce/i],
  ['travelling', /travelling|seguimiento|sigue|recorr|paralel|barrido|lateral|avanza|acerc/i],
];
/** Movimiento de cada plano según lo que cuenta su texto, sin repetir. */
export function movimientosDe(planos: { t: string; d: string }[]): Movimiento[] {
  const usados: Movimiento[] = [];
  for (const p of planos) {
    const candidatos = [...PISTAS.filter(([, r]) => r.test(p.t)), ...PISTAS.filter(([, r]) => r.test(p.d)), ...PISTAS].map(([m]) => m);
    usados.push(candidatos.find((m) => !usados.includes(m)) ?? 'travelling');
  }
  return usados;
}

function plano(i: number) {
  return (e: Escena, f: FichaDron) => {
    const rotulo = f.planos[i] ?? 'Plano';
    const mov = f.movimientos[i] ?? 'travelling';
    const col = TONO[luzDe(f.semilla + i)].hud;
    const z = zocalo(e, f, 220, 190, `${f.nombre} · plano ${i + 1}`);
    const a = azar(f.semilla + i * 53);
    const p = f.receta.piezas[i % 3];
    if (f.receta.fondo !== 'llano') monte(e, 120, 0, z, 96, 34, 26 + a() * 26, { a: TONO[luzDe(f.semilla)].a, b: TONO[luzDe(f.semilla)].b, nieve: f.receta.fondo === 'nieve' });
    const casas: [number, number][] = [[10, 12], [40, 8], [168, 128], [10, 150]];
    casas.slice(0, 2).forEach(([x, y], k) => (k % 2 ? casaTeja(e, x, y, z, 24, 22, 14 + a() * 8) : casaBlanca(e, x, y, z, 24, 22, 15 + a() * 8)));
    pieza(e, p, 66, 54, z, 0.95);
    casas.slice(2).forEach(([x, y]) => copa(e, x + 12, y + 10, z, 1.1, '#2E8A5F', '#45AE77', a()));
    const [cx, cy] = [114, 96];
    if (mov === 'orbita') {
      const r = elipse(cx, cy, z + 96, 78, 66, 36, a() * 6);
      e.ruta(r, col, 1.6, ' stroke-dasharray="5 6"');
      e.viajero(r, { duracion: 12 + i * 2 }, (g) => { haz(g, 78, 18, PLATANO); dron(g, 0, 0, 0, 1); });
    } else if (mov === 'cenital') {
      e.grupo({ clase: 'iso-latido', duracion: 4 }, (g) => g.losa(cx - 44, cy - 36, z + 0.6, 88, 72, 'rgba(255,207,63,.22)', ` stroke="${col}" stroke-width="2" stroke-dasharray="6 5"`));
      [[-44, -36], [44, 36], [-44, 36], [44, -36]].forEach(([dx, dy]) => e.linea([cx, cy, z + 118], [cx + dx, cy + dy, z + 1], col, 1, ' stroke-dasharray="3 5" stroke-opacity=".6"'));
      e.grupo({ clase: 'iso-flota', duracion: 4 }, (g) => dron(g, cx, cy, z + 124, 1.15));
    } else if (mov === 'ascenso') {
      const r: Punto3[] = Array.from({ length: 22 }, (_, k) => [198 - k * 1.4, 176 - k * 2.2, z + 14 + k * 5.6]);
      e.ruta(r, col, 1.8, ' stroke-dasharray="5 6"');
      [4, 11, 18].forEach((k) => e.esfera(r[k], 3, col, 'transparent'));
      e.viajero([...r, ...[...r].reverse()], { duracion: 11 + i }, (g) => dron(g, 0, 0, 0, 1.05));
      e.poli([r[21], [cx - 40, cy + 44, z + 1], [cx + 46, cy - 34, z + 1]], PLATANO, ' opacity=".18"');
    } else {
      const r: Punto3[] = [[-6, 176, z + 74], [70, 168, z + 70], [150, 160, z + 78], [226, 150, z + 72]];
      e.ruta(r, col, 1.8, ' stroke-dasharray="5 6"');
      r.slice(1, 3).forEach((q) => e.esfera(q, 3, col, 'transparent'));
      e.viajero([...r, ...[...r].reverse()], { duracion: 13 + i }, (g) => { haz(g, 56, 16, PLATANO); dron(g, 0, 0, 0, 1.05); });
    }
    e.cartel([cx, cy, z + (mov === 'cenital' ? 158 : 142)], corto(rotulo, 24), { color: '#fff', fondo: col });
  };
}

/* ── Mapa de vuelo ────────────────────────────────────────────────── */

function vuelo(e: Escena, f: FichaDron) {
  // Lejos del estudio, Vera dejaría el mapa vacío: solo entra si está a menos de 45 km.
  const conBase = f.nombre !== f.base.nombre && Math.hypot((f.coords[0] - f.base.coords[0]) * 88.6, (f.coords[1] - f.base.coords[1]) * 111) < 45;
  const puntos = [
    { n: f.nombre, c: f.coords, t: 'foco' },
    ...(conBase ? [{ n: f.base.nombre, c: f.base.coords, t: 'base' }] : []),
    ...f.vecinos.filter((v) => v.nombre !== f.base.nombre).map((v) => ({ n: v.nombre, c: v.coords, t: 'vecino' })),
    ...(f.aeropuerto ? [{ n: 'Aeropuerto', c: f.aeropuerto, t: 'aero' }] : []),
  ];
  const fx = Math.cos((f.coords[1] * Math.PI) / 180);
  const xs = puntos.map((q) => q.c[0] * fx);
  const ys = puntos.map((q) => -q.c[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = 220 / Math.max(x1 - x0, y1 - y0, 0.02);
  const px = (c: [number, number]): [number, number] => [(c[0] * fx - x0) * k + 40, (-c[1] - y0) * k + 40];
  const w = Math.max((x1 - x0) * k + 80, 160);
  const d = Math.max((y1 - y0) * k + 80, 160);
  const z = zocalo(e, f, w, d, `Mapa de vuelo · ${f.nombre}`);
  for (let i = 30; i < w; i += 30) e.linea([i, 4, z], [i, d - 4, z], GRIS, 1, ' stroke-dasharray="2 6"');
  for (let j = 30; j < d; j += 30) e.linea([4, j, z], [w - 4, j, z], GRIS, 1, ' stroke-dasharray="2 6"');
  const rot: [Punto3, string, string][] = [];
  const foco = px(f.coords);
  if (f.aeropuerto) {
    const [ax, ay] = px(f.aeropuerto);
    e.poli(elipse(ax, ay, z + 0.4, 34, 34, 30).slice(0, 30), 'rgba(255,127,92,.18)', ` stroke="${CORAL}" stroke-width="1.6" stroke-dasharray="5 5"`);
    e.losa(ax - 22, ay - 4, z + 0.8, 44, 8, '#5A6153');
    e.linea([ax - 18, ay, z + 1], [ax + 18, ay, z + 1], BLANCO, 1.2, ' stroke-dasharray="5 4"');
    e.viajero([[ax - 60, ay + 6, z + 60], [ax, ay, z + 26], [ax + 70, ay - 6, z + 64]], { duracion: 9 }, (g) => {
      g.poli([[-12, 0, 0], [14, 0, 0], [10, 0, 4], [-10, 0, 5]], '#EEF1F4', ' stroke="#8B93A0" stroke-width="1"');
      g.poli([[-2, 0, 2], [-8, 14, 2], [-4, 14, 2], [5, 0, 2]], '#D5DBE2');
      g.poli([[-2, 0, 2], [-8, -14, 2], [-4, -14, 2], [5, 0, 2]], '#C3CBD4');
    });
    rot.push([[ax, ay, z + 34], 'Aeropuerto', 'aero']);
  }
  [...puntos].filter((q) => q.t === 'vecino' || q.t === 'base').sort((p, q) => px(p.c)[0] + px(p.c)[1] - px(q.c)[0] - px(q.c)[1]).forEach((q) => {
    const [x, y] = px(q.c);
    e.caja({ x: x - 7, y: y - 7, z, w: 14, d: 14, h: q.t === 'base' ? 28 : 14, m: q.t === 'base' ? 'verde' : 'menta', sombra: true });
    rot.push([[x, y, z + (q.t === 'base' ? 42 : 28)], q.n, q.t]);
  });
  if (f.protegido) e.poli(elipse(foco[0] - 10, foco[1] - 8, z + 0.5, 46, 40, 30).slice(0, 30), 'rgba(58,154,107,.2)', ` stroke="${VERDE_2}" stroke-width="1.6" stroke-dasharray="3 4"`);
  e.caja({ x: foco[0] - 25, y: foco[1] - 22, z, w: 50, d: 46, h: 4, m: 'platano', sombra: true });
  pieza(e, f.receta.piezas[0], foco[0] - 22, foco[1] - 19, z + 4, 0.42);
  const r = elipse(foco[0], foco[1], z + 66, 42, 36, 30);
  e.ruta(r, TONO[luzDe(f.semilla)].hud, 1.3, ' stroke-dasharray="4 5"');
  e.viajero(r, { duracion: 11 }, (g) => dron(g, 0, 0, 0, 0.7));
  if (conBase) {
    const [bx, by] = px(f.base.coords);
    e.arco([bx, by, z + 32], [foco[0], foco[1], z + 40], 28, VERDE, { n: 2, duracion: 3 });
  }
  rot.push([[foco[0], foco[1], z + 92], f.nombre, 'foco']);
  if (f.protegido) rot.push([[foco[0] - 52, foco[1] + 34, z + 10], 'Espacio protegido', 'verde']);
  const cajas: [number, number, number][] = [];
  const peso: Record<string, number> = { foco: 0, aero: 1, verde: 2, base: 3, vecino: 4 };
  rot.sort((p, q) => peso[p[2]] - peso[q[2]]).forEach(([p, t, tipo]) => {
    const [sx, sy, ancho] = [(p[0] - p[1]) * 0.866, (p[0] + p[1]) * 0.5 - p[2], t.length * 6.4 + 18];
    if (cajas.some(([a, b, c]) => Math.abs(a - sx) < (c + ancho) / 2 && Math.abs(b - sy) < 20)) return;
    cajas.push([sx, sy, ancho]);
    e.cartel(p, t, tipo === 'foco' ? { fondo: PLATANO } : tipo === 'aero' ? { color: '#8F2C10', fondo: '#FDECE6' } : tipo === 'verde' ? { color: VERDE, fondo: '#E3F3EA' } : tipo === 'base' ? { color: '#fff', fondo: VERDE } : {});
  });
}

/* ── Ruta de rodaje ───────────────────────────────────────────────── */

function ruta(e: Escena, f: FichaDron) {
  const z = zocalo(e, f, 340, 180, `Ruta de rodaje · ${f.nombre}`);
  const paradas: [number, number][] = [[14, 22], [122, 40], [230, 22]];
  const rot: [Punto3, string][] = [];
  const centros: Punto3[] = [];
  paradas.forEach(([x, y], i) => {
    e.caja({ x, y, z, w: 92, d: 80, h: 5, m: (['menta', 'cielo', 'arena'] as const)[(i + f.semilla) % 3], sombra: true });
    pieza(e, f.receta.piezas[(i + (f.semilla % 3)) % 3], x + 4, y + 4, z + 5, 0.78);
    centros.push([x + 46, y + 40, z + 100]);
    rot.push([[x + 46, y + 40, z + 124], f.paradas[i] ?? '']);
  });
  const camino: Punto3[] = [[-20, 150, z + 60], centros[0], [84, 120, z + 72], centros[1], [200, 130, z + 72], centros[2], [360, 110, z + 84]];
  e.ruta(camino, TONO[luzDe(f.semilla)].hud, 1.8, ' stroke-dasharray="5 6"');
  [0, 1, 2].forEach((i) => {
    e.linea([centros[i][0], centros[i][1], z + 5], centros[i], TONO[luzDe(f.semilla)].hud, 1, ' stroke-dasharray="3 5" stroke-opacity=".6"');
    e.grupo({ clase: 'iso-latido', retraso: i * 0.6, duracion: 3 }, (g) => g.esfera(centros[i], 4, TONO[luzDe(f.semilla)].hud, 'transparent'));
  });
  e.viajero(camino, { duracion: 16 }, (g) => { haz(g, 74, 18, PLATANO); dron(g, 0, 0, 0, 1.05); });
  // Parte de rodaje
  e.caja({ x: 136, y: 138, z, w: 68, d: 6, h: 44, m: 'blanco', sombra: true });
  [0, 1, 2].forEach((i) => {
    e.caraY(144, 144.02, z + 32 - i * 11, 6, 6, VERDE);
    e.caraY(156, 144.02, z + 33 - i * 11, 34 - ((f.semilla + i) % 3) * 6, 3.4, GRIS_2);
    e.grupo({ clase: 'iso-aparece', retraso: i * 1.2, duracion: 6 }, (g) => g.textoCara([144.6, 144.2, z + 33 - i * 11], '✓', { tamano: 7, color: PLATANO, peso: 800 }));
  });
  e.persona(232, 152, z, 'coral', 0.8);
  rot.forEach(([p, t]) => t && e.cartel(p, corto(t, 24)));
}

/* ── Equipo y piloto ──────────────────────────────────────────────── */

function equipo(e: Escena, f: FichaDron) {
  const z = zocalo(e, f, 260, 190, `Piloto de drones · ${f.nombre}`);
  pieza(e, f.receta.piezas[1], 8, 8, z, 0.86);
  // Pista de despegue
  e.cilindro(178, 84, z, 34, 2, 'platano');
  e.cilindro(178, 84, z + 2, 28, 0.6, { arriba: '#FFFFFF', izquierda: '#FFFFFF', derecha: '#FFFFFF' });
  e.texto([178, 92, z + 3], 'H', { tamano: 34, color: '#E86A47', peso: 800 });
  e.ondas(178, 84, z + 3, 34, CORAL);
  e.grupo({ clase: 'iso-flota', duracion: 4 }, (g) => dron(g, 178, 84, z + 62, 1.5));
  // Maleta y baterías
  e.caja({ x: 24, y: 112, z, w: 62, d: 40, h: 14, m: 'tinta', sombra: true });
  e.caja({ x: 24, y: 108, z: z + 14, w: 62, d: 6, h: 34, m: 'tinta' });
  [0, 1, 2].forEach((i) => {
    e.caja({ x: 32 + i * 17, y: 120, z: z + 14, w: 12, d: 20, h: 6, m: i === f.semilla % 3 ? 'verde' : 'blanco' });
    e.grupo({ clase: 'iso-parpadeo', retraso: i * 0.4, duracion: 1.4 }, (g) => g.esfera([38 + i * 17, 142, z + 18], 1.8, i ? '#45AE77' : PLATANO, 'transparent'));
  });
  // Piloto con mando
  e.persona(130, 148, z, 'verde', 1.1);
  e.caja({ x: 118, y: 160, z: z + 28, w: 24, d: 8, h: 4, m: 'tinta' });
  e.caja({ x: 121, y: 158, z: z + 32, w: 18, d: 3, h: 13, m: 'blanco' });
  e.caraY(122.5, 161.02, z + 33.5, 15, 10, CIELO);
  e.arco([130, 160, z + 46], [178, 84, z + 62], 30, TONO[luzDe(f.semilla)].hud, { n: 3, duracion: 1.6 });
  // Manga de viento
  e.linea([232, 34, z], [232, 34, z + 62], '#8B6035', 2.6);
  e.grupo({ clase: 'iso-balanceo', duracion: 2.6 }, (g) => {
    [0, 1, 2, 3].forEach((i) => g.poli([[232 + i * 9, 34, z + 60 - i], [241 + i * 9, 34, z + 59 - i], [241 + i * 9, 34, z + 51 - i * 0.4], [232 + i * 9, 34, z + 48 + i * 0.4]], i % 2 ? BLANCO : CORAL, ` stroke="${GRIS_2}" stroke-width=".6"`));
  });
  e.cartel([130, 148, z + 72], 'Piloto');
  e.cartel([178, 84, z + 100], corto(f.planos[0] ?? f.nombre, 24), { color: '#fff', fondo: TONO[luzDe(f.semilla)].hud });
}

/* ── Montaje ──────────────────────────────────────────────────────── */

function montaje(e: Escena, f: FichaDron) {
  const z = zocalo(e, f, 290, 180, `Vídeo aéreo · ${f.nombre}`);
  const col = TONO[luzDe(f.semilla)].hud;
  e.caja({ x: 20, y: 34, z, w: 196, d: 12, h: 118, m: 'tinta', sombra: true });
  const y = 46.02;
  e.caraY(26, y, z + 50, 122, 62, TONO[luzDe(f.semilla)].halo);
  e.poli([[26, y + 0.03, z + 50], [70, y + 0.03, z + 92], [96, y + 0.03, z + 66], [122, y + 0.03, z + 84], [148, y + 0.03, z + 56], [148, y + 0.03, z + 50]], TONO[luzDe(f.semilla)].a);
  e.esfera([60, y + 0.05, z + 98], 7, TONO[luzDe(f.semilla)].astro, 'transparent');
  e.caraY(154, y, z + 50, 56, 62, '#262B22');
  f.planos.slice(0, 3).forEach((t, i) => e.textoCara([158, y + 0.05, z + 98 - i * 17], corto(t, 14), { tamano: 5.6, color: '#CFE9DC', peso: 600 }));
  // Línea de tiempo
  e.caraY(26, y, z + 6, 184, 40, '#1B1F18');
  const tonos = [col, PLATANO, VERDE_2, '#8FC1F0', CORAL];
  for (let p = 0; p < 3; p++) {
    let x = 30;
    for (let i = 0; i < 5 && x < 196; i++) {
      const w = 16 + ((f.semilla >> (p + i)) % 5) * 7;
      e.caraY(x, y + 0.04, z + 34 - p * 12, Math.min(w, 206 - x), 9, tonos[(i + p + f.semilla) % 5]);
      x += w + 3;
    }
  }
  e.recorte([[26, y, z + 4], [210, y, z + 4], [210, y, z + 48], [26, y, z + 48]], (r) =>
    r.viajero([[28, y + 0.1, z + 6], [208, y + 0.1, z + 6]], { duracion: 8 }, (g) => { g.linea([0, 0, 0], [0, 0, 40], '#FFFFFF', 2); g.esfera([0, 0, 40], 3, CORAL, 'transparent'); }),
  );
  // Salidas: vertical y maqueta del plano
  e.caja({ x: 226, y: 52, z, w: 38, d: 6, h: 78, m: 'tinta', sombra: true });
  e.caraY(229, 58.02, z + 5, 32, 68, TONO[luzDe(f.semilla)].halo);
  e.poli([[229, 58.04, z + 5], [229, 58.04, z + 34], [246, 58.04, z + 50], [261, 58.04, z + 30], [261, 58.04, z + 5]], TONO[luzDe(f.semilla)].b);
  e.grupo({ clase: 'iso-latido', duracion: 2 }, (g) => g.poli([[240, 58.1, z + 34], [240, 58.1, z + 48], [252, 58.1, z + 41]], BLANCO));
  pieza(e, f.receta.piezas[2], 112, 88, z, 0.82);
  e.persona(70, 134, z, 'azul', 0.9);
  e.arco([150, 100, z + 60], [244, 60, z + 60], 30, PLATANO, { n: 3, duracion: 2.4 });
  e.cartel([245, 55, z + 100], '9:16', { color: '#fff', fondo: col });
  e.cartel([66, 40, z + 136], '16:9', { color: '#fff', fondo: col });
}

/* ── Registro ─────────────────────────────────────────────────────── */

export const ESCENAS_DRON = {
  heroe, 'plano-1': plano(0), 'plano-2': plano(1), 'plano-3': plano(2), vuelo, ruta, equipo, montaje,
} satisfies Record<string, (e: Escena, f: FichaDron) => void>;

export type NombreEscenaDron = keyof typeof ESCENAS_DRON;

export function dibujarEscenaDron(nombre: NombreEscenaDron, f: FichaDron, independiente = false) {
  const e = new Escena();
  ESCENAS_DRON[nombre](e, f);
  return e.svg({ clase: `iso-dron-${nombre}`, independiente });
}
