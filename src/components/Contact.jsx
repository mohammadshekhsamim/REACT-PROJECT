import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple verification
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please fill out all required fields');
      return;
    }

    setIsSending(true);
    
    // Simulate sending message
    setTimeout(() => {
      setIsSending(false);
      onShowToast('Message Sent! We will contact you soon.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="contact-page container">
      <section className="contact-header">
        <span className="contact-subtitle">Get in Touch</span>
        <h1 className="contact-title">We'd Love to Hear From You</h1>
        <p className="contact-lead">
          Have a question about our clothing, sizing, orders, or just want to say hello? Reach out to us below.
        </p>
      </section>

      <div className="contact-grid">
        {/* Contact info column */}
        <div className="contact-info-col">
          <div className="info-card">
            <h3>Contact Information</h3>
            <p className="info-desc">Feel free to contact us via phone, email, or visit our studio.</p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><MapPin size={18} /></div>
                <div>
                  <h4>Our Location</h4>
                  <p>128 Fashion Boulevard, Suite 500, New York, NY 10013</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Phone size={18} /></div>
                <div>
                  <h4>Phone Number</h4>
                  <p>+1 (555) 890-4422</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Mail size={18} /></div>
                <div>
                  <h4>Email Address</h4>
                  <p>support@vogueandco.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Clock size={18} /></div>
                <div>
                  <h4>Studio Hours</h4>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Styled Mock Map */}
          <div className="mock-map">
            <div className="map-overlay">
              <MapPin size={28} className="map-pin-glowing" />
              <span>Vogue & Co. NY HQ</span>
            </div>
          </div>
        </div>

        {/* Contact form column */}
        <div className="contact-form-col">
          <form onSubmit={handleSubmit} className="contact-form glassmorphism">
            <h3>Send us a Message</h3>
            
            <div className="form-group">
              <label htmlFor="form-name">Full Name *</label>
              <input
                type="text"
                id="form-name"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="form-email">Email Address *</label>
              <input
                type="email"
                id="form-email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="form-subject">Subject</label>
              <input
                type="text"
                id="form-subject"
                name="subject"
                placeholder="How can we help?"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="form-message">Message *</label>
              <textarea
                id="form-message"
                name="message"
                rows="5"
                placeholder="Your message details..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-form-btn" disabled={isSending}>
              {isSending ? (
                <>
                  <span className="spinner"></span> Sending...
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
