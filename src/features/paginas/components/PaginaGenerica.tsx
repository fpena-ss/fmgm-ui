import { usePaginaPorSlugQuery } from "@api/queries/paginas.query";
import type { Pagina } from "@interfaces/paginas";
import { Loading } from "@shared/components/Loading";
import { ErrorMessage } from "@shared/components/ErrorMessage";
import { DynamicZone } from "@shared/components/sections/DynamicZone";
import { useSeo } from "@shared/seo/useSeo";

interface Props {
    slug: string;
}

export const PaginaGenerica = ({ slug }: Props) => {
    const { data, isLoading, error } = usePaginaPorSlugQuery(slug);
    const paginaSeo: Pagina | undefined = data?.data?.[0];
    useSeo(
        paginaSeo
            ? { titulo: paginaSeo.titulo, seo: paginaSeo.seo }
            : { titulo: isLoading ? undefined : 'Página no encontrada', noIndex: !isLoading },
    );

    if (isLoading) return <Loading />;
    if (error) return <ErrorMessage message={(error as Error).message} />;

    const pagina: Pagina | undefined = data?.data?.[0];

    if (!pagina) {
        return (
            <div className="w-full min-h-[60vh] flex flex-col items-center justify-center px-6">
                <h1 className="text-6xl font-bold text-fmgm-blue mb-4">404</h1>
                <p className="text-xl text-fmgm-green/70">
                    La página que buscas no existe o no está disponible.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="bg-fmgm-blue py-16 px-6 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-fmgm-lime">
                    {pagina.titulo}
                </h1>
            </div>

            {pagina.Body && pagina.Body.length > 0 ? (
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <DynamicZone components={pagina.Body} />
                </div>
            ) : (
                <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                    <p className="text-fmgm-green/60 text-lg">
                        Contenido en construcción.
                    </p>
                </div>
            )}
        </div>
    );
};
