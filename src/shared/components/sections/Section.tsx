import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer';
import type { Section as SectionType } from "@interfaces/home";
import { MediaRenderer } from "@shared/components/MediaRenderer";
import { SmartLink } from "@shared/components/SmartLink";

const IMAGEN_CLASES: Record<string, string> = {
    normal: "max-w-sm rounded-lg border-2 border-fmgm-green",
    mediana: "w-full max-w-2xl rounded-lg border-2 border-fmgm-green",
    ancho: "w-full rounded-lg border-2 border-fmgm-green",
    pantalla: "w-full rounded-lg border-2 border-fmgm-green",
};

export const Section = ({ section }: { section: SectionType }) => {
    const hasImages = section.images?.length > 0;
    const isHorizontal = section.imagesPosition === 'Left' || section.imagesPosition === 'Right';
    const isImageFirst = section.imagesPosition === 'Left' || section.imagesPosition === 'Up';
    const showHorizontalLayout = isHorizontal && hasImages;
    // "pantalla" solo tiene sentido con la imagen arriba o abajo; al costado se comporta como "ancho".
    const ancho = section.anchoImagen && section.anchoImagen !== "normal" ? section.anchoImagen : "normal";
    const pantalla = ancho === "pantalla" && !showHorizontalLayout;
    const imgClass = IMAGEN_CLASES[pantalla ? "ancho" : ancho];
    const imgWrapper = pantalla
        ? "w-screen ml-[calc(50%-50vw)] [&_img]:rounded-none [&_img]:border-0"
        : `flex flex-wrap gap-4 justify-center ${ancho !== "normal" ? "w-full" : ""}`;

    return (
        <div
            id={section.anchorId || undefined}
            className={`py-12 scroll-mt-20 ${showHorizontalLayout ? 'flex flex-col md:flex-row gap-8 items-center' : ''}`}
        >
            {isImageFirst && hasImages && (
                <div className={`${showHorizontalLayout ? 'md:w-1/2' : 'mb-8'} ${imgWrapper}`}>
                    {section.images.map((img) => (
                        <MediaRenderer
                            key={img.id}
                            media={img}
                            className={imgClass}
                        />
                    ))}
                </div>
            )}
            <div className={showHorizontalLayout ? 'md:w-1/2' : 'w-full'}>
                {section.title && (
                    <h2 className="text-3xl font-bold text-fmgm-blue mb-4 text-center md:text-left">{section.title}</h2>
                )}
                {section.text && (
                    <div className="prose prose-lg max-w-none">
                        <BlocksRenderer content={section.text as unknown as BlocksContent} />
                    </div>
                )}
                {section.links && (
                    <div className="mt-6 text-center md:text-left">
                        <SmartLink
                            to={section.links.url}
                            className={`inline-block px-6 py-3 rounded-lg font-medium transition-colors ${
                                section.links.type === 'Button' 
                                    ? 'bg-fmgm-green text-fmgm-lime hover:bg-fmgm-blue' 
                                    : 'text-fmgm-green hover:text-fmgm-blue underline'
                            }`}
                        >
                            {section.links.text}
                        </SmartLink>
                    </div>
                )}
            </div>
            {!isImageFirst && hasImages && (
                <div className={`${showHorizontalLayout ? 'md:w-1/2' : 'mt-8'} ${imgWrapper}`}>
                    {section.images.map((img) => (
                        <MediaRenderer
                            key={img.id}
                            media={img}
                            className={imgClass}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
