
import { Link } from "react-router-dom";

import Header from "../Header/header";
import About from "../About/about";
import Footer from "../Footer/footer";

import "./home.css";

function Home() {
  return (
    <div className="home-page">

      {/* HEADER */}
      <Header />

      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-tag">
            SMART COLLEGE TRANSPORT SYSTEM
          </span>

          <h1>
            Your Journey,
            <span>Our Responsibility.</span>
          </h1>

          <p>
            Track your college buses, check arrival times and
            stay updated with RouteX. A smarter and easier
            way to manage college transportation.
          </p>

          <div className="hero-buttons">

            <Link to="/login" className="hero-primary-btn">
              Start Tracking
            </Link>

            <a href="#features" className="hero-secondary-btn">
              Explore Features
            </a>

          </div>

          <div className="hero-info">

            <div>
              <h3>Live</h3>
              <p>Bus Tracking</p>
            </div>

            <div>
              <h3>Smart</h3>
              <p>Notifications</p>
            </div>

            <div>
              <h3>Easy</h3>
              <p>Route Access</p>
            </div>

          </div>

        </div>

        {/* BUS INFORMATION CARD */}
        <div className="hero-visual">

          <div className="hero-bus-card">

            <div className="bus-card-top">
              <span>ROUTEX TRACKING</span>
              <span className="bus-live-status">
                ● DEMO
              </span>
            </div>

            <div className="bus-emoji">
              🚌
            </div>

            <h3>Your Bus at a Glance</h3>

            <p>
              Stay updated with your college bus journey.
            </p>

            <div className="bus-location">

              <span>📍</span>

              <div>
                <h4>Current Location</h4>
                <p>Location preview</p>
              </div>

            </div>

            <div className="bus-location">

              <span>🏫</span>

              <div>
                <h4>Destination</h4>
                <p>College Campus</p>
              </div>

            </div>

            <Link to="/login" className="view-tracking-btn">
              View Tracking →
            </Link>

          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="features-section" id="features">

        <div className="section-heading">

          <span>WHAT WE OFFER</span>

          <h2>Everything You Need in One Place</h2>

          <p>
            Manage and access your college transportation
            information easily with RouteX.
          </p>

        </div>

        <div className="features-container">

          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Live Bus Tracking</h3>
            <p>
              Check the current location of your college bus
              and follow its journey on the map.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <h3>Arrival Updates</h3>
            <p>
              Get estimated arrival information and stay
              prepared for your pickup.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔔</div>
            <h3>Notifications</h3>
            <p>
              Receive important updates about bus timings,
              routes and transport changes.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🗺️</div>
            <h3>Route Information</h3>
            <p>
              View bus routes, stops and other important
              transportation details.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👨‍👩‍👧</div>
            <h3>Parent Access</h3>
            <p>
              Parents can stay informed about their
              child's college transportation.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚙️</div>
            <h3>Easy Management</h3>
            <p>
              Admin can manage buses, routes, schedules
              and transport-related updates.
            </p>
          </div>

        </div>

      </section>

      {/* TRACKING PREVIEW SECTION */}
      <section className="tracking-preview" id="tracking">

        <div className="tracking-preview-content">

          <span className="hero-tag">
            TRACK YOUR BUS
          </span>

          <h2>Never Miss Your Bus Again</h2>

          <p>
            RouteX helps students and parents stay connected
            with college transportation. Check bus details,
            follow routes and receive important updates.
          </p>

          <Link to="/login" className="hero-primary-btn">
            Track Your Bus →
          </Link>

        </div>

        {/* MAP PREVIEW */}
        <div className="tracking-preview-card">

          <div className="home-preview-map">

            <div className="home-map-road home-road-one"></div>

            <div className="home-map-road home-road-two"></div>

            <div className="home-map-road home-road-three"></div>

            <div className="home-map-pin home-pin-one">
              📍
            </div>

            <div className="home-map-pin home-pin-two">
              🏫
            </div>

            <div className="home-map-bus">
              🚌
            </div>

          </div>

          <div className="preview-map-info">

            <div>
              <h4>Bus Journey</h4>
              <p>Route preview</p>
            </div>

            <span>RouteX</span>

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <About />

      {/* CONTACT / GET STARTED SECTION */}
      <section className="contact-section">

        <div>

          <span>GET STARTED WITH ROUTEX</span>

          <h2>Make Your Daily Journey Easier</h2>

          <p>
            Join RouteX and make college transportation
            simple, connected and convenient.
          </p>

        </div>

        <Link to="/signup" className="contact-btn">
          Create Your Account →
        </Link>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default Home;
