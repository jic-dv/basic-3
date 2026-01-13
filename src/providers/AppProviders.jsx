import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import FilterPropertiesProvider from "../context/filters/FilterPropertiesContext";
import PropertiesProvider from "../context/properties/PropertiesContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
});

const AppProviders = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <FilterPropertiesProvider>
        <PropertiesProvider>{children}</PropertiesProvider>
      </FilterPropertiesProvider>
    </QueryClientProvider>
  );
};

export default AppProviders;
