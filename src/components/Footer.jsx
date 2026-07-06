import React, { useState } from 'react';

export default function Footer({ setCurrentPage, onShowToast }) {
  const [email, setEmail] = useState('');

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    
    onShowToast('Subscribed successfully!');
    setEmail('');
  };

  return (
    <footer className="footer-container">
      <div className="container footer-content">
        {/* Brand Column */}
        <div className="footer-logo-col">
          <h3>VOGUE <span>& CO.</span></h3>
          <p>
            Premium, sustainable, and conscious fashion for men, women, and kids. Crafted for elegance, designed for comfort.
          </p>
        </div>

        {/* Shop Column */}
        <div className="footer-col">
          <h4>Shop Collection</h4>
          <ul className="footer-links">
            <li>
              <button onClick={() => handleNavClick('shop')}>All Apparel</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('shop')}>New Arrivals</button>
            </li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul className="footer-links">
            <li>
              <button onClick={() => handleNavClick('about')}>About Us</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('contact')}>Contact Us</button>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="footer-newsletter">
          <h4>Join the Club</h4>
          <p>Subscribe to receive updates on collections, exclusive offers, and sustainability stories.</p>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Vogue & Co. All rights reserved.</p>
        <div className="footer-socials">
          <a href="#instagram" className="social-link">Instagram</a>
          <a href="#pinterest" className="social-link">Pinterest</a>
          <a href="#twitter" className="social-link">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
