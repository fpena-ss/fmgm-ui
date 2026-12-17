import { ArrowRightIcon } from "@heroicons/react/24/outline";
import type { SliderSection as SliderSectionType } from "@interfaces/home";
import { useSlider } from "@shared/hooks/useSlider";
import { SliderControls } from "@shared/components/SliderControls";
import { MediaRenderer } from "@shared/components/MediaRenderer";
import { SmartLink } from "@shared/components/SmartLink";

export const SliderSection = ({ slider }: { slider: SliderSectionType }) => {
    const itemCount = slider.items?.length ?? 0;
    const {
        containerRef,
        currentIndex,
        canScrollLeft,
        canScrollRight,
        scrollTo,
        scrollPrev,
        scrollNext,
    } = useSlider(itemCount);

    return (
        <div id={slider.anchorId || undefined} className="py-12 scroll-mt-20">
            <h2 className="sec-title text-3xl md:text-5xl font-semibold text-fmgm-blue mb-8 text-center">{slider.title}</h2>
            <div 
                ref={containerRef}
                className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {slider.items?.map((item) => (
                    <div key={item.id} className="shrink-0 w-72 bg-white rounded-3xl p-3 pb-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                        {item.media?.url && (
                            <MediaRenderer
                                media={item.media}
                                alt={item.text}
                                className="w-full h-48 object-cover rounded-2xl"
                            />
                        )}
                        {item.text && (
                            <p className="mt-4 px-2 text-fmgm-blue font-medium">{item.text}</p>
                        )}
                        {item.link && (
                            <div className="px-2 text-center md:text-left">
                                <SmartLink to={item.link} className="inline-flex items-center gap-1 text-fmgm-green hover:text-fmgm-blue text-sm mt-2">
                                    <span>Ver más</span>
                                    <ArrowRightIcon className="w-4 h-4" />
                                </SmartLink>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <SliderControls
                itemCount={itemCount}
                currentIndex={currentIndex}
                canScrollLeft={canScrollLeft}
                canScrollRight={canScrollRight}
                onPrev={scrollPrev}
                onNext={scrollNext}
                onDotClick={scrollTo}
            />
        </div>
    );
};
