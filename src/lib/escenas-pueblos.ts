/* Ilustraciones de /diseno-web/<pueblo>/. Cada municipio tiene su diorama y una
   escena propia por sección: se componen con su receta (monumento, oficios y
   paisaje), sus rótulos (búsquedas, productos, páginas) y sus coordenadas
   reales, así que no hay dos iguales. Se sirven como SVG independientes. */
import { Escena, type Punto3 } from './iso';
import {
  PIEZAS, VEHICULOS, TINTA, VERDE, VERDE_2, PLATANO, CORAL, CIELO, BLANCO, GRIS, GRIS_2,
  monte, casaBlanca, casaTeja, iglesia, copa, palmera, type NombrePieza,
} from './piezas';
import type { Receta } from '../data/pueblos-web/recetas';

export interface FichaEscena {
  slug: string;
  nombre: string;
  comarca: string;
  semilla: number;
  receta: Receta;
  /** Rótulos de los comercios de la calle (4). */
  negocios: string[];
  busquedas: string[];
  productos: string[];
  destinos: string[];
  plataformas: string[];
  /** Webs de ejemplo con sus páginas. */
  estructuras: { negocio: string; paginas: string[] }[];
  coords: [number, number];
  poblacion: number;
  base: { nombre: string; coords: [number, number] };
  vecinos: { nombre: string; coords: [number, number]; poblacion: number }[];
}

const ACENTOS = ['verde', 'coral', 'azul', 'platano', 'lila', 'menta'] as const;
const SOLIDOS: Record<(typeof ACENTOS)[number], string> = { verde: VERDE, coral: '#E86A47', azul: '#2F5DB8', platano: '#F0B82A', lila: '#9584D6', menta: '#3A9A6B' };

function azar(semilla: number) {
  let x = semilla || 1;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
}

const acento = (f: FichaEscena, n = 0) => ACENTOS[(f.semilla + n) % ACENTOS.length];
const corto = (t: string, max: number) => (t.length <= max ? t : `${t.slice(0, max - 1).trimEnd()}…`);

/** Dibuja una pieza en miniatura dentro de otra escena. */
function pieza(e: Escena, nombre: NombrePieza, x: number, y: number, z: number, k: number) {
  e.en(x, y, z, k, (g) => PIEZAS[nombre](g));
}

/** Zócalo con el nombre del municipio grabado en el frente. */
function zocalo(e: Escena, f: FichaEscena, w: number, d: number, rotulo = f.nombre.toUpperCase()) {
  e.sombraCaja(0, 0, -2, w, d, 14, 0.05);
  e.caja({ x: 0, y: 0, w, d, h: 15, m: 'verde', brillo: false });
  e.caja({ x: 0, y: 0, z: 15, w, d, h: 6, m: 'blanco' });
  e.textoCara([12, d + 0.1, 4.6], rotulo, { tamano: 8.4, color: '#FFE68F', peso: 800 });
  e.textoCara([w + 0.1, d - 10, 4.6], f.comarca.toUpperCase(), { cara: 'x', tamano: 6.4, color: '#B6E4CA', peso: 700 });
  return 21;
}

function base(e: Escena, f: FichaEscena, w: number, d: number) {
  e.sombraCaja(0, 0, -2, w, d, 10, 0.05);
  e.caja({ x: 0, y: 0, w, d, h: 8, m: 'verde', brillo: false });
  e.textoCara([10, d + 0.1, 1.9], f.nombre.toUpperCase(), { tamano: 5.6, color: '#FFE68F', peso: 800 });
  e.caja({ x: 0, y: 0, z: 8, w, d, h: 6, m: 'blanco' });
  for (let i = 30; i < w; i += 30) e.linea([i, 4, 14], [i, d - 4, 14], GRIS, 1, ' stroke-dasharray="2 6"');
  for (let j = 30; j < d; j += 30) e.linea([4, j, 14], [w - 4, j, 14], GRIS, 1, ' stroke-dasharray="2 6"');
  return 14;
}

/* ── Portada: el diorama del municipio ────────────────────────────── */

const W = 350;
const D = 300;

/** Tres composiciones: cambia el sitio del monumento y de los dos secundarios. */
const COMPOSICIONES: [number, number, number][][] = [
  [[118, 44, 1.2], [14, 128, 0.92], [246, 72, 0.92]],
  [[28, 48, 1.2], [168, 40, 0.9], [244, 138, 0.9]],
  [[212, 46, 1.18], [98, 42, 0.9], [12, 138, 0.94]],
];

function fondo(e: Escena, f: FichaEscena, z: number, a: () => number) {
  const { fondo: tipo } = f.receta;
  if (tipo === 'llano') {
    for (let i = 0; i < 5; i++) palmera(e, 30 + i * 66, 14 + a() * 10, z, 0.8 + a() * 0.3, a() * 2);
    return;
  }
  const colores = {
    sierra: ['#A9CDB4', '#86B596'],
    colinas: ['#C9D3A6', '#AEBB87'],
    desierto: ['#E3C08D', '#C79F68'],
    nieve: ['#9DB2BF', '#7F96A5'],
  }[tipo];
  const alto = { sierra: 70, colinas: 34, desierto: 46, nieve: 92 }[tipo];
  const n = tipo === 'colinas' ? 5 : 4;
  for (let i = n - 1; i >= 0; i--) {
    const w = (W / n) * (1.15 + a() * 0.35);
    const x = Math.min(i * (W / n) - 6, W - w);
    monte(e, Math.max(0, x), 0, z, w, 40 + a() * 10, alto * (0.6 + a() * 0.5), { a: colores[0], b: colores[1], nieve: tipo === 'nieve' });
  }
}

