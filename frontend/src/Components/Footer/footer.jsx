import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h2>RouteX</h2>
        <p>A simple, smart college transport tracking system for students, parents, drivers and administrators.</p>
      </div>
      <div>
        <h3>Quick links</h3>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Sign Up</Link>
      </div>
      <div>
        <h3>Contact</h3>
        <p>Email: support@routex.edu</p>
        <p>Phone: +91 98765 43210</p>
        <p>College Transport Office</p>
      </div>
      <p className="footer-bottom">© 2026 RouteX. Frontend demonstration project.</p>
    </footer>
  );
}

export default Footer;