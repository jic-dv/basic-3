import PropTypes from "prop-types";
import { useMemo, useState } from "react";

// Swiper
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Lightbox
import Lightbox from "yet-another-react-lightbox";

// Styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "yet-another-react-lightbox/styles.css";

export default function ImageGalleryCarousel({ images }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const normalizedImages = useMemo(() => {
    if (!Array.isArray(images)) return [];

    return images
      .slice()
      .sort((a, b) => (Number(a.number) || 0) - (Number(b.number) || 0))
      .map((img) => ({
        id: img.id,
        src: img.path,
        alt: `Imagen ${img.number ?? ""}`.trim(),
      }));
  }, [images]);

  const lightboxSlides = useMemo(
    () => normalizedImages.map((img) => ({ src: img.src })),
    [normalizedImages]
  );

  if (!normalizedImages.length) {
    return <div className="gallery-empty">Sin imágenes disponibles</div>;
  }

  return (
    <>
      <div className="gallery-wrapper">
        {/* THUMBS */}
        <Swiper
          onSwiper={setThumbsSwiper}
          direction="vertical"
          spaceBetween={12}
          slidesPerView={5}
          freeMode
          watchSlidesProgress
          modules={[FreeMode, Thumbs]}
          className="gallery-thumbs"
        >
          {normalizedImages.map((img) => (
            <SwiperSlide key={img.id}>
              <img src={img.src} alt={img.alt} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* MAIN */}
        <Swiper
          spaceBetween={10}
          navigation
          thumbs={{
            swiper:
              thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          modules={[Navigation, Thumbs]}
          className="gallery-main"
        >
          {normalizedImages.map((img, index) => (
            <SwiperSlide key={img.id}>
              <button
                type="button"
                className="gallery-main-button"
                onClick={() => {
                  setLightboxIndex(index);
                  setLightboxOpen(true);
                }}
                aria-label="Abrir galería"
              >
                <img src={img.src} alt={img.alt} />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* LIGHTBOX */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={lightboxSlides}
      />
    </>
  );
}

ImageGalleryCarousel.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      path: PropTypes.string.isRequired,
      number: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    })
  ).isRequired,
};
