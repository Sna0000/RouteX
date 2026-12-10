import Header from "../Header/header";
import Footer from "../Footer/footer";
import "./about.css";

function About({ standalone = false }) {
  const content = (
    <main className="about-page">
      <section className="about-hero">
        <p className="section-label">ABOUT ROUTEX</p>
        <h1>Transport information made simple</h1>
        <p>RouteX connects college transport users with clear, timely information in one easy-to-use portal.</p>
      </section>
      <section className="about-grid">
        <article><span>01</span><h2>Our purpose</h2><p>We help students and parents know where the bus is, when it will arrive and whether the journey is on schedule.</p></article>
        <article><span>02</span><h2>Who uses RouteX?</h2><p>Students, parents, drivers and transport administrators each receive a dashboard designed for their daily tasks.</p></article>
        <article><span>03</span><h2>How it works</h2><p>The frontend demonstrates login, role-based dashboards, schedules, notifications, bus details and live tracking with sample data.</p></article>
      </section>
      <section className="about-values">
        <h2>Built around safety and clarity</h2>
        <div>
          <p><strong>Safety:</strong> important pickup and drop updates are easy to find.</p>
          <p><strong>Simple design:</strong> every screen uses clear labels and basic actions.</p>
          <p><strong>Scalable:</strong> a real map and backend can be added later.</p>
        </div>
      </section>
    </main>
  );

  if (!standalone) return content;
  return <><Header />{content}<Footer /></>;
}

export default About;