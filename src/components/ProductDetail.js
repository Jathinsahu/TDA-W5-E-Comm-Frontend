// ProductDetail Component
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { dispatch } = useCart();
  const [product, setProduct] = useState(null);

  // Sample product data
  useEffect(() => {
    const products = [
      { id: 1, name: 'Laptop', price: 999.99, description: 'High-performance laptop with latest specs', image: 'laptop.jpg', category: 'Electronics' },
      { id: 2, name: 'Smartphone', price: 599.99, description: 'Latest smartphone with great camera', image: 'phone.jpg', category: 'Electronics' },
      { id: 3, name: 'Headphones', price: 199.99, description: 'Noise-cancelling headphones with premium sound', image: 'headphones.jpg', category: 'Audio' },
      { id: 4, name: 'Watch', price: 299.99, description: 'Smart watch with health monitoring', image: 'watch.jpg', category: 'Wearables' },
    ];
    
    const foundProduct = products.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  const addToCart = () => {
    if (product) {
      dispatch({ type: 'ADD_TO_CART', payload: product });
      alert('Added to cart!');
    }
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="product-detail">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h2>{product.name}</h2>
        <p className="price">${product.price}</p>
        <p className="category">Category: {product.category}</p>
        <p>{product.description}</p>
        <button onClick={addToCart}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductDetail;
