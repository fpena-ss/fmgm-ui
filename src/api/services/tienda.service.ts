import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { bodyPopulate } from '@api/helpers/bodyPopulate';
import { fetchJson } from '@api/helpers/fetchJson';
import { seoPopulate } from '@api/services/seo.service';

export const getTiendaConfig = async () => {
    const query = qs.stringify({
        populate: {
            seo: seoPopulate,
            Body: bodyPopulate,
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/tienda', query));
};

export const getProductos = async () => {
    const query = qs.stringify({
        filters: {
            disponible: { $ne: false },
        },
        sort: ['destacado:desc', 'nombre:asc'],
        populate: {
            imagenes: { fields: ['url', 'alternativeText', 'mime', 'ext'] },
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/productos', query));
};
