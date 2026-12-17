import type { SeoData } from '@shared/seo/seo';
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { Logo } from "./shared";
import type { BodyComponent } from "./home";

export interface Linea {
    id: string;
    nombre: string;
    slug: string;
    descripcion?: BlocksContent;
    imagen?: Logo;
    orden: number;
    seo?: SeoData | null;
    Body?: BodyComponent[];
}

export interface Proyecto {
    id: string;
    nombre: string;
    slug: string;
    descripcion: BlocksContent;
    imagenes?: Logo[];
    linea: Linea;
    orden: number;
}

export interface LineasResponse {
    data: Linea[];
    meta: { pagination: { page: number; pageSize: number; pageCount: number; total: number } };
}

export interface ProyectosResponse {
    data: Proyecto[];
    meta: { pagination: { page: number; pageSize: number; pageCount: number; total: number } };
}
