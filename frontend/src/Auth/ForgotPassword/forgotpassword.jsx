import { useState } from "react";
import { Link } from "react-router-dom";
import "./forgotpassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter your registered email.");
      return;
    }
    setMessage("Demo confirmation: a reset link has been sent to " + email + ".");
  };

  return (
    <div className="forgot-page">
      <Link to="/" className="auth-brand">RouteX</Link>
      <section className="auth-card">
        <p className="auth-label">PASSWORD RESET</p>
        <h1>Forgot your password?</h1>
        <p className="auth-description">Enter your registered email address.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="reset-email">Email address</label>
          <input id="reset-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          {message && <p className="form-message success">{message}</p>}
          <button type="submit">Send Reset Link</button>
        </form>
        <div className="auth-links"><Link to="/login">Back to Login</Link></div>
      </section>
    </div>
  );
}

export default ForgotPassword;