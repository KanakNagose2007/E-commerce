import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/HeroBanner.css';

const HeroBanner = () => {
  const navigate = useNavigate();

  return (
    <div className="hero-banner">
      <div className="hero-content">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>New Season Arrival</span>
        </div>
        <h1 className="hero-title">
          Shop Smarter <br />
          <span className="gradient-text">with AI Precision</span>
        </h1>
        <p className="hero-description">
          Experience the future of shopping with personalized recommendations 
          powered by our advanced AI. Get the best deals on premium products.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate('/explore')}>
            Explore Now <ArrowRight size={18} />
          </button>
          <button className="btn-secondary" onClick={() => navigate('/explore?sort=rating')}>
            View Trends
          </button>
        </div>
      </div>
      <div className="hero-image">
        <div className="image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" 
            alt="Shopping with AI" 
          />
          <div className="floating-card c1">
            <span className="dot"></span>
            <span>AI Recommendation: 98% Match</span>
          </div>
          <div className="floating-card c2">
            <span className="dot blue"></span>
            <span>Trending in Electronics</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
