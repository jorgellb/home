# Platanito Rico — guía para agentes

Web de Platanito Rico, estudio digital en Vera (Almería). Astro estático + funciones de Vercel solo para `/api/contact`.
Rediseño vigente desde noviembre de 2026: ver `docs/rediseno-2026-11.md`.

## Reglas que no se negocian

- **Sin precios.** Ningún importe en páginas, FAQ, meta descriptions ni JSON-LD (`price`, `priceRange`, `offers` con precio). Las preguntas de coste se responden con «propuesta cerrada por escrito tras una llamada». `npm run check:links` falla si aparece un «€» fuera del blog.
- **Sin chat ni agente IA**, sin demos ni paneles internos. Las rutas eliminadas tienen 301 en `vercel.json`.
- **Solo afirmaciones verificables.** Nada de cifras, testimonios, reseñas o certificaciones sin fuente. La única valoración publicada es la de Google en `src/data/negocio.ts` (`CIFRAS`). Una sola sede: Vera; el resto es cobertura.
- **Imágenes: ilustración isométrica SVG propia.** Fotos solo de trabajos reales (`public/imagenes/clientes`, `ejemplos`) y en el blog.
- **Sin JavaScript de terceros** y sin cookies.

## Sistema visual

- Estilos globales: `src/styles/sitio.css` (tokens en `:root`: `--fondo`, `--tinta`, `--verde`, `--platano`…, escala tipográfica `--t-*`, utilidades `.contenedor`, `.seccion`, `.prosa`, animaciones `iso-*`). Cada componente lleva su CSS con alcance.
- Tipografía: una sola familia variable, Plus Jakarta Sans (`@fontsource-variable/plus-jakarta-sans`), con respaldo de métricas ajustadas. Test: `src/styles/fuentes.test.ts`.
- Color: verde `#0E5B3A` para acciones y enlaces; amarillo plátano `#FFCF3F` solo como relleno, nunca como texto sobre claro.
- Tailwind solo existe para el cuerpo de los posts (`src/styles/articulo.css`, que escanea únicamente `src/content/posts`).

## Ilustraciones isométricas

- Motor: `src/lib/iso.ts` (clase `Escena`: `caja`, `losa`, `caraX/caraY`, `cilindro`, `esfera`, `ruta`, `grupo` con clase de animación). Se ejecuta en el build: el SVG sale estático.
- Escenas: `src/lib/escenas.ts` (`escena(nombre)`; `escenaPueblo(rasgos)` para municipios, con mar, sierra, invernaderos, mármol o castillo según `rasgosDe()` de `src/lib/pueblo.ts`).
- Componente: `src/components/sitio/Ilustracion.astro`. Las animaciones solo usan `transform`/`opacity`, respetan `prefers-reduced-motion` y se pausan fuera de pantalla.

## Arquitectura de páginas

- Layout único: `src/layouts/Sitio.astro` (SEO, OG, JSON-LD, cabecera, pie).
- Componentes: `src/components/sitio/` (Cabecera, Pie, Boton, Icono, Encabezado, Puntos, Guia, Pasos, Casos, Preguntas, Formulario, LlamadaFinal, Migas…).
- **Servicios**: contenido en `src/data/servicios/*.ts` (tipo `ContenidoServicio`) pintado por `PlantillaServicio.astro`. Para cambiar el texto de un servicio se edita su fichero de datos, no la página.
- **Diseño web × municipio**: `PlantillaPuebloWeb.astro` + `ContenidoPuebloWeb` (`src/data/servicios/pueblo-web.ts`). Dos H1 por página («Diseño Web X» y «Desarrollo de Páginas Web en X»), por decisión del cliente. Texto propio de los 40 indexables en `src/data/pueblos-web/lote-*.ts`; titulares con sinónimos en `titulares.ts`; población, altitud, coordenadas y núcleos en `src/data/municipios-oficiales.ts` (Wikidata/INE). Abrir un pueblo al índice exige escribir antes su texto (lo vigila un test).
- **Informática × municipio**: `PlantillaPueblo.astro` + `pueblo-it.ts`. Todo texto heredado pasa por `sinPrecios()`.
- **Programación local** (`/programador-web/<tecnología>/<pueblo>/` y `/zona/<pueblo>/`): `PlantillaProgramador.astro` + `src/data/servicios/programador-local.ts`; texto propio en `src/data/programador-local/lote-*.ts` (un negocio distinto por tecnología en cada pueblo; son ejemplos, no clientes). Dos H1 por página, por decisión del cliente. Se indexan todas; el interruptor por tecnología es `TECNOLOGIAS_INDEXABLES` en `programador-gate.ts`. Escenas: `src/lib/maquinas.ts` + `escenas-programador-local.ts`, en `/iso/programador/<tec>/<slug>/<escena>.svg`.
- **Grabación con dron × municipio** (`/audiovisual/grabacion-dron/<pueblo>/`, los 97): `PlantillaDron.astro` + `src/data/servicios/dron-local.ts`; texto propio en `src/data/dron/lote-*.ts`. Cada pueblo tiene su maqueta (portada, luz, orden y rejilla; un test impide repetirlas) y ocho escenas (`src/lib/escenas-dron.ts`, en `/iso/dron/<slug>/<escena>.svg`). Vídeos propios de YouTube en `src/data/dron/videos.ts` (`VideoYoutube.astro`: miniatura propia en `public/imagenes/dron/`, no conecta con YouTube hasta pulsar; `VideoObject` solo en el hub y en el municipio grabado). No afirmar licencias, número de operador AESA ni permisos concretos sin confirmación del cliente; sin precios.
- **Ilustraciones de municipio**: `src/lib/piezas.ts` (monumentos y oficios), `src/data/pueblos-web/recetas.ts` (qué lleva cada pueblo) y `src/lib/escenas-pueblos.ts` (una escena por sección), servidas en `/iso/pueblo/<slug>/<escena>.svg`.
- **Reseñas**: solo auténticas, en `src/data/resenas.ts`.
- Indexación de municipios: `src/data/pueblos-indexables.ts`. Clúster `/programador-web/`: lógica y compuertas en `src/data/tecnologias.ts`, `programador-gate.ts`, `sectores.ts`; sus componentes están en `src/components/programador/` y toman la paleta de `Marco.astro`.
- Navegación y catálogo de servicios: `src/data/navegacion.ts`.
- Marca (plátano de vóxeles): `src/lib/marca.ts`. Tras cambiarla, `npx tsx src/scripts/generar-marca.ts` regenera `public/favicon.svg` (también logo de cabecera y pie), `favicon.ico` e `imagenes/icon.png`.
- Formulario: `Formulario.astro` → `POST /api/contact/` (JSON con JS, redirección a `/success/` sin JS). Exige la casilla `privacidad`.

## Contenido del blog

Posts en `src/content/posts/*.md`, validados con Zod (`src/content.config.ts`). Enlaces a servicios por post en `src/data/enlaces-post.ts`.

## Comprobaciones

```bash
npm run check        # astro check + tsc
npm run test         # vitest (escenas, precios, fuentes, datos)
npm run build        # astro build
npm run check:links  # auditoría del HTML generado: enlaces, precios, H1, title, description, canonical
npm run lighthouse
```

Objetivo en móvil: Lighthouse 95+ en rendimiento y 100 en accesibilidad, buenas prácticas y SEO; LCP < 2,5 s, CLS < 0,05, TBT < 200 ms.

En Windows, ejecutar vitest desde la ruta con `C:` en mayúscula (con `c:` falla al cargar las suites).