function frente(e: Escena, f: FichaEscena, z: number, a: () => number) {
  const tipo = f.receta.frente;
  const y0 = tipo === 'mar' ? 226 : 244;
  const recorte: Punto3[] = [[0, D, z - 2], [W, D, z - 2], [W, D, z + 4], [W, y0 - 10, z + 64], [0, y0 - 10, z + 64]];
  const vehiculo = VEHICULOS[f.receta.vehiculo];
  const dur = 14 + Math.round(a() * 8);
  const pasa = (y: number, alto = 0, k = 1) =>
    e.recorte(recorte, (g) => g.viajero([[-80, y, z + alto], [W + 40, y, z + alto]], { duracion: dur, retraso: -Math.round(a() * dur) }, (v) => v.en(0, 0, 0, k, (c) => vehiculo(c))));

  if (tipo === 'mar') {
    e.losa(0, y0, z + 0.2, W, D - y0, '#BFE0F3');
    e.losa(0, y0, z + 0.3, W, 9, '#F7E8BF');
    e.losa(0, y0 + 9, z + 0.3, W, 5, '#E3F2FC');
    e.grupo({ clase: 'iso-ola', duracion: 5 }, (g) => {
      for (let i = 0; i < 7; i++) {
        const x = 10 + a() * (W - 70);
        const y = y0 + 22 + a() * (D - y0 - 32);
        g.linea([x, y, z + 0.6], [x + 22 + a() * 26, y, z + 0.6], BLANCO, 1.8);
      }
    });
    pasa(y0 + 34, 1, 1.15);
    return;
  }
  if (tipo === 'rio') {
    e.losa(0, y0, z + 0.2, W, 44, '#D6E8C0');
    const cauce: Punto3[] = [[0, y0 + 12, z + 0.4], [90, y0 + 8, z + 0.4], [180, y0 + 18, z + 0.4], [270, y0 + 10, z + 0.4], [W, y0 + 14, z + 0.4]];
    e.poli([...cauce, ...[...cauce].reverse().map(([x, y, q]): Punto3 => [x, y + 13, q])], '#9FD0EC');
    e.flujo(cauce.map(([x, y, q]): Punto3 => [x, y + 6, q + 0.4]), BLANCO, { n: 6, duracion: 8, radio: 2.2 });
    for (let i = 0; i < 6; i++) copa(e, 16 + i * 62 + a() * 10, y0 + 34, z, 0.7 + a() * 0.2, '#6BB585', '#8FCBA8', a() * 2);
    pasa(y0 + 46, 0, 0.95);
    return;
  }
  if (tipo === 'vega' || tipo === 'campo') {
    e.losa(0, y0, z + 0.2, W, D - y0, tipo === 'vega' ? '#DCE8C2' : '#E6D3A6');
    for (let j = 0; j < 4; j++) {
      const y = y0 + 6 + j * 12;
      e.linea([4, y, z + 0.4], [W - 4, y, z + 0.4], tipo === 'vega' ? '#B4CF93' : '#CDB27B', 2.4);
      if (tipo === 'vega') for (let i = 0; i < 14; i++) e.esfera([14 + i * 24 + (j % 2) * 10, y, z + 2.5], 3, j % 2 ? '#45AE77' : '#6BB585');
    }
    if (tipo === 'campo') for (let i = 0; i < 6; i++) copa(e, 20 + i * 58 + a() * 12, y0 + 14 + a() * 10, z, 0.7, i % 2 ? '#8FA36B' : '#A9BC83', '#C6D3A0', a() * 2);
    pasa(y0 + 40, 0, 1);
    return;
  }
  if (tipo === 'via') {
    e.losa(0, y0 + 6, z + 0.2, W, 34, '#E9E5D7');
    for (let x = 4; x < W - 6; x += 11) e.losa(x, y0 + 13, z + 0.4, 4, 22, '#A97A48');
    e.linea([0, y0 + 18, z + 1], [W, y0 + 18, z + 1], '#6B7268', 1.8);
    e.linea([0, y0 + 30, z + 1], [W, y0 + 30, z + 1], '#6B7268', 1.8);
    pasa(f.receta.vehiculo === 'bicicleta' ? y0 + 46 : y0 + 18, 1, 1);
    return;
  }
  e.losa(0, y0 + 4, z + 0.2, W, 34, '#5A6153');
  e.linea([6, y0 + 21, z + 0.5], [W - 6, y0 + 21, z + 0.5], '#FFE68F', 1.6, ' stroke-dasharray="9 9"');
  e.losa(0, y0 + 38, z + 0.2, W, 6, '#E9E5D7');
  pasa(y0 + 23, 0, 1);
}

