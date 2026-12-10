import { useEffect, useState } from "react";
import api from "../../Services/api";
import "./notifications.css";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const unread = notifications.filter((item) => !item.read).length;

  useEffect(() => {
    api.get("/api/notifications")
      .then((response) => setNotifications(response.data))
      .catch((error) => setMessage(error.message))
      .finally(() => setLoading(false));
  }, []);

  async function markRead(id) {
    try {
      const response = await api.put(`/api/notifications/${id}/read`);
      setNotifications(notifications.map((item) => item.id === id ? response.data : item));
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function markAllRead() {
    try {
      await api.put("/api/notifications/read-all");
      setNotifications(notifications.map((item) => ({ ...item, read: true })));
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div className="page-container notifications-page">
      <div className="page-heading"><div><h1>Notifications</h1><p>Important transport updates for your account.</p></div><button className="primary-action" onClick={markAllRead}>Mark all as read</button></div>
      <div className="notification-summary"><span>{notifications.length} total</span><strong>{unread} unread</strong></div>
      {loading && <p>Loading notifications...</p>}
      {!loading && message && <p className="page-error">{message}</p>}
      {!loading && notifications.length === 0 && <p>No notifications yet.</p>}
      {!loading && <div className="notification-list">{notifications.map((item) => <article className={item.read ? "notification-card" : "notification-card unread"} key={item.id}><div className="notification-type">RouteX</div><div><h2>Transport update</h2><p>{item.message}</p><small>{new Date(item.dateTime).toLocaleString()}</small></div>{!item.read && <button onClick={() => markRead(item.id)}>Mark as read</button>}</article>)}</div>}
    </div>
  );
}

export default Notifications;
