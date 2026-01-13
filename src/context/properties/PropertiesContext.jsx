import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useMemo } from "react";
import {
  getProperties,
  getPropertyById,
} from "../../services/properties/properties.service";
import { useFilterProperties } from "../filters/FilterPropertiesContext";

const PropertiesContext = createContext(null);

const propertiesKeys = {
  all: ["properties"],
  list: (params) => ["properties", "list", params],
  detail: (id) => ["properties", "detail", String(id)],
};

const PropertiesProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const { sanitizedFilters } = useFilterProperties();

  const listQuery = useQuery({
    queryKey: propertiesKeys.list(sanitizedFilters),
    queryFn: () => getProperties(sanitizedFilters),
    keepPreviousData: true,
  });

  const prefetchProperty = useCallback(
    async (id) => {
      if (!id) return;
      await queryClient.prefetchQuery({
        queryKey: propertiesKeys.detail(id),
        queryFn: () => getPropertyById(id),
        staleTime: 60_000,
      });
    },
    [queryClient]
  );

  const value = useMemo(
    () => ({
      properties: listQuery.data?.data ?? [],
      meta: listQuery.data?.meta ?? null,
      isLoading: listQuery.isLoading,
      isFetching: listQuery.isFetching,
      isError: listQuery.isError,
      error: listQuery.error,
      refetch: listQuery.refetch,
      prefetchProperty,
      queryKey: listQuery.queryKey,
    }),
    [listQuery, prefetchProperty]
  );

  return (
    <PropertiesContext.Provider value={value}>
      {children}
    </PropertiesContext.Provider>
  );
};

export default PropertiesProvider;

// eslint-disable-next-line react-refresh/only-export-components
export const useProperties = () => {
  const ctx = useContext(PropertiesContext);
  if (!ctx)
    throw new Error("useProperties must be used within PropertiesProvider");
  return ctx;
};

// Hook para detalle (puede usarse en /propiedades/:id)
// eslint-disable-next-line react-refresh/only-export-components
export const useProperty = (id) => {
  return useQuery({
    queryKey: propertiesKeys.detail(id),
    queryFn: () => getPropertyById(id),
    enabled: Boolean(id),
  });
};
