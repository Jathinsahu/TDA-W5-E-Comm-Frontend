// CartContext.js
import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch(action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        const updatedItems = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return { items: updatedItems, total: calculateTotal(updatedItems) };
      } else {
        const newItem = { ...action.payload, quantity: 1 };
        const updatedItems = [...state.items, newItem];
        return { items: updatedItems, total: calculateTotal(updatedItems) };
      }
    
    case 'REMOVE_FROM_CART':
      const filteredItems = state.items.filter(item => item.id !== action.payload);
      return { items: filteredItems, total: calculateTotal(filteredItems) };
    
    case 'UPDATE_QUANTITY':
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          items: state.items.filter(item => item.id !== id),
          total: calculateTotal(state.items.filter(item => item.id !== id))
        };
      }
      
      const updatedQuantities = state.items.map(item =>
        item.id === id ? { ...item, quantity } : item
      );
      return { items: updatedQuantities, total: calculateTotal(updatedQuantities) };
    
    case 'SET_CART':
      return { items: action.payload, total: calculateTotal(action.payload) };
    
    default:
      return state;
  }
};

const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

export const CartProvider = ({ children }) => {
  const [cartState, dispatch] = useReducer(cartReducer, { items: [], total: 0 });

  // Load cart from localStorage on initial state
  React.useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    dispatch({ type: 'SET_CART', payload: savedCart });
  }, []);

  // Save cart to localStorage whenever it changes
  React.useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartState.items));
  }, [cartState.items]);

  return (
    <CartContext.Provider value={{ cartState, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
