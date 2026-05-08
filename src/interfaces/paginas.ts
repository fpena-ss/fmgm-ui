import type { BodyComponent } from "./home";

export interface Pagina {
    id: string;
    titulo: string;
    slug: string;
    Body?: BodyComponent[];
}

export interface PaginasResponse {
    data: Pagina[];
    meta: { pagination: { page: number; pageSize: number; pageCount: number; total: number } };
}
