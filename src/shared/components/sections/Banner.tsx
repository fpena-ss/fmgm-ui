import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import type { Banner as BannerType } from "@interfaces/home";
import { MediaRenderer } from "@shared/components/MediaRenderer";

const ALTURAS: Record<string, string> = {
    baja: "16rem",
    media: "26rem",
    alta: "38rem",
};

const OSCURECER: Record<string, number> = {
    suave: 0.25,
    medio: 0.45,
    fuerte: 0.65,
};

/**
 * Imagen que ocupa todo el ancho de la ventana (aunque el contenedor de la
 * página sea más angosto). Con título o texto, estos se muestran sobre la imagen.
 */
export const Banner = ({ banner }: { banner: BannerType }) => {
    if (!banner.imagen?.url) return null;

    const altura = banner.altura && banner.altura !== "auto" ? ALTURAS[banner.altura] : undefined;
    const overlay = banner.oscurecer ? OSCURECER[banner.oscurecer] : undefined;
    const hasContent = !!banner.titulo || (Array.isArray(banner.texto) && banner.texto.length > 0);

    return (
        <div
            id={banner.anchorId || undefined}
            className="relative w-screen ml-[calc(50%-50vw)] overflow-hidden scroll-mt-20"
            style={altura ? { height: altura } : undefined}
        >
            <MediaRenderer
                media={banner.imagen}
                className={altura ? "absolute inset-0 w-full h-full object-cover" : "block w-full h-auto"}
            />
            {overlay !== undefined && (
                <div className="absolute inset-0" style={{ backgroundColor: `rgba(0,0,0,${overlay})` }} />
            )}
            {hasContent && (
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full max-w-7xl mx-auto px-6 text-center text-white">
                        {banner.titulo && (
                            <h2 className="text-3xl md:text-5xl font-bold drop-shadow">{banner.titulo}</h2>
                        )}
                        {Array.isArray(banner.texto) && banner.texto.length > 0 && (
                            <div className="prose prose-lg prose-invert max-w-none mt-4 drop-shadow">
                                <BlocksRenderer content={banner.texto as unknown as BlocksContent} />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
