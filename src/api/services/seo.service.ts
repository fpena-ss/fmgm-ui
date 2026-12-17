import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { fetchJson } from '@api/helpers/fetchJson';

export const seoPopulate = {
    populate: { imagenCompartir: { fields: ['url', 'alternativeText'] } },
};

/** SEO del Inicio: da la imagen y descripción por defecto de todas las páginas. */
export const getSeoPorDefecto = async () => {
    const query = qs.stringify({ populate: { seo: seoPopulate } }, { encodeValuesOnly: true });
    return fetchJson(buildApiUrl('/api/inicio', query));
};
