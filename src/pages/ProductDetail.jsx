// src/pages/ProductDetail.jsx
import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [fetching, setFetching] = useState(true);
  const { addToCart } = useContext(AppContext);

  useEffect(() => {
    setFetching(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setFetching(false);
      });
  }, [id]);

  if (fetching) return <div className="loader-box">Loading Details...</div>;
  if (!product) return <div className="loader-box">Product Not Found</div>;

  return (
    <div>
      <Link to="/shop" className="back-link">
        ← Back to Shop Collection
      </Link>
      
      <div className="detail-grid">
        <div className="detail-img-box">
          <img src={product.images[0]} alt={product.title} />
        </div>
        
        <div className="detail-info">
          <span className="detail-category">{product.category || "Premium"}</span>
          <h1 className="detail-title">{product.title}</h1>
          
          <div className="detail-meta">
            <span className="detail-price">${product.price}</span>
            <span className="detail-shipping-badge">Free Shipping</span>
          </div>

          <p className="detail-desc">{product.description}</p>
          
          <button onClick={() => { addToCart(product); alert('Added to Bag! 🛒'); }} className="add-to-bag-btn">
            Add to Bag 🛍️
          </button>
        </div>
      </div>
    </div>
  );
}