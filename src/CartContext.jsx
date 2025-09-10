import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCartState] = useState([]);
  const [lane, setLaneState] = useState('');
  const [sessionId, setSessionId] = useState('');

 
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) setCartState(JSON.parse(savedCart));

    const savedLane = localStorage.getItem('lane');
    if (savedLane) setLaneState(savedLane);

    let savedId = localStorage.getItem('sessionId');
    if (!savedId) {
      savedId = crypto.randomUUID();
      localStorage.setItem('sessionId', savedId);
    }
    setSessionId(savedId);
  }, []);

 
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

 
  useEffect(() => {
    localStorage.setItem('lane', lane);
  }, [lane]);

 
  const removeFromCart = (itemName) => {
    setCartState(prev => {
      const index = prev.findIndex(i => i.name === itemName);
      if (index === -1) return prev;

      const newCart = [...prev];
      newCart.splice(index, 1);
      return newCart;
    });
  };

  return (
    <CartContext.Provider value={{
      cart,
      setCart: setCartState,
      lane,
      setLane: setLaneState,
      sessionId,
      removeFromCart  
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
