import type { Logo } from "@interfaces/shared";

interface Props {
    media: Logo;
    className?: string;
    alt?: string;
}

export const MediaRenderer = ({ media, className, alt }: Props) => {
    const isVideo = media.mime?.startsWith('video/');
    const src = `${import.meta.env.VITE_API_URL}${media.url}`;

    if (isVideo) {
        return (
            <video
                src={src}
                className={`${className ?? ''} media-video`}
                controls
                playsInline
                title={alt ?? media.alt ?? ''}
            />
        );
    }

    return (
        <img
            src={src}
            alt={alt ?? media.alt ?? ''}
            className={className}
            loading="lazy"
        />
    );
};
