import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext.jsx';
import './CartPage.css';
import { createNotification } from './utils';

function CartPage() {
  const { cart, setCart, lane, setLane, sessionId, removeFromCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Group identical items
  const groupedItems = cart.reduce((acc, item) => {
    acc[item.name] = acc[item.name] || { ...item, quantity: 0 };
    acc[item.name].quantity += 1;
    return acc;
  }, {});
  const cartArray = Object.values(groupedItems);

  // Calculate subtotal
  const subtotal = cartArray.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // --- Pay at Table 
  const handleRegularCheckout = async () => {
    const laneTrimmed = (lane || '').trim();
    if (!laneTrimmed || cart.length === 0) {
      createNotification('Missing info', 'Please enter a lane number and add items to your cart.', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('https://thecandymanfreezedriedbackend.onrender.com/send-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartArray,        // [{ id, name, price, quantity }]
          laneNumber: laneTrimmed, // string
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        // Backend returns specific reasons 
        createNotification('Checkout failed', data.error || 'Not enough stock or error', 'error');
        return;
      }

      // Success: server decremented stock and recorded order
      setCart([]);
      setLane('');
      navigate('/success?mode=table');
    } catch (err) {
      console.error('❌ Pay-at-Table error:', err);
      createNotification('Network error', 'Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // --- Prepay (Stripe): keep reservation + redirect flow as-is ---
  const handleStripeCheckout = async () => {
    const laneTrimmed = (lane || '').trim();
    if (!laneTrimmed || cart.length === 0) {
      createNotification('Missing info', 'Please enter a lane number and add items to your cart.', 'error');
      return;
    }

    setIsLoading(true);
    try {
      // Reserve stock for this session
      const reserveRes = await fetch('https://thecandymanfreezedriedbackend.onrender.com/reserve-stock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartArray.map(item => ({
            id: item.id,            
            name: item.name,
            quantity: item.quantity
          })),
          sessionId
        })
      });
      const reserveData = await reserveRes.json().catch(() => ({}));
      if (!reserveRes.ok) {
        createNotification('Reservation failed', reserveData.error || 'Could not reserve items', 'error');
        return;
      }

      // Create Stripe session and redirect
      const res = await fetch('https://thecandymanfreezedriedbackend.onrender.com/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cartArray, lane: laneTrimmed })
      });
      const data = await res.json();

      if (data.url) {
        localStorage.setItem('prepayItems', JSON.stringify(cartArray));
        localStorage.setItem('prepayLane', laneTrimmed);

        // Clear local cart before redirect
        localStorage.removeItem('cart');
        localStorage.removeItem('lane');
        setCart([]);
        setLane('');

        window.location.href = data.url;
      } else {
        createNotification('Stripe session failed', 'Failed to create Stripe session', 'error');
        console.error('Server response:', data);
      }
    } catch (err) {
      console.error('❌ Stripe checkout error:', err);
      createNotification('Stripe checkout error', 'Error with Stripe checkout', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      {cartArray.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-container">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartArray.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>{item.quantity}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button onClick={() => removeFromCart(item.name)} aria-label={`Remove ${item.name}`}>❌</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <h2>Summary</h2>
            <p><strong>Subtotal:</strong> ${subtotal.toFixed(2)}</p>

            <input
              type="text"
              placeholder="Enter Lane Number"
              value={lane}
              onChange={(e) => setLane(e.target.value)}
              className="lane-input"
              aria-label="Lane number"
            />

            <button
              className="checkout-btn"
              onClick={handleRegularCheckout}
              disabled={cart.length === 0 || !(lane || '').trim() || isLoading}
            >
              {isLoading ? 'Processing...' : 'Pay at Table'}
            </button>

            <button
              className="checkout-btn"
              onClick={handleStripeCheckout}
              disabled={cart.length === 0 || !(lane || '').trim() || isLoading}
            >
              {isLoading ? 'Processing...' : 'Prepay Now'}
            </button>
          </div>
        </div>
      )}

      <div className="back-btn-wrapper">
        <Link to="/bowling-order" className="back-btn">⬅️ Return to Menu</Link>
      </div>
    </div>
  );
}

export default CartPage;
