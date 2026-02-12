// SearchBar Component
import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Sample product data for autocomplete
  const products = [
    { id: 1, name: 'Laptop', price: 999.99, description: 'High-performance laptop', image: 'laptop.jpg', category: 'Electronics' },
    { id: 2, name: 'Smartphone', price: 599.99, description: 'Latest smartphone', image: 'phone.jpg', category: 'Electronics' },
    { id: 3, name: 'Headphones', price: 199.99, description: 'Noise-cancelling headphones', image: 'headphones.jpg', category: 'Audio' },
    { id: 4, name: 'Watch', price: 299.99, description: 'Smart watch', image: 'watch.jpg', category: 'Wearables' },
    { id: 5, name: 'Tablet', price: 499.99, description: 'Portable tablet', image: 'tablet.jpg', category: 'Electronics' },
    { id: 6, name: 'Camera', price: 799.99, description: 'Digital camera', image: 'camera.jpg', category: 'Electronics' },
  ];

  useEffect(() => {
    if (query.trim()) {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5)); // Show max 5 suggestions
    } else {
      setSuggestions([]);
    }
    setShowSuggestions(suggestions.length > 0);
  }, [query]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.name);
    setShowSuggestions(false);
    onSearch(suggestion.name);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={handleInputChange}
        onFocus={() => setShowSuggestions(true)}
      />
      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions-list">
          {suggestions.map(suggestion => (
            <div
              key={suggestion.id}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
