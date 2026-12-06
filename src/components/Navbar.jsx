import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar({ onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const { wishlistCount, cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <Link to="/" className="nav-logo">
        <img src="/logo.png" alt="SCÊNT-RÍX" />
      </Link>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/collection/men">Men</Link></li>
        <li><Link to="/collection/women">Women</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <div className="nav-actions">
        <button className="nav-btn">Search</button>
        <button className="nav-btn wishlist">
          Wishlist
          {wishlistCount > 0 && <span className="wishlist-badge">{wishlistCount}</span>}
        </button>
        <button className="nav-btn shop" onClick={onCartClick}>
          Cart
          {cartCount > 0 && <span className="wishlist-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
