import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useFilterProperties } from "../../context/filters/FilterPropertiesContext";
import propertiesData from "../../data/properties-data/properties-data-01";
import PropertiesFilters from "./components/PropertiesFilters";
import PropertiesList from "./components/PropertiesList";
import PropertiesPagination from "./components/PropertiesPagination";

const pick = (v) => (v == null ? "" : String(v));

const parseFiltersFromSearchParams = (sp) => ({
  TypeOfOperationId: pick(sp.get("TypeOfOperationId")),
  TypeOfPropertyId: pick(sp.get("TypeOfPropertyId")),
  addressRegionId: pick(sp.get("addressRegionId")),
  addressComunaId: pick(sp.get("addressComunaId")),
  bedrooms: pick(sp.get("bedrooms")),
  bathrooms: pick(sp.get("bathrooms")),
  page: Number(sp.get("page") ?? 1),
  limit: Number(sp.get("limit") ?? 10),
});

const areFiltersEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const PropertiesPage = () => {
  const [searchParams] = useSearchParams();
  const { filters, setFilters, INITIAL_FILTERS } = useFilterProperties();

  const urlFilters = useMemo(
    () => ({
      ...INITIAL_FILTERS,
      ...parseFiltersFromSearchParams(searchParams),
    }),

    // eslint-disable-next-line react-hooks/exhaustive-deps
    [searchParams.toString()]
  );

  useEffect(() => {
    if (areFiltersEqual(filters, urlFilters)) return;

    setFilters(urlFilters);
  }, [filters, setFilters, urlFilters]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 md:px-6 mt-24">
      <div className="mb-6">
        {propertiesData.content?.main?.section1?.title && (
          <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 md:text-3xl">
            {propertiesData.content.main.section1.title}
          </h1>
        )}

        {propertiesData.content?.main?.section1?.description && (
          <p className="mt-1 text-sm text-zinc-500">
            {propertiesData.content.main.section1.description}
          </p>
        )}
      </div>

      <section className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm md:p-6">
        <PropertiesFilters />
      </section>

      <section className="mt-8">
        <PropertiesList />
      </section>

      <section className="mt-8">
        <PropertiesPagination />
      </section>
    </div>
  );
};

export default PropertiesPage;
