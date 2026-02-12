// Login Component
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const { dispatch } = useUser();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    const user = {
      id: 1,
      name: 'John Doe',
      email: credentials.email
    };
    
    dispatch({ type: 'LOGIN', payload: user });
    alert('Login successful!');
    navigate('/'); // Redirect to home after login
  };

  const handleGuestLogin = () => {
    const guestUser = {
      id: 2,
      name: 'Guest User',
      email: 'guest@example.com'
    };
    
    dispatch({ type: 'LOGIN', payload: guestUser });
    alert('Logged in as guest!');
    navigate('/');
  };

  return (
    <div className="login">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={credentials.email}
          onChange={handleChange}
          required 
        />
        <input 
          type="password" 
          name="password" 
          placeholder="Password" 
          value={credentials.password}
          onChange={handleChange}
          required 
        />
        <button type="submit">Login</button>
      </form>
      <button onClick={handleGuestLogin} className="guest-login">Login as Guest</button>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
};

export default Login;
