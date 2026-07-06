import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Globe, User } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage, cartItemsCount, onCartToggle }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="navbar-container">
      <div className="container navbar-content">
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <div className="nav-logo" onClick={() => handleNavClick('shop')}>
          VOGUE <span>& CO.</span>
        </div>

        {/* Desktop Links */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`nav-link-btn ${currentPage === link.id ? 'active' : ''}`}
                onClick={() => handleNavClick(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right side items (Cart, User) */}
        <div className="nav-actions">
          <button className="nav-icon-btn hide-mobile" aria-label="User account">
            <User size={20} />
          </button>
          
          <button 
            className="nav-icon-btn cart-toggle-btn" 
            onClick={onCartToggle}
            aria-label="Shopping cart"
          >
            <ShoppingBag size={20} />
            {cartItemsCount > 0 && (
              <span className="cart-badge">{cartItemsCount}</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  className={`mobile-nav-link-btn ${currentPage === link.id ? 'active' : ''}`}
                  onClick={() => handleNavClick(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-footer">
            <button className="mobile-footer-btn">
              <User size={18} /> Account
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
