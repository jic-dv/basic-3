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
      <header className="fixed left-0 right-0 top-0 z-50">
        <div className="mx-auto w-full lg:px-0">
          <div className="flex items-center border-b border-zinc-100/10 bg-black/70 px-4 py-3 shadow-soft backdrop-blur">
            {/* Logo */}
            <div className="flex w-7xl justify-between items-center mx-auto px-2">
              <Logo />
              <div className="flex items-center justify-between">
                {/* Right actions */}
                <div className="flex items-center gap-2 md:rounded-3xl max-w-7xl p-1 md:border md:border-white/10">
                  {/* Desktop nav */}
                  <DesktopNav />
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
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Navbar;
