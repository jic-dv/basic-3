import { HiOutlineMenuAlt3 } from "react-icons/hi";

const BurgerButton = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="md:hidden cursor-pointer hover:shadow-2xs hover:bg-zinc-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-800 backdrop-blur transition"
      aria-label="Abrir menú"
    >
      <HiOutlineMenuAlt3 className="text-xl cursor-pointer hover:shadow-2xs" />
    </button>
  );
};

export default BurgerButton;
