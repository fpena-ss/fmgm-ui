# Dynamic Zones

Las Dynamic Zones son el mecanismo central de flexibilidad del proyecto. Permiten que los editores de contenido construyan páginas libremente combinando bloques de contenido (componentes) en el orden que deseen, sin intervención del equipo de desarrollo.

---

## ¿Qué páginas usan Dynamic Zones?

Todas las páginas del sitio tienen un campo `Body` de tipo Dynamic Zone:

| Página | Content Type Strapi |
|--------|---------------------|
| Inicio | `inicio` |
| Nosotros | `about-us` |
| Contacto | `contact-us` |
| Tienda | `tienda` |
| Línea de Proyectos | `linea` |
| Página Genérica | `pagina` |

---

## Componentes disponibles

Todos los componentes del campo `Body` pertenecen a la categoría `sections.*`.

---

### `sections.section` — Sección Genérica

El componente más versátil. Combina texto rich text con imágenes/videos y links de acción.

**Schema**: `fmgm-server/src/components/sections/section.json`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `title` | String | Título de la sección |
| `text` | Rich Text (Blocks) | Contenido en formato rich text |
| `images` | Media múltiple (imágenes y videos) | Medios asociados |
| `imagesPosition` | Enum (`Left`, `Right`, `Up`, `Down`) | Posición de las imágenes respecto al texto |
| `links` | Componente `sections.body` | Links de acción (botón o link) |
| `anchorId` | String | ID para navegación directa desde el menú |

**Interfaz TypeScript**: `Section` en `src/interfaces/home.ts`

---

### `sections.silder-section` — Slider de Tarjetas

Slider con múltiples tarjetas de contenido, cada una con imagen, texto y link.

**Schema**: `fmgm-server/src/components/sections/silder-section.json`

> Nota: el nombre "silder" (sin 'i') es el nombre original del schema; no modificar para evitar migraciones.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `title` | String | Título del slider |
| `items` | Componente `sections.text-slider` (repetible) | Tarjetas del slider |
| `anchorId` | String | ID para navegación directa |

**Interfaz TypeScript**: `SliderSection` en `src/interfaces/home.ts`

---

### `sections.media-slider` — Slide de Medio Único

Un único medio (imagen o video) con texto superpuesto y link.

**Schema**: `fmgm-server/src/components/sections/media-slider.json`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `media` | Media (imagen o video) | El medio principal |
| `text` | String | Texto superpuesto |
| `link` | String | URL del link |
| `anchorId` | String | ID para navegación directa |

**Interfaz TypeScript**: `MediaSlider` en `src/interfaces/home.ts`

---

### `sections.text-slider-section` — Slider de Texto

Slider de bloques solo de texto, sin imágenes.

**Schema**: `fmgm-server/src/components/sections/text-slider-section.json`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `title` | String | Título del slider |
| `items` | Componente `sections.text-slider` (repetible) | Bloques de texto |
| `anchorId` | String | ID para navegación directa |

**Interfaz TypeScript**: `TextSliderSection` en `src/interfaces/home.ts`

---

### `sections.lista-productos` — Lista de Productos

Muestra el catálogo completo de productos de la tienda, con selector de vista.

**Schema**: `fmgm-server/src/components/sections/lista-productos.json`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `titulo` | String | Título opcional de la sección |
| `vista` | Enum (`grid`, `compacto`, `lista`) | Vista por defecto del catálogo |
| `anchorId` | String | ID para navegación directa |

El usuario puede cambiar la vista desde la UI con el selector `VistaSelectorProductos`.

**Interfaz TypeScript**: `ListaProductos` en `src/interfaces/home.ts`

---

### `sections.contenido-indexado` — Contenido con índice

Texto largo dividido en secciones, con un índice (“Contenido”) que resalta la sección visible y salta al tocar una entrada. Es el componente de “Quiénes somos”, parametrizable para usarse en cualquier página.

