/* eslint-disable no-unused-vars */
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import Carousel from "../../../components/ui/Carousel";

const HeroCarousel = ({
  slides = [],
  heightClassName = "h-auto flex items-center justify-center min-h-[520px] md:min-h-[620px]",
  onSlideChange,
  children,
}) => {
  const safeSlides = useMemo(() => slides.filter(Boolean), [slides]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(safeSlides.length);
  const [emblaApi, setEmblaApi] = useState(null);

  const activeSlide = safeSlides[activeIndex];

  const handleSlideChange = (index) => {
    setActiveIndex(index);
    onSlideChange?.(index);
  };

  const handleExposeApi = (api) => {
    setEmblaApi(api);
    setSnapCount(api?.scrollSnapList?.().length ?? safeSlides.length);
  };

  const scrollPrev = () => emblaApi?.scrollPrev?.();
  const scrollNext = () => emblaApi?.scrollNext?.();
  const scrollTo = (i) => emblaApi?.scrollTo?.(i);

  return (
    <section
      className={`relative isolate w-full overflow-hidden pt-34 pb-34 md:pb-0 md:pt-0 ${heightClassName}`}
    >
      {/* Base carousel (sin controles internos) */}
      <div className="absolute inset-0 z-0 top-0">
        <Carousel
          slides={safeSlides.map((s) => ({
            id: s.id,
            src: s.image?.src,
            alt: s.image?.alt,
          }))}
          autoplay
          autoplayDelay={4500}
          showArrows={false}
          showDots={false}
          viewportClassName="h-full"
          slideClassName={heightClassName}
          onSlideChange={handleSlideChange}
          exposeApi={handleExposeApi}
          renderSlide={(slide, index) => (
            <div className="relative h-full w-full">
              <img
                src={slide.src}
                alt={slide.alt ?? `Hero ${index + 1}`}
                className="h-full w-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
              />
              {/* overlays base */}
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/40 to-black/70" />
            </div>
          )}
        />
      </div>

      {/* Fade overlay (suaviza transición) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide?.id ?? activeIndex}
          className="absolute inset-0 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            backgroundImage: `url(${activeSlide?.image?.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/40 to-black/70" />
        </motion.div>
      </AnimatePresence>

      {/* Controles arriba (z alto) */}
      {safeSlides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={scrollPrev}
            className={[
              "absolute left-4 top-1/2 -translate-y-1/2 z-[80]",
              "h-11 w-11 rounded-full border border-white/20 bg-black/30 text-white",
              "backdrop-blur hover:bg-black/40 transition grid place-items-center",
              "hidden md:grid",
            ].join(" ")}
            aria-label="Anterior"
          >
            <FiChevronLeft className="text-2xl" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            className={[
              "absolute right-4 top-1/2 -translate-y-1/2 z-[80]",
              "h-11 w-11 rounded-full border border-white/20 bg-black/30 text-white",
              "backdrop-blur hover:bg-black/40 transition grid place-items-center",
              "hidden md:grid",
            ].join(" ")}
            aria-label="Siguiente"
          >
            <FiChevronRight className="text-2xl" />
          </button>

          {/* Dots arriba (pero abajo visualmente) */}
          <div className="absolute bottom-5 left-1/2 z-[80] -translate-x-1/2">
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-2 backdrop-blur">
              {Array.from({ length: snapCount }).map((_, i) => {
                const active = i === activeIndex;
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
        </>
      ) : null}

      {/* Contenido (textos, buscador) */}
      <div className="relative z-70 flex h-full items-center">
        <div className="mx-auto w-full max-w-6xl px-4 text-center">
          {/* Textos por slide */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${activeSlide?.id ?? activeIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {activeSlide?.eyebrow ? (
                <p className="text-xs font-bold tracking-[0.22em] text-white/80">
                  {activeSlide.eyebrow}
                </p>
              ) : null}

              {activeSlide?.title ? (
                <h1 className="mt-3 text-balance text-lg font-extrabold text-white sm:text-4xl md:text-6xl">
                  {activeSlide.title}
                </h1>
              ) : null}

              {activeSlide?.description ? (
                <p className="mt-4 mx-auto max-w-3xl text-pretty text-sm text-white/80 sm:text-base">
                  {activeSlide.description}
                </p>
              ) : null}
            </motion.div>
          </AnimatePresence>

          {/* Slot uniforme: buscador + iconos */}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
