import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../../Services/authService";
import "./profile.css";

function Profile() {
  const role = localStorage.getItem("userRole") || "STUDENT";
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: localStorage.getItem("userName") || "RouteX User",
    email: localStorage.getItem("userEmail") || "user@example.com",
    phone: localStorage.getItem("userPhone") || "98765 43210",
    studentId: localStorage.getItem("studentId") || "REG-2024-CS-014",
    department: localStorage.getItem("department") || "Computer Science",
    course: localStorage.getItem("course") || "B.Tech",
    semester: localStorage.getItem("semester") || "5",
    pickup: localStorage.getItem("pickup") || "Sector 17",
    linkedStudent: localStorage.getItem("linkedStudent") || "Aarav Sharma",
    relationship: localStorage.getItem("relation") || "Parent",
    driverId: localStorage.getItem("driverId") || "DRV-204",
    licenceNumber: localStorage.getItem("licenceNumber") || "CH-2021-004522",
    adminId: localStorage.getItem("adminId") || "ADM-001",
    designation: localStorage.getItem("designation") || "Transport Administrator"
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then((response) => {
        const user = response.data;
        setForm((current) => ({
          ...current,
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          studentId: user.id ? `REG-${user.id}` : current.studentId
        }));
      })
      .catch((error) => setMessage(error.message))
      .finally(() => setLoading(false));
  }, []);

  function changeForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function saveProfile(event) {
    event.preventDefault();
    try {
      await updateProfile({ name: form.name, phone: form.phone });
      localStorage.setItem("userName", form.name);
      setEditing(false);
      setMessage("Profile saved successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  const fields = {
    STUDENT: [
      ["studentId", "Registration number"], ["department", "Department"], ["course", "Course"], ["semester", "Semester"], ["pickup", "Pickup stop"]
    ],
    PARENT: [
      ["linkedStudent", "Linked student"], ["studentId", "Student registration number"], ["relationship", "Relationship"]
    ],
    DRIVER: [
      ["driverId", "Driver ID"], ["licenceNumber", "Licence number"], ["pickup", "Assigned route"]
    ],
    ADMIN: [
      ["adminId", "Admin ID"], ["designation", "Designation"], ["department", "Department"]
    ]
  };

  return (
    <div className="page-container profile-page">
      <div className="page-heading"><div><h1>My Profile</h1><p>View and update your RouteX account details.</p></div><button className="primary-action" onClick={() => { setEditing(!editing); setMessage(""); }}>{editing ? "Cancel" : "Edit Profile"}</button></div>
      {loading && <p>Loading profile...</p>}
      {!loading && <section className="profile-card">
        <div className="profile-identity"><span>{form.name.charAt(0).toUpperCase()}</span><div><h2>{form.name}</h2><p>{role.toLowerCase()} account</p></div></div>
        {message && <p className="profile-message">{message}</p>}
        <form onSubmit={saveProfile}>
          <h2>Common information</h2>
          <div className="profile-fields">
            <label>Name<input name="name" value={form.name} onChange={changeForm} disabled={!editing} required /></label>
            <label>Email<input name="email" type="email" value={form.email} onChange={changeForm} disabled={!editing} required /></label>
            <label>Phone<input name="phone" value={form.phone} onChange={changeForm} disabled={!editing} /></label>
            <label>Role<input value={role} disabled /></label>
          </div>
          <h2>{role.toLowerCase()} information</h2>
          <div className="profile-fields">{fields[role].map(([key, label]) => <label key={key}>{label}<input name={key} value={form[key]} onChange={changeForm} disabled={!editing} /></label>)}</div>
          {editing && <button className="save-profile" type="submit">Save Changes</button>}
        </form>
      </section>}
    </div>
  );
}

export default Profile;
