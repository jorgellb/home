/* Receta visual de cada municipio: qué piezas lo representan y cómo es su
   paisaje. No hay dos iguales (lo vigila escenas-pueblos.test.ts). Las piezas
   salen de hechos conocidos del municipio: monumento, oficio o paisaje. */
import type { NombrePieza, NombreVehiculo } from '../../lib/piezas';

export type Fondo = 'sierra' | 'nieve' | 'colinas' | 'desierto' | 'llano';
export type Frente = 'mar' | 'rio' | 'vega' | 'carretera' | 'via' | 'campo';

export interface Receta {
  /** Principal y dos secundarias. */
  piezas: [NombrePieza, NombrePieza, NombrePieza];
  fondo: Fondo;
  frente: Frente;
  vehiculo: NombreVehiculo;
}

const r = (p: NombrePieza, a: NombrePieza, b: NombrePieza, fondo: Fondo, frente: Frente, vehiculo: NombreVehiculo): Receta => ({ piezas: [p, a, b], fondo, frente, vehiculo });

export const RECETAS: Record<string, Receta> = {
  // Levante
  vera: r('iglesiaFortaleza', 'plazaToros', 'playa', 'colinas', 'mar', 'velero'),
  mojacar: r('puebloBlanco', 'indalo', 'playa', 'sierra', 'mar', 'velero'),
  garrucha: r('gamba', 'puerto', 'castilloMarinero', 'llano', 'mar', 'barcoPesquero'),
  'cuevas-del-almanzora': r('castillo', 'cuevas', 'mina', 'sierra', 'mar', 'barcoPesquero'),
  pulpi: r('geoda', 'hortalizas', 'playa', 'sierra', 'carretera', 'camion'),
  'huercal-overa': r('torreon', 'hospital', 'mercado', 'sierra', 'carretera', 'camion'),
  'los-gallardos': r('mercado', 'naranjos', 'torreReloj', 'sierra', 'carretera', 'coche'),
  turre: r('pinar', 'torreReloj', 'olivos', 'sierra', 'rio', 'bicicleta'),
  bedar: r('mina', 'puebloBlanco', 'acantilado', 'sierra', 'carretera', 'bicicleta'),
  antas: r('argar', 'naranjos', 'hortalizas', 'sierra', 'vega', 'tractor'),
  carboneras: r('castilloMarinero', 'faro', 'playa', 'sierra', 'mar', 'barcoPesquero'),
  'san-juan-de-los-terreros': r('castilloMarinero', 'marina', 'hotel', 'colinas', 'mar', 'velero'),
  villaricos: r('anforas', 'puerto', 'mina', 'colinas', 'mar', 'barcoPesquero'),
  // Almería y bajo Andarax
  almeria: r('alcazaba', 'centro', 'puerto', 'sierra', 'mar', 'carguero'),
  'roquetas-de-mar': r('hotel', 'castilloMarinero', 'invernaderos', 'sierra', 'mar', 'velero'),
  vicar: r('invernaderos', 'naves', 'centro', 'sierra', 'carretera', 'camion'),
  'huercal-de-almeria': r('naves', 'centro', 'mercado', 'sierra', 'carretera', 'cocheAzul'),
  nijar: r('molino', 'ceramica', 'salinas', 'colinas', 'mar', 'barcoPesquero'),
  pechina: r('balneario', 'naranjos', 'romano', 'sierra', 'vega', 'tractor'),
  gador: r('naranjos', 'mina', 'estacion', 'sierra', 'rio', 'tractor'),
  rioja: r('naranjos', 'torreReloj', 'molinoAgua', 'sierra', 'rio', 'coche'),
  benahadux: r('centro', 'naranjos', 'naves', 'sierra', 'carretera', 'coche'),
  'santa-fe-de-mondujar': r('tholos', 'viaducto', 'naranjos', 'colinas', 'via', 'tren'),
  // Poniente
  'el-ejido': r('invernaderos', 'marina', 'centro', 'sierra', 'carretera', 'camion'),
  adra: r('puerto', 'torreVigia', 'invernaderos', 'sierra', 'mar', 'barcoPesquero'),
  berja: r('fuente', 'vinedo', 'invernaderos', 'sierra', 'vega', 'tractor'),
  dalias: r('torreReloj', 'vinedo', 'invernaderos', 'sierra', 'carretera', 'cocheAzul'),
  'la-mojonera': r('hortalizas', 'invernaderos', 'naves', 'llano', 'carretera', 'camion'),
  felix: r('puebloBlanco', 'terrazas', 'acantilado', 'sierra', 'carretera', 'bicicleta'),
  enix: r('pinar', 'puebloBlanco', 'terrazas', 'sierra', 'carretera', 'bicicleta'),
  balanegra: r('playa', 'invernaderos', 'torreVigia', 'colinas', 'mar', 'velero'),
  balerma: r('torreVigia', 'playa', 'invernaderos', 'llano', 'mar', 'barcoPesquero'),
  // Almanzora
  albox: r('santuario', 'mercado', 'naves', 'colinas', 'rio', 'camion'),
  arboleas: r('mercado', 'torreReloj', 'almendros', 'colinas', 'rio', 'caravana'),
  zurgena: r('viaducto', 'estacion', 'almendros', 'colinas', 'rio', 'bicicleta'),
  partaloa: r('almendros', 'torreReloj', 'olivos', 'colinas', 'campo', 'coche'),
  cantoria: r('estacion', 'losas', 'telar', 'sierra', 'via', 'tren'),
  fines: r('telar', 'naves', 'losas', 'sierra', 'carretera', 'camion'),
  'olula-del-rio': r('cabezaMarmol', 'telar', 'fuente', 'sierra', 'rio', 'camion'),
  macael: r('cantera', 'fuente', 'losas', 'sierra', 'carretera', 'camion'),
  purchena: r('castilloPequeno', 'mercado', 'olivos', 'sierra', 'carretera', 'cocheAzul'),
  oria: r('castillo', 'almendros', 'ovejas', 'sierra', 'campo', 'tractor'),
  albanchez: r('puebloBlanco', 'olivos', 'molinoAgua', 'sierra', 'rio', 'bicicleta'),
  lucar: r('cascada', 'torreReloj', 'almendros', 'sierra', 'vega', 'coche'),
  somontin: r('puebloBlanco', 'pinar', 'olivos', 'sierra', 'campo', 'bicicleta'),
  urracal: r('olivos', 'puebloBlanco', 'almendros', 'sierra', 'campo', 'tractor'),
  lijar: r('torreReloj', 'losas', 'almendros', 'sierra', 'carretera', 'coche'),
  chercos: r('acantilado', 'puebloBlanco', 'almendros', 'sierra', 'campo', 'bicicleta'),
  cobdar: r('acantilado', 'puebloBlanco', 'losas', 'sierra', 'campo', 'bicicleta'),
  seron: r('castillo', 'jamones', 'mina', 'nieve', 'via', 'bicicleta'),
  tijola: r('estacion', 'cascada', 'hortalizas', 'sierra', 'via', 'tren'),
  sufli: r('vinedo', 'puebloBlanco', 'molinoAgua', 'sierra', 'rio', 'bicicleta'),
  laroya: r('pinar', 'cascada', 'puebloBlanco', 'sierra', 'campo', 'bicicleta'),
  bacares: r('mina', 'castilloPequeno', 'pinar', 'nieve', 'carretera', 'coche'),
  bayarque: r('terrazas', 'molinoAgua', 'pinar', 'sierra', 'rio', 'bicicleta'),
  // Filabres-Tabernas
  tabernas: r('oeste', 'solar', 'castilloPequeno', 'desierto', 'carretera', 'caravana'),
  sorbas: r('karst', 'ceramica', 'acantilado', 'desierto', 'rio', 'caravana'),
  'uleila-del-campo': r('molinoAgua', 'almendros', 'olivos', 'sierra', 'campo', 'tractor'),
  'lucainena-de-las-torres': r('mina', 'estacion', 'puebloBlanco', 'sierra', 'via', 'bicicleta'),
  tahal: r('castilloPequeno', 'terrazas', 'almendros', 'sierra', 'campo', 'coche'),
  'alcudia-de-monteagud': r('puebloBlanco', 'ovejas', 'almendros', 'sierra', 'campo', 'coche'),
  benizalon: r('ovejas', 'santuario', 'almendros', 'sierra', 'campo', 'tractor'),
  benitagla: r('torreReloj', 'almendros', 'acantilado', 'sierra', 'campo', 'bicicleta'),
  senes: r('almendros', 'puebloBlanco', 'castilloPequeno', 'sierra', 'campo', 'coche'),
  velefique: r('observatorio', 'acantilado', 'pinar', 'nieve', 'carretera', 'bicicleta'),
  'castro-de-filabres': r('observatorio', 'ovejas', 'puebloBlanco', 'nieve', 'carretera', 'coche'),
  gergal: r('castillo', 'observatorio', 'almendros', 'nieve', 'carretera', 'caravana'),
  nacimiento: r('cascada', 'molinoAgua', 'almendros', 'nieve', 'rio', 'tractor'),
  'las-tres-villas': r('estacion', 'almendros', 'romano', 'nieve', 'via', 'tren'),
  abla: r('romano', 'nevados', 'almendros', 'nieve', 'carretera', 'coche'),
  abrucena: r('cascada', 'pinar', 'terrazas', 'nieve', 'rio', 'bicicleta'),
  finana: r('alcazaba', 'nevados', 'almendros', 'nieve', 'carretera', 'cocheAzul'),
  // Alpujarra
  'laujar-de-andarax': r('cascada', 'bodega', 'vinedo', 'nieve', 'rio', 'coche'),
  fondon: r('bodega', 'terrazas', 'nevados', 'nieve', 'rio', 'tractor'),
  padules: r('cascada', 'terrazas', 'acantilado', 'sierra', 'rio', 'caravana'),
  almocita: r('depuradora', 'terrazas', 'puebloBlanco', 'sierra', 'carretera', 'bicicleta'),
  beires: r('terrazas', 'puebloBlanco', 'nevados', 'nieve', 'campo', 'coche'),
  canjayar: r('vinedo', 'santuario', 'bodega', 'sierra', 'rio', 'tractor'),
  ohanes: r('terrazas', 'vinedo', 'nevados', 'nieve', 'campo', 'tractor'),
  'paterna-del-rio': r('nevados', 'cascada', 'terrazas', 'nieve', 'rio', 'bicicleta'),
  bayarcal: r('nevados', 'puebloBlanco', 'pinar', 'nieve', 'carretera', 'coche'),
  alcolea: r('olivos', 'vinedo', 'nevados', 'nieve', 'campo', 'tractor'),
  ragol: r('terrazas', 'naranjos', 'puebloBlanco', 'sierra', 'rio', 'coche'),
  instincion: r('naranjos', 'terrazas', 'torreReloj', 'sierra', 'rio', 'coche'),
  illar: r('terrazas', 'naranjos', 'bodega', 'sierra', 'rio', 'tractor'),
  bentarique: r('naranjos', 'olivos', 'puebloBlanco', 'sierra', 'rio', 'tractor'),
  'alhama-de-almeria': r('balneario', 'terrazas', 'torreReloj', 'sierra', 'vega', 'coche'),
  alhabia: r('vinedo', 'naranjos', 'molinoAgua', 'colinas', 'rio', 'tractor'),
  alsodux: r('acantilado', 'naranjos', 'puebloBlanco', 'desierto', 'rio', 'coche'),
  terque: r('vinedo', 'torreReloj', 'naranjos', 'sierra', 'rio', 'coche'),
  'santa-cruz-de-marchena': r('olivos', 'torreReloj', 'acantilado', 'sierra', 'rio', 'coche'),
  huecija: r('vinedo', 'torreReloj', 'olivos', 'sierra', 'vega', 'tractor'),
  // Los Vélez
  'velez-rubio': r('iglesiaFortaleza', 'mercado', 'almendros', 'sierra', 'carretera', 'cocheAzul'),
  'velez-blanco': r('palacioVelez', 'pinar', 'cascada', 'sierra', 'carretera', 'coche'),
  maria: r('pinar', 'ovejas', 'santuario', 'nieve', 'campo', 'tractor'),
  chirivel: r('ovejas', 'almendros', 'romano', 'sierra', 'campo', 'tractor'),
  taberno: r('olivos', 'almendros', 'torreReloj', 'colinas', 'campo', 'tractor'),
};

