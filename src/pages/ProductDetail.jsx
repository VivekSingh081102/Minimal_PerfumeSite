import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

function ProductDetail({ showToast }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState(product?.sizes[1] || '50ml');
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  if (!product) {
    return (
      <div className="page-container">
        <div className="not-found">
          <h1 className="serif">Product Not Found</h1>
          <Link to="/shop" className="btn-primary">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    showToast('Added to cart ✓');
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    showToast(isInWishlist(product.id) ? 'Removed from wishlist' : 'Saved to wishlist ♡');
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize);
    navigate('/checkout');
  };

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
          {product.badge && <div className="product-badge">{product.badge}</div>}
        </div>

        <div className="product-detail-info">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}
          </div>

          <h1 className="serif">{product.name}</h1>
          <div className="product-brand">{product.brand}</div>

          <div className="product-rating-reviews">
            <span className="stars">{'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}</span>
            <span className="review-count">({product.reviews} reviews)</span>
          </div>

          <div className="product-price-large serif">${product.price}</div>

          <div className="product-description">
            <p>{product.description}</p>
          </div>

          <div className="product-meta-grid">
            <div>
              <div className="meta-label">Scent Notes</div>
              <div className="meta-value">{product.notes}</div>
            </div>
            <div>
              <div className="meta-label">Concentration</div>
              <div className="meta-value">{product.concentration}</div>
            </div>
            <div>
              <div className="meta-label">Scent Family</div>
              <div className="meta-value">{product.scentFamily}</div>
            </div>
            <div>
              <div className="meta-label">Gender</div>
              <div className="meta-value">{product.gender.charAt(0).toUpperCase() + product.gender.slice(1)}</div>
            </div>
          </div>

          <div className="size-selector-section">
            <div className="meta-label">Select Size</div>
            <div className="size-selector">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="product-actions-large">
            <button className="btn-primary" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="btn-primary" onClick={handleBuyNow}>
              Buy Now
            </button>
            <button 
              className={`btn-outline ${isInWishlist(product.id) ? 'active' : ''}`}
              onClick={handleWishlist}
            >
              {isInWishlist(product.id) ? '♥ Wishlisted' : '♡ Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="related-products">
          <h2 className="serif">You May Also Like</h2>
          <div className="products-grid">
            {relatedProducts.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="product-card">
                <div className="product-image">
                  <img src={p.image} alt={p.name} />
                  {p.badge && <div className="product-badge">{p.badge}</div>}
                </div>
                <div className="product-info">
                  <div className="product-brand">{p.brand}</div>
                  <h3 className="product-name serif">{p.name}</h3>
                  <div className="product-notes">{p.notes}</div>
                  <div className="product-footer">
                    <div className="product-price serif">${p.price}</div>
                    <div className="product-rating">{'★'.repeat(p.rating)}{'☆'.repeat(5 - p.rating)}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetail;
