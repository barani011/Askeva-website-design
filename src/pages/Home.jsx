import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page home">
      <section className="hero-banner">
        <div className="hero-overlay"></div>
        <div className="hero-inner">
          <h1>FXtech Solutions</h1>
          <p className="hero-sub">We design and build scalable web products that drive growth for businesses.</p>
          <div className="hero-cta">
            <Link to="/contact" className="btn btn-primary">Get Started</Link>
            <Link to="/services" className="btn btn-outline">Our Services</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>What We Offer</h2>
        <div className="grid-container">
          <div className="card">
            <div className="icon">💡</div>
            <h3>Product Strategy</h3>
            <p className="muted">Research-driven roadmaps and UX that align with business goals.</p>
          </div>

          <div className="card">
            <div className="icon">⚙️</div>
            <h3>Custom Development</h3>
            <p className="muted">Modern, maintainable codebases built with performance in mind.</p>
          </div>

          <div className="card">
            <div className="icon">🚀</div>
            <h3>Cloud & Scaling</h3>
            <p className="muted">Deployable architectures that grow with your users.</p>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <h2>Trusted by Teams</h2>
        <div className="grid-container">
          <div className="card">
            <p className="quote">“TechVision helped us relaunch our platform — engagement rose 42%.”</p>
            <p className="author">— Priya, Product Lead</p>
          </div>

          <div className="card">
            <p className="quote">“Clean code, fast delivery, and great collaboration.”</p>
            <p className="author">— Arun, CTO</p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="card cta-card">
          <h3>Ready to start your project?</h3>
          <p className="muted">Let's discuss how we can help you build something great.</p>
          <Link to="/contact" className="btn btn-primary">Contact Us</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;