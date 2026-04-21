import React, { useState } from 'react';
import './index.css'; // ensure it's using index.css, Vite main.jsx imports it anyway

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <header className="header">
        <div className="container">
          <div className="logo" style={{cursor: 'pointer'}} onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            Turf<span>X</span>
          </div>
          <nav className="nav-links">
            <a href="#facilities" onClick={(e) => { e.preventDefault(); scrollToSection('facilities'); }}>Facilities</a>
            <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Pricing</a>
            <a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}>Testimonials</a>
            <button className="btn btn-primary" style={{padding: '0.4rem 1.2rem', fontSize: '0.9rem'}} onClick={() => scrollToSection('pricing')}>Book Now</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1459865264687-595d652de67e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")'}}></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Unleash Your<br/><span className="text-primary">True Potential</span></h1>
            <p className="hero-subtitle">Premium sports turf booking platform in Narayanganj. Top-tier football and badminton facilities.</p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => scrollToSection('pricing')}>Book Your Turf</button>
              <button className="btn btn-outline" onClick={() => scrollToSection('facilities')}>Explore Facilities</button>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Highlight */}
      <section id="facilities" className="section">
        <div className="container">
          <h2 className="section-title">World-Class <span className="text-primary">Facilities</span></h2>
          <div className="facilities-grid">
            <div className="facility-card">
              <img src="https://images.unsplash.com/photo-1518605368461-1ee18eb0a442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Football Turf" className="facility-img" />
              <div className="facility-info">
                <h3 className="facility-title">Premium Football Turf</h3>
                <p className="facility-desc">FIFA-approved 5v5 and 7v7 artificial grass pitches with shock pads and professional floodlights.</p>
              </div>
            </div>
            <div className="facility-card">
              <img src="https://images.unsplash.com/photo-1622279457486-640c4cb71c4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Badminton Court" className="facility-img" />
              <div className="facility-info">
                <h3 className="facility-title">Pro Badminton Courts</h3>
                <p className="facility-desc">BWF standard synthetic flooring with glare-free LED lighting for the ultimate indoor experience.</p>
              </div>
            </div>
            <div className="facility-card">
              <img src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Premium Experience" className="facility-img" />
              <div className="facility-info">
                <h3 className="facility-title">VIP Amenities</h3>
                <p className="facility-desc">Air-conditioned changing rooms, secure lockers, spectator seating, and a refreshment lounge.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Time Slots */}
      <section id="pricing" className="section" style={{backgroundColor: 'var(--color-surface)'}}>
        <div className="container">
          <h2 className="section-title">Booking <span className="text-primary">Slots</span></h2>
          <div className="pricing-grid">
            <div className="price-card">
              <div className="slot-time">Morning Slot</div>
              <div className="slot-name">6:00 AM - 12:00 PM</div>
              <div className="slot-price">৳1200<span>/hr</span></div>
              <ul className="slot-features">
                <li>Football (5v5) or Badminton</li>
                <li>Free Bibs & Ball</li>
                <li>Locker Access</li>
              </ul>
              <button className="btn btn-outline" style={{width: '100%'}}>Book Morning</button>
            </div>
            
            <div className="price-card popular">
              <div className="slot-time">Evening Slot</div>
              <div className="slot-name">4:00 PM - 10:00 PM</div>
              <div className="slot-price">৳2000<span>/hr</span></div>
              <ul className="slot-features">
                <li>Prime Time Football</li>
                <li>Pro Floodlights</li>
                <li>Spectator Seating</li>
                <li>Refreshment Drink</li>
              </ul>
              <button className="btn btn-primary" style={{width: '100%'}}>Book Evening</button>
            </div>

            <div className="price-card">
              <div className="slot-time">Night Owl</div>
              <div className="slot-name">10:00 PM - 2:00 AM</div>
              <div className="slot-price">৳1500<span>/hr</span></div>
              <ul className="slot-features">
                <li>Late Night Football</li>
                <li>Pro Floodlights</li>
                <li>Secure Parking</li>
              </ul>
              <button className="btn btn-outline" style={{width: '100%'}}>Book Night</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section">
        <div className="container">
          <h2 className="section-title">Player <span className="text-primary">Feedback</span></h2>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <p className="testimonial-text">"Best turf in Narayanganj by far. The grass quality is amazing, and the floodlights are super bright. We play here every weekend!"</p>
              <div className="testimonial-author">
                <div className="author-avatar">S</div>
                <div className="author-info">
                  <h4>Sakib Al Hasan</h4>
                  <p>Football Enthusiast</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">"The indoor badminton courts have excellent grip. Really professional setup. Highly recommended for tournaments."</p>
              <div className="testimonial-author">
                <div className="author-avatar">R</div>
                <div className="author-info">
                  <h4>Rakibul Islam</h4>
                  <p>Amateur Player</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">"Love the VIP amenities. After a sweaty match, having access to AC changing rooms makes a huge difference."</p>
              <div className="testimonial-author">
                <div className="author-avatar">M</div>
                <div className="author-info">
                  <h4>Mahmudullah R.</h4>
                  <p>Corporate Team Lead</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3 className="logo">Turf<span className="text-primary">X</span></h3>
              <p>Premium sports turf booking platform in Narayanganj.</p>
              <p>Elevate your game with world-class facilities.</p>
              <div className="social-links">
                <a href="#" className="social-icon">F</a>
                <a href="#" className="social-icon">I</a>
                <a href="#" className="social-icon">X</a>
              </div>
            </div>
            <div className="footer-col">
              <h3>Quick Links</h3>
              <p><a href="#facilities" onClick={(e) => { e.preventDefault(); scrollToSection('facilities'); }}>Facilities</a></p>
              <p><a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Pricing & Slots</a></p>
              <p><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}>Testimonials</a></p>
              <p><a href="#">Terms & Conditions</a></p>
            </div>
            <div className="footer-col">
              <h3>Contact Us</h3>
              <p>📍 123 Sports Avenue, Chasara, Narayanganj</p>
              <p>📞 +880 1234 567890</p>
              <p>✉️ booking@turfx.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} TurfX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
