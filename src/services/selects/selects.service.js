import { apiKeyClient } from "../../api/portalClient";

export const getPortalSelects = async () => {
  const { data } = await apiKeyClient.get("/portal-selects");
  return data; // { businessTypes, propertyTypes, regions }
};

export const getCommunesByStateId = async (stateId) => {
  if (!stateId) return [];
  const { data } = await apiKeyClient.get("/portal-selects/communes", {
    params: { stateId },
  });
  return data; // [{id,name,stateId}]
};
