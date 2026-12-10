import { useEffect, useState } from "react";
import api from "../../Services/api";
import "./busdetails.css";

function BusDetails() {
  const role = localStorage.getItem("userRole") || "STUDENT";
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ busNumber: "", registrationNumber: "", model: "", capacity: "", driverId: "", driverName: "", driverContact: "", status: "Active" });

  useEffect(() => {
    api.get("/api/buses")
      .then((response) => setBuses(response.data))
      .catch((error) => setMessage(error.message))
      .finally(() => setLoading(false));
  }, []);

  function changeForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function saveBus(event) {
    event.preventDefault();
    try {
      const request = { ...form, capacity: Number(form.capacity), driverId: form.driverId ? Number(form.driverId) : null };
      if (editingId) {
        const response = await api.put(`/api/buses/${editingId}`, request);
        setBuses(buses.map((bus) => bus.id === editingId ? response.data : bus));
      } else {
        const response = await api.post("/api/buses", request);
        setBuses([...buses, response.data]);
      }
      setForm({ busNumber: "", registrationNumber: "", model: "", capacity: "", driverId: "", driverName: "", driverContact: "", status: "Active" });
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      setMessage(error.message);
    }
  }

  function editBus(bus) {
    setForm(bus);
    setEditingId(bus.id);
    setShowForm(true);
  }

  async function deleteBus(id) {
    try {
      await api.delete(`/api/buses/${id}`);
      setBuses(buses.filter((bus) => bus.id !== id));
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div className="page-container bus-page">
      <div className="page-heading"><div><h1>Bus Details</h1><p>View assigned buses and transport information.</p></div>{role === "ADMIN" && <button className="primary-action" onClick={() => setShowForm(!showForm)}>{showForm ? "Close Form" : "+ Add Bus"}</button>}</div>
      {showForm && <form className="bus-form" onSubmit={saveBus}>
        <input name="busNumber" value={form.busNumber} onChange={changeForm} placeholder="Bus number" required />
        <input name="registrationNumber" value={form.registrationNumber} onChange={changeForm} placeholder="Registration number" required />
        <input name="model" value={form.model} onChange={changeForm} placeholder="Bus model" required />
        <input name="capacity" type="number" value={form.capacity} onChange={changeForm} placeholder="Capacity" required />
        <input name="driverId" type="number" value={form.driverId} onChange={changeForm} placeholder="Driver user ID" />
        <input name="driverName" value={form.driverName} onChange={changeForm} placeholder="Driver name" />
        <input name="driverContact" value={form.driverContact} onChange={changeForm} placeholder="Driver contact" />
        <select name="status" value={form.status} onChange={changeForm}><option>Active</option><option>Maintenance</option><option>Inactive</option></select>
        <button type="submit">{editingId ? "Save Changes" : "Add Bus"}</button>
      </form>}
      {loading && <p>Loading buses...</p>}
      {!loading && message && <p className="page-error">{message}</p>}
      {!loading && buses.length === 0 && <p>No buses have been added yet.</p>}
      {!loading && <div className="bus-grid">{buses.map((bus) => <article className="bus-card" key={bus.id}><div className="bus-card-head"><span className="bus-icon">BUS</span><span className={bus.status === "Active" ? "status active" : "status"}>{bus.status}</span></div><h2>{bus.busNumber}</h2><p><span>Registration</span><strong>{bus.registrationNumber}</strong></p><p><span>Model</span><strong>{bus.model}</strong></p><p><span>Capacity</span><strong>{bus.capacity} seats</strong></p><p><span>Driver</span><strong>{bus.driverName || `User ${bus.driverId || "-"}`}</strong></p><p><span>Contact</span><strong>{bus.driverContact || "-"}</strong></p>{role === "ADMIN" && <div className="card-actions"><button onClick={() => editBus(bus)}>Edit</button><button className="delete" onClick={() => deleteBus(bus.id)}>Delete</button></div>}</article>)}</div>}
    </div>
  );
}

export default BusDetails;
