import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000", // seu backend escolar
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // 401 no login = senha errada: a tela de login mostra a mensagem, sem recarregar.
    // 401 em qualquer outra chamada = sessão expirada ou usuário bloqueado.
    const ehLogin = error.config?.url?.includes("/login");
    if (error.response?.status === 401 && !ehLogin) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

export default api;