**Schema**: `fmgm-server/src/components/sections/contenido-indexado.json`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `titulo` | String | Título opcional sobre el bloque |
| `tituloIndice` | String (default `Contenido`) | Encabezado del índice |
| `posicionIndice` | Enum (`izquierda`, `derecha`, `arriba`, `oculto`) | Dónde va el índice; en móvil siempre son chips arriba |
| `columnasImagenes` | Enum (`una`, `dos`, `tres`) | Columnas de la galería de cada sección |
| `separarSecciones` | Boolean (default `true`) | Línea entre secciones |
| `secciones` | `about.indexed-section` (repetible) | `titulo`, `anchorId`, `cuerpo` (blocks), `imagenes`, `videosEmbedded` |
| `estilo` | `sections.estilo` | Fondo, texto, espaciado |
| `anchorId` | String | ID para navegación directa |

**Componente React**: `src/shared/components/sections/ContenidoIndexado.tsx` (props iguales a los campos). La página `about-us` lo usa directamente con su campo `secciones`. Ejemplo de uso en la página de pruebas `/p/prueba-componentes`.

---

### `sections.galeria-documentos` — Galería de Documentos

Lista de archivos PDF descargables con botón "Abrir documento".

**Schema**: `fmgm-server/src/components/sections/galeria-documentos.json`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `titulo` | String | Título de la galería |
| `documentos` | Componente `sections.documento` (repetible) | Lista de documentos |
| `anchorId` | String | ID para navegación directa |

Cada `sections.documento` tiene:
- `nombre` — nombre visible del documento
- `archivo` — archivo PDF subido a Strapi

**Interfaz TypeScript**: `GaleriaDocumentos`, `DocumentoItem` en `src/interfaces/home.ts`

---

### `sections.formulario-embebido` — Formulario Embebido

Embebe un formulario externo (Google Forms, Microsoft Forms, Typeform, etc.) mediante un `<iframe>`.

**Schema**: `fmgm-server/src/components/sections/formulario-embebido.json`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `titulo` | String | Título de la sección |
| `url` | String | URL del formulario a embeber |
| `altura` | Integer | Altura del iframe en píxeles (default: 600) |
| `anchorId` | String | ID para navegación directa |

**Interfaz TypeScript**: `FormularioEmbebido` en `src/interfaces/home.ts`

---

### `sections.mapa` — Mapa

Muestra un mapa interactivo con Leaflet/OpenStreetMap **o** un iframe embebido (Google Maps, etc.).

**Schema**: `fmgm-server/src/components/sections/mapa.json`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `titulo` | String | Título de la sección |
| `urlEmbebida` | String | URL de iframe embebido (tiene prioridad sobre coordenadas) |
| `latitud` | Float | Latitud de la ubicación (Leaflet) |
| `longitud` | Float | Longitud de la ubicación (Leaflet) |
| `zoom` | Integer | Nivel de zoom inicial del mapa (default: 15) |
| `etiqueta` | String | Texto del popup del marcador |
| `altura` | Integer | Altura del mapa en píxeles (default: 400) |
| `anchorId` | String | ID para navegación directa |

Si se configura `urlEmbebida`, se renderiza un `<iframe>` en lugar del mapa de Leaflet. Compatible con URLs de Google Maps embed.

**Interfaz TypeScript**: `Mapa` en `src/interfaces/home.ts`

---

## El campo `anchorId`

Todos los componentes de la Dynamic Zone admiten un campo `anchorId`. Cuando se configura:

1. El componente renderiza con `id={anchorId}` en su elemento raíz.
2. Se añade `scroll-mt-20` para compensar el header fijo al hacer scroll.
3. En el menú, los links de tipo `anchor` con `url: "#<anchorId>"` navegan directamente a esa sección.

**Ejemplo en Strapi**:
- `anchorId`: `servicios`
- En el menú: link con `navType: anchor` y `url: #servicios`

