import { useAboutUsQuery } from "@api/queries/about-us.query";
import type { AboutUs as AboutUsType } from "@interfaces/about-us";
import { Loading } from "@shared/components/Loading";
import { ErrorMessage } from "@shared/components/ErrorMessage";
import { DynamicZone } from "@shared/components/sections/DynamicZone";
import { ContenidoIndexado } from "@shared/components/sections/ContenidoIndexado";
import { useSeo } from "@shared/seo/useSeo";
import { blocksToText } from "@shared/seo/seo";

export const AboutUs = () => {
    const { data, isLoading, error } = useAboutUsQuery();
    const aboutUs: AboutUsType['data'] = data?.data;
    useSeo({
        titulo: aboutUs?.titulo,
        descripcion: blocksToText(aboutUs?.secciones?.[0]?.cuerpo),
        seo: aboutUs?.seo,
    });

    if (isLoading) return <Loading />;
    if (error) return <ErrorMessage message={error.message} />;
    if (!aboutUs) return null;

    const secciones = aboutUs.secciones ?? [];

    return (
        <div className="w-full">
            <div className="bg-fmgm-blue py-16 px-6 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-fmgm-lime">
                    {aboutUs.titulo}
                </h1>
            </div>

            {secciones.length > 0 ? (
                <ContenidoIndexado secciones={secciones} />
            ) : (
                <p className="text-center text-fmgm-green/60 py-20">Contenido en construcción.</p>
            )}

            {aboutUs.Body && aboutUs.Body.length > 0 && (
                <div className="max-w-7xl mx-auto px-6 pb-12">
                    <DynamicZone components={aboutUs.Body} />
                </div>
            )}
        </div>
    );
};
