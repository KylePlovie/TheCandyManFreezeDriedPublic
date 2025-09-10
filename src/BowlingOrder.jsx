import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext.jsx';
import { db } from './firebaseConfig';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import './BowlingOrder.css';

function clamp(n, min, max) {
  if (Number.isNaN(n)) return min;
  return Math.max(min, Math.min(max, n));
}

export default function BowlingOrder() {
  const { cart, setCart } = useCart();
  const [quantities, setQuantities] = useState({});
  const [candyList, setCandyList] = useState([]);
  const [shopOpen, setShopOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [flashMessage, setFlashMessage] = useState(null);

  const toastTimeoutRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        // Candies
        const snap = await getDocs(collection(db, 'candies'));
        const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        if (isMounted) setCandyList(items);

        // Config (shop open/closed)
        const cfg = await getDoc(doc(db, 'config', 'shop'));
        if (isMounted) setShopOpen(cfg.exists() ? !!cfg.data().isOpen : true);
      } catch (err) {
        console.error('Error loading data:', err);
        if (isMounted) setShopOpen(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  const handleQuantityChange = (name, raw) => {
    setQuantities((prev) => ({ ...prev, [name]: raw }));
  };

  const addToCart = (item) => {
    const requested = clamp(parseInt(quantities[item.name], 10) || 1, 1, item.stock || 1);
    const existingCount = cart.filter((c) => c.name === item.name).length;
    const availableToAdd = (item.stock || 0) - existingCount;

    if (availableToAdd <= 0) {
      alert(`You've already added the max amount of ${item.name}`);
      return;
    }

    const count = Math.min(requested, availableToAdd);
    const itemsToAdd = Array.from({ length: count }, () => item);

    setCart((prev) => [...prev, ...itemsToAdd]);

    setFlashMessage(`${item.name} added to cart!`);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setFlashMessage(null), 2000);
  };

  if (loading) {
    return (
      <div className="bowling-order">
        <p>Loading...</p>
      </div>
    );
  }

  if (!shopOpen) {
    return (
      <div className="bowling-order">
        <h1>🎳 The Candy Man - Bowling Menu</h1>
        <p style={{ color: '#ff6666', textAlign: 'center', fontSize: '1.2rem' }}>
          🛑 The shop is currently closed. Please check back later!
        </p>
      </div>
    );
  }

  return (
    <div className="bowling-order">
      <div className="order-header">
        <h1>Bowling Orders</h1>
      </div>

      <div className="menu-grid">
        {candyList.map((item) => {
          const q = clamp(parseInt(quantities[item.name], 10) || 1, 1, item.stock || 1);
          const outOfStock = (item.stock || 0) <= 0;

          return (
            <div className="menu-item" key={item.id}>
              <img
                src={item.imageUrl}
                alt={item.name}
                className="menu-image"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="150" height="100"><rect width="100%" height="100%" fill="%231c102a"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23aaa" font-family="Arial" font-size="12">No image</text></svg>';
                }}
              />

              <div className="menu-name">{item.name}</div>
              <div className="menu-price">${Number(item.price ?? 0).toFixed(2)}</div>
              <p style={{ color: 'white', margin: 0 }}>
                In Stock: {Math.max(0, Number(item.stock || 0))}
              </p>

              {outOfStock ? (
                <div style={{ marginTop: '1rem', color: '#ff6666', fontWeight: 'bold' }}>
                  Out of Stock
                </div>
              ) : (
                <>
                  <input
                    type="number"
                    className="quantity-input"
                    inputMode="numeric"
                    min="1"
                    max={item.stock}
                    value={q}
                    aria-label={`Quantity for ${item.name}`}
                    onChange={(e) =>
                      handleQuantityChange(
                        item.name,
                        clamp(parseInt(e.target.value, 10) || 1, 1, item.stock),
                      )
                    }
                  />
                  <button
                    className="add-btn"
                    onClick={() => addToCart(item)}
                    disabled={outOfStock}
                    aria-disabled={outOfStock ? 'true' : 'false'}
                  >
                    Add to Cart
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>

      <Link to="/cart" className="floating-cart-btn" aria-label="Open cart">
        🛒 Cart ({cart.length})
      </Link>

      {flashMessage && <div className="cart-toast">{flashMessage}</div>}
    </div>
  );
}
