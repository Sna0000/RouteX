import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../Services/api";
import { getProfile, logout as logoutRequest } from "../../Services/authService";
import { endTrip, startTrip, updateLocation } from "../../Services/trackingService";
import Tracking from "../Tracking/tracking";
import BusDetails from "../BusDetails/busdetails";
import Schedule from "../Schedule/schedule";
import Notifications from "../Notifications/notifications";
import Profile from "../Profile/profile";
import "./dashboard.css";

const menuItems = {
  STUDENT: [
    { label: "Overview", page: "overview", icon: "⌂" },
    { label: "Live Tracking", page: "tracking", icon: "◎" },
    { label: "Bus Details", page: "bus", icon: "▣" },
    { label: "Schedule", page: "schedule", icon: "◷" },
    { label: "Notifications", page: "notifications", icon: "!" },
    { label: "Profile", page: "profile", icon: "○" }
  ],
  PARENT: [
    { label: "Overview", page: "overview", icon: "⌂" },
    { label: "Live Tracking", page: "tracking", icon: "◎" },
    { label: "Bus Details", page: "bus", icon: "▣" },
    { label: "Schedule", page: "schedule", icon: "◷" },
    { label: "Notifications", page: "notifications", icon: "!" },
    { label: "Profile", page: "profile", icon: "○" }
  ],
  DRIVER: [
    { label: "Overview", page: "overview", icon: "⌂" },
    { label: "Live Tracking", page: "tracking", icon: "◎" },
    { label: "Bus Details", page: "bus", icon: "▣" },
    { label: "Schedule", page: "schedule", icon: "◷" },
    { label: "Notifications", page: "notifications", icon: "!" },
    { label: "Profile", page: "profile", icon: "○" }
  ],
  ADMIN: [
    { label: "Overview", page: "overview", icon: "⌂" },
    { label: "Live Tracking", page: "tracking", icon: "◎" },
    { label: "Bus Details", page: "bus", icon: "▣" },
    { label: "Routes", page: "routes", icon: "↗" },
    { label: "Schedule", page: "schedule", icon: "◷" },
    { label: "Notifications", page: "notifications", icon: "!" },
    { label: "Profile", page: "profile", icon: "○" }
  ]
};

function InfoCard({ label, value, note }) {
  return <article className="dashboard-card"><p>{label}</p><h3>{value}</h3><span>{note}</span></article>;
}

