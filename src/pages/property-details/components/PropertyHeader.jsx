import { useMemo } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { IoBedOutline, IoWaterOutline } from "react-icons/io5";
import { PiRulerLight } from "react-icons/pi";
import { TbRulerMeasure } from "react-icons/tb";
import { formatPrice } from "../../../utils/format-price";

const toValue = (v) => {
  if (v == null) return null;
  const s = String(v).trim();
  return s ? s : null;
};

const PropertyHeader = ({ property }) => {
  const title = property?.propertyTitle ?? "Propiedad";
  const op = property?.typeOfOperationId ?? "";
  const type = property?.typeOfPropertyId ?? "";
  const city = property?.address?.city?.name ?? "";
  const state = property?.address?.state?.name ?? "";
  const price = formatPrice(property?.currencyId, property?.propertyPrice);

  const characteristics = useMemo(() => {
    const ch = property?.characteristics || {};

    return [
      {
        id: "bedrooms",
        label: "Dorm",
        icon: IoBedOutline,
        value: toValue(ch.bedrooms),
      },
      {
        id: "bathrooms",
        label: "Baños",
        icon: IoWaterOutline,
        value: toValue(ch.bathrooms),
      },
      {
        id: "constructed",
        label: "m² cons",
        icon: TbRulerMeasure,
        value: toValue(ch.constructedSurface),
      },
      {
        id: "useful",
        label: "m² útiles",
        icon: PiRulerLight,
        value: toValue(ch.surface),
      },
    ].filter((item) => item.value);
  }, [property]);

  return (
    <div>
      <p className="text-xs font-bold text-zinc-500">
        {op} {type ? `· ${type}` : ""}
      </p>

      <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-900 md:text-3xl">
        {title}
      </h1>

      <p className="flex items-center mt-2 text-sm font-semibold text-zinc-600">
        <FaMapMarkerAlt className="mr-1 text-brand-600" />

        <div>
          {city}
          {city && state ? ", " : ""}
          {state}
        </div>
      </p>

      <p className="mt-4 text-xl font-extrabold text-zinc-900">{price}</p>

      {/* Características clave (sutiles) */}
      {characteristics.length > 0 && (
        <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-600">
          {characteristics.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id} className="flex items-center gap-1.5">
                <Icon className="h-4 w-4 text-zinc-400" />
                <span className="font-semibold text-zinc-800">
                  {item.value}
                </span>
                <span className="text-zinc-500">{item.label}</span>
              </li>
            );
          })}
        </ul>
      )}

      {property?.observations && (
        <p className="mt-4 whitespace-pre-line text-sm text-zinc-600">
          {property.observations}
        </p>
      )}
    </div>
  );
};

export default PropertyHeader;
