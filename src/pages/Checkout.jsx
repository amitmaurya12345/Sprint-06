// src/pages/Checkout.jsx
import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Checkout() {
  const { cart, clearCart } = useContext(AppContext);
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePlaceOrder = () => {
    if (cart.length === 0 || total === 0) {
      alert('❌ Secure system block: Cannot authorize transactions for empty baskets.');
      return;
    }
    
    alert('🎉 Premium Order Placed Successfully via Secure Guard Route!');
    clearCart();
    navigate('/');
  };

  const isCartEmpty = cart.length === 0;

  return (
    <div className="cart-layout checkout-summary-box">
      <div className="cart-header-secure">
        <span className="hero-tag text-secure-tag">🔒 Secure Checkout Lane</span>
        <h2 className="cart-title checkout-title-margin">Review & Pay</h2>
      </div>

      <div className="cart-summary cart-summary-secure">
        <div className="cart-summary-row">
          <span className="cart-summary-label">Total Items</span>
          <span className="cart-summary-total cart-summary-total-meta">{cart.length}</span>
        </div>
        <div className="cart-summary-row">
          <span className="cart-summary-label">Amount Payable</span>
          <span className="cart-summary-total cart-summary-total-secure">${total.toFixed(2)}</span>
        </div>

        <button 
          onClick={handlePlaceOrder} 
          disabled={isCartEmpty}
          className="add-to-bag-btn text-secure-tag"
        >
          {isCartEmpty ? 'Basket Empty - Core Action Locked' : 'Authorize & Pay'}
        </button>
        
        {isCartEmpty && (
          <div className="checkout-helper-center">
            <Link to="/shop" className="back-link back-link-center">
              ← Return to inventory catalog to load items
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}