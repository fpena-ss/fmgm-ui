/**
 * Convierte lo que el editor pegue en el CMS (enlace de YouTube/Vimeo en
 * cualquier formato, o el código <iframe> completo) en una URL embebible.
 * Se detecta por la URL, no por la plataforma elegida: antes un enlace de
 * YouTube bajo "otro" intentaba cargar youtube.com/watch en un iframe,
 * que YouTube bloquea.
 */
export const toEmbedUrl = (raw: string): string => {
    let url = (raw ?? '').trim();

    // Código <iframe src="..."> pegado completo
    const iframe = url.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
    if (iframe) url = iframe[1];

    if (url.startsWith('//')) url = `https:${url}`;

    const yt = url.match(
        /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{6,})/i,
    );
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;

    const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

    return url;
};
