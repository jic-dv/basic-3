import { portalKeyClient } from "../../api/portalClient";

const ENDPOINT = "/properties-portal-key";

export const getProperties = async (params = {}) => {
  // params: { limit, page, TypeOfPropertyId, TypeOfOperationId, addressRegionId, addressComunaId, bedrooms, bathrooms }
  const { data } = await portalKeyClient.get(ENDPOINT, { params });
  return data; // { data: [], meta: {} }
};

export const getPropertyById = async (id) => {
  if (!id) throw new Error("Property id is required");
  const { data } = await portalKeyClient.get(`${ENDPOINT}/${id}`);
  return data; // según backend: suele ser { data: {...} } o directamente {...}
};
