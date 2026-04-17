import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="landing-logo">AI-COM</div>
        <div className="landing-nav-links">
          <button onClick={() => navigate('/login')} className="btn-secondary">Login</button>
          <button onClick={() => navigate('/signup')} className="btn-primary">Get Started</button>
        </div>
      </nav>

      <main className="landing-hero">
        <motion.div 
          className="hero-text-section"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>The Future of Shopping is Here</span>
          </div>
          <h1 className="hero-main-title">
            Shop Smarter <br />
            <span className="gradient-text">with AI Precision</span>
          </h1>
          <p className="hero-subtitle">
            Experience a personalized e-commerce journey powered by advanced AI. 
            Curated recommendations, secure payments, and lightning-fast delivery.
          </p>
          <div className="hero-btns">
            <button className="btn-primary btn-large" onClick={() => navigate('/signup')}>
              Get Started Now <ArrowRight size={20} />
            </button>
            <button className="btn-secondary btn-large">
              View Demo
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">50k+</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">99%</span>
              <span className="stat-label">AI Accuracy</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-visual-section"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="floating-elements">
            <div className="f-card c1">
              <Shield size={20} color="#7c3aed" />
              <span>Secure JWT Auth</span>
            </div>
            <div className="f-card c2">
              <Zap size={20} color="#f59e0b" />
              <span>Instant Checkout</span>
            </div>
            <div className="f-card c3">
              <Globe size={20} color="#3b82f6" />
              <span>Global Shipping</span>
            </div>
          </div>
          <div className="hero-blob"></div>
          <img 
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80" 
            alt="AI Shopping" 
            className="hero-image-main"
          />
        </motion.div>
      </main>

      <section className="landing-features">
        <div className="feature-card">
          <div className="feature-icon"><Zap size={24} /></div>
          <h3>Smart Filters</h3>
          <p>Find exactly what you need with our AI-driven search and filter system.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><Shield size={24} /></div>
          <h3>Secure Payments</h3>
          <p>Integrated with Razorpay for safe and seamless transactions across all methods.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><Sparkles size={24} /></div>
          <h3>Personalized</h3>
          <p>Your dashboard evolves with your taste, showing you what you actually love.</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
