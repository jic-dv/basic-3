import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import {
  createSearchParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import HeroCarousel from "./HeroCarousel";

import { FaSearch } from "react-icons/fa";
import { HiOutlineHomeModern } from "react-icons/hi2";
import { MdOutlinePlace } from "react-icons/md";
import { RiMapPin2Line } from "react-icons/ri";
import { TbBuildingEstate } from "react-icons/tb";

import {
  getCommunesByStateId,
  getPortalSelects,
} from "../../../services/selects/selects.service";

const selectClass = [
  "h-12 w-full appearance-none rounded-2xl",
  "border border-white/15 bg-white/10 text-white",
  "pl-11 pr-10 text-sm font-semibold",
  "outline-none transition",
  "placeholder:text-white/60",
  "focus:border-white/30 focus:ring-4 focus:ring-brand-500/25",
  "hover:bg-white/15",
].join(" ");

const labelClass = "mb-1 block text-xs font-extrabold text-white/85";

const iconWrapClass =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/75";

const chevronClass =
  "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55";

const Field = ({ label, icon: Icon, children }) => {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>

      <div className="relative">
        {Icon ? (
          <span className={iconWrapClass}>
            <Icon className="h-5 w-5" />
          </span>
        ) : null}

        {children}

        <span className={chevronClass}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 10l5 5 5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </label>
  );
};

const HeroSection = ({ slides }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { data: selectsData, isLoading: selectsLoading } = useQuery({
    queryKey: ["portal-selects"],
    queryFn: getPortalSelects,
    staleTime: 10 * 60_000,
  });

  const regions = selectsData?.regions ?? [];
  const businessTypes = selectsData?.businessTypes ?? [];
  const propertyTypes = selectsData?.propertyTypes ?? [];

  const defaultValues = useMemo(
    () => ({
      TypeOfOperationId: searchParams.get("TypeOfOperationId") ?? "",
      TypeOfPropertyId: searchParams.get("TypeOfPropertyId") ?? "",
      addressRegionId: searchParams.get("addressRegionId") ?? "",
      addressComunaId: searchParams.get("addressComunaId") ?? "",
    }),
    [searchParams]
  );

  const { register, handleSubmit, watch, reset } = useForm({ defaultValues });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const regionId = watch("addressRegionId");

  const { data: communes = [], isLoading: communesLoading } = useQuery({
    queryKey: ["portal-communes", regionId],
    queryFn: () => getCommunesByStateId(regionId),
    enabled: Boolean(regionId),
    staleTime: 10 * 60_000,
  });

  useEffect(() => {
    reset((prev) => ({ ...prev, addressComunaId: "" }), {
      keepDefaultValues: true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [regionId]);

  const onSubmit = (values) => {
    const params = {};
    if (values.TypeOfOperationId)
      params.TypeOfOperationId = values.TypeOfOperationId;
    if (values.TypeOfPropertyId)
      params.TypeOfPropertyId = values.TypeOfPropertyId;
    if (values.addressRegionId)
      params.addressRegionId = String(values.addressRegionId);
    if (values.addressComunaId)
      params.addressComunaId = String(values.addressComunaId);

    const query = createSearchParams(params).toString();
    navigate(`/propiedades?${query}`);
  };

  return (
    <HeroCarousel slides={slides}>
      <div className="mx-auto w-full max-w-6xl px-4">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={[
            "relative mt-8 overflow-hidden rounded-3xl",
            "border border-white/20 bg-white/10 shadow-2xl",
            "backdrop-blur-xl",
            "ring-1 ring-white/15",
          ].join(" ")}
        >
          {/* Glow / highlight */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-130 -translate-x-1/2 rounded-full bg-linear-to-r from-white/20 via-white/10 to-white/20 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/10 via-transparent to-black/10" />

          {/* Header */}
          <div className="relative flex flex-col gap-1 border-b border-white/10 px-5 py-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wide text-white/70">
                Búsqueda rápida
              </p>
              <h2 className="text-sm font-extrabold text-white">
                Encuentra propiedades según tu necesidad
              </h2>
            </div>

            <div className="text-xs font-semibold text-white/70">
              Selecciona filtros y presiona buscar
            </div>
          </div>

          {/* Grid filtros */}
          <div className="relative grid gap-3 p-4 sm:p-5 md:grid-cols-2 lg:grid-cols-5">
            <Field label="Tipo de operación" icon={HiOutlineHomeModern}>
              <select
                className={selectClass}
                disabled={selectsLoading}
                {...register("TypeOfOperationId")}
              >
                <option value="" className="text-zinc-900">
                  Seleccione
                </option>
                {businessTypes.map((b) => (
                  <option key={b.id} value={b.name} className="text-zinc-900">
                    {b.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Tipo de inmueble" icon={TbBuildingEstate}>
              <select
                className={selectClass}
                disabled={selectsLoading}
                {...register("TypeOfPropertyId")}
              >
                <option value="" className="text-zinc-900">
                  Seleccione
                </option>
                {propertyTypes.map((p) => (
                  <option key={p.id} value={p.name} className="text-zinc-900">
                    {p.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Región" icon={MdOutlinePlace}>
              <select
                className={selectClass}
                disabled={selectsLoading}
                {...register("addressRegionId")}
              >
                <option value="" className="text-zinc-900">
                  Seleccione
                </option>
                {regions.map((r) => (
                  <option
                    key={r.id}
                    value={String(r.id)}
                    className="text-zinc-900"
                  >
                    {r.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Comuna" icon={RiMapPin2Line}>
              <select
                className={selectClass}
                disabled={!regionId || communesLoading}
                {...register("addressComunaId")}
              >
                <option value="" className="text-zinc-900">
                  {!regionId ? "Seleccione región" : "Seleccione"}
                </option>
                {communes.map((c) => (
                  <option
                    key={c.id}
                    value={String(c.id)}
                    className="text-zinc-900"
                  >
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>

            {/* CTA */}
            <div className="flex items-end">
              <button
                type="submit"
                className={[
                  "h-12 w-full rounded-2xl px-5 text-sm font-extrabold text-white",
                  "inline-flex items-center justify-center gap-2",
                  "bg-linear-to-b from-brand-500 to-brand-700",
                  "shadow-lg shadow-brand-700/25 transition",
                  "hover:from-brand-400 hover:to-brand-600",
                  "focus:outline-none focus:ring-4 focus:ring-brand-500/30",
                ].join(" ")}
              >
                <FaSearch className="h-4 w-4" />
                Buscar
              </button>
            </div>
          </div>
        </form>
      </div>
    </HeroCarousel>
  );
};

export default HeroSection;
