import type { SeoData } from '@shared/seo/seo';
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { Logo } from "./shared";
import type { BodyComponent } from "./home";

export type VideoPlataforma = 'youtube' | 'vimeo' | 'otro';

export interface VideoEmbed {
    id: string;
    titulo?: string;
    embedUrl: string;
    plataforma: VideoPlataforma;
}

export interface IndexedSection {
    id: string;
    __component?: 'about.indexed-section';
    titulo: string;
    anchorId: string;
    cuerpo?: BlocksContent;
    imagenes?: Logo[];
    videosEmbedded?: VideoEmbed[];
}

export interface AboutUs {
    data: {
        id: string;
        titulo: string;
        seo?: SeoData | null;
        secciones: IndexedSection[];
        Body?: BodyComponent[];
    }
}
