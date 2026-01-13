import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const FilterPropertiesContext = createContext(null);

const INITIAL_FILTERS = {
  limit: 10,
  page: 1,

  TypeOfPropertyId: "",
  TypeOfOperationId: "",

  addressRegionId: "",
  addressComunaId: "",

  bedrooms: "",
  bathrooms: "",
};

const sanitizeFilters = (obj) => {
  const clean = {};
  Object.entries(obj || {}).forEach(([k, v]) => {
    // mantenemos limit/page siempre
    if (k === "limit" || k === "page") {
      clean[k] = Number(v) || (k === "limit" ? 10 : 1);
      return;
    }

    // omitimos vacíos
    if (v === undefined || v === null || v === "") return;

    clean[k] = v;
  });
  return clean;
};

const FilterPropertiesProvider = ({ children }) => {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const setFilterField = useCallback((field, value) => {
    setFilters((prev) => ({
      ...prev,
      page: field === "page" ? value : 1, // cada cambio reinicia página
      [field]: value,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const sanitized = useMemo(() => sanitizeFilters(filters), [filters]);

  const value = useMemo(
    () => ({
      filters,
      sanitizedFilters: sanitized,
      setFilters,
      setFilterField,
      resetFilters,
      INITIAL_FILTERS,
    }),
    [filters, sanitized, setFilterField, resetFilters]
  );

  return (
    <FilterPropertiesContext.Provider value={value}>
      {children}
    </FilterPropertiesContext.Provider>
  );
};

export default FilterPropertiesProvider;

// eslint-disable-next-line react-refresh/only-export-components
export const useFilterProperties = () => {
  const ctx = useContext(FilterPropertiesContext);
  if (!ctx)
    throw new Error(
      "useFilterProperties must be used within FilterPropertiesProvider"
    );
  return ctx;
};
