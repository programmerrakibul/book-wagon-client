import { TOKEN_STORAGE_KEY } from "@/config/constants";
import { logoutUser } from "@/store/use-auth-store";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_SERVER_URL}`,
  withCredentials: true,
});


axiosInstance.interceptors.request.use((config) => {
  const getToken = () => localStorage.getItem(TOKEN_STORAGE_KEY);
  const token = getToken();

  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (res) => {
    return res;
  },
  (err) => {
    if (err.status === 401 || err.status === 403) {
      logoutUser();
      window.location.replace("/auth/login");
    }

    return Promise.reject(err);
  },
);

export default axiosInstance;
