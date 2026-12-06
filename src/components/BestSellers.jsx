import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

function BestSellers({ showToast }) {
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [currentIndex, setCurrentIndex] = useState(0);

  const bestSellers = products.slice(0, 8);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bestSellers.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [bestSellers.length]);

  const handleWishlist = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(isInWishlist(product.id) ? 'Removed from wishlist' : 'Saved to wishlist ♡');
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showToast('Added to cart ✓');
  };

  const getCardStyle = (index) => {
    const diff = index - currentIndex;
    const normalizedDiff = diff < 0 ? diff + bestSellers.length : diff;
    
    if (normalizedDiff === 0) {
      return {
        transform: 'translateX(0) scale(1.15) rotateY(0deg)',
        zIndex: 3,
        opacity: 1
      };
    } else if (normalizedDiff === 1 || normalizedDiff === bestSellers.length - 1) {
      const isRight = normalizedDiff === 1;
      return {
        transform: `translateX(${isRight ? '350px' : '-350px'}) scale(0.85) rotateY(${isRight ? '-25deg' : '25deg'})`,
        zIndex: 2,
        opacity: 0.7
      };
    } else {
      return {
        transform: 'translateX(0) scale(0.6)',
        zIndex: 1,
        opacity: 0
      };
    }
  };

  return (
    <section className="reveal bestsellers-carousel-section" ref={sectionRef}>
      <div className="section-header">
        <div className="section-title-group">
          <div className="eyebrow">Trending</div>
          <h2 className="section-title serif">Best Sellers</h2>
        </div>
        <Link to="/shop" className="view-all">View All</Link>
      </div>

      <div className="carousel-3d-wrapper">
        <div className="carousel-3d-container">
          {bestSellers.map((product, index) => (
            <div
              key={product.id}
              className="carousel-3d-card"
              style={getCardStyle(index)}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                {product.badge && <div className="product-badge">{product.badge}</div>}
                <button 
                  className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                  onClick={(e) => handleWishlist(product, e)}
                >
                  {isInWishlist(product.id) ? '♥' : '♡'}
                </button>
              </div>
              <div className="product-info">
                <div className="product-brand">{product.brand}</div>
                <h3 className="product-name serif">{product.name}</h3>
                <div className="product-notes">{product.notes}</div>
                <div className="product-footer">
                  <div className="product-price serif">${product.price}</div>
                  <div className="product-rating">{'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}</div>
                </div>
                <button 
                  className="btn-primary"
                  onClick={(e) => handleAddToCart(product, e)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="carousel-indicators">
          {bestSellers.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
