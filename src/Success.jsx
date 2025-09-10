import { Link } from 'react-router-dom';
import './Success.css';

export default function Success() {
  return (
    <div className="success-page">
      <div className="success-card" role="status" aria-live="polite">
        <div className="success-icon" aria-hidden="true">
          {/* Checkmark */}
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
            <circle cx="36" cy="36" r="34" stroke="#39ff14" strokeWidth="3" opacity="0.5"/>
            <path d="M22 37.5l8 8L50 26" stroke="#39ff14" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <h1 className="success-title">Order Successful</h1>
        <p className="success-subtitle">
          Thanks! Your order is confirmed and on its way to the candy vault 🍬
        </p>

        <div className="success-actions">
          <Link className="btn-primary" to="/bowling-order" aria-label="Back to menu">
            Back to Menu
          </Link>
          <Link className="btn-ghost" to="/" aria-label="Go to home">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}