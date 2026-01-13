import axios from "axios";

export const createHttpClient = ({ baseURL, headers = {} } = {}) => {
  const client = axios.create({
    baseURL,
    headers,
    timeout: 20000,
  });

  client.interceptors.response.use(
    (res) => res,
    (error) => {
      // Normaliza error para UI/React Query
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error?.message ||
        error?.message ||
        "Error inesperado";

      return Promise.reject({
        message,
        status: error?.response?.status,
        data: error?.response?.data,
      });
    }
  );

  return client;
};
