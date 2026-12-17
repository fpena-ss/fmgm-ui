import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { bodyPopulate } from '@api/helpers/bodyPopulate';
import { fetchJson } from '@api/helpers/fetchJson';
import { seoPopulate } from '@api/services/seo.service';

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
            seo: seoPopulate,
            Body: bodyPopulate,
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/contact-us', query));
}
