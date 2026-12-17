import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import type { Proyecto } from "@interfaces/lineas";

interface Props {
    proyecto: Proyecto;
}

export const ProyectoCard = ({ proyecto }: Props) => {
    const imagenPrincipal = proyecto.imagenes?.[0];

    return (
        <article className="bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            {imagenPrincipal ? (
                <div className="aspect-video overflow-hidden">
                    <img
                        src={`${import.meta.env.VITE_API_URL}${imagenPrincipal.url}`}
                        alt={imagenPrincipal.alt ?? proyecto.nombre}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                    />
                </div>
            ) : (
                <div className="aspect-video bg-fmgm-green/10 flex items-center justify-center">
                    <span className="text-fmgm-green/40 text-4xl">📋</span>
                </div>
            )}

            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold text-fmgm-blue mb-3">{proyecto.nombre}</h3>
                <div className="prose prose-sm max-w-none text-fmgm-blue/70 flex-1 line-clamp-4">
                    <BlocksRenderer content={proyecto.descripcion as unknown as BlocksContent} />
                </div>

                {proyecto.imagenes && proyecto.imagenes.length > 1 && (
                    <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                        {proyecto.imagenes.slice(1).map((img) => (
                            <img
                                key={img.id}
                                src={`${import.meta.env.VITE_API_URL}${img.url}`}
                                alt={img.alt ?? proyecto.nombre}
                                className="h-16 w-24 object-cover rounded-lg border border-fmgm-green/30 shrink-0"
                                loading="lazy"
                            />
                        ))}
                    </div>
                )}
            </div>
        </article>
    );
};
