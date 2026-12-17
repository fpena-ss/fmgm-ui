import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { bodyPopulate } from '@api/helpers/bodyPopulate';
import { fetchJson } from '@api/helpers/fetchJson';
import { seoPopulate } from '@api/services/seo.service';

export const getLineas = async () => {
    const query = qs.stringify({
        sort: ['orden:asc', 'nombre:asc'],
        populate: {
            imagen: { fields: ['url', 'alternativeText'] },
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/lineas', query));
};

export const getProyectosPorLinea = async (slug: string) => {
    const query = qs.stringify({
        filters: {
            linea: { slug: { $eq: slug } },
        },
        sort: ['orden:asc', 'nombre:asc'],
        populate: {
            imagenes: { fields: ['url', 'alternativeText'] },
            linea: { fields: ['nombre', 'slug'] },
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/proyectos', query));
};

export const getLineaPorSlug = async (slug: string) => {
    const query = qs.stringify({
        filters: { slug: { $eq: slug } },
        populate: {
            imagen: { fields: ['url', 'alternativeText'] },
            seo: seoPopulate,
            Body: bodyPopulate,
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/lineas', query));
};
