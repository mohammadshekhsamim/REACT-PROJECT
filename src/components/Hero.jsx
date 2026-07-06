import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero({ onExploreClick }) {
  return (
    <section className="hero-section">
      <div className="hero-bg-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-tagline">Summer Collection 2026</span>
          <h1 className="hero-title">
            Elegance in <br />
            Every Detail
          </h1>
          <p className="hero-description">
            Discover a curated collection of premium apparel crafted for comfort, style, and durability. Experience modern luxury tailored to your lifestyle.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onExploreClick}>
              Explore Collection <ArrowRight size={18} />
            </button>
          </div>
        </div>
        
        {/* Decorative glass block */}
        <div className="hero-decorative-card glassmorphism">
          <div className="deco-stat">
            <span className="deco-stat-num">100%</span>
            <span className="deco-stat-label">Organic Cotton</span>
          </div>
          <div className="deco-divider"></div>
          <div className="deco-stat">
            <span className="deco-stat-num">Free</span>
            <span className="deco-stat-label">Global Shipping</span>
          </div>
        </div>
      </div>
    </section>
  );
}
