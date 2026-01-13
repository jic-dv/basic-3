import { useEffect, useState } from "react";
import { LuArrowUp } from "react-icons/lu";

const SCROLL_THRESHOLD = 300;

const ScrollToUpButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // chequeo inicial

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Volver arriba"
      className="cursor-pointer
        fixed
        bottom-6
        right-6
        z-50
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-full
        bg-brand-500
        text-white
        shadow-lg
        transition
        hover:bg-brand-600
        hover:scale-105
        focus:outline-none
        focus:ring-2
        focus:ring-brand-600
        focus:ring-offset-2
      "
    >
      <LuArrowUp className="text-xl" />
    </button>
  );
};

export default ScrollToUpButton;