/** Producto que sale del municipio cuando no hay texto escrito a mano. */
export const PRODUCTO_DE: Partial<Record<NombrePieza, string>> = {
  alcazaba: 'Entradas', castillo: 'Visitas', torreon: 'Recuerdos', castilloMarinero: 'Excursiones', palacioVelez: 'Visitas',
  puebloBlanco: 'Artesanía', indalo: 'Joyería', iglesiaFortaleza: 'Recuerdos', plazaToros: 'Entradas', santuario: 'Dulces',
  cabezaMarmol: 'Esculturas', torreReloj: 'Regalos', faro: 'Rutas', puerto: 'Pescado', marina: 'Paseos', playa: 'Reservas',
  hotel: 'Estancias', gamba: 'Gamba roja', salinas: 'Sal', molino: 'Jarapas', ceramica: 'Cerámica', invernaderos: 'Hortaliza',
  hortalizas: 'Verdura', vinedo: 'Uva', bodega: 'Vino', almendros: 'Almendra', olivos: 'Aceite', naranjos: 'Naranjas',
  terrazas: 'Conservas', ovejas: 'Queso', jamones: 'Jamón', cantera: 'Mármol', telar: 'Encimeras', losas: 'Losas', fuente: 'Fuentes',
  naves: 'Recambios', mercado: 'Moda', mina: 'Minerales', centro: 'Moda', hospital: 'Citas', oeste: 'Entradas', solar: 'Kits solares',
  geoda: 'Entradas', estacion: 'Billetes', viaducto: 'Rutas', observatorio: 'Visitas', karst: 'Rutas', balneario: 'Bonos spa',
  cascada: 'Casas rurales', nevados: 'Casas rurales', argar: 'Visitas', tholos: 'Visitas', torreVigia: 'Excursiones', romano: 'Visitas',
  cuevas: 'Casas cueva', anforas: 'Buceo', fosil: 'Visitas', molinoAgua: 'Harina', golf: 'Green fees', castilloPequeno: 'Recuerdos',
  acantilado: 'Rutas', pinar: 'Miel', depuradora: 'Energía',
};
