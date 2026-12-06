function Footer() {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/logo.png" alt="SCÊNT-RÍX" />
          <p className="footer-tagline">
            Luxury fragrances crafted with passion and precision. 
            Experience the art of fine perfumery.
          </p>
        </div>
        <div>
          <div className="footer-title">Shop</div>
          <ul className="footer-links">
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Men</a></li>
            <li><a href="#">Women</a></li>
            <li><a href="#">Collections</a></li>
            <li><a href="#">Gift Sets</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-title">Help</div>
          <ul className="footer-links">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Size Guide</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-title">Newsletter</div>
          <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
            <input type="email" className="newsletter-input" placeholder="Enter your email" />
            <button type="submit" className="newsletter-btn">Subscribe</button>
          </form>
          <div className="social-links">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="copyright">© 2025 SCÊNT-RÍX. All rights reserved.</div>
        <div className="payment-methods">Visa · Mastercard · Amex · PayPal</div>
      </div>
    </footer>
  );
}

export default Footer;
