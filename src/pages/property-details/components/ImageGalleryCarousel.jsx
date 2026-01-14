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

  const safeThumbs =
    thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null;

  return (
    <>
      <div className="igc">
        {/* MAIN */}
        <Swiper
          spaceBetween={10}
          navigation
          thumbs={{ swiper: safeThumbs }}
          modules={[Navigation, Thumbs]}
          className="igc-main"
        >
          {normalizedImages.map((img, index) => (
            <SwiperSlide key={img.id} className="igc-main-slide">
              <button
                type="button"
                className="igc-main-button"
                onClick={() => {
                  setLightboxIndex(index);
                  setLightboxOpen(true);
                }}
                aria-label={`Abrir ${img.alt}`}
              >
                <img src={img.src} alt={img.alt} className="igc-main-img" />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* THUMBS */}
        <Swiper
          onSwiper={setThumbsSwiper}
          direction="horizontal"
          breakpoints={{
            // lg+: vertical y estable (sin "auto")
            1024: {
              direction: "vertical",
              slidesPerView: 6,
              spaceBetween: 12,
              freeMode: true,
            },
          }}
          // base (mobile)
          slidesPerView="auto"
          spaceBetween={10}
          freeMode
          watchSlidesProgress
          modules={[FreeMode, Thumbs]}
          className="igc-thumbs"
        >
          {normalizedImages.map((img) => (
            <SwiperSlide key={img.id} className="igc-thumb-slide">
              <button
                type="button"
                className="igc-thumb-button"
                aria-label={`Ver ${img.alt}`}
              >
                <img src={img.src} alt={img.alt} className="igc-thumb-img" />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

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
