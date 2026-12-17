import type { SeoData } from '@shared/seo/seo';
import type { BodyComponent } from "./home";

export interface Pagina {
    id: string;
    titulo: string;
    slug: string;
    seo?: SeoData | null;
    Body?: BodyComponent[];
}

export interface PaginasResponse {
    data: Pagina[];
    meta: { pagination: { page: number; pageSize: number; pageCount: number; total: number } };
}
