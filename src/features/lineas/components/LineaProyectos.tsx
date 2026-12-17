import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import { useProyectosPorLineaQuery, useLineaPorSlugQuery } from "@api/queries/lineas.query";
import type { Proyecto } from "@interfaces/lineas";
import { Loading } from "@shared/components/Loading";
import { ErrorMessage } from "@shared/components/ErrorMessage";
import { ProyectoCard } from "./ProyectoCard";
import { DynamicZone } from "@shared/components/sections/DynamicZone";
import { useSeo } from "@shared/seo/useSeo";
import { blocksToText } from "@shared/seo/seo";

interface Props {
    slug: string;
}

export const LineaProyectos = ({ slug }: Props) => {
    const { data: lineaData, isLoading: lineaLoading } = useLineaPorSlugQuery(slug);
    const { data: proyectosData, isLoading: proyectosLoading, error } = useProyectosPorLineaQuery(slug);

    const isLoading = lineaLoading || proyectosLoading;
    const linea = lineaData?.data?.[0];
    const proyectos: Proyecto[] = proyectosData?.data ?? [];
    useSeo({
        titulo: linea?.nombre,
        descripcion: blocksToText(linea?.descripcion),
        seo: linea?.seo,
        imagen: linea?.imagen?.url,
    });

    if (isLoading) return <Loading />;
    if (error) return <ErrorMessage message={(error as Error).message} />;

    return (
        <div className="w-full">
            <div className="bg-fmgm-blue py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-fmgm-green hover:text-fmgm-lime transition-colors mb-6 text-sm"
                    >
                        <ArrowLeftIcon className="w-4 h-4" />
                        Volver al inicio
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold text-fmgm-lime">
                        {linea?.nombre ?? slug}
                    </h1>
                    {linea?.imagen && (
                        <img
                            src={`${import.meta.env.VITE_API_URL}${linea.imagen.url}`}
                            alt={linea.nombre}
                            className="mt-6 rounded-2xl object-cover w-full max-h-64 border border-fmgm-green/30"
                            loading="lazy"
                        />
                    )}
                </div>
            </div>

            {linea?.descripcion && (
                <div className="max-w-7xl mx-auto px-6 py-8 border-b border-fmgm-green/10">
                    <div className="prose prose-lg max-w-3xl">
                        <BlocksRenderer content={linea.descripcion as unknown as BlocksContent} />
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-6 py-12">
                {proyectos.length > 0 ? (
                    <>
                        <p className="text-fmgm-green/70 text-sm mb-8">
                            {proyectos.length} proyecto{proyectos.length !== 1 ? 's' : ''} en esta línea
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {proyectos.map((proyecto) => (
                                <ProyectoCard key={proyecto.id} proyecto={proyecto} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-fmgm-green/60 text-lg">
                            No hay proyectos publicados en esta línea todavía.
                        </p>
                    </div>
                )}

                {linea?.Body && linea.Body.length > 0 && (
                    <div className="mt-12">
                        <DynamicZone components={linea.Body} />
                    </div>
                )}
            </div>
        </div>
    );
};