---

## Cómo funciona `DynamicZone.tsx`

El componente `DynamicZone` en `src/shared/components/sections/DynamicZone.tsx` recibe el array de componentes y renderiza el componente React correcto para cada elemento usando un `switch` sobre `component.__component`:

```tsx
// Ejemplo simplificado
export const DynamicZone = ({ components }: { components?: BodyComponent[] }) => {
    if (!components?.length) return null;
    return (
        <>
            {components.map((component) => {
                switch (component.__component) {
                    case 'sections.section':
                        return <Section key={component.id} section={component} />;
                    case 'sections.lista-productos':
                        return <ListaProductos key={component.id} component={component} />;
                    case 'sections.mapa':
                        return <Mapa key={component.id} component={component} />;
                    // ...
                }
            })}
        </>
    );
};
```

---

## Checklist: agregar un nuevo componente de Dynamic Zone

Cuando necesites un nuevo tipo de bloque de contenido, sigue estos 5 pasos:

### Paso 1 — Crear el schema en Strapi

Crea el archivo JSON en `fmgm-server/src/components/sections/<nombre>.json`:

```json
{
  "collectionName": "components_sections_<nombre>",
  "info": { "displayName": "<Nombre legible>", "icon": "puzzle-piece" },
  "options": {},
  "attributes": {
    "titulo": { "type": "string" },
    "anchorId": { "type": "string", "required": false }
  }
}
```

Agrega el componente al array `components` del campo `Body` en **todos** los content types que deban soportarlo (`inicio`, `tienda`, `about-us`, `contact-us`, `linea`, `pagina`):

```json
"Body": {
  "type": "dynamiczone",
  "components": [
    "sections.section",
    "sections.<nombre>"
  ]
}
```

### Paso 2 — Agregar la interface TypeScript

En `fmgm-ui/src/interfaces/home.ts`:

```ts
export interface MiNuevoComponente {
    __component: 'sections.<nombre>';
    id: number;
    titulo?: string;
    anchorId?: string;
    // ...otros campos
}
```

Agregar `MiNuevoComponente` al union type `BodyComponent`:

```ts
export type BodyComponent = Section | SliderSection | ... | MiNuevoComponente;
```

### Paso 3 — Crear el componente React

En `fmgm-ui/src/shared/components/sections/MiNuevoComponente.tsx`:

```tsx
import type { MiNuevoComponente as MiNuevoComponenteType } from '@interfaces/home';

interface Props { component: MiNuevoComponenteType; }

export const MiNuevoComponente = ({ component }: Props) => {
    const { titulo, anchorId } = component;
    return (
        <section id={anchorId || undefined} className="w-full py-12 scroll-mt-20">
            {titulo && <h2>{titulo}</h2>}
            {/* ...contenido */}
        </section>
    );
};
```

### Paso 4 — Registrar en `DynamicZone.tsx`

En `fmgm-ui/src/shared/components/sections/DynamicZone.tsx`, agregar el `import` y el `case`:

```tsx
import { MiNuevoComponente } from './MiNuevoComponente';

// dentro del switch:
case 'sections.<nombre>':
    return <MiNuevoComponente key={component.id} component={component} />;
```

### Paso 5 — Agregar populate en `bodyPopulate.ts`

En `fmgm-ui/src/api/helpers/bodyPopulate.ts`, agregar la estrategia de populate:

```ts
'sections.<nombre>': {
    populate: '*',  // o especificar campos concretos
},
```

> Si el componente tiene relaciones anidadas (como `galeria-documentos` con `documentos.archivo`), especifica el populate detallado en lugar de `'*'`.

---

## Diagrama del flujo completo

