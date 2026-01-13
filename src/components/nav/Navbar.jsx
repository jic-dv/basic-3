import { useEffect, useState } from "react";
import { IoIosMail } from "react-icons/io";
import { Link } from "react-router-dom";
import Logo from "../logo/Logo";
import BurgerButton from "./BurgerButton";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Bloquea scroll cuando el menú mobile está abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed left-0 right-0 top-4 z-50">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between rounded-full border border-zinc-200/70 bg-white px-4 py-3 shadow-soft backdrop-blur">
            {/* Logo */}
            <Logo />

            {/* Desktop nav */}
            <DesktopNav />

            {/* Right actions */}
            <div className="flex items-center gap-2 md:rounded-3xl">
              <Link
                to="/contacto#formulario"
                className="hidden md:inline-flex h-10 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-bold text-white transition hover:bg-brand-600"
              >
                <IoIosMail className="text-lg mr-1" />
                Contacto
              </Link>

              <BurgerButton onClick={() => setOpen(true)} />
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Navbar;
