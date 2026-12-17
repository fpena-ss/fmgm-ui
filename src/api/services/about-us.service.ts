import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { bodyPopulate } from '@api/helpers/bodyPopulate';
import { fetchJson } from '@api/helpers/fetchJson';
import { seoPopulate } from '@api/services/seo.service';

export const getAboutUs = async () => {
    const query = qs.stringify({
        populate: {
            // `secciones` es una Dynamic Zone: el populate debe ir por componente (`on`).
            secciones: {
                on: {
                    'about.indexed-section': {
                        populate: {
                            imagenes: {
                                fields: ['url', 'name', 'alternativeText'],
                            },
                            videosEmbedded: '*',
                        },
                    },
                },
            },
            seo: seoPopulate,
            Body: bodyPopulate,
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/about-us', query));
}
