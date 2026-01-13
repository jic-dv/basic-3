const yesNo = (v) => (v ? "Sí" : "No");

const PropertyFeatures = ({ property }) => {
  const c = property?.characteristics ?? {};
  const address = property?.address ?? {};

  const main = [
    { label: "Superficie", value: c.surface ? `${c.surface} m²` : "" },
    { label: "Dormitorios", value: c.bedrooms || "" },
    { label: "Baños", value: c.bathrooms || "" },
    { label: "Privados", value: c.numberOfPrivate || "" },
    { label: "Estacionamientos", value: c.numberOfParkingSpaces || "" },
    { label: "Aire acondicionado", value: yesNo(c.hasAirConditioning) },
    { label: "Ascensor", value: yesNo(c.hasElevator) },
    { label: "Seguridad", value: yesNo(c.hasSecurity) },
  ].filter((x) => x.value !== "");

  return (
    <div>
      <h2 className="text-lg font-extrabold text-zinc-900">Detalles</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {main.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-3"
          >
            <p className="text-xs font-bold text-zinc-500">{item.label}</p>
            <p className="mt-1 text-sm font-extrabold text-zinc-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {address?.addressPublic ? (
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3">
          <p className="text-xs font-bold text-zinc-500">Dirección</p>
          <p className="mt-1 text-sm font-semibold text-zinc-800">
            {address.addressPublic}
          </p>
          {address.references ? (
            <p className="mt-1 text-sm text-zinc-600">{address.references}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export default PropertyFeatures;
