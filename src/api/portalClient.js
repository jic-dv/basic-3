import { createHttpClient } from "./http";

const BASE_URL =
  import.meta.env.VITE_PORTAL_BASE_URL || "https://api.procanje.app";

export const portalKeyClient = createHttpClient({
  baseURL: BASE_URL,
  headers: {
    "USER-PORTAL-KEY": import.meta.env.VITE_USER_PORTAL_KEY,
  },
});

export const apiKeyClient = createHttpClient({
  baseURL: BASE_URL,
  headers: {
    "X-API-KEY": import.meta.env.VITE_X_API_KEY || "apikey",
  },
});
