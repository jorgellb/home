/* Reseñas de clientes. SOLO auténticas: las dos primeras vienen de
   src/content/testimonials (marcadas `verified: true`, facilitadas por el
   cliente). Para añadir una de Google, copia el texto tal cual, el nombre con
   el que firma y el enlace a la reseña. Nada inventado: la ley de consumo
   prohíbe publicar reseñas que no sean de clientes reales. */

export interface Resena {
  texto: string;
  autor: string;
  cargo: string;
  /** Web del cliente, para que cualquiera pueda comprobarlo. */
  web?: string;
  /** Id del proyecto en src/data/proyectos.ts. */
  proyecto?: string;
}

export const RESENAS: Resena[] = [
  {
    texto: 'Desde el diseño de nuestra web hasta su mantenimiento, han demostrado un profesionalismo y dedicación excepcionales. Han creado una plataforma que no solo refleja la calidez y confianza de nuestra clínica, sino que también optimiza la experiencia de nuestros pacientes.',
    autor: 'Ana Padilla',
    cargo: 'Directora, Clínica Dental Koral (Vera)',
    web: 'https://clinicadentalkoral.es/',
    proyecto: 'clinica-koral',
  },
  {
    texto: 'La creación de nuestro sitio web corporativo fue un proceso impecable. El equipo capturó a la perfección nuestros tres pilares —calidad, fiabilidad y eficiencia— en un diseño moderno, funcional y visualmente impactante.',
    autor: 'Juan Poveda',
    cargo: 'Gerente, Murcia Production Service',
    web: 'https://murciaproductionservice.com/',
    proyecto: 'murcia-production',
  },
];

/** Búsqueda de la ficha en Google: ahí están todas las reseñas. */
export const FICHA_GOOGLE = 'https://www.google.com/search?q=Platanito+Rico+Vera+Almer%C3%ADa+rese%C3%B1as';
