import type { SeoData } from '@shared/seo/seo';
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { Logo } from "./shared";
import type { IndexedSection } from "./about-us";

export type ImagePosition = 'Left' | 'Right' | 'Up' | 'Down';

export type LinkType = 'Button' | 'Link';

export type EstiloFondo = 'ninguno' | 'blanco' | 'color' | 'curva' | 'tarjeta';
export type EstiloAlineacion = 'izquierda' | 'centro' | 'derecha';
export type EstiloTamanoTexto = 'pequeno' | 'normal' | 'grande' | 'muy_grande';
export type EstiloEspaciado = 'ninguno' | 'pequeno' | 'normal' | 'grande';

/** Opciones de estilo compartidas por todos los bloques (componente `sections.estilo`). */
export interface Estilo {
    fondo?: EstiloFondo | null;
    colorFondo?: string | null;
    colorFondoFin?: string | null;
    colorTexto?: string | null;
    alineacionTexto?: EstiloAlineacion | null;
    tamanoTexto?: EstiloTamanoTexto | null;
    espaciadoSuperior?: EstiloEspaciado | null;
    espaciadoInferior?: EstiloEspaciado | null;
}


export interface SectionLink {
    id: number;
    type: LinkType;
    text: string;
    url: string;
}

export interface Section {
    __component: 'sections.section';
    id: number;
    title?: string | null;
    text: BlocksContent;
    images: Logo[];
    imagesPosition: ImagePosition;
    anchoImagen?: 'normal' | 'mediana' | 'ancho' | 'pantalla' | null;
    links: SectionLink | null;
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface MediaSliderItem {
    id: number;
    media: Logo;
    text: string;
    link: string;
}

export interface SliderSection {
    __component: 'sections.silder-section';
    id: number;
    title: string;
    items: MediaSliderItem[];
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface MediaSlider {
    __component: 'sections.media-slider';
    id: number;
    media: Logo;
    text: string;
    link: string;
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface TextSliderItem {
    id: number;
    title: string;
    text: string;
}

export interface TextSliderSection {
    __component: 'sections.text-slider-section';
    id: number;
    title: string;
    items: TextSliderItem[];
    anchorId?: string;
    estilo?: Estilo | null;
}

export type VistaProductos = 'grid' | 'compacto' | 'lista';

export const vistaProductosClasses: Record<VistaProductos, string> = {
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    compacto: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4',
    lista: 'flex flex-col gap-3',
};

export interface ListaProductos {
    __component: 'sections.lista-productos';
    id: number;
    titulo?: string;
    vista?: VistaProductos;
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface DocumentoItem {
    id: number;
    nombre: string;
    archivo: {
        id: number;
        url: string;
        name: string;
        ext: string;
    };
}

export interface GaleriaDocumentos {
    __component: 'sections.galeria-documentos';
    id: number;
    titulo?: string;
    documentos?: DocumentoItem[];
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface FormularioEmbebido {
    __component: 'sections.formulario-embebido';
    id: number;
    titulo?: string;
    url: string;
    altura?: number;
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface Mapa {
    __component: 'sections.mapa';
    id: number;
    titulo?: string;
    urlEmbebida?: string;
    latitud?: number;
    longitud?: number;
    zoom?: number;
    etiqueta?: string;
    altura?: number;
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface Banner {
    __component: 'sections.banner';
    id: number;
    imagen: Logo | null;
    titulo?: string | null;
    texto?: BlocksContent | null;
    altura?: 'auto' | 'baja' | 'media' | 'alta' | null;
    oscurecer?: 'ninguno' | 'suave' | 'medio' | 'fuerte' | null;
    palabraDestacada?: string | null;
    colorDestacado?: string | null;
    tamanoTitulo?: 'normal' | 'grande' | 'muy_grande' | null;
    alineacion?: 'izquierda' | 'centro' | 'derecha' | null;
    posicionVertical?: 'arriba' | 'centro' | 'abajo' | null;
    botonTexto?: string | null;
    botonUrl?: string | null;
    botonEstilo?: 'primario' | 'secundario' | null;
    video?: Logo | null;
    superponerMenu?: boolean | null;
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface CifraItem {
    id: number;
    valor: string;
    etiqueta?: string | null;
    icono?: Logo | null;
}

export interface Cifras {
    __component: 'sections.cifras';
    id: number;
    titulo?: string | null;
    franjaTitulo?: boolean | null;
    colorFranja?: string | null;
    colorNumero?: string | null;
    items?: CifraItem[];
    columnas?: 'dos' | 'tres' | 'cuatro' | null;
    anchorId?: string;
    estilo?: Estilo | null;
}

export interface ContenidoIndexado {
    __component: 'sections.contenido-indexado';
    id: number;
    titulo?: string | null;
    tituloIndice?: string | null;
    posicionIndice?: 'izquierda' | 'derecha' | 'arriba' | 'oculto' | null;
    columnasImagenes?: 'una' | 'dos' | 'tres' | null;
    separarSecciones?: boolean | null;
    secciones?: IndexedSection[];
    anchorId?: string;
    estilo?: Estilo | null;
}

export type BodyComponent = ContenidoIndexado | Banner | Cifras | Section | SliderSection | MediaSlider | TextSliderSection | ListaProductos | GaleriaDocumentos | FormularioEmbebido | Mapa;

export interface Home {
    data: {
        id: number;
        seo?: SeoData | null;
        Body: BodyComponent[];
    }
}
