// Header Component
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import SearchBar from './SearchBar';

const Header = () => {
  const { cartState } = useCart();
  const { userState, dispatch } = useUser();
  const navigate = useNavigate();
  
  const cartCount = cartState.items.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    alert('Logged out successfully!');
    navigate('/');
  };

  const handleSearch = (query) => {
    console.log('Searching for:', query);
    // In a real app, this would filter products
  };

  return (
    <header className="header">
      <div className="header-container">
        <h1>E-Commerce Store</h1>
        <SearchBar onSearch={handleSearch} />
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li>
              <Link to="/cart">
                Cart 
                {cartCount > 0 && <span className="cart-count">({cartCount})</span>}
              </Link>
            </li>
            {userState.isAuthenticated ? (
              <>
                <li>Hello, {userState.user?.name}</li>
                <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
              </>
            ) : (
              <li><Link to="/login">Login</Link></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
