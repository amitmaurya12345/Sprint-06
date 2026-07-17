// src/App.jsx
import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AppProvider, AppContext } from './context/AppContext';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Checkout from './pages/Checkout';
import ProtectedRoute from './pages/ProtectedRoute';

function Navigation() {
  const { cart, isAuthenticated, logout, isDarkMode, toggleTheme } = useContext(AppContext);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        ShopZone<span>.</span>
      </Link>
      <div className="nav-links">
        <button onClick={toggleTheme} className="theme-toggle-btn">
          {isDarkMode ? '☀️ Light' : '🌙 Dark'}
        </button>

        <Link to="/" className="nav-link">Home</Link>
        <Link to="/shop" className="nav-link">Shop</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        
        {isAuthenticated ? (
          <button onClick={logout} className="nav-btn-logout">Logout</button>
        ) : (
          <Link to="/login" className="nav-link">Login</Link>
        )}

        <Link to="/cart" className="cart-badge-wrapper">
          <div className="cart-badge">
            🛒 <span>{cart.length}</span>
          </div>
        </Link>
      </div>
    </nav>
  );
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navigation />
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/checkout" element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;