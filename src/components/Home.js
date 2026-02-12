// Home Component
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <h2>Welcome to Our E-Commerce Store</h2>
      <p>Discover amazing products at great prices!</p>
      <Link to="/products">Browse Products</Link>
    </div>
  );
};

export default Home;