function heroe(e: Escena, f: FichaEscena) {
  const z = zocalo(e, f, W, D, f.nombre.toUpperCase());
  const a = azar(f.semilla);
  fondo(e, f, z, a);

  const comp = COMPOSICIONES[f.semilla % 3];
  const limiteY = f.receta.frente === 'mar' ? 218 : 236;
  const caseriio = f.receta.frente === 'mar' || f.receta.fondo === 'desierto' || f.comarca === 'Alpujarra Almeriense' ? 'blanca' : 'mixta';
  const cosas: { orden: number; fn: () => void }[] = comp.map(([x, y, k], i) => ({
    orden: x + y + 95 * k,
    fn: () => pieza(e, f.receta.piezas[i], x, y, z, k),
  }));
  const ocupado = comp.map(([x, y, k]) => [x - 8, y - 4, x + 112 * k, y + 94 * k]);
  const libre = (x: number, y: number, w: number, d: number) => ocupado.every(([x0, y0, x1, y1]) => x + w < x0 || x > x1 || y + d < y0 || y > y1);

  const candidatos: [number, number][] = [];
  for (let y = 60; y < limiteY - 30; y += 38) for (let x = 10; x < W - 36; x += 42) candidatos.push([x, y]);
  candidatos.sort(() => a() - 0.5);
  let puestos = 0;
  const maximo = Math.min(9, 4 + Math.round(Math.log10(Math.max(f.poblacion, 60)) * 1.1));
  for (const [cx, cy] of candidatos) {
    const x = cx + Math.round(a() * 6);
    const y = cy + Math.round(a() * 5);
    const w = 26 + Math.round(a() * 9);
    const d = 24 + Math.round(a() * 6);
    if (!libre(x, y, w, d) || y + d > limiteY) continue;
    ocupado.push([x, y, x + w, y + d]);
    const orden = x + y + (w + d) / 2;
    const turno = puestos++;
    const [h, tono] = [18 + Math.round(a() * 14), a()];
    if (turno === 0) cosas.push({ orden: orden + 10, fn: () => iglesia(e, x - 10, y - 2, z, 0.78, caseriio === 'blanca' ? 'blanco' : 'arena') });
    else if (turno % 4 === 3) cosas.push({ orden, fn: () => copa(e, x + w / 2, y + d / 2, z, 1.2, '#2E8A5F', '#45AE77', tono * 2) });
    else if (caseriio === 'blanca' || tono > 0.45) cosas.push({ orden, fn: () => casaBlanca(e, x, y, z, w, d, h, tono > 0.6 ? '#8FCBA8' : '#93C3E5') });
    else cosas.push({ orden, fn: () => casaTeja(e, x, y, z, w, d, h - 4) });
    if (puestos >= maximo) break;
  }
  cosas.sort((p, q) => p.orden - q.orden).forEach((c) => c.fn());
  frente(e, f, z, a);

  // La web del pueblo, flotando sobre el casco y conectada con su monumento
  const [px, py, pk] = comp[0];
  const [vx, vy, vz] = [4, 176, z + 112];
  e.arco([vx + 30, vy + 8, vz + 10], [px + 50 * pk, py + 44 * pk, z + 70], 34, PLATANO, { n: 3, duracion: 3.4 });
  e.grupo({ clase: 'iso-flota', duracion: 6 }, (g) => {
    g.caja({ x: vx, y: vy, z: vz, w: 60, d: 7, h: 44, m: 'blanco' });
    const y = vy + 7.02;
    g.caraY(vx + 3, y, vz + 35, 54, 6.5, SOLIDOS[acento(f)]);
    [CORAL, PLATANO, '#7FD1A2'].forEach((c, i) => g.caraY(vx + 5 + i * 5, y + 0.1, vz + 37, 3, 3, c));
    g.caraY(vx + 5, y, vz + 16, 28, 15, CIELO);
    [28, 23, 18].forEach((h, i) => g.caraY(vx + 37, y, vz + h, 18 - i * 4, 2.4, GRIS_2));
    g.caraY(vx + 5, y, vz + 5, 20, 6, PLATANO);
    g.caraY(vx + 30, y, vz + 5, 24, 6, GRIS);
  });
  e.nube(150, 20, z + 104, z, { duracion: 34, retraso: -8 });
  e.nube(286, 60, z + 132, z, { duracion: 42, retraso: -26, escala: 0.8 });
}

/* ── Empresas y autónomos: la calle comercial ─────────────────────── */

