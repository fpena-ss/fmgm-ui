import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { Logo } from "./shared";

export type ImagePosition = 'Left' | 'Right' | 'Up' | 'Down';

export type LinkType = 'Button' | 'Link';


export interface SectionLink {
    id: number;
    type: LinkType;
    text: string;
    url: string;
}

export interface Section {
    __component: 'sections.section';
    id: number;
    title: string;
    text: BlocksContent;
    images: Logo[];
    imagesPosition: ImagePosition;
    links: SectionLink | null;
    anchorId?: string;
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
}

export interface MediaSlider {
    __component: 'sections.media-slider';
    id: number;
    media: Logo;
    text: string;
    link: string;
    anchorId?: string;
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
}

export interface FormularioEmbebido {
    __component: 'sections.formulario-embebido';
    id: number;
    titulo?: string;
    url: string;
    altura?: number;
    anchorId?: string;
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
}

export type BodyComponent = Section | SliderSection | MediaSlider | TextSliderSection | ListaProductos | GaleriaDocumentos | FormularioEmbebido | Mapa;

export interface Home {
    data: {
        id: number;
        Body: BodyComponent[];
    }
}
