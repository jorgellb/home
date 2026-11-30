/* Titulares de /diseno-web/<pueblo>/.

   Esquema fijado por el cliente (30-11-2026): dos H1 por página —«Diseño Web
   [Pueblo]» y «Desarrollo de Páginas Web en [Pueblo]»— y seis bloques: diseño
   profesional para empresas y autónomos, reseñas, qué nos diferencia,
   plataformas, tiendas online y preguntas. Los H1 son literales; los H2 rotan
   entre sinónimos para que ninguna pareja de pueblos lleve el mismo juego. */
import { pueblos } from '../pueblos-almeria';

const ORDEN = new Map([...pueblos].sort((a, b) => a.slug.localeCompare(b.slug)).map((p, i) => [p.slug, i]));

type Variante = (n: string) => string;

const PROFESIONAL: Variante[] = [
  () => 'Diseño web profesional para todo tipo de empresas y autónomos',
  (n) => `Diseño de páginas web para empresas y autónomos de ${n}`,
  (n) => `Páginas web profesionales para negocios y autónomos en ${n}`,
  (n) => `Diseño web a medida para pymes y autónomos de ${n}`,
  (n) => `Webs profesionales en ${n} para cualquier empresa o autónomo`,
  (n) => `Creación de webs corporativas y de autónomos en ${n}`,
  () => 'Diseño web para empresas, comercios y profesionales autónomos',
  (n) => `Tu web profesional en ${n}, seas empresa o autónomo`,
  (n) => `Diseño de webs para empresas de ${n} y trabajadores autónomos`,
];

const RESENAS: Variante[] = [
  () => 'Las reseñas de nuestros clientes',
  () => 'Opiniones de clientes sobre nuestras páginas web',
  () => 'Lo que dicen los clientes de nuestro diseño web',
  () => 'Reseñas de empresas que ya tienen su web con nosotros',
  () => 'Valoraciones de clientes reales',
  () => 'Qué opinan las empresas para las que diseñamos',
  () => 'Opiniones y trabajos que puedes comprobar',
  () => 'Clientes contentos con su página web: sus reseñas',
];

const DIFERENCIA: Variante[] = [
  () => 'Lo que nos diferencia del resto de empresas de diseño web',
  (n) => `Por qué elegirnos entre las agencias web que trabajan en ${n}`,
  () => 'En qué no nos parecemos a otras agencias de diseño web',
  () => 'Qué nos distingue de otros diseñadores web',
  (n) => `Nuestra diferencia con otras empresas de páginas web en ${n}`,
  () => 'Cuatro diferencias con el resto de agencias web',
  () => 'Lo que no te ofrecen otras empresas de desarrollo web',
];

const PLATAFORMAS: Variante[] = [
  () => 'Desarrollo web de todo tipo de plataformas',
  (n) => `Plataformas para crear tu página web en ${n}`,
  () => 'Desarrollo de sitios web con cualquier plataforma',
  (n) => `Desarrollo web en ${n}: qué plataforma te conviene`,
  () => 'Programación web en la plataforma que necesites',
  () => 'Desarrolladores web para todas las plataformas',
  (n) => `Qué tecnología usar para tu sitio web en ${n}`,
  () => 'Creamos tu web en WordPress, en código propio o a medida',
];

const TIENDA: Variante[] = [
  (n) => `Diseño de tiendas online en ${n}`,
  (n) => `Creación de tiendas online para vender desde ${n}`,
  (n) => `Tiendas online para comercios de ${n}`,
  (n) => `Diseño de comercio electrónico en ${n}`,
  (n) => `Desarrollo de tiendas online en ${n}`,
  (n) => `Tu tienda virtual en ${n}`,
  (n) => `Diseño de ecommerce para negocios de ${n}`,
];

