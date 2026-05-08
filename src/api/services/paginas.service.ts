import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { bodyPopulate } from '@api/helpers/bodyPopulate';
import { fetchJson } from '@api/helpers/fetchJson';

export const getPaginaPorSlug = async (slug: string) => {
    const query = qs.stringify({
        filters: { slug: { $eq: slug } },
        populate: { Body: bodyPopulate },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/paginas', query));
};
