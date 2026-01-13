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
  "h-12 w-full rounded-full border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-800 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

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
    // cuando regionId cambia, forzamos comuna vacía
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
    // actualiza contexto + formulario visual
    setFilterField("TypeOfPropertyId", value);
    reset((prev) => ({ ...prev, TypeOfPropertyId: value }));
  };

  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-500">
            Personaliza tu búsqueda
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
                  "h-10 rounded-xl border px-4 text-sm font-bold transition",
                  isActive
                    ? "border-brand-500 bg-brand-500 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                ].join(" ")}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-4 lg:grid-cols-12"
      >
        {/* Tipo operación */}
        <div className="lg:col-span-2">
          <label className="mb-1 block text-xs font-bold text-zinc-600">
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
          <label className="mb-1 block text-xs font-bold text-zinc-600">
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
          <label className="mb-1 block text-xs font-bold text-zinc-600">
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
          <label className="mb-1 block text-xs font-bold text-zinc-600">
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
          <label className="mb-1 block text-xs font-bold text-zinc-600">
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
          <label className="mb-1 block text-xs font-bold text-zinc-600">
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
              className="h-12 cursor-pointer rounded-full bg-zinc-100 px-8 text-sm font-extrabold text-zinc-700 transition hover:bg-zinc-200"
            >
              Limpiar
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="h-12 flex items-center cursor-pointer rounded-full bg-brand-600 px-10 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              <FaSearch className="mr-2" />
              Buscar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PropertiesFilters;
