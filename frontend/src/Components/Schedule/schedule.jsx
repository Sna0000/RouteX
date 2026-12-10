import { useEffect, useState } from "react";
import api from "../../Services/api";
import "./schedule.css";

function Schedule() {
  const role = localStorage.getItem("userRole") || "STUDENT";
  const [schedules, setSchedules] = useState([]);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ busId: "", routeId: "", pickupStop: "", pickupTime: "", dropStop: "College Main Gate", dropTime: "" });

  useEffect(() => {
    Promise.all([api.get("/api/schedules"), api.get("/api/buses"), api.get("/api/routes")])
      .then(([scheduleResponse, busResponse, routeResponse]) => {
        setSchedules(scheduleResponse.data);
        setBuses(busResponse.data);
        setRoutes(routeResponse.data);
      })
      .catch((error) => setMessage(error.message))
      .finally(() => setLoading(false));
  }, []);

  function changeForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function addSchedule(event) {
    event.preventDefault();
    try {
      const response = await api.post("/api/schedules", {
        ...form,
        busId: Number(form.busId),
        routeId: Number(form.routeId)
      });
      setSchedules([...schedules, response.data]);
      setForm({ busId: "", routeId: "", pickupStop: "", pickupTime: "", dropStop: "College Main Gate", dropTime: "" });
      setShowForm(false);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div className="page-container schedule-page">
      <div className="page-heading"><div><h1>Bus Schedule</h1><p>View daily pickup and drop timings.</p></div>{role === "ADMIN" && <button className="primary-action" onClick={() => setShowForm(!showForm)}>{showForm ? "Close" : "+ Add Schedule"}</button>}</div>
      {showForm && <form className="schedule-form" onSubmit={addSchedule}>
        <select name="busId" value={form.busId} onChange={changeForm} required><option value="">Select bus</option>{buses.map((bus) => <option value={bus.id} key={bus.id}>{bus.busNumber}</option>)}</select>
        <select name="routeId" value={form.routeId} onChange={changeForm} required><option value="">Select route</option>{routes.map((route) => <option value={route.id} key={route.id}>{route.routeName}</option>)}</select>
        <input name="pickupStop" value={form.pickupStop} onChange={changeForm} placeholder="Pickup stop" required />
        <input name="pickupTime" type="time" value={form.pickupTime} onChange={changeForm} required />
        <input name="dropStop" value={form.dropStop} onChange={changeForm} placeholder="Drop stop" required />
        <input name="dropTime" type="time" value={form.dropTime} onChange={changeForm} required />
        <button type="submit">Save Schedule</button>
      </form>}
      {loading && <p>Loading schedules...</p>}
      {!loading && message && <p className="page-error">{message}</p>}
      {!loading && schedules.length === 0 && <p>No schedules have been added yet.</p>}
      {!loading && <div className="schedule-table-wrap"><table><thead><tr><th>Bus Number</th><th>Route Name</th><th>Pickup Stop</th><th>Pickup Time</th><th>Drop Stop</th><th>Drop Time</th><th>Driver</th></tr></thead><tbody>{schedules.map((item) => <tr key={item.id}><td>{item.bus?.busNumber}</td><td>{item.route?.routeName}</td><td>{item.pickupStop}</td><td>{item.pickupTime}</td><td>{item.dropStop}</td><td>{item.dropTime}</td><td>{item.bus?.driverName || "-"}</td></tr>)}</tbody></table></div>}
      <p className="page-note">Times shown are saved in the RouteX database.</p>
    </div>
  );
}

export default Schedule;
