// src/context/AppContext.jsx
import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('shopzone_theme');
    return savedTheme === 'dark';
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('shopzone_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const savedAuth = localStorage.getItem('shopzone_auth');
    return savedAuth === 'true';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('shopzone_theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('shopzone_theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching library:", err));
  }, []);

  useEffect(() => {
    localStorage.setItem('shopzone_cart', JSON.stringify(cart));
  }, [cart]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);
  const addToCart = (product) => setCart((prevCart) => [...prevCart, product]);
  const removeFromCart = (productId) => setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  const clearCart = () => setCart([]);
  const loginAsGuest = () => { setIsAuthenticated(true); localStorage.setItem('shopzone_auth', 'true'); };
  const logout = () => { setIsAuthenticated(false); localStorage.removeItem('shopzone_auth'); };

  return (
    <AppContext.Provider value={{ 
      products, cart, addToCart, removeFromCart, clearCart, loading, 
      isAuthenticated, loginAsGuest, logout,
      isDarkMode, toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};