import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../../Services/authService";
import "./signup.css";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", confirmPassword: "",
    role: "Student", registrationNumber: "", department: "", course: "",
    semester: "", relationship: "", driverId: "", licenceNumber: ""
  });
  const [message, setMessage] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSignup(event) {
    event.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.password) {
      setMessage("Please fill in all required fields.");
      return;
    }
    if (form.password.length < 6) {
      setMessage("Password must have at least 6 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }
    try {
      await signup({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role.toUpperCase(),
        assignedBusId: null,
        linkedStudentId: null
      });
      setMessage("Account created. You can now login.");
      setTimeout(() => navigate("/login"), 900);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div className="signup-page">
      <Link to="/" className="auth-brand">RouteX</Link>
      <section className="auth-card signup-card">
        <p className="auth-label">JOIN ROUTEX</p>
        <h1>Create an account</h1>
        <p className="auth-description">Create a demo account for your college transport portal.</p>
        <form onSubmit={handleSignup}>
          <div className="form-grid">
            <div><label>Full name</label><input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" /></div>
            <div><label>Email address</label><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" /></div>
            <div><label>Phone number</label><input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="10-digit number" /></div>
            <div><label>Role</label><select name="role" value={form.role} onChange={handleChange}>
              <option>Student</option><option>Parent</option><option>Driver</option>
            </select></div>
            <div><label>Password</label><input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Minimum 6 characters" /></div>
            <div><label>Confirm password</label><input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Re-enter password" /></div>
          </div>
          {form.role === "Student" && <div className="form-grid">
            <div><label>Registration number</label><input name="registrationNumber" value={form.registrationNumber} onChange={handleChange} /></div>
            <div><label>Department</label><input name="department" value={form.department} onChange={handleChange} /></div>
            <div><label>Course</label><input name="course" value={form.course} onChange={handleChange} /></div>
            <div><label>Semester</label><input name="semester" value={form.semester} onChange={handleChange} /></div>
          </div>}
          {form.role === "Parent" && <div className="form-grid">
            <div><label>Student registration number</label><input name="registrationNumber" value={form.registrationNumber} onChange={handleChange} /></div>
            <div><label>Relationship</label><input name="relationship" value={form.relationship} onChange={handleChange} placeholder="Parent / Guardian" /></div>
          </div>}
          {form.role === "Driver" && <div className="form-grid">
            <div><label>Driver ID</label><input name="driverId" value={form.driverId} onChange={handleChange} /></div>
            <div><label>Driving licence number</label><input name="licenceNumber" value={form.licenceNumber} onChange={handleChange} /></div>
          </div>}
          <p className="role-note">Admin accounts are created by the college transport administrator.</p>
          {message && <p className="form-message error">{message}</p>}
          <button className="auth-submit" type="submit">Create Account</button>
        </form>
        <div className="auth-links"><p>Already have an account? <Link to="/login">Login</Link></p></div>
      </section>
    </div>
  );
}

export default Signup;