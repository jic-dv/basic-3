import { useEffect } from "react";
import { IoClose } from "react-icons/io5";

const Dialog = ({
  open,
  onClose,
  title,
  children,
  maxWidthClass = "max-w-xl",
}) => {
  // Escape + lock scroll
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-70">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Cerrar diálogo"
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />

      {/* Panel */}
      <div className="relative flex h-dvh w-full items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          className={[
            "relative w-full",
            maxWidthClass,
            "rounded-3xl border border-zinc-200 bg-white shadow-2xl",
          ].join(" ")}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-5 py-4">
            <div className="min-w-0">
              {title ? (
                <h3 className="truncate text-base font-extrabold text-zinc-900 sm:text-lg">
                  {title}
                </h3>
              ) : null}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
              aria-label="Cerrar"
            >
              <IoClose className="text-xl" />
            </button>
          </div>

          {/* Content */}
          <div className="max-h-[70dvh] overflow-auto px-5 py-5">
            {children}
          </div>

          {/* Footer */}
          <div className="flex justify-end border-t border-zinc-200 px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer h-11 items-center justify-center rounded-2xl bg-zinc-100 px-5 text-sm font-extrabold text-zinc-800 transition hover:bg-zinc-200"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dialog;