function calle(e: Escena, f: FichaEscena) {
  const w = 320;
  const d = 170;
  const z = base(e, f, w, d);
  const a = azar(f.semilla + 11);
  pieza(e, f.receta.piezas[1], 24 + (f.semilla % 4) * 46, 2, z, 0.62);
  e.losa(0, 118, z + 0.2, w, 34, '#5A6153');
  e.linea([6, 135, z + 0.4], [w - 6, 135, z + 0.4], '#FFE68F', 1.4, ' stroke-dasharray="8 8"');
  e.losa(0, 108, z + 0.3, w, 10, '#E9E5D7');
  const rotulos: [Punto3, string][] = [];
  f.negocios.slice(0, 4).forEach((n, i) => {
    const x = 12 + i * 76;
    const h = 34 + Math.round(a() * 16);
    const color = SOLIDOS[acento(f, i)];
    e.caja({ x, y: 66, z, w: 64, d: 40, h, m: i % 2 ? 'blanco' : 'papel', sombra: true });
    e.caraY(x + 6, 106.02, z + 2, 30, 18, CIELO);
    e.caraY(x + 42, 106.02, z, 13, 20, color);
    e.grupo({ clase: 'iso-parpadeo', retraso: i * 0.6, duracion: 3 }, (g) => g.caraY(x + 9, 106.04, z + 5, 10, 10, 'rgba(255,255,255,.75)'));
    for (let k = 0; k < 4; k++) e.poli([[x + k * 16, 106, z + 27], [x + (k + 1) * 16, 106, z + 27], [x + (k + 1) * 16, 117, z + 21], [x + k * 16, 117, z + 21]], k % 2 ? BLANCO : color);
    if (a() > 0.4) e.caja({ x: x + 38, y: 74, z: z + h, w: 18, d: 14, h: 7, m: 'blanco' });
    e.flujo([[x + 32, 118, z + 0.6], [x + 32, 135, z + 0.6], [w, 135, z + 0.6]], color, { n: 1, duracion: 5 + i, radio: 2.4 });
    rotulos.push([[x + 32, 86, z + 70], n]);
  });
  e.persona(54, 148, z, 'coral', 0.6);
  e.persona(190, 158, z, 'azul', 0.6);
  e.persona(262, 148, z, 'platano', 0.6);
  rotulos.forEach(([p, t]) => e.cartel(p, corto(t, 18)));
}

/* ── Reseñas ──────────────────────────────────────────────────────── */

function estrella(e: Escena, x: number, y: number, z: number, radio: number, color = PLATANO) {
  const pts: Punto3[] = [];
  const atras: Punto3[] = [];
  for (let i = 0; i < 10; i++) {
    const ang = Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? radio * 0.45 : radio;
    pts.push([x + Math.cos(ang) * rr, y, z + Math.sin(ang) * rr]);
    atras.push([x + Math.cos(ang) * rr, y - 6, z + Math.sin(ang) * rr]);
  }
  e.poli(atras, '#D39C12');
  e.poli(pts, color, ' stroke="#E0A51C" stroke-width="1" stroke-linejoin="round"');
}

function resenas(e: Escena, f: FichaEscena) {
  const z = base(e, f, 250, 196);
  pieza(e, f.receta.piezas[0], 8, 8, z, 0.72);
  e.caja({ x: 96, y: 40, z, w: 140, d: 10, h: 74, m: 'tinta', sombra: true });
  e.textoCara([108, 50.1, z + 50], f.nombre.length > 18 ? corto(f.nombre, 18) : f.nombre, { tamano: 12, color: '#FFFFFF', peso: 800 });
  e.textoCara([108, 50.1, z + 34], '4,9 en Google', { tamano: 10, color: '#C9CCC2', peso: 600 });
  for (let i = 0; i < 5; i++) e.grupo({ clase: 'iso-sube', retraso: i * 0.14 }, (g) => g.grupo({ clase: 'iso-latido', retraso: i * 0.3, duracion: 4 }, (s) => estrella(s, 118 + i * 24, 54, z + 17, 10)));
  const ropa = ['verde', 'coral', 'azul', 'platano', 'lila'] as const;
  [[34, 150], [94, 160], [152, 152], [212, 162]].forEach(([x, y], i) => {
    e.persona(x, y, z, ropa[(i + f.semilla) % 5], 0.8);
    e.grupo({ clase: 'iso-aparece', retraso: i * 1.5, duracion: 6 }, (g) => {
      g.caja({ x: x - 16, y, z: z + 50, w: 44, d: 4, h: 20, m: 'blanco' });
      for (let k = 0; k < 5; k++) estrella(g, x - 9 + k * 7.5, y + 4.4, z + 63, 3.2);
      g.caraY(x - 12, y + 4.2, z + 54, 30 - (i % 3) * 5, 2.4, GRIS_2);
    });
  });
}

/* ── Qué nos diferencia: plantilla en serie frente a medida ───────── */

function diferencia(e: Escena, f: FichaEscena) {
  const z = base(e, f, 280, 180);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 3; i++) {
      const [x, y] = [14 + i * 36, 22 + j * 48];
      e.caja({ x, y, z, w: 28, d: 6, h: 30, m: { arriba: '#E4E6DE', izquierda: '#D3D6CB', derecha: '#BFC3B6' }, sombra: true });
      e.caraY(x + 3, y + 6.02, z + 22, 22, 5, '#B5B9AC');
      e.caraY(x + 3, y + 6.02, z + 10, 22, 9, '#C6CABD');
      e.caraY(x + 3, y + 6.02, z + 4, 12, 3, '#B5B9AC');
    }
  e.linea([126, 8, z + 0.3], [126, 172, z + 0.3], CORAL, 1.6, ' stroke-dasharray="3 6"');
  const c = acento(f);
  e.caja({ x: 146, y: 34, z, w: 118, d: 104, h: 12, m: c, sombra: true });
  e.caja({ x: 152, y: 40, z: z + 12, w: 106, d: 92, h: 4, m: 'blanco' });
  pieza(e, f.receta.piezas[2], 154, 44, z + 16, 0.92);
  e.ondas(205, 88, z + 16, 46, SOLIDOS[c]);
  e.grupo({ clase: 'iso-flota', duracion: 5 }, (g) => estrella(g, 268, 150, z + 40, 13));
  e.cartel([30, 150, z + 52], 'Plantilla en serie', { color: '#5A6153' });
  e.cartel([226, 44, z + 116], `Hecha para ${corto(f.nombre, 18)}`, { color: '#fff', fondo: VERDE });
}

