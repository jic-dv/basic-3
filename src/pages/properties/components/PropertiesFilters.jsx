import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

import { FaSearch } from "react-icons/fa";
import { createSearchParams, useNavigate } from "react-router-dom";
import { useFilterProperties } from "../../../context/filters/FilterPropertiesContext";
import {
  getCommunesByStateId,
  getPortalSelects,
} from "../../../services/selects/selects.service";

const quickTabs = [
  { label: "Casa", value: "Casa" },
  { label: "Comercial", value: "Local Comercial" },
  { label: "Oficinas", value: "Oficina" },
  { label: "Departamentos", value: "Departamento" },
];

const fieldClass =
  "h-12 w-full rounded-full border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-800 outline-none shadow-sm transition placeholder:text-zinc-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 hover:border-zinc-300";

const PropertiesFilters = () => {
  const { filters, setFilterField, INITIAL_FILTERS } = useFilterProperties();

  const navigate = useNavigate();

  const { data: selectsData, isLoading: selectsLoading } = useQuery({
    queryKey: ["portal-selects"],
    queryFn: getPortalSelects,
    staleTime: 10 * 60_000,
  });

  const regions = selectsData?.regions ?? [];
  const businessTypes = selectsData?.businessTypes ?? [];
  const propertyTypes = selectsData?.propertyTypes ?? [];

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      TypeOfOperationId: filters.TypeOfOperationId || "",
      TypeOfPropertyId: filters.TypeOfPropertyId || "",
      addressRegionId: filters.addressRegionId || "",
      addressComunaId: filters.addressComunaId || "",
      bedrooms: filters.bedrooms || "",
      bathrooms: filters.bathrooms || "",
    },
  });

  const regionId = watch("addressRegionId");

  const { data: communes = [], isLoading: communesLoading } = useQuery({
    queryKey: ["portal-communes", regionId],
    queryFn: () => getCommunesByStateId(regionId),
    enabled: Boolean(regionId),
    staleTime: 10 * 60_000,
  });

  // Si cambia región, resetea comuna
  useEffect(() => {
    reset((prev) => ({ ...prev, addressComunaId: "" }), {
      keepDefaultValues: true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [regionId]);

  // Mantener el form sincronizado si el contexto cambia (por navegación/otros)
  useEffect(() => {
    reset({
      TypeOfOperationId: filters.TypeOfOperationId || "",
      TypeOfPropertyId: filters.TypeOfPropertyId || "",
      addressRegionId: filters.addressRegionId || "",
      addressComunaId: filters.addressComunaId || "",
      bedrooms: filters.bedrooms || "",
      bathrooms: filters.bathrooms || "",
    });
  }, [filters, reset]);

  const onSubmit = (values) => {
    const params = {};

    Object.entries(values).forEach(([key, value]) => {
      if (value) params[key] = value;
    });

    params.page = 1;

    navigate({
      pathname: "/propiedades",
      search: createSearchParams(params).toString(),
    });
  };

  const onClear = () => {
    reset(INITIAL_FILTERS);

    navigate({
      pathname: "/propiedades",
      search: "",
    });
  };

  const activeTab = useMemo(() => filters?.TypeOfPropertyId || "", [filters]);

  const setQuickTab = (value) => {
    setFilterField("TypeOfPropertyId", value);
    reset((prev) => ({ ...prev, TypeOfPropertyId: value }));
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/70 p-5 shadow-xl backdrop-blur sm:p-6">
      {/* Decorative blobs (solo visual) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-zinc-200/50 blur-3xl" />
        <div className="absolute top-10 -right-12 h-56 w-56 rounded-full bg-brand-700/10 blur-3xl" />
      </div>

      <div className="relative">
        {/* Header + Tabs */}
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-xs font-extrabold text-zinc-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-600" />
              Personaliza tu búsqueda
            </div>

            <p className="mt-2 text-sm text-zinc-600">
              Ajusta los filtros y encuentra propiedades rápidamente.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-2 md:justify-end">
            {quickTabs.map((t) => {
              const isActive = activeTab === t.value;

              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setQuickTab(t.value)}
                  className={[
                    "h-10 rounded-full px-4 text-sm font-extrabold shadow-sm transition",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/30 focus-visible:ring-offset-2",
                    isActive
                      ? "border border-brand-500 bg-brand-600 text-white"
                      : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                  ].join(" ")}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="mb-6 h-px w-full bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4 lg:grid-cols-12"
        >
          {/* Tipo operación */}
          <div className="lg:col-span-2">
            <label className="mb-2 block text-xs font-extrabold tracking-wide text-zinc-600">
              Tipo de operación
            </label>
            <select
              className={fieldClass}
              disabled={selectsLoading}
              {...register("TypeOfOperationId")}
            >
              <option value="">Seleccione</option>
              {businessTypes.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Tipo inmueble */}
          <div className="lg:col-span-2">
            <label className="mb-2 block text-xs font-extrabold tracking-wide text-zinc-600">
              Tipo de inmueble
            </label>
            <select
              className={fieldClass}
              disabled={selectsLoading}
              {...register("TypeOfPropertyId")}
            >
              <option value="">Seleccione</option>
              {propertyTypes.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Región */}
          <div className="lg:col-span-2">
            <label className="mb-2 block text-xs font-extrabold tracking-wide text-zinc-600">
              Región
            </label>
            <select
              className={fieldClass}
              disabled={selectsLoading}
              {...register("addressRegionId")}
            >
              <option value="">Seleccione</option>
              {regions.map((r) => (
                <option key={r.id} value={String(r.id)}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {/* Comuna */}
          <div className="lg:col-span-2">
            <label className="mb-2 block text-xs font-extrabold tracking-wide text-zinc-600">
              Comuna
            </label>
            <select
              className={fieldClass}
              disabled={!regionId || communesLoading}
              {...register("addressComunaId")}
            >
              <option value="">
                {!regionId ? "Seleccione región" : "Seleccione"}
              </option>
              {communes.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Dormitorios */}
          <div className="lg:col-span-2">
            <label className="mb-2 block text-xs font-extrabold tracking-wide text-zinc-600">
              Dormitorios
            </label>
            <select className={fieldClass} {...register("bedrooms")}>
              <option value="">Seleccione</option>
              {["1", "2", "3", "4", "5+"].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* Baños */}
          <div className="lg:col-span-2">
            <label className="mb-2 block text-xs font-extrabold tracking-wide text-zinc-600">
              Baños
            </label>
            <select className={fieldClass} {...register("bathrooms")}>
              <option value="">Seleccione</option>
              {["1", "2", "3", "4", "5+"].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* Botones */}
          <div className="lg:col-span-12">
            <div className="mt-2 flex flex-col items-stretch justify-end gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onClear}
                className={[
                  "h-12 rounded-full border border-zinc-200 bg-white px-8 text-sm font-extrabold text-zinc-800 shadow-sm transition",
                  "hover:bg-zinc-50",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2",
                ].join(" ")}
              >
                Limpiar
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className={[
                  "inline-flex h-12 items-center justify-center rounded-full bg-brand-600 px-10 text-sm font-extrabold text-white shadow-sm transition",
                  "hover:bg-brand-700 disabled:opacity-60",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/40 focus-visible:ring-offset-2",
                ].join(" ")}
              >
                <FaSearch className="mr-2" />
                Buscar
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PropertiesFilters;
