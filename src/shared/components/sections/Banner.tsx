import { useState, useRef } from "react";
import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import { PauseIcon, PlayIcon } from "@heroicons/react/24/solid";
import type { Banner as BannerType } from "@interfaces/home";
import { MediaRenderer } from "@shared/components/MediaRenderer";
import { SmartLink } from "@shared/components/SmartLink";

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

const TAMANO_TITULO: Record<string, string> = {
    normal: "text-3xl md:text-5xl",
    grande: "text-4xl md:text-6xl",
    muy_grande: "text-5xl md:text-7xl",
};

const ALINEACION_TEXTO: Record<string, string> = {
    izquierda: "text-left",
    centro: "text-center",
    derecha: "text-right",
};

const VERTICAL: Record<string, string> = {
    arriba: "items-start pt-12",
    centro: "items-center",
    abajo: "items-end pb-12",
};

/** Minúsculas y sin tildes, un carácter por carácter original (conserva los índices del título). */
const normalizar = (texto: string) =>
    Array.from(texto, (c) => c.normalize("NFD")[0].toLowerCase()).join("");

/**
 * Título con palabras destacadas por COINCIDENCIA, no por texto exacto: ignora
 * mayúsculas y tildes, acepta varias palabras separadas por coma y resalta todas
 * las apariciones y resalta la palabra completa ("energ" resalta "energía").
 */
const Titulo = ({ titulo, destacada, color }: { titulo: string; destacada?: string | null; color?: string | null }) => {
    const terminos = (destacada ?? "")
        .split(",")
        .map((t) => normalizar(t.trim()))
        .filter(Boolean);
    if (terminos.length === 0) return <>{titulo}</>;

    const base = normalizar(titulo);
    const marcado = new Array<boolean>(titulo.length).fill(false);
    for (const termino of terminos) {
        for (let i = base.indexOf(termino); i >= 0; i = base.indexOf(termino, i + termino.length)) {
            for (let j = i; j < i + termino.length; j++) marcado[j] = true;
        }
    }
    if (!marcado.includes(true)) return <>{titulo}</>;

    // Extiende cada coincidencia a la palabra completa ("territorio" resalta "territorios").
    const esLetra = (c: string) => /[\p{L}\p{N}]/u.test(c);
    const letras = Array.from(titulo);
    const completo = [...marcado];
    marcado.forEach((m, i) => {
        if (!m) return;
        for (let j = i; j >= 0 && esLetra(letras[j]); j--) completo[j] = true;
        for (let j = i; j < letras.length && esLetra(letras[j]); j++) completo[j] = true;
    });
    for (let i = 0; i < marcado.length; i++) marcado[i] = completo[i];

    // Une los caracteres consecutivos con el mismo estado en segmentos.
    const chars = Array.from(titulo);
    const segmentos: { texto: string; resaltado: boolean }[] = [];
    chars.forEach((c, i) => {
        const ultimo = segmentos[segmentos.length - 1];
        if (ultimo && ultimo.resaltado === marcado[i]) ultimo.texto += c;
        else segmentos.push({ texto: c, resaltado: marcado[i] });
    });
    return (
        <>
            {segmentos.map((seg, i) =>
                seg.resaltado ? (
                    <span key={i} style={{ color: color || "var(--color-fmgm-lime, #E1E049)" }}>
                        {seg.texto}
                    </span>
                ) : (
                    <span key={i}>{seg.texto}</span>
                ),
            )}
        </>
    );
};

/**
 * Portada / banner a todo el ancho de la ventana (aunque la página tenga
 * márgenes). Imagen o video de fondo; encima, título (con palabra destacada),
 * texto y botón. Con `superponerMenu` el menú se vuelve transparente sobre él.
 */
export const Banner = ({ banner }: { banner: BannerType }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(true);

    if (!banner.imagen?.url) return null;

    const apiUrl = import.meta.env.VITE_API_URL;
    const hasVideo = !!banner.video?.url;
    const altura = banner.altura && banner.altura !== "auto" ? ALTURAS[banner.altura] : hasVideo ? ALTURAS.alta : undefined;
    const overlay = banner.oscurecer ? OSCURECER[banner.oscurecer] : undefined;
    const hasText = Array.isArray(banner.texto) && banner.texto.length > 0;
    const hasButton = !!banner.botonTexto && !!banner.botonUrl;
    const hasContent = !!banner.titulo || hasText || hasButton;
    const alineacion = banner.alineacion ?? "centro";

    const toggleVideo = () => {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) void video.play();
        else video.pause();
        setPlaying(!video.paused);
    };

    return (
        <div
            id={banner.anchorId || undefined}
            data-hero-menu={banner.superponerMenu ? "" : undefined}
            className="relative w-screen ml-[calc(50%-50vw)] overflow-hidden scroll-mt-20"
            style={{
                ...(altura ? { height: altura } : {}),
                // El menú es sticky y ocupa espacio: se compensa su alto para que el banner quede debajo de él.
                ...(banner.superponerMenu ? { marginTop: "calc(var(--header-h, 0px) * -1)" } : {}),
            }}
        >
            {hasVideo ? (
                <video
                    ref={videoRef}
                    src={`${apiUrl}${banner.video!.url}`}
                    poster={`${apiUrl}${banner.imagen.url}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                />
            ) : (
                <MediaRenderer
                    media={banner.imagen}
                    className={altura ? "absolute inset-0 w-full h-full object-cover" : "block w-full h-auto"}
                />
            )}
            {overlay !== undefined && (
                <div className="absolute inset-0" style={{ backgroundColor: `rgba(0,0,0,${overlay})` }} />
            )}
            {hasContent && (
                <div className={`absolute inset-0 flex ${VERTICAL[banner.posicionVertical ?? "centro"]}`}>
                    <div className={`w-full max-w-7xl mx-auto px-6 text-white ${ALINEACION_TEXTO[alineacion]}`}>
                        <div className={alineacion === "izquierda" ? "max-w-3xl" : alineacion === "derecha" ? "max-w-3xl ml-auto" : "max-w-4xl mx-auto"}>
                            {banner.titulo && (
                                <h2 className={`${TAMANO_TITULO[banner.tamanoTitulo ?? "normal"]} font-bold leading-tight drop-shadow`}>
                                    <Titulo titulo={banner.titulo} destacada={banner.palabraDestacada} color={banner.colorDestacado} />
                                </h2>
                            )}
                            {hasText && (
                                <div className="prose prose-lg banner-prose max-w-none mt-4 drop-shadow">
                                    <BlocksRenderer content={banner.texto as unknown as BlocksContent} />
                                </div>
                            )}
                            {hasButton && (
                                <SmartLink
                                    to={banner.botonUrl!}
                                    className={`inline-block mt-6 px-8 py-3 rounded-xl font-bold shadow-lg transition-opacity hover:opacity-90 ${
                                        banner.botonEstilo === "secundario"
                                            ? "border-2 border-white text-white"
                                            : "bg-fmgm-lime text-fmgm-blue"
                                    }`}
                                >
                                    {banner.botonTexto}
                                </SmartLink>
                            )}
                        </div>
                    </div>
                </div>
            )}
            {hasVideo && (
                <button
                    type="button"
                    onClick={toggleVideo}
                    className="absolute bottom-4 left-4 flex items-center gap-2 text-white text-sm font-semibold bg-black/40 rounded-full px-3 py-1.5 hover:bg-black/60"
                >
                    {playing ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
                    {playing ? "Pausar video" : "Reproducir video"}
                </button>
            )}
        </div>
    );
};
