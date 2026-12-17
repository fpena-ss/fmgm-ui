import { useEffect, useRef, useState } from "react";
import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import type { IndexedSection, VideoEmbed } from "@interfaces/about-us";
import { toEmbedUrl } from "@shared/utils/embed";

export type PosicionIndice = 'izquierda' | 'derecha' | 'arriba' | 'oculto';
export type ColumnasImagenes = 'una' | 'dos' | 'tres';

export interface ContenidoIndexadoProps {
    secciones: IndexedSection[];
    /** Título opcional sobre todo el bloque. */
    titulo?: string | null;
    /** Rótulo del índice de navegación. Por defecto "Contenido". */
    tituloIndice?: string | null;
    posicionIndice?: PosicionIndice | null;
    columnasImagenes?: ColumnasImagenes | null;
    /** Línea divisoria entre secciones. Por defecto sí. */
    separarSecciones?: boolean | null;
    anchorId?: string | null;
}

const COLUMNAS: Record<ColumnasImagenes, string> = {
    una: 'grid-cols-1',
    dos: 'grid-cols-1 sm:grid-cols-2',
    tres: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
};

const VideoEmbedCard = ({ video }: { video: VideoEmbed }) => (
    <div className="rounded-xl overflow-hidden border border-fmgm-green/30 shadow-md">
        {video.titulo && (
            <p className="text-sm font-medium text-fmgm-green px-4 py-2 bg-fmgm-blue/10">{video.titulo}</p>
        )}
        <div className="relative aspect-video">
            <iframe
                src={toEmbedUrl(video.embedUrl)}
                title={video.titulo ?? "Video"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 w-full h-full"
            />
        </div>
    </div>
);

const SectionContent = ({ section, columnas, separar }: { section: IndexedSection; columnas: ColumnasImagenes; separar: boolean }) => (
    <section
        id={section.anchorId}
        className={`scroll-mt-36 py-12 ${separar ? 'border-b border-fmgm-green/20 last:border-0' : ''}`}
    >
        <h2 className="text-3xl md:text-4xl font-bold text-fmgm-blue mb-6">{section.titulo}</h2>

        {section.cuerpo && (
            <div className="prose prose-lg max-w-none text-fmgm-blue/80 mb-8">
                <BlocksRenderer content={section.cuerpo as unknown as BlocksContent} />
            </div>
        )}

        {section.imagenes && section.imagenes.length > 0 && (
            <div className={`grid ${COLUMNAS[columnas]} gap-4 mb-8`}>
                {section.imagenes.map((img) => (
                    <img
                        key={img.id}
                        src={`${import.meta.env.VITE_API_URL}${img.url}`}
                        alt={img.alt ?? section.titulo}
                        loading="lazy"
                        className="rounded-xl object-cover w-full aspect-video border border-fmgm-green/30 shadow-sm"
                    />
                ))}
            </div>
        )}

        {section.videosEmbedded && section.videosEmbedded.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.videosEmbedded.map((video) => (
                    <VideoEmbedCard key={video.id} video={video} />
                ))}
            </div>
        )}
    </section>
);

/**
 * Bloque reutilizable: secciones largas con un índice que resalta la sección visible.
 * Se usa en Quiénes somos y como bloque `sections.contenido-indexado` en cualquier página.
 */
export const ContenidoIndexado = ({
    secciones,
    titulo,
    tituloIndice,
    posicionIndice,
    columnasImagenes,
    separarSecciones,
    anchorId,
}: ContenidoIndexadoProps) => {
    const posicion: PosicionIndice = posicionIndice ?? 'izquierda';
    const columnas: ColumnasImagenes = columnasImagenes ?? 'tres';
    const separar = separarSecciones ?? true;
    const rotulo = tituloIndice?.trim() || 'Contenido';

    const containerRef = useRef<HTMLDivElement>(null);
    const [activa, setActiva] = useState('');

    useEffect(() => {
        const root = containerRef.current;
        if (!root || !secciones?.length) return;
        // El observador se limita a este bloque: puede haber varios en la misma página.
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((e) => e.isIntersecting);
                if (visible) setActiva(visible.target.id);
            },
            { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
        );
        root.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, [secciones]);

    const irA = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (!secciones?.length) return null;

    const hayIndice = posicion !== 'oculto' && secciones.length > 0;
    const lateral = posicion === 'izquierda' || posicion === 'derecha';

    const chips = (clase: string) => (
        <nav className={clase} aria-label={rotulo}>
            {secciones.map((s) => (
                <button
                    key={s.id}
                    onClick={() => irA(s.anchorId)}
                    className={`px-4 py-2 rounded-full text-sm border transition-all ${
                        activa === s.anchorId
                            ? 'bg-fmgm-lime text-fmgm-blue font-semibold border-fmgm-lime'
                            : 'border-fmgm-green text-fmgm-green hover:border-fmgm-lime hover:text-fmgm-blue'
                    }`}
                >
                    {s.titulo}
                </button>
            ))}
        </nav>
    );

    return (
        <div id={anchorId ?? undefined} ref={containerRef} className="max-w-7xl mx-auto px-6 py-12 scroll-mt-36">
            {titulo && <h2 className="text-3xl md:text-5xl font-bold text-fmgm-blue mb-8">{titulo}</h2>}

            <div className={`flex gap-12 ${posicion === 'derecha' ? 'flex-row-reverse' : ''}`}>
                {hayIndice && lateral && (
                    <aside className="hidden lg:block w-64 shrink-0">
                        <nav className="sticky top-40 space-y-1" aria-label={rotulo}>
                            <p className="text-xs font-semibold text-fmgm-green/60 uppercase tracking-widest mb-4">{rotulo}</p>
                            {secciones.map((s) => (
                                <button
                                    key={s.id}
                                    onClick={() => irA(s.anchorId)}
                                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all ${
                                        activa === s.anchorId
                                            ? 'bg-fmgm-lime/20 text-fmgm-blue font-semibold border-l-4 border-fmgm-lime'
                                            : 'text-fmgm-green hover:text-fmgm-blue hover:bg-fmgm-green/10'
                                    }`}
                                >
                                    {s.titulo}
                                </button>
                            ))}
                        </nav>
                    </aside>
                )}

                <div className="flex-1 min-w-0">
                    {hayIndice && posicion === 'arriba' && chips('flex flex-wrap gap-2 mb-8')}
                    {hayIndice && lateral && secciones.length > 1 && chips('lg:hidden flex flex-wrap gap-2 mb-8')}

                    {secciones.map((s) => (
                        <SectionContent key={s.id} section={s} columnas={columnas} separar={separar} />
                    ))}
                </div>
            </div>
        </div>
    );
};
