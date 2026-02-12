// ProductList Component
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const { dispatch } = useCart();

  // Sample product data
  const allProducts = [
    { id: 1, name: 'Laptop', price: 999.99, description: 'High-performance laptop', image: 'laptop.jpg', category: 'Electronics', rating: 4.5 },
    { id: 2, name: 'Smartphone', price: 599.99, description: 'Latest smartphone', image: 'phone.jpg', category: 'Electronics', rating: 4.7 },
    { id: 3, name: 'Headphones', price: 199.99, description: 'Noise-cancelling headphones', image: 'headphones.jpg', category: 'Audio', rating: 4.3 },
    { id: 4, name: 'Watch', price: 299.99, description: 'Smart watch', image: 'watch.jpg', category: 'Wearables', rating: 4.2 },
    { id: 5, name: 'Tablet', price: 499.99, description: 'Portable tablet', image: 'tablet.jpg', category: 'Electronics', rating: 4.0 },
    { id: 6, name: 'Camera', price: 799.99, description: 'Digital camera', image: 'camera.jpg', category: 'Electronics', rating: 4.6 },
    { id: 7, name: 'Speaker', price: 149.99, description: 'Bluetooth speaker', image: 'speaker.jpg', category: 'Audio', rating: 4.1 },
    { id: 8, name: 'VR Headset', price: 399.99, description: 'Virtual reality headset', image: 'vr.jpg', category: 'Gaming', rating: 4.4 },
  ];

  useEffect(() => {
    setProducts(allProducts);
    setFilteredProducts(allProducts);
  }, []);

  useEffect(() => {
    let result = [...products];

    // Filter by search term
    if (searchTerm) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Sort products
    switch(sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
      default:
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, sortBy, products]);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    alert('Added to cart!');
  };

  const categories = ['all', ...new Set(products.map(p => p.category))];

  return (
    <div className="product-list">
      <h2>Products</h2>
      
      <div className="filters">
        <div className="filter-group">
          <label htmlFor="search">Search:</label>
          <input
            id="search"
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.filter(cat => cat !== 'all').map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="sort">Sort By:</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>
      
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">${product.price}</p>
            <p className="category">{product.category}</p>
            <p className="rating"> {product.rating}</p>
            <p>{product.description}</p>
            <div>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
              <Link to={`/product/${product.id}`}>View Details</Link>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <p>No products found matching your criteria.</p>
      )}
    </div>
  );
};

export default ProductList;
