import { usePaginaPorSlugQuery } from "@api/queries/paginas.query";
import type { Pagina } from "@interfaces/paginas";
import { Loading } from "@shared/components/Loading";
import { ErrorMessage } from "@shared/components/ErrorMessage";
import { DynamicZone } from "@shared/components/sections/DynamicZone";

interface Props {
    slug: string;
}

export const PaginaGenerica = ({ slug }: Props) => {
    const { data, isLoading, error } = usePaginaPorSlugQuery(slug);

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
            <div className="px-3 md:px-6">
                <div className="relative overflow-hidden bg-fmgm-blue rounded-[3rem] px-8 md:px-16 py-14 md:py-20">
                    <span aria-hidden="true" className="absolute right-12 bottom-0 w-56 h-28 rounded-t-full bg-fmgm-lime" />
                    <span aria-hidden="true" className="absolute right-40 bottom-0 w-36 h-16 rounded-t-full bg-fmgm-green" />
                    <h1 className="relative text-4xl md:text-7xl font-semibold tracking-tight text-white max-w-3xl">
                        {pagina.titulo}
                    </h1>
                </div>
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