function Dashboard({ page = "overview" }) {
  const navigate = useNavigate();
  const role = localStorage.getItem("userRole") || "STUDENT";
  const name = localStorage.getItem("userName") || "RouteX User";
  const [activePage, setActivePage] = useState(page);
  const [tripStatus, setTripStatus] = useState("Not started");
  const [locationMessage, setLocationMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [buses, setBuses] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const profileResponse = await getProfile();
        setProfile(profileResponse.data);
        localStorage.setItem("assignedBusId", profileResponse.data.assignedBusId || "");
        const requests = [api.get("/api/buses"), api.get("/api/schedules")];
        if (profileResponse.data.role === "ADMIN") requests.push(api.get("/api/users"));
        const responses = await Promise.all(requests);
        setBuses(responses[0].data);
        setSchedules(responses[1].data);
        if (responses[2]) setUsers(responses[2].data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  function openPage(nextPage) {
    setActivePage(nextPage);
    setMenuOpen(false);
    const paths = {
      overview: "/dashboard", tracking: "/tracking", bus: "/bus-details",
      routes: "/dashboard", schedule: "/schedule", notifications: "/notifications", profile: "/profile"
    };
    navigate(paths[nextPage]);
  }

  async function logout() {
    try {
      await logoutRequest();
    } catch {
      // Local logout still clears the browser session if the server is unavailable.
    }
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/login");
  }

  function shareLocation() {
    if (!navigator.geolocation) {
      setLocationMessage("Location is not supported by this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          await updateLocation(position.coords.latitude, position.coords.longitude);
          setLocationMessage(`Location shared: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
        } catch (requestError) {
          setLocationMessage(requestError.message);
        }
      },
      () => setLocationMessage("Location permission was not granted.")
    );
  }

  async function changeTrip(status) {
    try {
      if (status === "started") await startTrip();
      if (status === "ended") await endTrip();
      setTripStatus(status === "started" ? "Trip started" : "Trip ended");
    } catch (requestError) {
      setLocationMessage(requestError.message);
    }
  }

  function showOverview() {
    if (role === "ADMIN") {
      return <>
        <DashboardHeading title={`Welcome, ${name}`} subtitle="Manage college transport operations from one place." role={role} />
        <div className="dashboard-grid four"><InfoCard label="Total students" value={users.filter((user) => user.role === "STUDENT").length} note="Registered accounts" /><InfoCard label="Total buses" value={buses.length} note={`${buses.filter((bus) => bus.status === "Active").length} active`} /><InfoCard label="Total drivers" value={users.filter((user) => user.role === "DRIVER").length} note="Registered drivers" /><InfoCard label="Active trips" value={buses.filter((bus) => bus.status === "Active").length} note="Active buses" /></div>
        <section className="dashboard-panel"><h2>Management shortcuts</h2><p>Use the sidebar to manage buses, schedules, notifications and profiles. Demo data is stored in the frontend.</p><div className="quick-links"><button onClick={() => openPage("bus")}>Manage buses</button><button onClick={() => openPage("schedule")}>Manage schedules</button><button onClick={() => openPage("notifications")}>Send notifications</button><button onClick={() => openPage("profile")}>Admin profile</button></div></section>
      </>;
    }

    if (role === "DRIVER") {
      return <>
        <DashboardHeading title={`Welcome, ${name}`} subtitle="Manage your assigned trip and route." role={role} />
        <div className="dashboard-grid two"><InfoCard label="Driver ID" value={profile?.id || "-"} note="Registered driver" /><InfoCard label="Assigned bus" value={buses.find((bus) => bus.id === profile?.assignedBusId)?.busNumber || "Not assigned"} note="Assigned bus" /></div>
        <section className="dashboard-panel"><h2>Today's route</h2><p><strong>Trip status:</strong> {tripStatus}</p><div className="quick-links"><button onClick={() => changeTrip("started")}>Start Trip</button><button onClick={() => changeTrip("ended")}>End Trip</button><button onClick={shareLocation}>Share Location</button></div>{locationMessage && <p className="success-message">{locationMessage}</p>}</section>
        <section className="dashboard-panel"><h2>Student status</h2><div className="status-row"><span>Student pickup</span><strong>18 completed</strong></div><div className="status-row"><span>Student drop</span><strong>12 completed</strong></div></section>
      </>;
    }

    if (role === "PARENT") {
      return <>
        <DashboardHeading title={`Welcome, ${name}`} subtitle="Follow your child's college transport journey." role={role} />
        <div className="dashboard-grid two"><InfoCard label="Linked student" value={users.find((user) => user.id === profile?.linkedStudentId)?.name || "Not linked"} note="Linked account" /><InfoCard label="Assigned bus" value={buses.find((bus) => bus.id === profile?.assignedBusId)?.busNumber || "Not assigned"} note="Assigned bus" /></div>
        <section className="dashboard-panel"><h2>Live journey information</h2><p><strong>Current location:</strong> Sector 22, Chandigarh</p><p><strong>Estimated arrival:</strong> 8:25 AM</p><p><strong>Pickup status:</strong> Student boarded at 7:42 AM</p><p><strong>Drop status:</strong> Awaiting college arrival</p></section>
        <section className="dashboard-panel safety-panel"><h2>Safety update</h2><p>Your child has boarded the assigned bus. RouteX will show the next update when the bus reaches the college.</p></section>
      </>;
    }

    return <>
      <DashboardHeading title={`Welcome, ${name}`} subtitle="Your college transport information is ready." role={role} />
      <div className="dashboard-grid two"><InfoCard label="Registration number" value={`REG-${profile?.id || "-"}`} note="Student account" /><InfoCard label="Assigned bus" value={buses.find((bus) => bus.id === profile?.assignedBusId)?.busNumber || "Not assigned"} note="Assigned bus" /></div>
      <section className="dashboard-panel"><h2>Today's journey</h2><div className="detail-list"><p><strong>Driver:</strong> {buses.find((bus) => bus.id === profile?.assignedBusId)?.driverName || "-"}</p><p><strong>Pickup stop:</strong> {schedules.find((item) => item.bus?.id === profile?.assignedBusId)?.pickupStop || "-"}</p><p><strong>Drop stop:</strong> {schedules.find((item) => item.bus?.id === profile?.assignedBusId)?.dropStop || "-"}</p></div></section>
      <section className="dashboard-panel"><h2>Today's schedule</h2><div className="status-row"><span>Morning pickup</span><strong>{schedules.find((item) => item.bus?.id === profile?.assignedBusId)?.pickupTime || "-"}</strong></div><div className="status-row"><span>College arrival</span><strong>{schedules.find((item) => item.bus?.id === profile?.assignedBusId)?.dropTime || "-"}</strong></div></section>
    </>;
  }

  function showPage() {
    if (activePage === "tracking") return <Tracking />;
    if (activePage === "bus") return <BusDetails />;
    if (activePage === "schedule") return <Schedule />;
    if (activePage === "notifications") return <Notifications />;
    if (activePage === "profile") return <Profile />;
    if (activePage === "routes") return <RouteManager />;
    return showOverview();
  }

  return (
    <div className="dashboard-layout">
      <aside className={menuOpen ? "dashboard-sidebar open" : "dashboard-sidebar"}>
        <div className="dashboard-brand"><span>R</span><div><strong>RouteX</strong><small>Smart Transport</small></div></div>
        <p className="menu-title">MAIN MENU</p>
        <nav>{menuItems[role].map((item) => <button key={item.page} className={activePage === item.page ? "menu-item active" : "menu-item"} onClick={() => openPage(item.page)}><span>{item.icon}</span>{item.label}</button>)}</nav>
        <button className="logout-button" onClick={logout}>Logout</button>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-topbar"><button onClick={() => setMenuOpen(!menuOpen)}>Menu</button><div><span>{role} account</span><strong>{name}</strong></div></header>
        <div className="dashboard-content">{loading ? <p>Loading dashboard...</p> : error ? <p className="page-error">{error}</p> : showPage()}</div>
      </main>
    </div>
  );
}

function RouteManager() {
  const [routes, setRoutes] = useState([]);
  const [form, setForm] = useState({ routeName: "", startingPoint: "", destination: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/api/routes").then((response) => setRoutes(response.data)).catch((error) => setMessage(error.message));
  }, []);

  async function addRoute(event) {
    event.preventDefault();
    try {
      const response = await api.post("/api/routes", form);
      setRoutes([...routes, response.data]);
      setForm({ routeName: "", startingPoint: "", destination: "" });
    } catch (error) {
      setMessage(error.message);
    }
  }

  return <div className="page-container"><div className="page-heading"><div><h1>Route Management</h1><p>Add and view college bus routes.</p></div></div><form className="route-form" onSubmit={addRoute}><input value={form.routeName} onChange={(event) => setForm({ ...form, routeName: event.target.value })} placeholder="Route name" required /><input value={form.startingPoint} onChange={(event) => setForm({ ...form, startingPoint: event.target.value })} placeholder="Starting point" required /><input value={form.destination} onChange={(event) => setForm({ ...form, destination: event.target.value })} placeholder="Destination" required /><button>Add Route</button></form>{message && <p className="page-error">{message}</p>}<div className="route-list">{routes.map((route) => <article key={route.id}><h2>{route.routeName}</h2><p>{route.startingPoint} to {route.destination}</p></article>)}</div></div>;
}

function DashboardHeading({ title, subtitle, role }) {
  return <div className="dashboard-heading"><div><h1>{title}</h1><p>{subtitle}</p></div><span>{role}</span></div>;
}

export default Dashboard;