const SEO: Variante[] = [
  (n) => `Posicionamiento web y SEO local en ${n}`,
  (n) => `SEO en ${n}: cómo te buscan tus clientes`,
  (n) => `Posicionamiento en Google para negocios de ${n}`,
  (n) => `Posicionar tu página web en ${n}`,
  (n) => `Aparecer en Google cuando buscan en ${n}`,
  (n) => `Posicionamiento SEO para páginas web de ${n}`,
];

const CERCA: Variante[] = [
  (n) => `Tu agencia de diseño web cerca de ${n}`,
  (n) => `Diseñador web para ${n} y sus alrededores`,
  (n) => `Empresa de diseño web que trabaja en ${n}`,
  (n) => `Diseñadores de páginas web cerca de ${n}`,
  (n) => `Rediseño y mantenimiento de páginas web en ${n}`,
  (n) => `Agencia web para ${n}: dónde estamos y cómo trabajamos`,
];

const EJEMPLOS: Variante[] = [
  (n) => `Cómo sería la página web de tu negocio en ${n}`,
  (n) => `Tres ejemplos de páginas web para ${n}`,
  (n) => `Qué páginas necesita una web en ${n}`,
  (n) => `Ejemplos de webs pensadas para ${n}`,
  (n) => `Así ordenamos una página web en ${n}`,
];

const FAQ: Variante[] = [
  () => 'FAQ: preguntas frecuentes sobre diseño web',
  (n) => `Preguntas frecuentes sobre diseño web en ${n}`,
  (n) => `FAQ sobre crear una página web en ${n}`,
  (n) => `Dudas frecuentes sobre páginas web en ${n}`,
  () => 'Preguntas frecuentes sobre páginas web y desarrollo web',
  (n) => `Preguntas habituales al encargar una web en ${n}`,
  (n) => `FAQ de diseño y desarrollo web en ${n}`,
];

export function titulares(slug: string, n: string) {
  const i = ORDEN.get(slug) ?? 0;
  // Pasos primos entre sí y con cada lista: los juegos no se repiten.
  const elegir = (lista: Variante[], paso: number, desfase = 0) => lista[(i * paso + desfase) % lista.length](n);
  return {
    h1: `Diseño Web ${n}`,
    h1Desarrollo: `Desarrollo de Páginas Web en ${n}`,
    profesional: elegir(PROFESIONAL, 5),
    resenas: elegir(RESENAS, 3, 1),
    diferencia: elegir(DIFERENCIA, 2, 3),
    plataformas: elegir(PLATAFORMAS, 5, 2),
    tienda: elegir(TIENDA, 3, 4),
    seo: elegir(SEO, 5, 1),
    cerca: elegir(CERCA, 1, 2).replace('cerca de Vera', 'en Vera'),
    ejemplos: elegir(EJEMPLOS, 2, 1),
    faq: elegir(FAQ, 4, 1),
  };
}

/** Etiqueta <title>: la búsqueda principal primero y un sinónimo si cabe. */
export function tituloSeo(slug: string, n: string): string {
  const i = ORDEN.get(slug) ?? 0;
  const colas = [
    [': Creación de Páginas Web', ' | Crear Página Web', ' y Páginas Web'],
    [' | Desarrollo de Páginas Web', ' | Creación de Webs', ' y Páginas Web'],
    [': Páginas Web Profesionales', ' | Páginas Web', ' y Páginas Web'],
  ][i % 3];
  // 62 con la marca (« | Platanito Rico», 17): más allá Google lo corta.
  const cola = [...colas, ''].find((c) => `Diseño Web ${n}${c}`.length + 17 <= 62) ?? '';
  return `Diseño Web ${n}${cola}`;
}

/** Textos de enlace hacia otros pueblos, para no repetir siempre el mismo ancla. */
export function anclaPueblo(slug: string, n: string, k = 0): string {
  const i = (ORDEN.get(slug) ?? 0) + k;
  return [`Diseño web en ${n}`, `Páginas web en ${n}`, `Creación de páginas web en ${n}`, `Diseño de páginas web en ${n}`, `Desarrollo web en ${n}`][i % 5];
}
