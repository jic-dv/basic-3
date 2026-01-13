/* eslint-disable no-unused-vars */
import { useMemo, useState } from "react";
import { BsBuildings } from "react-icons/bs";
import { FiSearch } from "react-icons/fi";
import { HiOutlineHomeModern } from "react-icons/hi2";
import { MdOutlineApartment, MdOutlineWarehouse } from "react-icons/md";
import { createSearchParams, useNavigate } from "react-router-dom";
import homeData from "../../../data/home-data/home-data-01";
import HeroCarousel from "../sections/HeroCarousel";

const HeroSection = () => {
  const navigate = useNavigate();

  const [operation, setOperation] = useState("comprar");

  const types = useMemo(
    () => [
      { id: "casa", label: "Casa", Icon: HiOutlineHomeModern },
      { id: "depto", label: "Depto", Icon: MdOutlineApartment },
      { id: "edificio", label: "Edificio", Icon: BsBuildings },
      { id: "bodega", label: "Bodega", Icon: MdOutlineWarehouse },
    ],
    []
  );

  const [propertyType, setPropertyType] = useState(types[0].id);

  const heroSlides = useMemo(() => [homeData.content.hero.carousel], []);

  const onSearch = () => {
    const query = createSearchParams({
      operacion: operation,
      tipo: propertyType,
    }).toString();

    navigate(`/propiedades?${query}`);
  };

  return (
    <HeroCarousel slides={heroSlides}>
      {/* Buscador (mantén tu UI actual; aquí está la versión compacta) */}
      <div className="mx-auto w-full max-w-3xl">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/95 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-3 py-2">
            <div className="flex items-center gap-1">
              {[
                { id: "comprar", label: "Comprar" },
                { id: "arrendar", label: "Arrendar" },
                { id: "vender", label: "Vender" },
              ].map((t) => {
                const active = operation === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setOperation(t.id)}
                    className={[
                      "relative rounded-xl px-3 py-2 text-sm font-semibold transition-colors",
                      active
                        ? "text-zinc-900"
                        : "text-zinc-500 hover:text-zinc-800",
                    ].join(" ")}
                  >
                    {t.label}
                    <span
                      className={[
                        "absolute left-3 right-3 -bottom-2.25 h-0.5 rounded-full bg-brand-500 transition-transform duration-200 ease-out",
                        active ? "scale-x-100" : "scale-x-0",
                      ].join(" ")}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onSearch}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-500 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-brand-600"
            >
              <FiSearch className="text-base" />
              Buscar
            </button>
          </div>

          {/* placeholders (igual que antes) */}
          <div className="grid gap-3 px-4 py-4 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-white px-3 py-3 text-left">
              <p className="text-[11px] font-bold text-zinc-500">Ubicación</p>
              <p className="mt-1 text-sm font-semibold text-zinc-800">
                Ej: Las Condes
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white px-3 py-3 text-left">
              <p className="text-[11px] font-bold text-zinc-500">Tipo</p>
              <p className="mt-1 text-sm font-semibold text-zinc-800">
                {types.find((x) => x.id === propertyType)?.label}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white px-3 py-3 text-left">
              <p className="text-[11px] font-bold text-zinc-500">Rango</p>
              <p className="mt-1 text-sm font-semibold text-zinc-800">
                Ej: UF 2.000 – 6.000
              </p>
            </div>
          </div>
        </div>

        {/* Iconos */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {types.map(({ id, label, Icon }) => {
            const active = propertyType === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setPropertyType(id)}
                className={[
                  "group inline-flex items-center justify-center rounded-full border transition",
                  "h-12 w-12",
                  active
                    ? "border-white/30 bg-white text-zinc-900"
                    : "border-white/20 bg-white/10 text-white hover:bg-white/15",
                ].join(" ")}
                aria-label={label}
                title={label}
              >
                <Icon
                  className={[
                    "text-xl transition-transform duration-200 ease-out",
                    active ? "" : "group-hover:scale-110",
                  ].join(" ")}
                />
              </button>
            );
          })}
        </div>
      </div>
    </HeroCarousel>
  );
};

export default HeroSection;