/* ── Desarrollo: la web en obras ──────────────────────────────────── */

function taller(e: Escena, f: FichaEscena) {
  const z = base(e, f, 290, 200);
  const c = acento(f, 1);
  const col = SOLIDOS[c];
  const w = 176;
  e.caja({ x: 44, y: 34, z, w, d: 12, h: 122, m: 'blanco', sombra: true });
  const y = 46.02;
  e.caraY(47, y, z + 108, w - 6, 11, GRIS);
  [CORAL, PLATANO, VERDE_2].forEach((k, i) => e.caraY(52 + i * 8, y + 0.02, z + 111.5, 4.5, 4, k));
  e.textoCara([84, y + 0.05, z + 111], 'tunegocio.es', { tamano: 7, color: '#5A6153', peso: 600 });
  const modo = f.semilla % 3;
  const bloque = (x: number, zz: number, bw: number, bh: number, color: string, i: number) =>
    e.grupo({ clase: 'iso-sube', retraso: i * 0.18 }, (g) => g.caraY(44 + x, y + 0.04, z + zz, bw, bh, color));
  if (modo === 0) {
    bloque(8, 62, 76, 40, col, 0);
    [96, 88, 80].forEach((q, i) => bloque(94, q, 66 - i * 14, 4, GRIS_2, i + 1));
    bloque(94, 64, 34, 10, PLATANO, 4);
    [0, 1, 2].forEach((i) => bloque(8 + i * 55, 10, 48, 44, ['#E3F2FC', '#FFF4CC', '#DDF4E7'][i], 5 + i));
  } else if (modo === 1) {
    bloque(8, 56, w - 16, 46, col, 0);
    bloque(20, 80, 70, 7, 'rgba(255,255,255,.9)', 1);
    bloque(20, 66, 40, 9, PLATANO, 2);
    [0, 1, 2, 3].forEach((i) => bloque(8 + i * 41, 30, 35, 20, ['#E3F2FC', '#FFF4CC', '#DDF4E7', '#EBE5FC'][i], 3 + i));
    bloque(8, 10, w - 16, 14, GRIS, 8);
  } else {
    bloque(8, 10, 46, 92, '#F2F3EC', 0);
    [90, 78, 66, 54].forEach((q, i) => bloque(13, q, 34 - i * 5, 4, GRIS_2, i + 1));
    bloque(60, 46, w - 68, 56, col, 5);
    bloque(60, 10, 50, 30, '#FFF4CC', 6);
    bloque(116, 10, w - 124, 30, '#E3F2FC', 7);
  }
  // La imagen de la web sale de la pantalla: es el monumento del pueblo
  e.sombra(86, 92, z, 44, 0.1);
  e.caja({ x: 34, y: 66, z, w: 96, d: 78, h: 6, m: c });
  pieza(e, f.receta.piezas[0], 38, 68, z + 6, 0.78);
  // Grúa que coloca el siguiente bloque
  e.linea([252, 70, z], [252, 70, z + 150], '#F0B82A', 5);
  e.linea([252, 70, z + 146], [168, 70, z + 160], '#F0B82A', 4);
  e.linea([252, 70, z + 150], [280, 70, z + 144], '#F0B82A', 4);
  e.caja({ x: 270, y: 64, z: z + 130, w: 14, d: 12, h: 14, m: 'tinta' });
  e.grupo({ clase: 'iso-flota', duracion: 5 }, (g) => {
    g.linea([176, 70, z + 158], [176, 70, z + 122], TINTA, 1.2);
    g.caja({ x: 156, y: 62, z: z + 96, w: 42, d: 14, h: 26, m: acento(f, 3) });
  });
  e.caja({ x: 162, y: 128, z, w: 70, d: 40, h: 20, m: 'arena', sombra: true });
  e.caja({ x: 176, y: 132, z: z + 20, w: 42, d: 5, h: 28, m: 'tinta' });
  [40, 34, 28].forEach((q, i) => e.grupo({ clase: 'iso-parpadeo', retraso: i * 0.5, duracion: 2.2 }, (g) => g.caraY(180 + i * 4, 137.1, z + q - 1, 26 - i * 6, 2.4, ['#7FD1A2', PLATANO, '#8FC1F0'][i])));
  e.persona(196, 178, z, 'coral', 0.8);
  e.persona(146, 184, z, 'verde', 0.8);
  e.flujo([[196, 136, z + 48], [196, 60, z + 70], [196, 47, z + 70]], PLATANO, { n: 3, duracion: 2.4 });
}

/* ── Plataformas ──────────────────────────────────────────────────── */

