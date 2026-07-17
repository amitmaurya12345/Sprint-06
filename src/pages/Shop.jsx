// src/pages/Shop.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Shop() {
  const { products, loading } = useContext(AppContext);

  if (loading) return <div className="loader-box">Loading Collection...</div>;

  return (
    <div>
      <div className="shop-title-section">
        <h2 className="shop-heading">Our Collection</h2>
        <p className="shop-subheading">Premium products sourced from trusted global brands.</p>
      </div>
      
      <div className="shop-grid">
        {products.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className="cart-badge-wrapper shop-card-link">
            <div className="product-card">
              <div className="img-container">
                <img src={product.thumbnail} alt={product.title} />
              </div>
              <div className="card-details">
                <h3 className="card-title">{product.title}</h3>
                <div className="card-meta">
                  <span className="card-price">${product.price}</span>
                  <span className="card-action-text">View Details →</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}