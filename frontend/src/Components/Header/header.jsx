import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./header.css";

function Header() {
  const [open, setOpen] = useState(false);
  const loggedIn = Boolean(localStorage.getItem("userRole"));

  return (
    <header className="site-header">
      <Link to="/" className="site-logo" onClick={() => setOpen(false)}>
        <span>R</span>
        <div><strong>RouteX</strong><small>Smart Transport</small></div>
      </Link>
      <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? "Close" : "Menu"}
      </button>
      <nav className={open ? "site-nav open" : "site-nav"}>
        <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
        {loggedIn ? <NavLink to="/dashboard" onClick={() => setOpen(false)}>Dashboard</NavLink> : <>
          <NavLink to="/login" onClick={() => setOpen(false)}>Login</NavLink>
          <Link className="nav-signup" to="/signup" onClick={() => setOpen(false)}>Sign Up</Link>
        </>}
      </nav>
    </header>
  );
}

export default Header;