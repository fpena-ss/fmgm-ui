import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { bodyPopulate } from '@api/helpers/bodyPopulate';
import { fetchJson } from '@api/helpers/fetchJson';
import { seoPopulate } from '@api/services/seo.service';

export const getHome = async () => {
    const query = qs.stringify({
        populate: {
            seo: seoPopulate,
            Body: bodyPopulate,
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/inicio', query));
}
