// src/pages/Contact.jsx
import React from 'react';

export default function Contact() {
  return (
    <div className="contact-container">
      <h2 className="contact-title">Contact Us</h2>
      <p className="contact-desc">We usually reply within a couple of business hours.</p>
      
      <form onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); }} className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="How can we help you?" rows="4" required></textarea>
        <button type="submit" className="add-to-bag-btn">Send Message</button>
      </form>
    </div>
  );
}