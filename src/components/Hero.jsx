import { Link } from 'react-router-dom';

function Hero({ showToast }) {
  return (
    <section className="hero">
      <img src="/logo.png" alt="SCÊNT-RÍX" className="hero-wordmark-logo" />
      <div className="hero-glow"></div>
      <img src="/bottle.png" alt="Perfume Bottle" className="hero-bottle" />
      
      <div className="hero-left">
        <div className="eyebrow">New Release — 2025</div>
        <h1 className="hero-title serif">Discover Your Signature Scent</h1>
        <p className="hero-description">
          Experience the art of fine fragrance with our exclusive collection of luxury perfumes. 
          Each scent tells a unique story, crafted by master perfumers using the finest ingredients 
          from around the world.
        </p>
        <div className="hero-actions">
          <Link to="/shop" className="btn-primary">
            Explore Collection
          </Link>
          <Link to="/about" className="btn-outline">
            Our Story
          </Link>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-features">
          <div className="hero-feature">
            <h3 className="serif">100+</h3>
            <p>Unique Fragrances</p>
          </div>
          <div className="hero-feature">
            <h3 className="serif">40+</h3>
            <p>Years of Excellence</p>
          </div>
          <div className="hero-feature">
            <h3 className="serif">50K+</h3>
            <p>Happy Customers</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
