import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import api from "../../Services/api";
import { getLatestLocation } from "../../Services/trackingService";
import "./tracking.css";

function Tracking() {
  const mapElement = useRef(null);
  const mapObject = useRef(null);
  const marker = useRef(null);
  const [location, setLocation] = useState(null);
  const [bus, setBus] = useState(null);
  const [schedule, setSchedule] = useState(null);
  const busId = localStorage.getItem("assignedBusId");
  const [message, setMessage] = useState(busId ? "" : "No bus is assigned to this account.");

  useEffect(() => {
    if (!busId) {
      return undefined;
    }

    async function loadData() {
      try {
        const [busResponse, scheduleResponse] = await Promise.all([
          api.get(`/api/buses/${busId}`),
          api.get("/api/schedules")
        ]);
        setBus(busResponse.data);
        setSchedule(scheduleResponse.data.find((item) => item.bus?.id === Number(busId)) || null);
        const locationResponse = await getLatestLocation(busId);
        setLocation(locationResponse.data);
      } catch (error) {
        setMessage(error.message);
      }
    }

    loadData();
    const timer = setInterval(async () => {
      try {
        const response = await getLatestLocation(busId);
        setLocation(response.data);
        setMessage("");
      } catch (error) {
        setMessage(error.message);
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [busId]);

  useEffect(() => {
    if (!location || !mapElement.current) return;

    const point = [location.latitude, location.longitude];
    if (!mapObject.current) {
      mapObject.current = L.map(mapElement.current).setView(point, 15);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors"
      }).addTo(mapObject.current);
      marker.current = L.marker(point).addTo(mapObject.current);
    } else {
      marker.current.setLatLng(point);
      mapObject.current.panTo(point);
    }

    return () => {
      if (mapObject.current) {
        mapObject.current.remove();
        mapObject.current = null;
        marker.current = null;
      }
    };
  }, [location]);

  return (
    <div className="page-container tracking-page">
      <div className="page-heading"><div><h1>Live Bus Tracking</h1><p>Location is refreshed from the backend every 5 seconds.</p></div><span className="live-badge">● Live data</span></div>
      <div className="tracking-layout">
        <section className="live-map" aria-label="Live bus map">
          <div ref={mapElement} className="leaflet-map"></div>
          {!location && <p className="map-message">{message || "Waiting for the driver to share a location..."}</p>}
        </section>
        <aside className="tracking-info">
          <h2>Bus information</h2>
          <p><span>Bus number</span><strong>{bus?.busNumber || "-"}</strong></p>
          <p><span>Driver</span><strong>{bus?.driverName || "-"}</strong></p>
          <p><span>Status</span><strong className="green-text">{bus?.status || "-"}</strong></p>
          <p><span>Pickup stop</span><strong>{schedule?.pickupStop || "-"}</strong></p>
          <p><span>Drop stop</span><strong>{schedule?.dropStop || "-"}</strong></p>
          <p><span>Latest update</span><strong>{location ? new Date(location.updatedAt).toLocaleString() : "-"}</strong></p>
          {location && <p className="location-result">Latitude: {location.latitude}<br />Longitude: {location.longitude}</p>}
        </aside>
      </div>
      <section className="route-card"><h2>Route information</h2><p>{schedule?.route?.routeName || "No schedule is available."}</p><p>{schedule ? `${schedule.pickupStop} to ${schedule.dropStop}` : ""}</p></section>
    </div>
  );
}

export default Tracking;
