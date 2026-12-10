import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: true
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message
      || Object.values(error.response?.data || {})[0]
      || "Unable to connect to the server.";
    return Promise.reject(new Error(message));
  }
);

export default api;
