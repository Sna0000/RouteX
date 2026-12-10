import api from "./api";

export function getLatestLocation(busId) {
  return api.get(`/api/tracking/buses/${busId}`);
}

export function startTrip() {
  return api.post("/api/tracking/start");
}

export function updateLocation(latitude, longitude) {
  return api.post("/api/tracking/location", { latitude, longitude });
}

export function endTrip() {
  return api.post("/api/tracking/end");
}
