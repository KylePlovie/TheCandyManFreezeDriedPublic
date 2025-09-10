import { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


import Menu from './Menu';
import BowlingOrder from './BowlingOrder';
import CartPage from './CartPage';
import RequireOpen from './RequireOpen';
import Closed from './Closed';
import AdminPanel from './AdminPanel';
import OrderPlaced from './OrderPlaced';
import Success from './Success';
import About from './About';
import UnderConstruction from "./UnderConstruction";
import NotFound from "./NotFound";

import logo2 from './assets/Ship.png';
import logo3 from './assets/Candy.png';
import './App.css';



function Home() {
  return (
    <div className="main-content-area">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-inner">
          <div className="hero-text">
            <div className="hero-logo-floating">
              <h1 id="hero-heading" className="sr-only">The Candy Man Freeze Dried</h1>
              <div className="logo-line pink">The</div>
              <div className="logo-line green large">Candy</div>
              <div className="logo-line blue">Man</div>
              <div className="hero-copy">
                <p className="tagline">Freeze-dried sweetness delivered with a crunch.</p>
                <Link to="/menu" className="hero-btn-link">
                  <button className="hero-btn" aria-label="Shop the menu">Shop Now</button>
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img src={logo3} alt="Candy bag artwork" className="hero-image" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const closeBtnRef = useRef(null);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Close on Escape
  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lock body scroll + focus close button when open
  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('no-scroll');
      setTimeout(() => closeBtnRef.current?.focus(), 0);
    } else {
      document.body.classList.remove('no-scroll');
    }
  }, [mobileOpen]);

  return (
    <div className="page-container">
      <header className="top-nav">
        <div className="logo1">
		    <span className="logo-image">
				<img src={logo2} alt="Candy Van logo" />
			</span>
			<Link to="/" className="logo-word blue">The</Link>
			<Link to="/" className="logo-word pink">Candy</Link>
			<Link to="/" className="logo-word green">Man</Link>

			<div className="logo-freeze-dried">
				<span className="logo-word2 blue">Freeze</span>
				<span className="logo-word2 blue">Dried</span>
			</div>
		</div>

        {/* Desktop nav */}
        <nav className="nav-links desktop-only" aria-label="Primary">
		  <Link to="/">Home</Link>
          <Link to="/menu">Shop</Link>
          <Link to="/about">About</Link>
          <a href="/contact">Contact</a>
        </nav>

        {/* Mobile hamburger (shown via CSS at <=768px) */}
        <button
          className="hamburger"
          aria-label="Open menu"
          aria-expanded={mobileOpen ? 'true' : 'false'}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen(true)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </header>

      {/* Fullscreen mobile overlay menu */}
      <nav
        id="mobile-nav"
        className={`mobile-nav-overlay ${mobileOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <button
          className="mobile-close"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          ref={closeBtnRef}
        >
          ✕
        </button>

        <ul className="mobile-nav-list">
		  <li><Link to="/" onClick={() => setMobileOpen(false)}>Home</Link></li>
          <li><Link to="/menu" onClick={() => setMobileOpen(false)}>Shop</Link></li>
          <li><Link to="/about" onClick={() => setMobileOpen(false)}>About</Link></li>
          <li><a href="/contact" onClick={() => setMobileOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
		  <Route path="/about" element={<About />} />
		  <Route path="/bowling-order" element={<RequireOpen><BowlingOrder /></RequireOpen>} />
		  <Route path="/cart" element={<RequireOpen><CartPage /></RequireOpen>} />
		  <Route path="/closed" element={<Closed />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/order-placed" element={<OrderPlaced />} />
          <Route path="/success" element={<Success />} />
		  <Route path="*" element={<NotFound />} />
		  <Route path="/contact" element={<UnderConstruction />} />
        </Routes>
      </main>

      <footer className="footer" role="contentinfo">
        <p>© 2025 The Candy Man Freeze Dried LLC. All rights reserved. Built by Kyle Plovie.</p>
      </footer>
	  <ToastContainer position="top-center" autoClose={3000} newestOnTop />
    </div>
  );
}