function plataformas(e: Escena, f: FichaEscena) {
  const z = base(e, f, 290, 190);
  e.caja({ x: 98, y: 58, z, w: 92, d: 76, h: 10, m: 'tinta', sombra: true });
  e.caja({ x: 102, y: 62, z: z + 10, w: 84, d: 68, h: 3, m: 'verde' });
  pieza(e, f.receta.piezas[1], 108, 64, z + 13, 0.68);
  const sitios: [number, number][] = [[14, 14], [222, 14], [14, 130], [222, 130]];
  const rotulos: [Punto3, string][] = [];
  f.plataformas.slice(0, 4).forEach((n, i) => {
    const [x, y] = sitios[i];
    const c = acento(f, i);
    const centro: Punto3 = [x + 26, y + 24, z + 0.8];
    e.flujo([centro, [144, y + 24, z + 0.8], [144, 96, z + 0.8]], SOLIDOS[c], { n: 2, duracion: 3 + i * 0.4, guia: '#CFE8DA' });
    e.grupo({ clase: 'iso-salta', retraso: i * 0.8, duracion: 5 }, (g) => {
      g.caja({ x, y, z, w: 52, d: 46, h: 30 + ((f.semilla + i) % 3) * 8, m: c, sombra: true });
      g.caraY(x + 8, y + 46.02, z + 8, 22, 5, 'rgba(255,255,255,.8)');
      g.caraY(x + 8, y + 46.02, z + 16, 34, 5, 'rgba(255,255,255,.45)');
    });
    rotulos.push([[x + 26, y + 23, z + 62], n]);
  });
  rotulos.forEach(([p, t]) => e.cartel(p, corto(t, 18)));
}

/* ── Tienda online ────────────────────────────────────────────────── */

function tienda(e: Escena, f: FichaEscena) {
  const z = base(e, f, 320, 190);
  pieza(e, f.receta.piezas[(f.semilla >> 2) % 2 ? 2 : 1], 6, 8, z, 0.8);
  e.caja({ x: 100, y: 20, z, w: 66, d: 46, h: 48, m: 'blanco', sombra: true });
  e.caraY(108, 66.02, z + 4, 28, 26, CIELO);
  e.caraY(142, 66.02, z, 16, 28, VERDE);
  const col = SOLIDOS[acento(f, 2)];
  for (let k = 0; k < 4; k++) e.poli([[100 + k * 16.5, 66, z + 40], [116.5 + k * 16.5, 66, z + 40], [116.5 + k * 16.5, 78, z + 33], [100 + k * 16.5, 78, z + 33]], k % 2 ? BLANCO : col);
  // Cinta con los pedidos
  e.caja({ x: 40, y: 104, z, w: 236, d: 30, h: 12, m: 'tinta', sombra: true });
  e.losa(43, 107, z + 12.2, 230, 24, '#4A5245');
  for (let x = 52; x < 270; x += 18) e.linea([x, 107, z + 12.4], [x, 131, z + 12.4], '#5A6153', 1.2);
  const etiquetas: [Punto3, string][] = [];
  f.productos.slice(0, 4).forEach((p, i) => {
    const x = 52 + i * 54;
    e.grupo({ clase: 'iso-salta', retraso: i * 0.7, duracion: 4.6 }, (g) => {
      g.caja({ x, y: 109, z: z + 12.4, w: 30, d: 20, h: 22, m: i % 2 ? 'arena' : 'platano' });
      g.caraY(x + 12, 129.1, z + 12.4, 6, 22, 'rgba(255,255,255,.55)');
    });
    etiquetas.push([[x + 15, 119, z + 52], p]);
  });
  // Destinos
  const px = 296;
  f.destinos.slice(0, 3).forEach((t, i) => {
    const y = 36 + i * 52;
    e.linea([px, y, z], [px, y, z + 34], '#8B6035', 2.4);
    e.arco([276, 119, z + 24], [px, y, z + 36], 24, SOLIDOS[acento(f, i)], { n: 2, duracion: 2.6 + i * 0.5 });
    etiquetas.push([[px, y, z + 52], t]);
  });
  e.persona(212, 160, z, 'verde', 0.8);
  e.grupo({ clase: 'iso-aparece', duracion: 5 }, (g) => {
    g.caja({ x: 196, y: 162, z: z + 50, w: 36, d: 4, h: 18, m: 'verde' });
    g.caraY(201, 166.1, z + 56, 6, 6, PLATANO);
    g.caraY(210, 166.1, z + 57, 17, 3, 'rgba(255,255,255,.8)');
  });
  etiquetas.forEach(([p, t]) => e.cartel(p, corto(t, 15)));
}

/* ── SEO: el buscador con las búsquedas de aquí ───────────────────── */

