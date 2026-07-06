import React from 'react';
import { ShieldCheck, Compass, Heart, Users } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <ShieldCheck size={28} />,
      title: 'Premium Quality',
      desc: 'We select only the finest grade organic cotton, cashmere, and French linen to ensure your clothing feels premium and lasts a lifetime.'
    },
    {
      icon: <Compass size={28} />,
      title: 'Ethical Sourcing',
      desc: 'Every garment is responsibly sourced. We partner with certified mills that secure fair wages, safe work environments, and clean processes.'
    },
    {
      icon: <Heart size={28} />,
      title: 'Modern Comfort',
      desc: 'Style should never compromise comfort. Our garments are designed with tailored fits that allow natural movement and breathability.'
    }
  ];

  const team = [
    {
      name: 'Victoria Vance',
      role: 'Founder & Creative Director',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
    },
    {
      name: 'Marcus Sterling',
      role: 'Head of Product Design',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
    },
    {
      name: 'Elena Rostova',
      role: 'Sustainability Lead',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="about-page container">
      {/* Intro section */}
      <section className="about-intro">
        <span className="about-subtitle">Our Story</span>
        <h1 className="about-title">Redefining Everyday Luxury</h1>
        <p className="about-lead">
          Founded in 2018, Vogue & Co. was born out of a simple desire: to create essential, high-quality garments that combine contemporary design with timeless elegance.
        </p>
      </section>

      {/* Decorative Brand Banner */}
      <div className="about-banner-img">
        <div className="about-banner-text glassmorphism">
          <h3>Crafting with purpose, wearing with pride.</h3>
        </div>
      </div>

      {/* Grid of Values */}
      <section className="about-values-section">
        <h2 className="section-title">Our Core Values</h2>
        <div className="values-grid">
          {values.map((val, idx) => (
            <div key={idx} className="value-card">
              <div className="value-icon-box">{val.icon}</div>
              <h3>{val.title}</h3>
              <p>{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team section */}
      <section className="about-team-section">
        <h2 className="section-title">Meet the Visionaries</h2>
        <p className="team-intro-text">
          Our diverse team of designers, artisans, and sustainability experts work in harmony to bring you conscious luxury.
        </p>
        <div className="team-grid">
          {team.map((member, idx) => (
            <div key={idx} className="team-card">
              <div className="team-img-box">
                <img src={member.image} alt={member.name} />
              </div>
              <div className="team-info">
                <h3>{member.name}</h3>
                <span>{member.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
