/* Contenido escrito a mano de /audiovisual/grabacion-dron/<pueblo>/ (nov. 2026).
   Qué se graba desde el aire en cada municipio, con qué luz y con qué
   condiciones de vuelo. Si un párrafo sirviera para otro pueblo, sobra. Sin
   precios, sin clientes inventados y sin afirmar permisos que dependen del día. */
import type { NombreIcono } from '../../components/sitio/iconos';

export interface DronLocal {
  /** Bajo el primer H1: 10-18 palabras, sin el nombre del pueblo. */
  subtitulo: string;
  /** Meta description, 140-156 caracteres, con «grabación con dron» y el pueblo. */
  description: string;
  /** Qué se ve desde el aire (40-55 palabras). */
  entradilla: string;
  /** Tres planos: `t` máx. 22 caracteres (rótulo en la ilustración) y `d` 22-32 palabras. */
  planos: { t: string; d: string }[];
  /** Tres tipos de empresa que lo encargan aquí: `t` 2-5 palabras, `d` 20-28 palabras. */
  negocios: { t: string; d: string; icono: NombreIcono }[];
  /** Condiciones de vuelo del lugar (55-75 palabras). */
  vuelo: string;
  /** La luz: orientación y mejor momento (25-35 palabras). */
  luz: string;
  /** Qué hace cambiar un presupuesto aquí (45-60 palabras). */
  presupuesto: string;
  /** Dos preguntas; respuestas de 35-50 palabras. */
  preguntas: { q: string; a: string }[];
}
