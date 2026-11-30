/* Contenido escrito a mano del clúster local de programación (nov. 2026):
   /programador-web/<tecnología>/<pueblo>/ y /programador-web/zona/<pueblo>/.
   Cada cruce cuenta un encargo distinto, de un negocio distinto: si el texto
   sirviera para otro pueblo u otra tecnología, sobra. Los encargos son
   ejemplos y así se rotulan: no afirman que exista ese cliente. */
import type { SlugTecnologia } from '../tecnologias';

export type TecLocal = Exclude<SlugTecnologia, 'apps'>;

export interface ProgLocal {
  /** Bajo el primer H1: 10-18 palabras, sin el nombre del pueblo. */
  subtitulo: string;
  /** Meta description, 140-156 caracteres, con tecnología y pueblo. */
  description: string;
  /** Negocio tipo de aquí (3-6 palabras). Distinto en cada tecnología. */
  negocio: string;
  /** Cómo lo cuenta quien llama, en primera persona (20-35 palabras). */
  encargo: string;
  /** Tres pasos de lo que se haría (18-28 palabras cada uno). */
  solucion: string[];
  /** Párrafo de desarrollo a medida (65-85 palabras). */
  desarrollo: string;
  /** Cuándo NO conviene esta tecnología aquí (25-35 palabras). */
  noConviene: string;
  /** Cinco líneas de código verosímil del encargo (máx. 38 caracteres). */
  codigo: string[];
  /** Cuatro etapas del flujo, del origen al resultado (máx. 15 caracteres). */
  flujo: string[];
  /** Dos preguntas; respuestas de 40-55 palabras. */
  preguntas: { q: string; a: string }[];
}

export interface ZonaLocal {
  subtitulo: string;
  description: string;
  /** Qué se programa aquí y para quién: dos párrafos de 60-80 palabras. */
  parrafos: string[];
  /** Desarrollo web a medida en el pueblo: dos párrafos de 60-80 palabras. */
  desarrollo: string[];
  /** Cuatro encargos típicos: título de 3-6 palabras y 25-35 de explicación. */
  encargos: { t: string; d: string }[];
  codigo: string[];
  flujo: string[];
  /** Tres preguntas; respuestas de 40-55 palabras. */
  preguntas: { q: string; a: string }[];
}

export interface PuebloProg {
  zona: ZonaLocal;
  tec: Record<TecLocal, ProgLocal>;
}
