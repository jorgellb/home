/* Datos oficiales de cada municipio, contrastados el 30-11-2026.

   PROCEDENCIA: Wikidata, que recoge el padrón del INE (población de municipio a
   1-1-2025; de cada núcleo, nomenclátor 2024), la altitud y la superficie.
   Coordenadas [lng, lat] del núcleo principal.

   Sustituyen a las coordenadas y poblaciones aproximadas que traía
   pueblos-almeria.ts: unas 45 distancias a Vera salían mal (Cantoria figuraba
   a 14 km y está a 31). Fichero generado: no editar a mano sin fuente. */

export interface MunicipioOficial {
  ine?: string;
  /** Falso en los núcleos que no son municipio (Villaricos, Balerma…). */
  municipio: boolean;
  coords: [number, number];
  poblacion: number | null;
  anio: number | null;
  altitud: number | null;
  /** km² */
  superficie: number | null;
  /** Núcleos de población con su padrón, de mayor a menor. */
  nucleos: { n: string; p: number }[];
}

export const MUNICIPIOS: Record<string, MunicipioOficial> = {
  almeria: {"ine": "04013", "municipio": true, "coords": [-2.4641, 36.8389], "poblacion": 205468, "anio": 2025, "altitud": 20, "superficie": 296, "nucleos": [{"n": "Almería", "p": 168015}, {"n": "La Cañada de San Urbano", "p": 9724}, {"n": "Retamar y el Toyo", "p": 9633}, {"n": "El Alquián", "p": 5907}, {"n": "Cabo de Gata", "p": 1582}, {"n": "Costacabana", "p": 1480}, {"n": "Ruescas", "p": 569}, {"n": "Cuevas de los Medinas", "p": 401}]},
  'roquetas-de-mar': {"ine": "04079", "municipio": true, "coords": [-2.6151, 36.7647], "poblacion": 111240, "anio": 2025, "altitud": 10, "superficie": 60, "nucleos": [{"n": "Roquetas de Mar", "p": 50873}, {"n": "Campillo del Moro", "p": 14169}, {"n": "El Parador de las Hortichuelas", "p": 10259}, {"n": "Las Marinas", "p": 5161}, {"n": "Urbanización Roquetas de Mar", "p": 4786}, {"n": "Cortijada de Marín", "p": 3020}, {"n": "El Solanillo", "p": 518}]},
  vicar: {"ine": "04102", "municipio": true, "coords": [-2.6439, 36.8308], "poblacion": 29342, "anio": 2025, "altitud": 288, "superficie": 64, "nucleos": [{"n": "La Gangosa Vistasol", "p": 9901}, {"n": "Las Cabañuelas", "p": 6887}, {"n": "Puebla de Vícar", "p": 5344}, {"n": "Llanos de Vícar", "p": 1762}, {"n": "Congo-Canal", "p": 1635}, {"n": "La Envía", "p": 1406}, {"n": "Barrio de Archilla", "p": 754}, {"n": "El Parador", "p": 429}]},
  'huercal-de-almeria': {"ine": "04052", "municipio": true, "coords": [-2.4376, 36.8851], "poblacion": 18660, "anio": 2025, "altitud": 94, "superficie": 21, "nucleos": [{"n": "Huércal de Almería", "p": 7527}, {"n": "La Fuensanta-Villa Inés", "p": 7149}, {"n": "La Gloria", "p": 3223}, {"n": "El Carmen", "p": 597}]},
  nijar: {"ine": "04066", "municipio": true, "coords": [-2.2066, 36.9658], "poblacion": 33319, "anio": 2025, "altitud": 356, "superficie": 601, "nucleos": [{"n": "Campohermoso", "p": 9833}, {"n": "San Isidro de Níjar", "p": 8291}, {"n": "Níjar", "p": 3195}, {"n": "Pueblo Blanco", "p": 1404}, {"n": "El Barranquete", "p": 1300}, {"n": "Saladar y Leche", "p": 1244}, {"n": "Los Nietos", "p": 969}, {"n": "El Viso", "p": 816}]},
  pechina: {"ine": "04074", "municipio": true, "coords": [-2.4411, 36.9157], "poblacion": 4552, "anio": 2025, "altitud": 98, "superficie": 46, "nucleos": [{"n": "Pechina", "p": 4324}]},
  gador: {"ine": "04047", "municipio": true, "coords": [-2.4928, 36.9531], "poblacion": 3130, "anio": 2025, "altitud": 173, "superficie": 88, "nucleos": [{"n": "Gádor", "p": 2611}, {"n": "Paulenca", "p": 282}]},
  rioja: {"ine": "04078", "municipio": true, "coords": [-2.4643, 36.9465], "poblacion": 1609, "anio": 2025, "altitud": 122, "superficie": 36, "nucleos": [{"n": "Rioja", "p": 1449}, {"n": "Marraque", "p": 106}]},
  benahadux: {"ine": "04024", "municipio": true, "coords": [-2.4558, 36.9258], "poblacion": 4901, "anio": 2025, "altitud": 113, "superficie": 17, "nucleos": [{"n": "Benahadux", "p": 4487}, {"n": "El Chuche", "p": 156}]},
  'santa-fe-de-mondujar': {"ine": "04081", "municipio": true, "coords": [-2.5313, 36.9743], "poblacion": 503, "anio": 2025, "altitud": 233, "superficie": 35, "nucleos": [{"n": "Santa Fe de Mondújar", "p": 335}, {"n": "Mondújar", "p": 101}]},
  garrucha: {"ine": "04049", "municipio": true, "coords": [-1.8235, 37.1797], "poblacion": 10845, "anio": 2025, "altitud": 24, "superficie": 8, "nucleos": [{"n": "Garrucha", "p": 10336}]},
  vera: {"ine": "04100", "municipio": true, "coords": [-1.8688, 37.2468], "poblacion": 20282, "anio": 2025, "altitud": 95, "superficie": 58, "nucleos": [{"n": "Vera", "p": 14709}, {"n": "Vera-Costa", "p": 4210}]},
  mojacar: {"ine": "04064", "municipio": true, "coords": [-1.8502, 37.1401], "poblacion": 7680, "anio": 2025, "altitud": 152, "superficie": 72, "nucleos": [{"n": "Mojácar", "p": 1533}, {"n": "La Alcantarilla", "p": 150}, {"n": "Agua del Medio-El Sopalmo", "p": 123}]},
  'cuevas-del-almanzora': {"ine": "04035", "municipio": true, "coords": [-1.8806, 37.2971], "poblacion": 15526, "anio": 2025, "altitud": 88, "superficie": 264, "nucleos": [{"n": "Cuevas del Almanzora", "p": 6838}, {"n": "Villaricos", "p": 715}, {"n": "Guazamara", "p": 593}, {"n": "El Martinete", "p": 534}, {"n": "La Portilla", "p": 478}, {"n": "El Morro", "p": 450}, {"n": "El Rulador", "p": 382}, {"n": "El Realengo", "p": 368}]},
  pulpi: {"ine": "04075", "municipio": true, "coords": [-1.7452, 37.4121], "poblacion": 12214, "anio": 2025, "altitud": 197, "superficie": 96, "nucleos": [{"n": "Pulpí", "p": 5380}, {"n": "San Juan de los Terreros", "p": 1893}, {"n": "La Fuente", "p": 1267}, {"n": "La Estación", "p": 1035}, {"n": "El Convoy", "p": 748}, {"n": "Pozo de la Higuera", "p": 385}, {"n": "Pilar de Jaravia", "p": 213}]},
  'huercal-overa': {"ine": "04053", "municipio": true, "coords": [-1.943, 37.3894], "poblacion": 20860, "anio": 2025, "altitud": 280, "superficie": 318, "nucleos": [{"n": "Huércal-Overa", "p": 14853}, {"n": "El Saltador", "p": 594}, {"n": "Úrcal", "p": 510}, {"n": "San Francisco", "p": 510}, {"n": "Molineta", "p": 502}, {"n": "La Atalaya", "p": 491}, {"n": "Los Menas", "p": 425}, {"n": "Santa María de Nieva", "p": 288}]},
  'los-gallardos': {"ine": "04048", "municipio": true, "coords": [-1.9417, 37.1703], "poblacion": 3110, "anio": 2025, "altitud": 132, "superficie": 35, "nucleos": [{"n": "Los Gallardos", "p": 2326}, {"n": "La Perulaca", "p": 341}, {"n": "Alfaix", "p": 317}]},
  turre: {"ine": "04093", "municipio": true, "coords": [-1.8948, 37.1522], "poblacion": 4361, "anio": 2025, "altitud": 53, "superficie": 108, "nucleos": [{"n": "Turre", "p": 3818}, {"n": "El Cortijo Grande", "p": 233}]},
  bedar: {"ine": "04022", "municipio": true, "coords": [-1.9818, 37.1903], "poblacion": 953, "anio": 2025, "altitud": 404, "superficie": 47, "nucleos": [{"n": "Bédar", "p": 673}, {"n": "El Pinar", "p": 148}]},
  antas: {"ine": "04016", "municipio": true, "coords": [-1.9183, 37.2452], "poblacion": 3472, "anio": 2025, "altitud": 108, "superficie": 100, "nucleos": [{"n": "Antas", "p": 1906}, {"n": "El Real", "p": 665}, {"n": "Aljariz", "p": 414}, {"n": "Los Llanos del Mayor", "p": 212}, {"n": "La Huerta", "p": 111}]},
  carboneras: {"ine": "04032", "municipio": true, "coords": [-1.8935, 36.9974], "poblacion": 8458, "anio": 2025, "altitud": 10, "superficie": 95, "nucleos": [{"n": "Carboneras", "p": 7009}, {"n": "La Serrata", "p": 2025}, {"n": "El Llano de Don Antonio", "p": 734}, {"n": "El Argamasón", "p": 158}, {"n": "Los Patricios", "p": 93}]},
  'san-juan-de-los-terreros': {"ine": "04075", "municipio": false, "coords": [-1.6611, 37.3594], "poblacion": 1893, "anio": 2024, "altitud": null, "superficie": null, "nucleos": []},
  villaricos: {"ine": "04035", "municipio": false, "coords": [-1.7711, 37.248], "poblacion": 715, "anio": 2024, "altitud": 8, "superficie": null, "nucleos": []},
  zurgena: {"ine": "04103", "municipio": true, "coords": [-2.0399, 37.3423], "poblacion": 3059, "anio": 2025, "altitud": 248, "superficie": 72, "nucleos": [{"n": "La Alfoquía", "p": 1419}, {"n": "Zurgena", "p": 646}, {"n": "El Cucador", "p": 291}, {"n": "Los Llanos", "p": 232}, {"n": "Los Carasoles", "p": 185}, {"n": "El Palacés", "p": 132}]},
  arboleas: {"ine": "04017", "municipio": true, "coords": [-2.0755, 37.3512], "poblacion": 4215, "anio": 2025, "altitud": 278, "superficie": 25, "nucleos": [{"n": "Arboleas", "p": 1361}, {"n": "Los Carrascos", "p": 402}, {"n": "Limaria", "p": 316}, {"n": "El Prado", "p": 300}, {"n": "La Perla", "p": 266}, {"n": "Los Higuerales", "p": 215}, {"n": "Los Torres", "p": 182}, {"n": "El Germán", "p": 180}]},
  partaloa: {"ine": "04072", "municipio": true, "coords": [-2.2263, 37.4061], "poblacion": 836, "anio": 2025, "altitud": 544, "superficie": 53, "nucleos": [{"n": "La Piedra Amarilla", "p": 383}, {"n": "Partaloa", "p": 338}, {"n": "El Cerro Gordo", "p": 127}]},
  cantoria: {"ine": "04031", "municipio": true, "coords": [-2.192, 37.3523], "poblacion": 3592, "anio": 2025, "altitud": 382, "superficie": 79, "nucleos": [{"n": "Cantoria", "p": 1923}, {"n": "Almanzora", "p": 559}, {"n": "La Hoya", "p": 362}, {"n": "Las Casicas", "p": 181}, {"n": "Marchal", "p": 141}, {"n": "La Hojilla", "p": 127}, {"n": "Los Terreros", "p": 121}, {"n": "Arroyo Albanchez", "p": 81}]},
  fines: {"ine": "04044", "municipio": true, "coords": [-2.2631, 37.3588], "poblacion": 2404, "anio": 2025, "altitud": 456, "superficie": 23, "nucleos": [{"n": "Fines", "p": 2000}, {"n": "La Cuesta del Pino", "p": 105}]},
  'olula-del-rio': {"ine": "04069", "municipio": true, "coords": [-2.298, 37.3521], "poblacion": 6506, "anio": 2025, "altitud": 482, "superficie": 23, "nucleos": [{"n": "Olula del Río", "p": 5811}, {"n": "La Noria", "p": 243}, {"n": "Huitar Mayor", "p": 204}, {"n": "Huitar Menor", "p": 96}]},
  purchena: {"ine": "04076", "municipio": true, "coords": [-2.3599, 37.3467], "poblacion": 1563, "anio": 2025, "altitud": 555, "superficie": 55, "nucleos": [{"n": "Purchena", "p": 1461}]},
  oria: {"ine": "04070", "municipio": true, "coords": [-2.2914, 37.484], "poblacion": 2219, "anio": 2025, "altitud": 1025, "superficie": 235, "nucleos": [{"n": "Oria", "p": 996}, {"n": "La Rambla de Oria", "p": 513}, {"n": "Los Cerricos", "p": 281}, {"n": "El Ogarite", "p": 200}, {"n": "El Negro", "p": 125}, {"n": "El Margen", "p": 118}]},
  albox: {"ine": "04006", "municipio": true, "coords": [-2.1468, 37.3897], "poblacion": 12799, "anio": 2025, "altitud": 420, "superficie": 168, "nucleos": [{"n": "Albox", "p": 8724}, {"n": "La Aljambra", "p": 820}, {"n": "El Cañico", "p": 745}, {"n": "Locaiba", "p": 511}, {"n": "Las Labores", "p": 481}, {"n": "Saliente Bajo", "p": 405}, {"n": "Llano de los Olleres", "p": 227}, {"n": "La Rambla", "p": 224}]},
  macael: {"ine": "04062", "municipio": true, "coords": [-2.3013, 37.3359], "poblacion": 5436, "anio": 2025, "altitud": 554, "superficie": 44, "nucleos": [{"n": "Macael", "p": 5377}]},
  albanchez: {"ine": "04004", "municipio": true, "coords": [-2.1814, 37.2869], "poblacion": 688, "anio": 2025, "altitud": 465, "superficie": 35, "nucleos": [{"n": "Albanchez", "p": 593}]},
  lucar: {"ine": "04061", "municipio": true, "coords": [-2.4249, 37.4008], "poblacion": 829, "anio": 2025, "altitud": 895, "superficie": 95, "nucleos": [{"n": "Lúcar", "p": 450}, {"n": "Cela", "p": 379}]},
  somontin: {"ine": "04085", "municipio": true, "coords": [-2.388, 37.392], "poblacion": 497, "anio": 2025, "altitud": 830, "superficie": 19, "nucleos": [{"n": "Somontín", "p": 521}]},
  urracal: {"ine": "04096", "municipio": true, "coords": [-2.3652, 37.3975], "poblacion": 340, "anio": 2025, "altitud": 744, "superficie": 25, "nucleos": [{"n": "Urrácal", "p": 370}]},
  lijar: {"ine": "04058", "municipio": true, "coords": [-2.2185, 37.2949], "poblacion": 378, "anio": 2025, "altitud": 612, "superficie": 28, "nucleos": [{"n": "Líjar", "p": 389}]},
  chercos: {"ine": "04036", "municipio": true, "coords": [-2.2581, 37.2671], "poblacion": 301, "anio": 2025, "altitud": 805, "superficie": 14, "nucleos": [{"n": "Chercos Nuevo", "p": 244}]},
  cobdar: {"ine": "04034", "municipio": true, "coords": [-2.21, 37.2616], "poblacion": 169, "anio": 2025, "altitud": 605, "superficie": 32, "nucleos": [{"n": "Cóbdar", "p": 202}]},
  seron: {"ine": "04083", "municipio": true, "coords": [-2.508, 37.3451], "poblacion": 2151, "anio": 2025, "altitud": 822, "superficie": 167, "nucleos": [{"n": "Serón", "p": 1354}, {"n": "Huélago", "p": 216}, {"n": "Los Zoilos", "p": 112}, {"n": "Los Claveros", "p": 96}]},
  tijola: {"ine": "04092", "municipio": true, "coords": [-2.4364, 37.3461], "poblacion": 3573, "anio": 2025, "altitud": 693, "superficie": 70, "nucleos": [{"n": "Tíjola", "p": 3000}, {"n": "Cela-Estación", "p": 244}, {"n": "Higueral", "p": 209}]},
  sufli: {"ine": "04087", "municipio": true, "coords": [-2.3889, 37.3388], "poblacion": 224, "anio": 2025, "altitud": 634, "superficie": 10, "nucleos": [{"n": "Suflí", "p": 229}]},
  laroya: {"ine": "04056", "municipio": true, "coords": [-2.3308, 37.2963], "poblacion": 197, "anio": 2025, "altitud": 860, "superficie": 21, "nucleos": [{"n": "Laroya", "p": 166}]},
  bacares: {"ine": "04019", "municipio": true, "coords": [-2.4532, 37.2612], "poblacion": 226, "anio": 2025, "altitud": 1206, "superficie": 95, "nucleos": [{"n": "Bacares", "p": 237}]},
  bayarque: {"ine": "04021", "municipio": true, "coords": [-2.4359, 37.3307], "poblacion": 215, "anio": 2025, "altitud": 817, "superficie": 27, "nucleos": [{"n": "Bayarque", "p": 221}]},
  tabernas: {"ine": "04088", "municipio": true, "coords": [-2.3894, 37.0532], "poblacion": 3991, "anio": 2025, "altitud": 404, "superficie": 281, "nucleos": [{"n": "Tabernas", "p": 3343}, {"n": "Espeliz", "p": 159}, {"n": "El Marchalillo", "p": 149}, {"n": "Pago Aguilar", "p": 119}, {"n": "Puente de Guayar", "p": 85}, {"n": "Oro Verde", "p": 81}]},
  sorbas: {"ine": "04086", "municipio": true, "coords": [-2.1241, 37.0982], "poblacion": 2564, "anio": 2025, "altitud": 409, "superficie": 249, "nucleos": [{"n": "Sorbas", "p": 1479}, {"n": "Demarcación de Sorbas", "p": 1415}, {"n": "Demarcación de Cariatiz", "p": 347}, {"n": "Demarcación de Gafarillos", "p": 167}, {"n": "Los Martínez", "p": 123}, {"n": "Demarcación de Huelga", "p": 112}, {"n": "Demarcación de Góchar", "p": 109}, {"n": "Demarcación de Fonte", "p": 107}]},
  'uleila-del-campo': {"ine": "04095", "municipio": true, "coords": [-2.2035, 37.1853], "poblacion": 815, "anio": 2025, "altitud": 640, "superficie": 39, "nucleos": [{"n": "Uleila del Campo", "p": 657}, {"n": "La Canal", "p": 93}]},
  'lucainena-de-las-torres': {"ine": "04060", "municipio": true, "coords": [-2.2012, 37.0403], "poblacion": 722, "anio": 2025, "altitud": 542, "superficie": 123, "nucleos": [{"n": "Lucainena de las Torres", "p": 551}, {"n": "Polopos", "p": 130}]},
  tahal: {"ine": "04090", "municipio": true, "coords": [-2.2847, 37.2277], "poblacion": 355, "anio": 2025, "altitud": 1010, "superficie": 95, "nucleos": [{"n": "Tahal", "p": 296}]},
  'alcudia-de-monteagud': {"ine": "04009", "municipio": true, "coords": [-2.2668, 37.2359], "poblacion": 115, "anio": 2025, "altitud": 1010, "superficie": 15, "nucleos": [{"n": "Alcudia de Monteagud", "p": 132}]},
  benizalon: {"ine": "04027", "municipio": true, "coords": [-2.2417, 37.2119], "poblacion": 242, "anio": 2025, "altitud": 936, "superficie": 32, "nucleos": [{"n": "Benizalón", "p": 167}, {"n": "La Fuente de la Higuera", "p": 81}]},
  benitagla: {"ine": "04026", "municipio": true, "coords": [-2.2383, 37.2312], "poblacion": 63, "anio": 2025, "altitud": 950, "superficie": 7, "nucleos": []},
  senes: {"ine": "04082", "municipio": true, "coords": [-2.3473, 37.2045], "poblacion": 279, "anio": 2025, "altitud": 995, "superficie": 50, "nucleos": [{"n": "Senés", "p": 209}]},
  velefique: {"ine": "04097", "municipio": true, "coords": [-2.4019, 37.1949], "poblacion": 230, "anio": 2025, "altitud": 930, "superficie": 65, "nucleos": [{"n": "Velefique", "p": 258}]},
  'castro-de-filabres': {"ine": "04033", "municipio": true, "coords": [-2.4391, 37.1848], "poblacion": 101, "anio": 2025, "altitud": 960, "superficie": 29, "nucleos": [{"n": "Castro de Filabres", "p": 109}]},
  gergal: {"ine": "04050", "municipio": true, "coords": [-2.5391, 37.1208], "poblacion": 1211, "anio": 2025, "altitud": 763, "superficie": 228, "nucleos": [{"n": "Gérgal", "p": 970}]},
  nacimiento: {"ine": "04065", "municipio": true, "coords": [-2.6479, 37.105], "poblacion": 485, "anio": 2025, "altitud": 809, "superficie": 81, "nucleos": [{"n": "Nacimiento", "p": 459}]},
  'las-tres-villas': {"ine": "04901", "municipio": true, "coords": [-2.7216, 37.1594], "poblacion": 547, "anio": 2025, "altitud": 688, "superficie": 85, "nucleos": [{"n": "Doña María", "p": 222}, {"n": "Escúllar", "p": 195}, {"n": "Ocaña", "p": 150}]},
  abla: {"ine": "04001", "municipio": true, "coords": [-2.7775, 37.1426], "poblacion": 1268, "anio": 2025, "altitud": 861, "superficie": 45, "nucleos": [{"n": "Abla", "p": 1157}]},
  abrucena: {"ine": "04002", "municipio": true, "coords": [-2.7975, 37.1322], "poblacion": 1241, "anio": 2025, "altitud": 978, "superficie": 83, "nucleos": [{"n": "Abrucena", "p": 1114}, {"n": "Camino Real", "p": 87}]},
  finana: {"ine": "04045", "municipio": true, "coords": [-2.8418, 37.1714], "poblacion": 1956, "anio": 2025, "altitud": 950, "superficie": 135, "nucleos": [{"n": "Fiñana", "p": 1922}]},
  'el-ejido': {"ine": "04902", "municipio": true, "coords": [-2.8149, 36.7758], "poblacion": 91440, "anio": 2025, "altitud": 80, "superficie": 227, "nucleos": [{"n": "El Ejido", "p": 46205}, {"n": "Ensenada San Miguel", "p": 11139}, {"n": "Santa María del Águila", "p": 10669}, {"n": "Las Norias de Daza", "p": 8903}, {"n": "Balerma", "p": 4863}, {"n": "San Agustín de Dalías", "p": 2970}, {"n": "Matagorda", "p": 2298}, {"n": "El Pampanico", "p": 1189}]},
  adra: {"ine": "04003", "municipio": true, "coords": [-3.0206, 36.7496], "poblacion": 25501, "anio": 2025, "altitud": 20, "superficie": 90, "nucleos": [{"n": "Adra", "p": 20289}, {"n": "La Curva", "p": 2082}, {"n": "Puente del Río", "p": 1591}, {"n": "Las Cuatro Higueras", "p": 324}, {"n": "La Alquería", "p": 208}, {"n": "Guainos Bajo", "p": 206}, {"n": "El Lance de la Virgen", "p": 123}, {"n": "Venta Nueva", "p": 102}]},
  berja: {"ine": "04029", "municipio": true, "coords": [-2.9495, 36.8473], "poblacion": 13120, "anio": 2025, "altitud": 335, "superficie": 218, "nucleos": [{"n": "Berja", "p": 12538}, {"n": "La Peñarrodada", "p": 162}, {"n": "El Río Chico", "p": 94}]},
  dalias: {"ine": "04038", "municipio": true, "coords": [-2.8711, 36.8208], "poblacion": 4196, "anio": 2025, "altitud": 411, "superficie": 140, "nucleos": [{"n": "Dalías", "p": 3686}, {"n": "Celín", "p": 516}]},
  'la-mojonera': {"ine": "04903", "municipio": true, "coords": [-2.6831, 36.7546], "poblacion": 8793, "anio": 2025, "altitud": 40, "superficie": 24, "nucleos": [{"n": "La Mojonera", "p": 6834}, {"n": "Venta del Viso", "p": 1895}]},
  felix: {"ine": "04043", "municipio": true, "coords": [-2.6574, 36.869], "poblacion": 771, "anio": 2025, "altitud": 815, "superficie": 81, "nucleos": [{"n": "Felix", "p": 767}]},
  enix: {"ine": "04041", "municipio": true, "coords": [-2.6018, 36.8773], "poblacion": 612, "anio": 2025, "altitud": 723, "superficie": 67, "nucleos": [{"n": "Enix", "p": 493}]},
  balanegra: {"ine": "04904", "municipio": true, "coords": [-2.9088, 36.7459], "poblacion": 3055, "anio": 2025, "altitud": 60, "superficie": null, "nucleos": [{"n": "Balanegra", "p": 2931}]},
  balerma: {"ine": "04902", "municipio": false, "coords": [-2.8859, 36.7288], "poblacion": 4863, "anio": 2024, "altitud": 5, "superficie": null, "nucleos": []},
  'laujar-de-andarax': {"ine": "04057", "municipio": true, "coords": [-2.889, 36.9946], "poblacion": 1674, "anio": 2025, "altitud": 918, "superficie": 92, "nucleos": [{"n": "Laujar de Andarax", "p": 1611}]},
  fondon: {"ine": "04046", "municipio": true, "coords": [-2.8528, 36.9815], "poblacion": 1152, "anio": 2025, "altitud": 846, "superficie": 92, "nucleos": [{"n": "Fondón", "p": 731}, {"n": "Fuente Victoria", "p": 287}]},
  padules: {"ine": "04071", "municipio": true, "coords": [-2.7754, 37.0008], "poblacion": 438, "anio": 2025, "altitud": 754, "superficie": 27, "nucleos": [{"n": "Padules", "p": 437}]},
  almocita: {"ine": "04014", "municipio": true, "coords": [-2.7898, 37.0027], "poblacion": 208, "anio": 2025, "altitud": 835, "superficie": 30, "nucleos": [{"n": "Almócita", "p": 207}]},
  beires: {"ine": "04023", "municipio": true, "coords": [-2.7915, 37.0126], "poblacion": 140, "anio": 2025, "altitud": 909, "superficie": 39, "nucleos": [{"n": "Beires", "p": 144}]},
  canjayar: {"ine": "04030", "municipio": true, "coords": [-2.7394, 37.0101], "poblacion": 1139, "anio": 2025, "altitud": 618, "superficie": 67, "nucleos": [{"n": "Canjáyar", "p": 1105}]},
  ohanes: {"ine": "04067", "municipio": true, "coords": [-2.7455, 37.0383], "poblacion": 553, "anio": 2025, "altitud": 958, "superficie": 32, "nucleos": [{"n": "Ohanes", "p": 548}]},
  'paterna-del-rio': {"ine": "04073", "municipio": true, "coords": [-2.9534, 37.0226], "poblacion": 399, "anio": 2025, "altitud": 1193, "superficie": 45, "nucleos": [{"n": "Paterna del Río", "p": 336}]},
  bayarcal: {"ine": "04020", "municipio": true, "coords": [-2.9956, 37.0302], "poblacion": 294, "anio": 2025, "altitud": 1258, "superficie": 37, "nucleos": [{"n": "Bayárcal", "p": 326}]},
  alcolea: {"ine": "04007", "municipio": true, "coords": [-2.9607, 36.9736], "poblacion": 829, "anio": 2025, "altitud": 736, "superficie": 67, "nucleos": [{"n": "Alcolea", "p": 716}]},
  ragol: {"ine": "04077", "municipio": true, "coords": [-2.6812, 36.9953], "poblacion": 297, "anio": 2025, "altitud": 425, "superficie": 27, "nucleos": [{"n": "Rágol", "p": 297}]},
  instincion: {"ine": "04055", "municipio": true, "coords": [-2.6598, 36.9932], "poblacion": 507, "anio": 2025, "altitud": 431, "superficie": 33, "nucleos": [{"n": "Instinción", "p": 484}]},
  illar: {"ine": "04054", "municipio": true, "coords": [-2.6396, 36.9861], "poblacion": 492, "anio": 2025, "altitud": 425, "superficie": 19, "nucleos": [{"n": "Íllar", "p": 451}]},
  bentarique: {"ine": "04028", "municipio": true, "coords": [-2.6193, 36.9876], "poblacion": 223, "anio": 2025, "altitud": 324, "superficie": 11, "nucleos": [{"n": "Bentarique", "p": 241}]},
  'alhama-de-almeria': {"ine": "04011", "municipio": true, "coords": [-2.5698, 36.9572], "poblacion": 3975, "anio": 2025, "altitud": 520, "superficie": 26, "nucleos": [{"n": "Alhama de Almería", "p": 3764}]},
  alhabia: {"ine": "04010", "municipio": true, "coords": [-2.587, 36.9899], "poblacion": 743, "anio": 2025, "altitud": 295, "superficie": 16, "nucleos": [{"n": "Alhabia", "p": 708}]},
  alsodux: {"ine": "04015", "municipio": true, "coords": [-2.5946, 37.0014], "poblacion": 126, "anio": 2025, "altitud": 310, "superficie": 20, "nucleos": [{"n": "Alsodux", "p": 146}]},
  terque: {"ine": "04091", "municipio": true, "coords": [-2.5961, 36.9837], "poblacion": 393, "anio": 2025, "altitud": 300, "superficie": 16, "nucleos": [{"n": "Terque", "p": 400}]},
  'santa-cruz-de-marchena': {"ine": "04080", "municipio": true, "coords": [-2.603, 37.017], "poblacion": 236, "anio": 2025, "altitud": 325, "superficie": 20, "nucleos": [{"n": "Santa Cruz de Marchena", "p": 237}]},
  huecija: {"ine": "04051", "municipio": true, "coords": [-2.6099, 36.968], "poblacion": 526, "anio": 2025, "altitud": 410, "superficie": 19, "nucleos": [{"n": "Huécija", "p": 533}]},
  'velez-rubio': {"ine": "04099", "municipio": true, "coords": [-2.0742, 37.648], "poblacion": 6685, "anio": 2025, "altitud": 838, "superficie": 282, "nucleos": [{"n": "Vélez-Rubio", "p": 5757}, {"n": "El Espadín", "p": 160}]},
  'velez-blanco': {"ine": "04098", "municipio": true, "coords": [-2.0955, 37.6929], "poblacion": 1928, "anio": 2025, "altitud": 1070, "superficie": 441, "nucleos": [{"n": "Vélez-Blanco", "p": 1182}]},
  maria: {"ine": "04063", "municipio": true, "coords": [-2.15, 37.7], "poblacion": 1202, "anio": 2025, "altitud": 1194, "superficie": 225, "nucleos": []},
  chirivel: {"ine": "04037", "municipio": true, "coords": [-2.2679, 37.596], "poblacion": 1619, "anio": 2025, "altitud": 1034, "superficie": 197, "nucleos": [{"n": "La Rambla de Arriba", "p": 114}]},
  taberno: {"ine": "04089", "municipio": true, "coords": [-2.0777, 37.4693], "poblacion": 955, "anio": 2025, "altitud": 704, "superficie": 44, "nucleos": [{"n": "Taberno", "p": 613}, {"n": "Santopétar", "p": 172}, {"n": "Los Llanos", "p": 107}]},
};

export const oficial = (slug: string): MunicipioOficial | undefined => MUNICIPIOS[slug];
