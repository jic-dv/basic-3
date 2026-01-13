import MapboxLanguage from "@mapbox/mapbox-gl-language";
import mapboxgl from "mapbox-gl";
import { useEffect, useMemo, useRef } from "react";
import { LuMapPin } from "react-icons/lu";
import MapGL, { Marker, NavigationControl, ScaleControl } from "react-map-gl";

import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const toNumOrNull = (v) => {
  if (v === "" || v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

const PropertyLocationMap = ({ property }) => {
  const mapRef = useRef(null);

  const address = property?.address;

  const addressLine = useMemo(() => {
    if (!address) return "Ubicación no disponible";

    const parts = [
      address.addressPublic,
      address.address,
      address.city?.name,
      address.state?.name,
      address.country?.name,
    ].filter(Boolean);

    return parts.length ? parts.join(", ") : "Ubicación no disponible";
  }, [address]);

  // Coordenadas REALES (sin fallback)
  const lat = useMemo(() => toNumOrNull(address?.lat), [address?.lat]);
  const lng = useMemo(() => toNumOrNull(address?.lng), [address?.lng]);

  const hasCoords = lat !== null && lng !== null;

  // Idioma ES + flyTo SOLO si hay coords
  useEffect(() => {
    if (!hasCoords) return;

    const m = mapRef.current?.getMap?.();
    if (!m) return;

    if (!m.__esControlAdded) {
      m.addControl(new MapboxLanguage({ defaultLanguage: "es" }));
      m.__esControlAdded = true;
    }

    m.flyTo({
      center: [lng, lat],
      zoom: 15,
      essential: true,
    });
  }, [hasCoords, lat, lng]);

  return (
    <div title="Ubicación">
      <div className="flex flex-col gap-3 text-sm text-slate-700">
        {/* Dirección */}
        <div className="flex items-center gap-2">
          <LuMapPin className="text-xl text-red-500" />
          <span>{addressLine}</span>
        </div>

        {/* Lat / Lng (sin confundir: si no existen, "No definida") */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
            Latitud: {hasCoords ? lat : "No definida"}
          </span>
          <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
            Longitud: {hasCoords ? lng : "No definida"}
          </span>
        </div>

        {/* Aviso si NO hay coords */}
        {!hasCoords && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-800">
            Esta propiedad no tiene una ubicación definida con coordenadas
            geográficas.
          </div>
        )}

        {/* Mapa SOLO si hay coords */}
        {hasCoords && (
          <div className="h-80 w-full rounded-xl overflow-hidden border border-gray-200">
            <MapGL
              ref={mapRef}
              mapStyle="mapbox://styles/mapbox/streets-v12"
              mapboxApiAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
              attributionControl
              initialViewState={{
                latitude: lat,
                longitude: lng,
                zoom: 15,
              }}
            >
              <NavigationControl position="top-right" />
              <ScaleControl position="bottom-left" />

              <Marker longitude={lng} latitude={lat} anchor="bottom">
                <div className="drop-shadow">
                  <svg
                    className="h-7 w-7"
                    viewBox="0 0 24 24"
                    fill="#1d4ed8"
                    stroke="white"
                    strokeWidth="1.5"
                  >
                    <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                  </svg>
                </div>
              </Marker>
            </MapGL>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyLocationMap;
