/* Contenido escrito a mano para /diseno-web/<pueblo>/ (nov. 2026).
   Cada campo responde a una intención de búsqueda distinta y es propio del
   municipio: si un párrafo sirviera para otro pueblo cambiando el nombre, está
   mal escrito. Sin precios, sin cifras sin fuente, sin testimonios. */
import type { NombreIcono } from '../../components/sitio/iconos';

export type Plataforma =
  | 'WordPress'
  | 'WooCommerce'
  | 'Shopify'
  | 'PrestaShop'
  | 'Astro'
  | 'React y Next.js'
  | 'Node.js y Python'
  | 'App web a medida';

export interface WebLocal {
  /** Bajo el primer H1. Una frase de 10-18 palabras, sin el nombre del pueblo. */
  subtitulo: string;
  /** Meta description, 140-156 caracteres, con «diseño web» y «páginas web» + pueblo. */
  description: string;
  /** Diseño web profesional para todo tipo de empresas y autónomos del pueblo. */
  profesional: string[];
  /** Tres negocios típicos y las páginas que debería tener su web. */
  estructuras: { negocio: string; icono: NombreIcono; paginas: string[]; clave: string }[];
  /** Qué nos diferencia, aplicado a este pueblo. Cuatro puntos. */
  diferencia: { t: string; d: string }[];
  /** Desarrollo y creación de páginas web en el pueblo. */
  desarrollo: string[];
  /** Cuatro plataformas y para qué negocio de aquí tiene sentido cada una. */
  plataformas: { nombre: Plataforma; caso: string }[];
  tienda: {
    parrafos: string[];
    /** Cuatro productos de aquí que tiene sentido vender online (máx. 15 caracteres). */
    productos: string[];
    /** Tres destinos verosímiles de los envíos (máx. 12 caracteres). */
    destinos: string[];
  };
  seo: {
    parrafos: string[];
    /** Seis búsquedas que haría un cliente de un negocio de aquí (máx. 34 caracteres). */
    busquedas: string[];
  };
  /** Agencia / diseñador web cerca, mantenimiento y rediseño. */
  cerca: string[];
  /** Cinco preguntas con sinónimos (crear una página web, diseñador web…). */
  preguntas: { q: string; a: string }[];
}
