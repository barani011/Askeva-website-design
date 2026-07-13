import React from 'react';

const servicesData = [
  { id: 1, title: 'Web Development', desc: 'Custom websites tailored to your needs.', icon: '🌐' },
  { id: 2, title: 'UI/UX Design', desc: 'Beautiful and intuitive user interfaces.', icon: '🎨' },
  { id: 3, title: 'SEO Optimization', desc: 'Improve your search engine rankings.', icon: '🚀' },
  { id: 4, title: 'Maintenance', desc: 'Ongoing support and updates.', icon: '🔧' }
];

function Services() {
  return (
    <div className="page services">
      <header className="section-header">
        <h1>Services</h1>
        <p className="muted">End-to-end product development, design, and support to help your business grow.</p>
      </header>

      <div className="grid-container services-grid">
        {servicesData.map(service => (
          <article key={service.id} className="card service-card">
            <div className="icon" aria-hidden>{service.icon}</div>
            <h3>{service.title}</h3>
            <p className="muted">{service.desc}</p>
            <div style={{marginTop: '1rem'}}>
              <a href="/contact" className="btn btn-outline">Request Quote</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Services;