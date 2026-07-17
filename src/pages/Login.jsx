// src/pages/Login.jsx
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Login() {
  const { loginAsGuest, isAuthenticated, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    loginAsGuest();
    navigate('/checkout');
  };

  return (
    <div className="contact-container">
      <h2 className="contact-title">Secure Authentication</h2>
      <p className="contact-desc">
        {isAuthenticated ? "You are currently logged in." : "Please sign in to access secure checkout lanes."}
      </p>

      {isAuthenticated ? (
        <button onClick={logout} className="add-to-bag-btn btn-danger-auth">
          Logout from Account
        </button>
      ) : (
        <button onClick={handleLogin} className="add-to-bag-btn">
          Login as Guest 🔑
        </button>
      )}
    </div>
  );
}