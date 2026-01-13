import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getPropertyById } from "../../services/properties/properties.service";

import Container from "../../components/ui/Container";
import ImageGalleryCarousel from "./components/ImageGalleryCarousel";
import PropertyContactCard from "./components/PropertyContactCard";
import PropertyDescription from "./components/PropertyDescription";
import PropertyFeatures from "./components/PropertyFeatures";
import PropertyHeader from "./components/PropertyHeader";
import PropertyLocationMap from "./components/PropertyLocationMap";
import PropertyShareActions from "./components/PropertyShareActions";

const PropertyDetails = () => {
  const { id } = useParams();

  const {
    data: property,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["property-details", id],
    queryFn: () => getPropertyById(id),
    enabled: Boolean(id),
    staleTime: 5 * 60_000,
  });

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 md:px-6">
        <div className="h-8 w-56 animate-pulse rounded-xl bg-zinc-200" />
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 h-105 animate-pulse rounded-3xl bg-zinc-200" />
          <div className="lg:col-span-4 h-105 animate-pulse rounded-3xl bg-zinc-200" />
        </div>
      </div>
    );
  }

  if (isError || !property) {
    return (
      <Container className="mx-auto w-full max-w-7xl px-4 pb-14 md:px-6 pt-34 flex justify-center items-center">
        <p className="text-sm font-semibold text-brand-600">
          Propiedad no encontrada.
        </p>
      </Container>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 md:px-6 mt-24">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Izquierda */}
        <section className="lg:col-span-8">
          <div className="rounded-3xl border border-zinc-200 bg-white p-3 shadow-sm">
            <ImageGalleryCarousel
              images={property.images ?? []}
              maxThumbs={6}
              height={420}
            />
          </div>
          <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <PropertyHeader property={property} />
            <div className="mt-4">
              <PropertyShareActions property={property} />
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <PropertyDescription property={property} />
          </div>

          <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <PropertyFeatures property={property} />
          </div>

          <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <PropertyLocationMap property={property} />
          </div>
        </section>

        {/* Derecha */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-6 space-y-6">
            <PropertyContactCard property={property} />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PropertyDetails;
