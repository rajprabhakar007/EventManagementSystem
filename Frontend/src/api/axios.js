import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});


let isRefreshing = false;

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;


    if (!error.response) {
      return Promise.reject(error);
    }

    const status = error.response.status;
    const url = originalRequest.url || "";


    if (
      url.includes("/auth/login") ||
      url.includes("/auth/register") ||
      url.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }


    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;


      if (isRefreshing) {
        return Promise.reject(error);
      }

      isRefreshing = true;

      try {

        await axiosInstance.post("/auth/refresh");

        isRefreshing = false;


        return axiosInstance(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;


        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;