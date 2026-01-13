import { FiEye, FiMapPin } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { useProperties } from "../../../context/properties/PropertiesContext";

const formatPrice = (value, currency) => {
  if (!value) return "";
  const n = Number(value);
  if (Number.isNaN(n)) return `${value} ${currency ?? ""}`.trim();

  // UF como número normal, CLP con separador
  if (currency === "CLP") {
    return new Intl.NumberFormat("es-CL").format(n);
  }
  return n.toString();
};

const PropertyCard = ({ property }) => {
  const { prefetchProperty } = useProperties();

  const cover =
    property?.images?.find((i) => i?.number === 1)?.path ||
    property?.images?.[0]?.path ||
    "";

  const city = property?.address?.city?.name;
  const state = property?.address?.state?.name;

  const locationText = [city, state].filter(Boolean).join(", ");

  const price = formatPrice(property?.propertyPrice, property?.currencyId);
  const currency = property?.currencyId;

  return (
    <NavLink
      to={`/propiedades/${property?.id}`}
      onMouseEnter={() => prefetchProperty?.(property?.id)}
      className="group block overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative h-56 w-full overflow-hidden md:h-64">
        {cover ? (
          <img
            src={cover}
            alt={property?.propertyTitle ?? "Propiedad"}
            className="
        h-full
        w-full
        object-cover
        transition
        duration-500
        group-hover:scale-[1.03]
      "
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-zinc-100 text-sm text-zinc-500">
            Sin imagen
          </div>
        )}

        {/* Overlay oscuro */}
        <div
          className="
      absolute
      inset-0
      bg-black/40
      opacity-0
      transition
      duration-300
      group-hover:opacity-100
      shadow-2xl
    "
        />

        {/* Icono Eye */}
        <div
          className="
      pointer-events-none
      absolute
      inset-0
      flex
      items-center
      justify-center
      opacity-0
      transition
      duration-300
      group-hover:opacity-100
    "
        >
          <div
            className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-full
        bg-white
        shadow-lg
        backdrop-blur
      "
          >
            <FiEye className="text-xl text-zinc-900" />
          </div>
        </div>

        {/* Gradiente inferior (se mantiene) */}
        <div className="absolute inset-0 bg-linear-to-t from-black/35 via-black/10 to-transparent" />
      </div>

      <div className="p-4 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-base font-extrabold leading-snug text-zinc-900 md:text-lg">
            {property?.propertyTitle}
          </h3>

          {price ? (
            <div className="shrink-0 rounded-full bg-zinc-900 px-3 py-1 text-xs font-bold text-white">
              {price} {currency}
            </div>
          ) : null}
        </div>

        <div className="mt-2 flex items-center gap-2 text-sm text-zinc-600">
          <FiMapPin className="text-zinc-500" />
          <span className="line-clamp-1">
            {locationText || "Ubicación por confirmar"}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-zinc-100 px-3 py-1 font-semibold text-zinc-700">
            {property?.typeOfOperationId || "Operación"}
          </span>
          <span className="rounded-full bg-zinc-100 px-3 py-1 font-semibold text-zinc-700">
            {property?.typeOfPropertyId || "Inmueble"}
          </span>

          {property?.highlighted ? (
            <span className="rounded-full bg-amber-500/10 px-3 py-1 font-bold text-amber-600">
              Destacada
            </span>
          ) : null}
        </div>
      </div>
    </NavLink>
  );
};

export default PropertyCard;
