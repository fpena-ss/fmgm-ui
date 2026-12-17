import { ArrowRightIcon } from "@heroicons/react/24/outline";
import type { MediaSlider as MediaSliderType } from "@interfaces/home";
import { MediaRenderer } from "@shared/components/MediaRenderer";
import { SmartLink } from "@shared/components/SmartLink";

export const MediaSlider = ({ media }: { media: MediaSliderType }) => (
    <div id={media.anchorId || undefined} className="py-12 scroll-mt-20 text-center">
        {media.media?.url && (
            <MediaRenderer
                media={media.media}
                alt={media.text}
                className="max-w-2xl mx-auto rounded-lg border-2 border-fmgm-green"
            />
        )}
        {media.text && (
            <p className="mt-4 text-fmgm-blue font-medium text-lg">{media.text}</p>
        )}
        {media.link && (
            <SmartLink to={media.link} className="inline-flex items-center gap-1 mt-2 text-fmgm-green hover:text-fmgm-blue">
                <span>Ver más</span>
                <ArrowRightIcon className="w-4 h-4" />
            </SmartLink>
        )}
    </div>
);
