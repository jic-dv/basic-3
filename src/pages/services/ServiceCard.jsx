import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Dialog from "../../components/ui/Dialog";

const ServiceCard = ({ item }) => {
  const [open, setOpen] = useState(false);
  const Icon = item?.cta?.icon;

  const subItems = useMemo(() => {
    return item?.subItemsList || item?.details || item?.items || [];
  }, [item]);

  return (
    <>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
        {/* Imagen */}
        <div className="relative mb-6 w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
          <img
            src={item?.image?.src}
            alt={item?.image?.alt || item?.title}
            loading="lazy"
            className={[
              "h-44 w-full object-contain p-4 transition-transform duration-300",
              "group-hover:scale-[1.02]",
              "sm:h-48",
            ].join(" ")}
          />

          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand-500 transition-transform duration-300 group-hover:scale-x-100" />
        </div>

        {/* Texto */}
        <header className="text-center">
          <h3 className="text-base font-extrabold text-zinc-900 sm:text-lg">
            {item?.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            {item?.description}
          </p>
        </header>

        {/* CTA => ahora abre dialog */}
        <div className="mt-6 flex justify-center flex-col gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group/cta cursor-pointer flex-nowrap inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-500 bg-white px-6 py-2.5 text-sm font-extrabold text-zinc-600 transition-all duration-300 hover:bg-zinc-500 hover:text-white"
          >
            Conocer más
          </button>

          <Link
            to="/contacto#formulario"
            className="group/cta inline-flex items-center justify-center gap-2 rounded-2xl border border-brand-500 bg-white px-6 py-2.5 text-sm font-extrabold text-brand-600 transition-all duration-300 hover:bg-brand-500 hover:text-white"
          >
            {item?.cta?.label || "Ver detalle"}
            {Icon ? (
              <Icon className="text-sm transition-transform duration-300 group-hover/cta:translate-x-1" />
            ) : null}
          </Link>
        </div>
      </article>

      {/* Dialog Detalle */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={item?.title || "Detalle del servicio"}
        maxWidthClass="max-w-2xl"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Preview */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
            <img
              src={item?.image?.src}
              alt={item?.image?.alt || item?.title}
              className="h-56 w-full object-contain p-4"
              loading="lazy"
            />
          </div>

          {/* Texto */}
          <div>
            <p className="text-sm leading-6 text-zinc-600">
              {item?.description}
            </p>

            {subItems?.length ? (
              <div className="mt-5">
                <p className="text-xs font-extrabold tracking-wide text-zinc-500">
                  ¿Qué incluye este servicio?
                </p>

                <ul className="mt-3 space-y-2">
                  {subItems.map((s, idx) => (
                    <li
                      key={s?.id || `${item?.id || item?.title}-${idx}`}
                      className="rounded-xl border border-zinc-200 bg-white px-4 py-3"
                    >
                      <p className="text-sm font-bold text-zinc-900">
                        {s?.title ||
                          s?.label ||
                          s?.name ||
                          `Detalle ${idx + 1}`}
                      </p>
                      {s?.description ? (
                        <p className="mt-1 text-sm text-zinc-600">
                          {s.description}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default ServiceCard;
