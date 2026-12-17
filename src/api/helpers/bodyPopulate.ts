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
                estilo: '*',
            },
        },
        'sections.silder-section': {
            populate: {
                items: {
                    populate: {
                        media: { fields: ['url', 'alternativeText', 'mime', 'ext'] },
                    },
                },
                estilo: '*',
            },
        },
        'sections.media-slider': {
            populate: {
                media: { fields: ['url', 'alternativeText', 'mime', 'ext'] },
                estilo: '*',
            },
        },
        'sections.text-slider-section': {
            populate: {
                items: '*',
                estilo: '*',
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
                estilo: '*',
            },
        },
        'sections.formulario-embebido': {
            populate: '*',
        },
        'sections.mapa': {
            populate: '*',
        },
        'sections.banner': {
            populate: {
                imagen: { fields: ['url', 'alternativeText', 'mime', 'ext'] },
                estilo: '*',
            },
        },
        'sections.cifras': {
            populate: {
                items: {
                    populate: {
                        icono: { fields: ['url', 'alternativeText'] },
                    },
                },
                estilo: '*',
            },
        },
        'sections.contenido-indexado': {
            populate: {
                secciones: {
                    populate: {
                        imagenes: { fields: ['url', 'name', 'alternativeText'] },
                        videosEmbedded: '*',
                    },
                },
                estilo: '*',
            },
        },
    },
};
