import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { bodyPopulate } from '@api/helpers/bodyPopulate';
import { fetchJson } from '@api/helpers/fetchJson';

export const getContactUs = async () => {
    const query = qs.stringify({
        populate: {
            image: {
                fields: ['url'],
            },
            contactInfo: {
                populate: {
                    image: {
                        fields: ['url'],
                    },
                },
            },
            Body: bodyPopulate,
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/contact-us', query));
}
