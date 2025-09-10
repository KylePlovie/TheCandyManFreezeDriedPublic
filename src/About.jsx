import { Link } from 'react-router-dom';
import './About.css';
import van from './assets/Ship.png';      
import owner from './assets/Thomas.jpg';  

export default function About() {
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero" aria-labelledby="about-heading">
        <div className="about-hero-inner">
          <div className="about-hero-text">
            <h1 id="about-heading" className="about-title">
              Our Story, One Crunch at a Time
            </h1>
            <p className="about-subtitle">
              We’re The Candy Man Freeze Dried. A home operated small buissness created by Thomas Rottmann. Every batch of our candy you recieve has been hand crafted with quality and care.
            </p>

            <div className="about-cta">
              <Link to="/menu" className="about-btn about-btn-primary">View our Menu</Link>
              <a href="#faq" className="about-btn about-btn-ghost">FAQs</a>
            </div>
          </div>

          <div className="about-hero-media">
            <img src={van} alt="The Candy Man delivery van" className="about-hero-img" />
          </div>
        </div>
      </section>

      {/* WHAT IS FREEZE-DRIED */}
      <section className="about-section">
        <div className="about-grid">
          <div>
            <h2 className="about-h2">What is Freeze-Dried Candy?</h2>
            <p>
              Freeze-drying removes moisture at very low temperatures, leaving snacks that are
              feather-light and super crispy without melting or getting sticky. The process
              locks in bold flavors and creates that signature crunchy bite customers love.
            </p>
            <ul className="about-bullets">
              <li>Intense flavor, airy crunch</li>
              <li>Less sticky, longer shelf life</li>
              <li>Small-batch, consistent quality</li>
            </ul>
          </div>
          <div className="about-card">
            <h3 className="about-h3">How We Do It</h3>
            <ol className="about-steps">
              <li>Select quality candies in rotating flavors.</li>
              <li>Freeze to lock structure and taste.</li>
              <li>Vacuum-dry to remove moisture.</li>
              <li>Hand-pack and sold face to face or delivered to your lane!</li>
            </ol>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-section">
        <div className="about-grid">
          <div>
            <h2 className="about-h2">Who We Are</h2>
            <p>
              We’re a local, family-run operation built around community, bowling,
              and, obviously, freeze-dried candy! We started with a
              single machine and a passion for making your favorite candies freeze-dried.
            </p>
            <div className="about-badges">
              <span className="badge">Small Batch</span>
              <span className="badge">Locally Made</span>
              <span className="badge">Event Friendly</span>
            </div>
          </div>
          <div className="about-profile">
            <img
              src={owner}
              alt="Owner of The Candy Man Freeze Dried"
              className="about-profile-img"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div className="about-profile-text">
              <h3 className="about-h3">Meet the Owner</h3>
              <p>
                Hi! I’m the Candy Man. I love EATING and making freeze-dried candy! Feel free to ask me about other candies and flavors not listed!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS / CATERING */}
      <section className="about-section about-highlight">
        <div className="about-grid">
          <div>
            <h2 className="about-h2">Face to Face & League Bowling</h2>
            <p>
              Feel free to approach The Candy Man whenever you see him! He always has a variety of treats on hand to enjoy. He also does deliveries during league nights!
            </p>
          </div>
          <div className="about-cta-col">
            <Link to="/menu" className="about-btn about-btn-primary">View Our Menu</Link>
            <a href="" className="about-btn about-btn-ghost">
              Email About Our Products
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="about-section">
        <h2 className="about-h2">FAQ</h2>
        <details className="about-faq">
          <summary>How long does freeze-dried candy last?</summary>
          <p>Stored sealed in a cool, dry place, our candies stay crisp for several months.</p>
        </details>
        <details className="about-faq">
          <summary>Do you deliver to bowling lanes?</summary>
          <p>Yep! Enter your lane number at checkout and we’ll bring it right to you.</p>
        </details>
        <details className="about-faq">
          <summary>Can I request specific candies?</summary>
          <p>We rotate flavors; special requests are welcome.</p>
        </details>
      </section>

      {/* FINAL CTA */}
      <section className="about-section about-final-cta" aria-label="Back to shopping">
        <Link to="/menu" className="about-btn about-btn-primary">Browse the Menu</Link>
      </section>
    </div>
  );
}
