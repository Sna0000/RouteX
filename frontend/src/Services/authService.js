import api from "./api";

export function signup(data) {
  return api.post("/api/auth/signup", data);
}

export function login(email, password) {
  return api.post("/api/auth/login", { email, password });
}

export function logout() {
  return api.post("/api/auth/logout");
}

export function getProfile() {
  return api.get("/api/auth/me");
}

export function updateProfile(data) {
  return api.put("/api/auth/me", data);
}
