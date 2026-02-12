// Checkout Component
import React, { useState } from 'react';

const Checkout = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order placed successfully!');
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <h3>Shipping Information</h3>
        <input 
          type="text" 
          name="name" 
          placeholder="Full Name" 
          value={formData.name}
          onChange={handleChange}
          required 
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={formData.email}
          onChange={handleChange}
          required 
        />
        <input 
          type="text" 
          name="address" 
          placeholder="Address" 
          value={formData.address}
          onChange={handleChange}
          required 
        />
        <input 
          type="text" 
          name="city" 
          placeholder="City" 
          value={formData.city}
          onChange={handleChange}
          required 
        />
        <input 
          type="text" 
          name="zipCode" 
          placeholder="ZIP Code" 
          value={formData.zipCode}
          onChange={handleChange}
          required 
        />

        <h3>Payment Information</h3>
        <input 
          type="text" 
          name="cardNumber" 
          placeholder="Card Number" 
          value={formData.cardNumber}
          onChange={handleChange}
          required 
        />
        <input 
          type="text" 
          name="expiryDate" 
          placeholder="Expiry MM/YY" 
          value={formData.expiryDate}
          onChange={handleChange}
          required 
        />
        <input 
          type="text" 
          name="cvv" 
          placeholder="CVV" 
          value={formData.cvv}
          onChange={handleChange}
          required 
        />

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
