import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../Services/authService";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", role: "Student" });
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleLogin(event) {
    event.preventDefault();
    if (!form.email || !form.password) {
      setMessage("Please enter your email and password.");
      return;
    }
    try {
      const response = await login(form.email, form.password);
      const user = response.data;
      if (user.role !== form.role.toUpperCase()) {
        setMessage("This account does not belong to the selected role.");
        return;
      }
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("userName", user.name);
      localStorage.setItem("userId", user.id);
      localStorage.setItem("assignedBusId", user.assignedBusId || "");
      navigate("/dashboard");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div className="login-page">
      <Link to="/" className="auth-brand">RouteX</Link>
      <section className="auth-card">
        <p className="auth-label">WELCOME BACK</p>
        <h1>Login to RouteX</h1>
        <p className="auth-description">Sign in with your registered RouteX account.</p>
        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@example.com" />
          <label htmlFor="password">Password</label>
          <div className="password-field">
            <input id="password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Enter your password" />
            <button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button>
          </div>
          <label htmlFor="role">Login as</label>
          <select id="role" name="role" value={form.role} onChange={handleChange}>
            <option>Student</option>
            <option>Parent</option>
            <option>Driver</option>
            <option>Admin</option>
          </select>
          {message && <p className="form-message error">{message}</p>}
          <button className="auth-submit" type="submit">Login to Dashboard</button>
        </form>
        <div className="auth-links">
          <Link to="/forgot-password">Forgot password?</Link>
          <p>New to RouteX? <Link to="/signup">Create an account</Link></p>
        </div>
        <p className="demo-note">Passwords are securely checked by the Spring Boot backend.</p>
      </section>
    </div>
  );
}

export default Login;