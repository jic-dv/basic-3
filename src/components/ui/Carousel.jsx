import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Carousel = ({
  slides = [],
  options,
  autoplay = true,
  autoplayDelay = 5000,
  showDots = true,
  showArrows = true,
  className = "",
  viewportClassName = "",
  slideClassName = "",
  onSlideChange,
  renderSlide,
  exposeApi,
}) => {
  const plugins = useMemo(() => {
    if (!autoplay) return [];
    return [
      Autoplay({
        delay: autoplayDelay,
        stopOnInteraction: true,
        stopOnMouseEnter: true,
      }),
    ];
  }, [autoplay, autoplayDelay]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, ...options },
    plugins
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const idx = emblaApi.selectedScrollSnap();
    setSelectedIndex(idx);
    onSlideChange?.(idx);
  }, [emblaApi, onSlideChange]);

  useEffect(() => {
    if (!emblaApi) return;

    exposeApi?.(emblaApi); // ✅ entrega api al padre
    setSnapCount(emblaApi.scrollSnapList().length);
    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", () => {
      setSnapCount(emblaApi.scrollSnapList().length);
      onSelect();
    });
  }, [emblaApi, onSelect, exposeApi]);

  return (
    <div className={`relative ${className}`}>
      <div ref={emblaRef} className={`overflow-hidden ${viewportClassName}`}>
        <div className="flex touch-pan-y">
          {slides.map((slide, index) => (
            <div
              key={slide.id ?? index}
              className={`min-w-0 flex-[0_0_100%] ${slideClassName}`}
            >
              {renderSlide ? (
                renderSlide(slide, index)
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt ?? `Slide ${index + 1}`}
                  className="h-full w-full object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Controles internos (para otros usos). En Hero los apagamos */}
      {showArrows && slides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={scrollPrev}
            className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur hover:bg-black/40 transition"
            aria-label="Anterior"
          >
            <FiChevronLeft className="text-2xl" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur hover:bg-black/40 transition"
            aria-label="Siguiente"
          >
            <FiChevronRight className="text-2xl" />
          </button>
        </>
      ) : null}

      {showDots && slides.length > 1 ? (
        <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2">
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-2 backdrop-blur">
            {Array.from({ length: snapCount }).map((_, i) => {
              const active = i === selectedIndex;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollTo(i)}
                  className={[
                    "h-2.5 rounded-full transition-all duration-200",
                    active
                      ? "w-6 bg-brand-500"
                      : "w-2.5 bg-white/70 hover:bg-white",
                  ].join(" ")}
                  aria-label={`Ir al slide ${i + 1}`}
                />
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Carousel;
