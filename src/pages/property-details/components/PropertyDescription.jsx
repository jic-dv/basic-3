const PropertyDescription = ({ property }) => {
  const html = property?.propertyDescription || "";

  return (
    <div>
      <h2 className="text-lg font-extrabold text-zinc-900">Descripción</h2>

      {html ? (
        <div
          className="prose prose-zinc mt-4 max-w-none"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <p className="mt-3 text-sm text-zinc-500">Sin descripción.</p>
      )}

      {property?.propertyDescriptionInExchange ? (
        <div className="mt-8">
          <h3 className="text-base font-extrabold text-zinc-900">
            Condiciones / Intercambio
          </h3>
          <div
            className="prose prose-zinc mt-3 max-w-none"
            dangerouslySetInnerHTML={{
              __html: property.propertyDescriptionInExchange,
            }}
          />
        </div>
      ) : null}
    </div>
  );
};

export default PropertyDescription;
