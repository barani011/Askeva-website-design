import React from 'react';

function About() {
  return (
    <div className="page about">
      <section className="about-hero">
        <div>
          <h1>About TechVision</h1>
          <p className="intro muted">We are a dedicated team of engineers and designers building web products with measurable impact.</p>
        </div>
      </section>

      <section className="mission-vision grid-container">
        <div className="card">
          <h3 className="accent">Our Mission</h3>
          <p>To deliver high-quality, scalable web applications that solve real business problems.</p>
        </div>

        <div className="card">
          <h3 className="accent">Our Vision</h3>
          <p>To become the leading digital agency in the region by empowering businesses through technology.</p>
        </div>
      </section>

      <section className="why-choose-us">
        <h2>Why Choose Us?</h2>
        <div className="grid-container">
          <div className="card">
            <h3>Experienced Team</h3>
            <p className="muted">Engineers and designers with proven product experience.</p>
          </div>

          <div className="card">
            <h3>Customer Focus</h3>
            <p className="muted">We prioritize outcomes and measurable results.</p>
          </div>

          <div className="card">
            <h3>Reliable Delivery</h3>
            <p className="muted">Predictable timelines and high-quality deliverables.</p>
          </div>
        </div>
      </section>

      <section className="team section">
        <h2>Meet the Team</h2>
        <div className="grid-container">
          <div className="card">
            <div className="icon">👩‍💻</div>
            <h4>Priya</h4>
            <p className="muted">Product Lead</p>
          </div>

          <div className="card">
            <div className="icon">🧑‍🔧</div>
            <h4>Arun</h4>
            <p className="muted">CTO</p>
          </div>

          <div className="card">
            <div className="icon">🎨</div>
            <h4>Meera</h4>
            <p className="muted">Design Lead</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;