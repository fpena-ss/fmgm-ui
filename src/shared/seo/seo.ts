import type { BlocksContent } from '@strapi/blocks-react-renderer';

/** Campos del componente `shared.seo` de Strapi. */
export interface SeoData {
    metaTitulo?: string | null;
    metaDescripcion?: string | null;
    imagenCompartir?: { url: string; alternativeText?: string | null } | null;
    noIndexar?: boolean | null;
}

export const SITE_NAME = 'Fundación MGM';
export const DEFAULT_TITLE = 'Fundación MGM | Energía limpia y conectividad rural';
export const DEFAULT_DESCRIPTION =
    'Fundación MGM lleva energía limpia, conectividad y educación a comunidades rurales de Colombia. Conoce nuestros proyectos y cómo sumarte.';

/**
 * Reglas (las mismas que aplica `server/index.mjs` para buscadores y redes):
 * - título: `metaTitulo` + " | Fundación MGM"; si no hay, el título de la página + " | Fundación MGM".
 * - descripción: `metaDescripcion`; si no hay, un extracto del texto de la página; si no, la general.
 * - imagen: `imagenCompartir`; si no hay, la del Inicio.
 */
export const buildTitle = (metaTitulo?: string | null, titulo?: string | null): string => {
    const base = (metaTitulo || titulo || '').trim();
    if (!base) return DEFAULT_TITLE;
    return base.toLowerCase().includes(SITE_NAME.toLowerCase()) ? base : `${base} | ${SITE_NAME}`;
};

/** Extracto de texto plano (máx. `max` caracteres) a partir de blocks de Strapi. */
export const blocksToText = (blocks: BlocksContent | undefined | null, max = 160): string => {
    if (!blocks) return '';
    const partes: string[] = [];
    const recorrer = (nodos: unknown[]) => {
        for (const n of nodos as Array<{ text?: string; children?: unknown[] }>) {
            if (typeof n.text === 'string') partes.push(n.text);
            if (Array.isArray(n.children)) recorrer(n.children);
        }
    };
    recorrer(blocks as unknown[]);
    const texto = partes.join(' ').replace(/\s+/g, ' ').trim();
    if (texto.length <= max) return texto;
    return texto.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
};

export const absoluteMediaUrl = (url?: string | null): string | undefined => {
    if (!url) return undefined;
    return /^https?:\/\//.test(url) ? url : `${import.meta.env.VITE_API_URL}${url}`;
};
