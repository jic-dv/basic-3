/* eslint-disable no-unused-vars */
import { AnimatePresence, motion } from "framer-motion";
import { IoClose } from "react-icons/io5";
import navigation from "../../data/navigation-data/navigation-data-01";
import Logo from "../logo/Logo";
import MobileNavItem from "./MobileNavItem";

const MobileMenu = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open ? (
        <>
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Cerrar menú"
            onClick={onClose}
            className="fixed inset-0 z-50 cursor-default bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Panel */}
          <motion.aside
            className="fixed right-0 top-0 z-60 h-dvh w-[86%] max-w-90 bg-white shadow-2xl"
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 60, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-4">
              <Logo />

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 cursor-pointer hover:shadow-2xs"
                aria-label="Cerrar"
              >
                <IoClose className="text-xl" />
              </button>
            </div>

            <div className="px-4 py-5">
              <div className="flex flex-col gap-2">
                {navigation.map((item) => (
                  <MobileNavItem
                    key={item.to}
                    to={item.to}
                    label={item.label}
                    onClick={onClose}
                  />
                ))}

                {/* Contacto destacado */}
                <MobileNavItem
                  to="/contacto#formulario"
                  label="Contacto"
                  onClick={onClose}
                />
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
};

export default MobileMenu;
