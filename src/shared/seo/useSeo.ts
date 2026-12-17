import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getSeoPorDefecto } from '@api/services/seo.service';
import {
    DEFAULT_DESCRIPTION,
    SITE_NAME,
    absoluteMediaUrl,
    buildTitle,
    type SeoData,
} from './seo';

interface Options {
    /** Título de la página (se usa si no hay `seo.metaTitulo`). Vacío = título general del sitio. */
    titulo?: string | null;
    /** Extracto de la página (se usa si no hay `seo.metaDescripcion`). */
    descripcion?: string | null;
    seo?: SeoData | null;
    /** URL (relativa de Strapi o absoluta) de una imagen propia de la página, si no hay `seo.imagenCompartir`. */
    imagen?: string | null;
    /** Fuerza noindex (por ejemplo páginas no encontradas). */
    noIndex?: boolean;
}

const upsert = (selector: string, create: () => HTMLElement, set: (el: HTMLElement) => void) => {
    let el = document.head.querySelector<HTMLElement>(selector);
    if (!el) {
        el = create();
        document.head.appendChild(el);
    }
    set(el);
};

const setMeta = (attr: 'name' | 'property', key: string, content: string | undefined) => {
    const selector = `meta[${attr}="${key}"]`;
    if (!content) {
        document.head.querySelector(selector)?.remove();
        return;
    }
    upsert(
        selector,
        () => {
            const m = document.createElement('meta');
            m.setAttribute(attr, key);
            return m;
        },
        (el) => el.setAttribute('content', content),
    );
};

/** Datos generales del sitio (SEO del Inicio): imagen y descripción por defecto. */
export const useSeoPorDefecto = () =>
    useQuery({ queryKey: ['seo-defecto'], queryFn: getSeoPorDefecto, staleTime: 10 * 60 * 1000 });

/**
 * Pone título, descripción, canonical, Open Graph y robots en el <head>.
 * Actualiza las etiquetas que ya inyectó `server/index.mjs` (no las duplica).
 */
export const useSeo = ({ titulo, descripcion, seo, imagen: imagenPagina, noIndex }: Options) => {
    const { data: defecto } = useSeoPorDefecto();
    const dflt: SeoData | null | undefined = defecto?.data?.seo;

    const title = buildTitle(seo?.metaTitulo, titulo);
    const description = seo?.metaDescripcion || descripcion || dflt?.metaDescripcion || DEFAULT_DESCRIPTION;
    const imagen = absoluteMediaUrl(seo?.imagenCompartir?.url ?? imagenPagina ?? dflt?.imagenCompartir?.url);
    const bloquear = noIndex || !!seo?.noIndexar;

    useEffect(() => {
        const url = `${window.location.origin}${window.location.pathname.replace(/\/+$/, '') || '/'}`;
        document.title = title;
        setMeta('name', 'description', description);
        setMeta('name', 'robots', bloquear ? 'noindex, nofollow' : undefined);
        upsert(
            'link[rel="canonical"]',
            () => {
                const l = document.createElement('link');
                l.setAttribute('rel', 'canonical');
                return l;
            },
            (el) => el.setAttribute('href', url),
        );
        setMeta('property', 'og:site_name', SITE_NAME);
        setMeta('property', 'og:type', 'website');
        setMeta('property', 'og:locale', 'es_CO');
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', description);
        setMeta('property', 'og:url', url);
        setMeta('property', 'og:image', imagen);
        setMeta('name', 'twitter:card', imagen ? 'summary_large_image' : 'summary');
        setMeta('name', 'twitter:title', title);
        setMeta('name', 'twitter:description', description);
        setMeta('name', 'twitter:image', imagen);
    }, [title, description, imagen, bloquear]);
};
