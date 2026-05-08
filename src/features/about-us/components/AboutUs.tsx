import { useEffect, useRef, useState } from "react";
import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import { useAboutUsQuery } from "@api/queries/about-us.query";
import type { AboutUs as AboutUsType, IndexedSection, VideoEmbed } from "@interfaces/about-us";
import { Loading } from "@shared/components/Loading";
import { ErrorMessage } from "@shared/components/ErrorMessage";
import { DynamicZone } from "@shared/components/sections/DynamicZone";

const getYoutubeEmbedUrl = (url: string): string => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/);
    if (match) return `https://www.youtube.com/embed/${match[1]}`;
    return url;
};

const getVimeoEmbedUrl = (url: string): string => {
    const match = url.match(/vimeo\.com\/(\d+)/);
    if (match) return `https://player.vimeo.com/video/${match[1]}`;
    return url;
};

const VideoEmbedCard = ({ video }: { video: VideoEmbed }) => {
    let embedSrc = video.embedUrl;
    if (video.plataforma === 'youtube') embedSrc = getYoutubeEmbedUrl(video.embedUrl);
    else if (video.plataforma === 'vimeo') embedSrc = getVimeoEmbedUrl(video.embedUrl);

    return (
        <div className="rounded-xl overflow-hidden border border-fmgm-green/30 shadow-md">
            {video.titulo && (
                <p className="text-sm font-medium text-fmgm-green px-4 py-2 bg-fmgm-blue/10">
                    {video.titulo}
                </p>
            )}
            <div className="relative aspect-video">
                <iframe
                    src={embedSrc}
                    title={video.titulo ?? "Video"}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                />
            </div>
        </div>
    );
};

const SectionContent = ({ section }: { section: IndexedSection }) => (
    <section
        id={section.anchorId}
        className="scroll-mt-24 py-12 border-b border-fmgm-green/20 last:border-0"
    >
        <h2 className="text-3xl md:text-4xl font-bold text-fmgm-blue mb-6">
            {section.titulo}
        </h2>

        {section.cuerpo && (
            <div className="prose prose-lg max-w-none text-fmgm-blue/80 mb-8">
                <BlocksRenderer content={section.cuerpo as unknown as BlocksContent} />
            </div>
        )}

        {section.imagenes && section.imagenes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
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

export const AboutUs = () => {
    const { data, isLoading, error } = useAboutUsQuery();
    const aboutUs: AboutUsType['data'] = data?.data;
    const [activeSection, setActiveSection] = useState<string>('');
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        if (!aboutUs?.secciones?.length) return;

        observerRef.current = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((e) => e.isIntersecting);
                if (visible) setActiveSection(visible.target.id);
            },
            { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
        );

        const sections = document.querySelectorAll('section[id]');
        sections.forEach((s) => observerRef.current?.observe(s));

        return () => observerRef.current?.disconnect();
    }, [aboutUs]);

    const scrollTo = (anchorId: string) => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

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

            <div className="max-w-7xl mx-auto px-6 py-12">
                {secciones.length > 0 ? (
                    <div className="flex gap-12">
                        <aside className="hidden lg:block w-64 shrink-0">
                            <nav className="sticky top-28 space-y-1">
                                <p className="text-xs font-semibold text-fmgm-green/60 uppercase tracking-widest mb-4">
                                    Contenido
                                </p>
                                {secciones.map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => scrollTo(s.anchorId)}
                                        className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all ${
                                            activeSection === s.anchorId
                                                ? 'bg-fmgm-lime/20 text-fmgm-blue font-semibold border-l-4 border-fmgm-lime'
                                                : 'text-fmgm-green hover:text-fmgm-blue hover:bg-fmgm-green/10'
                                        }`}
                                    >
                                        {s.titulo}
                                    </button>
                                ))}
                            </nav>
                        </aside>

                        <div className="flex-1 min-w-0">
                            {secciones.length > 1 && (
                                <nav className="lg:hidden flex flex-wrap gap-2 mb-8">
                                    {secciones.map((s) => (
                                        <button
                                            key={s.id}
                                            onClick={() => scrollTo(s.anchorId)}
                                            className={`px-4 py-2 rounded-full text-sm border transition-all ${
                                                activeSection === s.anchorId
                                                    ? 'bg-fmgm-lime text-fmgm-blue font-semibold border-fmgm-lime'
                                                    : 'border-fmgm-green text-fmgm-green hover:border-fmgm-lime hover:text-fmgm-blue'
                                            }`}
                                        >
                                            {s.titulo}
                                        </button>
                                    ))}
                                </nav>
                            )}

                            {secciones.map((s) => (
                                <SectionContent key={s.id} section={s} />
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-center text-fmgm-green/60 py-20">
                        Contenido en construcción.
                    </p>
                )}

                {aboutUs.Body && aboutUs.Body.length > 0 && (
                    <div className="mt-12">
                        <DynamicZone components={aboutUs.Body} />
                    </div>
                )}
            </div>
        </div>
    );
};
