/* Vídeos propios del canal de YouTube (youtube.com/@platanitoricobrand). Los
   textos describen solo lo que se ve en cada uno. `cerca` son los municipios
   vecinos que lo enseñan como muestra, con una frase propia cada uno. */
export interface VideoDron {
  id: string;
  /** Nombre de las miniaturas en public/imagenes/dron/. */
  imagen: string;
  titulo: string;
  lugar: string;
  municipio: string;
  /** Página de dron del municipio; null si está fuera de la provincia. */
  slug: string | null;
  /** Segundo en el que arranca la reproducción. */
  inicio?: number;
  segundos: number;
  fecha: string;
  alt: string;
  d: string;
  vemos: string[];
  cerca: Record<string, string>;
}

export const CANAL_YOUTUBE = 'https://www.youtube.com/@platanitoricobrand';

export const VIDEOS_DRON: VideoDron[] = [
  {
    id: 'fRGixpcWDqE',
    imagen: 'puerto-rey-vera-dron',
    titulo: 'Puerto Rey, Vera: vídeo con dron en 4K',
    lugar: 'Puerto Rey',
    municipio: 'Vera',
    slug: 'vera',
    segundos: 136,
    fecha: '2026-01-26T04:50:24-08:00',
    alt: 'Vista aérea de la playa de Puerto Rey, en Vera, con la laguna y las urbanizaciones detrás',
    d: 'La costa de Puerto Rey a contraluz: la playa ancha, la laguna que queda detrás y las casas apretadas contra la sierra.',
    vemos: ['Vuelo siguiendo la orilla', 'Cenital sobre una barca en aguas verdes', 'Contraluz con el sol partido en el mar'],
    cerca: {
      garrucha: 'El plano mira hacia el sur, con Garrucha al fondo. Cambiando el punto de despegue, el mismo recorrido cuenta el puerto y el paseo.',
      antas: 'El río Antas acaba junto a esta playa. Un vídeo de tu finca puede arrancar entre las huertas y terminar en el agua.',
    },
  },
  {
    id: 'ouLqu-REeQk',
    imagen: 'macenas-mojacar-dron',
    titulo: 'Macenas, Mojácar: vídeo con dron en 4K',
    lugar: 'Macenas',
    municipio: 'Mojácar',
    slug: 'mojacar',
    segundos: 68,
    fecha: '2026-01-26T04:51:49-08:00',
    alt: 'Vista cenital de la costa de Macenas, en Mojácar: tierra rojiza, cala y rocas dentro del agua',
    d: 'Macenas con muy poca luz: tierra rojiza, agua oscura y las rocas asomando frente a la cala. Poco más de un minuto, sin prisa.',
    vemos: ['Cenital sobre la punta de roca', 'La pista de tierra y la cala, de un vistazo', 'El mar abierto al final del día'],
    cerca: {
      turre: 'De Turre a esta cala solo hay una sierra por medio. Para un alojamiento rural, enseñar lo cerca que queda el mar vende más que decirlo.',
      carboneras: 'La misma costa quebrada sigue hacia Carboneras. Allí entra en juego el parque natural, así que antes se mira dónde se puede despegar.',
      'los-gallardos': 'Es la costa que los huéspedes de Los Gallardos tienen a un rato de coche. Grabarla junto a la casa ayuda a situarla.',
      bedar: 'Desde Bédar el mar se ve en pequeño, al fondo. Un vídeo que una el mirador y la cala cuenta las dos distancias.',
    },
  },
  {
    id: 'ttqdeAl5Wzo',
    imagen: 'cala-cristal-dron',
    titulo: 'Cala Cristal, Cuevas del Almanzora: vídeo con dron en 4K',
    lugar: 'Cala Cristal',
    municipio: 'Cuevas del Almanzora',
    slug: 'cuevas-del-almanzora',
    inicio: 123,
    segundos: 305,
    fecha: '2026-01-26T07:13:26-08:00',
    alt: 'Barco visto desde arriba dejando una estela blanca en el mar turquesa de Cala Cristal',
    d: 'Cinco minutos de costa norte: la carretera pegada al mar, las rocas oscuras y un barco que cruza el encuadre dejando estela.',
    vemos: ['Seguimiento cenital de un barco en marcha', 'La carretera litoral entre el monte y el agua', 'Rocas y rompiente a contraluz'],
    cerca: {
      villaricos: 'Esta es la costa que empieza al norte de Villaricos. Para un restaurante o un club de buceo, es media presentación hecha.',
      pulpi: 'Cala Cristal queda en el camino hacia la costa de Pulpí. El mismo tipo de plano sirve para tus calas y para un almacén con el mar detrás.',
      'san-juan-de-los-terreros': 'Son las mismas aguas, unos kilómetros más al sur. En Terreros, con las islas protegidas delante, el vuelo se prepara con más cuidado.',
      'huercal-overa': 'Huércal-Overa no tiene mar, pero muchos de sus negocios trabajan para esta costa. Y el barco es un buen ejemplo de seguimiento en marcha.',
    },
  },
  {
    id: 'fedT1hWnEJc',
    imagen: 'bolonia-cadiz-dron',
    titulo: 'Playa de Bolonia, Cádiz: vídeo con dron en 4K',
    lugar: 'Bolonia',
    municipio: 'Cádiz',
    slug: null,
    segundos: 162,
    fecha: '2026-01-26T04:49:14-08:00',
    alt: 'Vista aérea de la playa de Bolonia, en Cádiz, con el sol reflejado en el mar',
    d: 'Un rodaje fuera de casa: praderas verdes hasta la arena, sol de frente y las olas rompiendo sobre la roca.',
    vemos: ['Vuelo bajo sobre los caminos de la pradera', 'La playa a contraluz', 'Oleaje sobre la roca'],
    cerca: {},
  },
];

/** Vídeo propio del municipio o, si no lo hay, el que se enseña como muestra cercana. */
export function videoDe(slug: string): { video: VideoDron; propio: boolean; texto: string } | undefined {
  const propio = VIDEOS_DRON.find((v) => v.slug === slug);
  if (propio) return { video: propio, propio: true, texto: propio.d };
  const video = VIDEOS_DRON.find((v) => v.cerca[slug]);
  return video && { video, propio: false, texto: video.cerca[slug] };
}
