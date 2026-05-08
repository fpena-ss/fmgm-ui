/**
 * Populate estándar para el campo Body (Dynamic Zone) compartido por todas las páginas.
 * Incluye todos los tipos de componentes permitidos con sus relaciones anidadas.
 */
export const bodyPopulate = {
    on: {
        'sections.section': {
            populate: {
                images: { fields: ['url', 'alternativeText', 'mime', 'ext'] },
                links: '*',
            },
        },
        'sections.silder-section': {
            populate: {
                items: {
                    populate: {
                        media: { fields: ['url', 'alternativeText', 'mime', 'ext'] },
                    },
                },
            },
        },
        'sections.media-slider': {
            populate: {
                media: { fields: ['url', 'alternativeText', 'mime', 'ext'] },
            },
        },
        'sections.text-slider-section': {
            populate: {
                items: '*',
            },
        },
        'sections.lista-productos': {
            populate: '*',
        },
        'sections.galeria-documentos': {
            populate: {
                documentos: {
                    populate: {
                        archivo: { fields: ['url', 'name', 'ext'] },
                    },
                },
            },
        },
        'sections.formulario-embebido': {
            populate: '*',
        },
        'sections.mapa': {
            populate: '*',
        },
    },
};
