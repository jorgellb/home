/* Datos de vuelo de cada municipio que no dependen del día: si tiene costa, si
   hay un espacio natural protegido en su término y a qué distancia queda el
   aeropuerto. Conocimiento público; la comprobación exacta del punto se hace
   siempre en el mapa de ENAIRE antes de volar. */

/** Aeropuerto de Almería (LEI), [lng, lat]. */
export const AEROPUERTO: [number, number] = [-2.3701, 36.8439];

const CABO = 'Parque Natural Cabo de Gata-Níjar';
const NEVADA = 'Sierra Nevada';
const VELEZ = 'Parque Natural Sierra María-Los Vélez';

export const ESPACIO_PROTEGIDO: Record<string, string> = {
  nijar: CABO, carboneras: CABO, almeria: CABO,
  'roquetas-de-mar': 'Punta Entinas-Sabinar', 'el-ejido': 'Punta Entinas-Sabinar',
  adra: 'Albufera de Adra', sorbas: 'Karst en Yesos de Sorbas', tabernas: 'Desierto de Tabernas',
  pechina: 'Sierra Alhamilla', 'lucainena-de-las-torres': 'Sierra Alhamilla',
  maria: VELEZ, 'velez-blanco': VELEZ, 'velez-rubio': VELEZ, chirivel: VELEZ,
  pulpi: 'Isla de Terreros e Isla Negra', 'san-juan-de-los-terreros': 'Isla de Terreros e Isla Negra',
  abla: NEVADA, abrucena: NEVADA, bayarcal: NEVADA, finana: NEVADA, 'laujar-de-andarax': NEVADA, 'paterna-del-rio': NEVADA, fondon: NEVADA,
  beires: NEVADA, ohanes: NEVADA, 'las-tres-villas': NEVADA, nacimiento: NEVADA, almocita: NEVADA, padules: NEVADA, canjayar: NEVADA, alcolea: NEVADA,
};

export const COSTA = new Set([
  'almeria', 'roquetas-de-mar', 'nijar', 'garrucha', 'vera', 'mojacar', 'cuevas-del-almanzora', 'pulpi', 'carboneras', 'san-juan-de-los-terreros', 'villaricos', 'el-ejido', 'adra', 'balanegra', 'balerma',
]);

export function kmEntre(a: [number, number], b: [number, number]): number {
  const r = Math.PI / 180;
  const h = Math.sin(((b[1] - a[1]) * r) / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(((b[0] - a[0]) * r) / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}
