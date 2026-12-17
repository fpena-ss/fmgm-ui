import type { SeoData } from '@shared/seo/seo';
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { Logo } from "./shared";
import type { BodyComponent, VistaProductos } from "./home";

export interface Producto {
    id: string;
    nombre: string;
    slug: string;
    descripcion: BlocksContent;
    precio: number;
    imagenes?: Logo[];
    destacado: boolean;
    hayStock: boolean;
    disponible: boolean;
}

export interface TiendaConfig {
    id: string;
    titulo: string;
    descripcion?: BlocksContent;
    seo?: SeoData | null;
    whatsappNumero: string;
    whatsappMensaje: string;
    vista?: VistaProductos;
    Body?: BodyComponent[];
}

export interface ProductosResponse {
    data: Producto[];
    meta: { pagination: { page: number; pageSize: number; pageCount: number; total: number } };
}