```mermaid
flowchart TD
    StrapiAdmin["Editor en Strapi Admin\nAgrega componente al campo Body"]
    Schema["schema.json\n(define el componente)"]
    API["REST API\n/api/...\n(bodyPopulate incluyedo el nuevo tipo)"]
    Interface["interface TypeScript\n(BodyComponent union)"]
    DynZone["DynamicZone.tsx\n(switch __component)"]
    ReactComp["Componente React\n(MiNuevoComponente.tsx)"]
    Browser["Navegador\n(renderizado final)"]

    StrapiAdmin --> Schema
    Schema --> API
    API -->|"bodyPopulate.ts"| Interface
    Interface --> DynZone
    DynZone --> ReactComp
    ReactComp --> Browser
```

---

## Opciones de estilo, Banner y Cifras

- **`sections.estilo`** (campo `estilo` en todos los bloques): fondo (`blanco`, `color` o `curva` a todo el ancho), color/tamaño/alineación del texto y espaciado superior/inferior. Se aplica en `EstiloWrapper` desde `DynamicZone`; sin configurar, el bloque se ve igual que antes.
- **`sections.banner`**: imagen que ocupa todo el ancho de la página, con altura (`auto`, `baja`, `media`, `alta`), oscurecimiento y título/texto opcionales encima. Para la imagen del footer se usa el campo `imagen` del componente `footer.footer`.
- **`sections.cifras`**: cuadrícula de cifras (valor + etiqueta + icono opcional) de 2, 3 o 4 columnas.
- **`SmartLink`** (`src/shared/components/SmartLink.tsx`): usarlo para cualquier URL que venga del CMS; acepta externas, `mailto:`, anclas y rutas internas.
- **`toEmbedUrl`** (`src/shared/utils/embed.ts`): convierte enlaces de YouTube/Vimeo (o el `<iframe>` completo) en URL embebible.

## Banner tipo hero (portada)

`sections.banner` también sirve de portada. Campos opcionales: `palabraDestacada` + `colorDestacado`
(pinta una palabra del título), `tamanoTitulo`, `alineacion` (izquierda/centro/derecha),
`posicionVertical` (arriba/centro/abajo), botón (`botonTexto`, `botonUrl`, `botonEstilo`),
`video` (de fondo, con la imagen como póster y botón de pausa) y `superponerMenu`
(el menú se vuelve transparente sobre el banner; solo funciona si es el primer bloque de una página
sin título, p. ej. el Home).

## Cifras, tarjeta, ancho de imagen y fuentes

- **Cifras:** `franjaTitulo` + `colorFranja` ponen el título en una franja de color a todo el ancho;
  `colorNumero` pinta los valores. `etiqueta` admite descripciones largas (se muestran en gris, más pequeñas).
- **Estilo `fondo: tarjeta`:** caja con esquinas redondeadas y degradado de `colorFondo` a `colorFondoFin`
  (texto blanco por defecto). `colorFondoFin` también hace degradado en `fondo: color`.
- **Section `anchoImagen`:** `normal` (angosta), `mediana`, `ancho` (todo el contenedor) o `pantalla`
  (a todo el ancho de la ventana; solo con la imagen arriba o abajo).
- **Fuentes:** en Theme se pueden subir `fuenteTitulos` y `fuenteTextos` (woff2, woff, ttf u otf).
  Se cargan con `@font-face` desde `ThemeProvider`; sin ellas se usa Poppins.
  Importante: desplegar el servidor ANTES que el frontend, porque el frontend ya pide esos campos.

## Palabras destacadas y footer con imagen

- **`palabraDestacada` (Banner):** se busca por coincidencia, no por texto exacto: ignora mayúsculas y tildes,
  acepta varias palabras separadas por coma y resalta la palabra completa donde aparezca
  (`energia, territorio` resalta "Energía" y "TERRITORIOS").
- **Footer `imagen`:** por defecto es el fondo del footer, con el contenido encima y un velo azul
  (`imagenOscurecer`: suave, medio, fuerte). `imagenModo: arriba` la deja como tira sobre el contenido.
