import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { fetchJson } from '@api/helpers/fetchJson';

export const getHeaderMenu = async () => {
    const query = qs.stringify({
        populate: {
            logo: {
                fields: ['url', 'alternativeText'],
            },
            links: {
                populate: {
                    icon: {
                        fields: ['url'],
                    },
                    subItems: {
                        fields: ['title', 'url', 'openInNewTab'],
                    },
                },
            },
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/header-menu', query));
}
