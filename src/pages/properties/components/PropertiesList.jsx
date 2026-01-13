import { useProperties } from "../../../context/properties/PropertiesContext";
import PropertyCard from "./PropertyCard";

const PropertiesList = () => {
  const { properties, isLoading, isError, error, isFetching } = useProperties();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-85 animate-pulse rounded-3xl border border-zinc-200 bg-zinc-100"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error?.message || "No se pudieron cargar las propiedades."}
      </div>
    );
  }

  if (!properties?.length) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
        No hay resultados con estos filtros.
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-zinc-600">
          Mostrando{" "}
          <span className="font-semibold text-zinc-900">
            {properties.length}
          </span>{" "}
          resultados
          {isFetching ? (
            <span className="ml-2 text-zinc-400">(actualizando...)</span>
          ) : null}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((p) => (
          <PropertyCard key={p?.id} property={p} />
        ))}
      </div>
    </div>
  );
};

export default PropertiesList;
