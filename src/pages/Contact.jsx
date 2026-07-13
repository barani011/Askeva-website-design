import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState(''); // To show success/error messages
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus('Sending...');

    // Replace these with your actual EmailJS IDs
    const serviceID = 'service_p1evx8i';
    const templateID = 'template_5d0m7k4';
    const publicKey = 'oHTMec3CWB7rUbWA5';

    try {
      // Ensure EmailJS is initialized (safe if already initialized)
      if (emailjs && typeof emailjs.init === 'function') {
        emailjs.init(publicKey);
      }

      const result = await emailjs.sendForm(serviceID, templateID, form.current, publicKey);
      console.log('EmailJS result:', result);
      setStatus('Success! Your message has been sent.');
      if (form.current) form.current.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      const detail = error && (error.text || error.message) ? (error.text || error.message) : JSON.stringify(error);
      setStatus('Failed to send the message. ' + (detail || 'Please try again later.'));
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    const publicKey = '3Qv2QSAT6xow5PcdZ';
    if (emailjs && typeof emailjs.init === 'function') {
      try { emailjs.init(publicKey); } catch (e) { /* ignore init errors */ }
    }
  }, []);

  return (
    <div className="page contact">
      <h1>Contact Us</h1>
      <p style={{ color: 'var(--text-light)' }}>Get in touch with us for project inquiries.</p>
      
      <div className="contact-wrapper">
        {/* Notice we added ref={form} here */}
        <form ref={form} className="contact-form" onSubmit={handleSubmit}>
          {/* Note: The 'name' attributes MUST match the {{variables}} in your EmailJS template */}
          <div className="form-group">
            <input type="text" name="name" placeholder="Full Name" required />
          </div>
          <div className="form-group">
            <input type="email" name="email" placeholder="Email Address" required />
          </div>
          <div className="form-group">
            <input type="tel" name="phone" placeholder="Phone Number" required />
          </div>
          <div className="form-group">
            <textarea name="message" placeholder="Your Message" rows="6" required></textarea>
          </div>
          
          <button type="submit" disabled={isSending} className="btn btn-primary">
            {isSending ? 'Sending...' : 'Submit Message'}
          </button>

          {/* Display status message to the user */}
          {status && <p style={{ marginTop: '1rem', fontWeight: '600' }} aria-live="polite">{status}</p>}
        </form>
        
        <aside className="company-info card">
          <h3>Company Details</h3>
          <p><strong>Address</strong><br />123 Tech Park, Tirunelveli, Tamil Nadu, India</p>
          <p><strong>Phone</strong><br />+91 98765 43210</p>
          <p><strong>Email</strong><br />hello@fxtech.example</p>
          <p><strong>Hours</strong><br />Mon - Fri: 9:00 AM - 6:00 PM</p>
        </aside>
      </div>
    </div>
  );
}

export default Contact;