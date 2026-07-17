// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="hero-card">
      <span className="hero-tag">The Future of Shopping</span>
      <h1 className="hero-title">Curated Luxury. <br />Designed for You.</h1>
      <p className="hero-desc">
        Upgrade your lifestyle with our exclusively selected contemporary collection with authentic global items at your fingertips.
      </p>
      <Link to="/shop" className="hero-btn">
        Explore Collection →
      </Link>
    </div>
  );
}