function buscador(e: Escena, f: FichaEscena) {
  const z = base(e, f, 300, 190);
  const x0 = 24;
  const w = 190;
  e.caja({ x: x0, y: 44, z, w, d: 12, h: 136, m: 'tinta', sombra: true });
  const y = 56.02;
  e.caraY(x0 + 6, y, z + 6, w - 12, 124, '#FFFFFF');
  e.caraY(x0 + 14, y + 0.02, z + 104, w - 28, 18, '#F2F3EC', ` stroke="${GRIS_2}" stroke-width=".8"`);
  // Tres búsquedas que se turnan
  f.busquedas.slice(0, 3).forEach((t, i) =>
    e.grupo({ clase: 'iso-turno', retraso: i * 3 }, (g) => g.textoCara([x0 + 22, y + 0.06, z + 109.5], corto(t, 34), { tamano: 8.6, color: '#14160F', peso: 650 })),
  );
  e.esfera([x0 + w - 24, y + 0.05, z + 113], 4, SOLIDOS.verde, 'transparent');
  // Resultados: el primero es el negocio del pueblo
  const col = SOLIDOS[acento(f)];
  [0, 1, 2].forEach((i) => {
    const zz = z + 72 - i * 31;
    e.grupo({ clase: 'iso-sube', retraso: 0.3 + i * 0.2 }, (g) => {
      g.caraY(x0 + 14, y + 0.02, zz, w - 28, 26, i === 0 ? '#E9F6EE' : '#F8F8F4', ` stroke="${i === 0 ? VERDE_2 : GRIS_2}" stroke-width="${i === 0 ? 1.4 : 0.8}"`);
      g.caraY(x0 + 20, y + 0.04, zz + 5, 16, 16, i === 0 ? col : GRIS_2);
      if (i === 0) g.textoCara([x0 + 42, y + 0.06, zz + 15], corto(`Tu negocio en ${f.nombre}`, 26), { tamano: 8, color: VERDE, peso: 800 });
      else g.caraY(x0 + 42, y + 0.04, zz + 15, 84 - i * 12, 4, GRIS_2);
      if (i === 0) for (let k = 0; k < 5; k++) estrella(g, x0 + 46 + k * 8, y + 0.4, zz + 6, 3);
      else g.caraY(x0 + 42, y + 0.04, zz + 7, 56 - i * 8, 3, GRIS);
    });
  });
  // El pueblo con su chincheta
  e.caja({ x: 196, y: 92, z, w: 96, d: 84, h: 5, m: 'menta', sombra: true });
  pieza(e, f.receta.piezas[0], 202, 96, z + 5, 0.74);
  e.ondas(240, 132, z + 5, 30, CORAL);
  e.arco([x0 + 120, 58, z + 86], [240, 132, z + 92], 40, VERDE, { n: 3, duracion: 2.6 });
  e.grupo({ clase: 'iso-flota', duracion: 4 }, (g) => {
    g.linea([240, 132, z + 70], [240, 132, z + 94], TINTA, 2.2);
    g.esfera([240, 132, z + 104], 11, CORAL);
    g.esfera([240, 132, z + 104], 4, BLANCO, 'transparent');
  });
}

/* ── Mapa real de cercanías ───────────────────────────────────────── */

