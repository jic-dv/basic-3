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
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/70 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-200 hover:bg-white hover:shadow-xl">
        {/* soft highlight */}
        <span className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-brand-500/10 blur-2xl opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Media */}
        <div className="relative mb-6 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
          {/* top bar */}
          <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="ml-2 text-xs font-bold text-zinc-500">
              {item?.image?.label || "Servicio"}
            </span>
          </div>

          <div className="bg-linear-to-b from-white to-zinc-50">
            <img
              src={item?.image?.src}
              alt={item?.image?.alt || item?.title}
              loading="lazy"
              className={[
                "h-44 w-full object-contain p-5 transition-transform duration-300",
                "group-hover:scale-[1.02]",
                "sm:h-48",
              ].join(" ")}
            />
          </div>

          {/* bottom accent */}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-brand-500 via-brand-600 to-brand-700 transition-transform duration-300 group-hover:scale-x-100" />
        </div>

        {/* Copy */}
        <header className="text-center">
          <h3 className="text-base font-extrabold text-zinc-900 sm:text-lg">
            {item?.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            {item?.description}
          </p>
        </header>

        {/* CTAs */}
        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group/cta inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-extrabold text-zinc-800 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/25 focus-visible:ring-offset-2"
          >
            Conocer más
            <span className="text-xs font-black opacity-70 transition-transform duration-300 group-hover/cta:translate-x-0.5">
              →
            </span>
          </button>

          <Link
            to="/contacto#formulario"
            className="group/cta inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/40 focus-visible:ring-offset-2"
          >
            {item?.cta?.label || "Ver detalle"}
            {Icon ? (
              <Icon className="text-sm transition-transform duration-300 group-hover/cta:translate-x-1" />
            ) : (
              <span className="text-xs font-black opacity-80 transition-transform duration-300 group-hover/cta:translate-x-1">
                →
              </span>
            )}
          </Link>
        </div>

        {/* bottom spacer to align heights nicely in grid */}
        <div className="mt-6 flex items-center justify-center">
          <span className="h-px w-24 bg-linear-to-r from-transparent via-zinc-200 to-transparent" />
        </div>
      </article>

      {/* Dialog Detalle */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={item?.title || "Detalle del servicio"}
        maxWidthClass="max-w-3xl"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Preview */}
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <span className="ml-2 text-xs font-bold text-zinc-500">
                Vista previa
              </span>
            </div>

            <div className="bg-linear-to-b from-white to-zinc-50">
              <img
                src={item?.image?.src}
                alt={item?.image?.alt || item?.title}
                className="h-64 w-full object-contain p-6"
                loading="lazy"
              />
            </div>
          </div>

          {/* Texto */}
          <div className="min-w-0">
            <p className="text-sm leading-6 text-zinc-600">
              {item?.description}
            </p>

            {subItems?.length ? (
              <div className="mt-6">
                <div className="flex items-center gap-3">
                  <p className="text-xs font-extrabold tracking-wide text-zinc-500">
                    ¿Qué incluye este servicio?
                  </p>
                  <span className="h-px flex-1 bg-linear-to-r from-zinc-200 to-transparent" />
                </div>

                <ul className="mt-4 space-y-3">
                  {subItems.map((s, idx) => (
                    <li
                      key={s?.id || `${item?.id || item?.title}-${idx}`}
                      className="group/item relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow"
                    >
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-brand-500 via-brand-600 to-brand-700 transition-transform duration-300 group-hover/item:scale-x-100" />

                      <p className="text-sm font-extrabold text-zinc-900">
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

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-extrabold text-zinc-800 shadow-sm transition hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2"
              >
                Cerrar
              </button>

              <Link
                to="/contacto#formulario"
                className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/40 focus-visible:ring-offset-2"
              >
                Ir a contacto
              </Link>
            </div>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default ServiceCard;
