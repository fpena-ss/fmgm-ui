import qs from 'qs';
import { buildApiUrl } from '@api/helpers/preview';
import { fetchJson } from '@api/helpers/fetchJson';

export const getFooter = async () => {
    const query = qs.stringify({
        populate: {
            info: {
                populate: {
                    legalInfo: {
                        populate: {
                            links: '*',
                        },
                    },
                    contactInfo: {
                        populate: {
                            image: {
                                fields: ['url'],
                            },
                        },
                    },
                    icon: {
                        fields: ['url'],
                    },
                    imagen: {
                        fields: ['url', 'alternativeText'],
                    },
                    networks: {
                        populate: {
                            icon: {
                                fields: ['url'],
                            },
                        },
                    },
                    politicaDatos: {
                        fields: ['url', 'name'],
                    },
                    autorizacionDatos: {
                        fields: ['url', 'name'],
                    },
                },
            },
        },
    }, { encodeValuesOnly: true });

    return fetchJson(buildApiUrl('/api/footer', query));
}