function mapa(e: Escena, f: FichaEscena) {
  const esBase = f.nombre === f.base.nombre;
  const puntos = [
    { nombre: f.nombre, c: f.coords, p: f.poblacion, tipo: 'foco' as const },
    ...(esBase || f.vecinos.some((v) => v.nombre === f.base.nombre) ? [] : [{ nombre: f.base.nombre, c: f.base.coords, p: 20000, tipo: 'base' as const }]),
    ...f.vecinos.map((v) => ({ nombre: v.nombre, c: v.coords, p: v.poblacion, tipo: v.nombre === f.base.nombre ? ('base' as const) : ('vecino' as const) })),
  ];
  const lat0 = puntos.reduce((s, q) => s + q.c[1], 0) / puntos.length;
  const fx = Math.cos((lat0 * Math.PI) / 180);
  const xs = puntos.map((q) => q.c[0] * fx);
  const ys = puntos.map((q) => -q.c[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = 230 / Math.max(x1 - x0, y1 - y0, 0.02);
  const px = (c: [number, number]): [number, number] => [(c[0] * fx - x0) * k + 36, (-c[1] - y0) * k + 36];
  const w = Math.max((x1 - x0) * k + 72, 150);
  const d = Math.max((y1 - y0) * k + 72, 150);
  const z = base(e, f, w, d);
  const foco = px(f.coords);
  const origen = esBase ? foco : px(f.base.coords);
  puntos.filter((q) => q.tipo !== 'foco').forEach((q, i) => {
    const [x, y] = px(q.c);
    const dist = Math.hypot(x - foco[0], y - foco[1]);
    if (q.tipo === 'base') e.arco([x, y, z + 40], [foco[0], foco[1], z + 46], 24 + dist * 0.28, VERDE, { n: 3, duracion: 2.8 });
    else e.flujo([[foco[0], foco[1], z + 0.6], [x, y, z + 0.6]], i % 2 ? CORAL : '#F0B82A', { n: 1, duracion: 2.6 + i * 0.5, guia: '#D6E5DB', radio: 2.4 });
  });
  const orden = [...puntos].sort((p, q) => px(p.c)[0] + px(p.c)[1] - px(q.c)[0] - px(q.c)[1]);
  const rotulos: { p: Punto3; t: string; tipo: string }[] = [];
  for (const q of orden) {
    const [x, y] = px(q.c);
    const h = q.tipo === 'foco' ? 40 : q.tipo === 'base' ? 34 : 6 + Math.log10(Math.max(q.p, 100)) * 5;
    if (q.tipo === 'foco') {
      e.ondas(x, y, z, 26, CORAL);
      e.caja({ x: x - 24, y: y - 22, z, w: 50, d: 46, h: 4, m: 'platano', sombra: true });
      pieza(e, f.receta.piezas[0], x - 21, y - 19, z + 4, 0.42);
    } else e.caja({ x: x - 7, y: y - 7, z, w: 14, d: 14, h, m: q.tipo === 'base' ? 'verde' : 'menta', sombra: true });
    rotulos.push({ p: [x, y, z + (q.tipo === 'foco' ? 58 : h + 14)], t: q.nombre, tipo: q.tipo });
  }
  // Primero los importantes; un vecino cuyo rótulo chocaría se queda sin él (va en el HTML)
  const cajas: [number, number, number][] = [];
  const peso = { foco: 0, base: 1, vecino: 2 } as Record<string, number>;
  rotulos.sort((p, q) => peso[p.tipo] - peso[q.tipo]).forEach(({ p, t, tipo }) => {
    const sx = (p[0] - p[1]) * 0.866;
    const sy = (p[0] + p[1]) * 0.5 - p[2];
    const ancho = t.length * 6.4 + 18;
    if (cajas.some(([a, b, c]) => Math.abs(a - sx) < (c + ancho) / 2 && Math.abs(b - sy) < 20)) return;
    cajas.push([sx, sy, ancho]);
    e.cartel(p, t, tipo === 'foco' ? { color: '#14160F', fondo: PLATANO } : tipo === 'base' ? { color: '#fff', fondo: VERDE } : {});
  });
  void origen;
}

/* ── Preguntas ────────────────────────────────────────────────────── */

function dudas(e: Escena, f: FichaEscena) {
  const z = base(e, f, 210, 160);
  pieza(e, f.receta.piezas[2], 10, 10, z, 0.8);
  e.persona(70, 118, z, acento(f) === 'menta' ? 'verde' : 'coral', 0.95);
  e.persona(154, 104, z, 'azul', 0.95);
  const globo = (x: number, y: number, zz: number, t: string, m: 'blanco' | 'verde', i: number) =>
    e.grupo({ clase: 'iso-aparece', retraso: i * 2.2, duracion: 7 }, (g) => {
      g.caja({ x, y, z: zz, w: 40, d: 5, h: 28, m });
      g.textoCara([x + 20, y + 5.1, zz + 7], t, { tamano: 19, color: m === 'verde' ? PLATANO : VERDE, peso: 800, ancla: 'middle' });
    });
  globo(54, 118, z + 64, '?', 'blanco', 0);
  globo(138, 106, z + 66, '✓', 'verde', 1);
  for (let i = 0; i < 3; i++) e.caja({ x: 146 + (i % 2) * 4, y: 22 + i * 2, z: z + i * 8, w: 44, d: 32, h: 8, m: acento(f, i + 1), sombra: i === 0 });
  e.flujo([[84, 124, z + 0.6], [112, 132, z + 0.6], [142, 118, z + 0.6]], PLATANO, { n: 3, duracion: 2.4, guia: '#F4E7C0' });
}

/* ── Estructura de una web de ejemplo ─────────────────────────────── */

function estructura(n: number) {
  return (e: Escena, f: FichaEscena) => {
    const ej = f.estructuras[n];
    const z = base(e, f, 230, 238);
    const c = acento(f, n);
    e.caja({ x: 12, y: 104, z, w: 62, d: 8, h: 54, m: c, sombra: true });
    e.caraY(16, 112.02, z + 42, 54, 8, 'rgba(255,255,255,.9)');
    e.caraY(16, 112.02, z + 20, 30, 18, 'rgba(255,255,255,.55)');
    e.caraY(16, 112.02, z + 8, 20, 7, PLATANO);
    pieza(e, f.receta.piezas[n % 3], 8, 8, z, 0.72);
    const rotulos: [Punto3, string][] = [];
    ej.paginas.slice(0, 5).forEach((t, i) => {
      const x = 150 + (i % 2) * 14;
      const y = 8 + i * 46;
      const tono = SOLIDOS[ACENTOS[(f.semilla + n + i) % ACENTOS.length]];
      e.flujo([[74, 112, z + 0.8], [112, 112, z + 0.8], [112, y + 14, z + 0.8], [x, y + 14, z + 0.8]], tono, { n: 1, duracion: 2.6 + i * 0.35, guia: '#CFE8DA', radio: 2.6 });
      e.grupo({ clase: 'iso-sube', retraso: i * 0.14 }, (g) => {
        g.caja({ x, y, z, w: 44, d: 28, h: 10 + ((f.semilla + i) % 3) * 4, m: 'blanco', sombra: true });
        g.caraY(x + 4, y + 28.02, z + 3, 24, 3.4, tono);
      });
      rotulos.push([[x + 22, y + 14, z + 34], t]);
    });
    rotulos.push([[43, 108, z + 70], 'Inicio']);
    rotulos.forEach(([p, t]) => e.cartel(p, corto(t, 17)));
  };
}

/* ── Registro ─────────────────────────────────────────────────────── */

export const ESCENAS_PUEBLO = {
  heroe, calle, resenas, diferencia, taller, plataformas, tienda, buscador, mapa, dudas,
  'estructura-1': estructura(0), 'estructura-2': estructura(1), 'estructura-3': estructura(2),
} satisfies Record<string, (e: Escena, f: FichaEscena) => void>;

export type NombreEscenaPueblo = keyof typeof ESCENAS_PUEBLO;

export function dibujarEscenaPueblo(nombre: NombreEscenaPueblo, f: FichaEscena, independiente = false) {
  const e = new Escena();
  ESCENAS_PUEBLO[nombre](e, f);
  return e.svg({ clase: `iso-${nombre}`, independiente });
}
