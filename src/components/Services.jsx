import "../styles/services.css";

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <h2>Our Services</h2>

        <div className="services-grid">
          <div className="service-card">Interior Design</div>
          <div className="service-card">Architecture</div>
          <div className="service-card">Renovation</div>
          <div className="service-card">3D Visuals</div>
          <div className="service-card">Project Management</div>
          <div className="service-card">Fit-out Works</div>
        </div>
      </div>
    </section>
  );
}
