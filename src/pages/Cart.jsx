// src/pages/Cart.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Cart() {
  const { cart, removeFromCart } = useContext(AppContext);
  const aggregateTotal = cart.reduce((total, item) => total + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2 className="cart-empty-title">Your Cart is Empty 🛒</h2>
        <p className="cart-empty-desc">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/shop" className="hero-btn">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="cart-header">
        <h2 className="cart-title">Global Cart State</h2>
        <p className="cart-subtitle">Review your selected items before checkout process.</p>
      </div>
      
      <div className="cart-list">
        {cart.map((item, index) => (
          <div key={index} className="cart-item">
            <div className="cart-item-info">
              <img src={item.thumbnail} alt={item.title} className="cart-item-img" />
              <div>
                <h4 className="cart-item-title">{item.title}</h4>
                <p className="cart-item-meta">Category: {item.category}</p>
              </div>
            </div>
            
            <div className="cart-action-group">
              <span className="cart-item-price">${item.price}</span>
              <button onClick={() => removeFromCart(item.id)} className="cart-remove-btn">
                Discard
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-summary-row">
          <span className="cart-summary-label">Aggregate Total</span>
          <span className="cart-summary-total">${aggregateTotal.toFixed(2)}</span>
        </div>
        <Link to="/checkout" className="hero-btn cart-badge-block-link">
          Proceed to Premium Checkout
        </Link>
      </div>
    </div>
  );
}