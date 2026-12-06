import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products, collections } from '../data/products';

function CollectionPage({ showToast }) {
  const { name } = useParams();
  const collection = collections.find(c => c.name.toLowerCase() === name.toLowerCase());
  const collectionProducts = products.filter(p => p.category === name.toLowerCase());
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  if (!collection) {
    return (
      <div className="page-container">
        <div className="not-found">
          <h1 className="serif">Collection Not Found</h1>
          <Link to="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  const handleWishlist = (product) => {
    toggleWishlist(product);
    showToast(isInWishlist(product.id) ? 'Removed from wishlist' : 'Saved to wishlist ♡');
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast('Added to cart ✓');
  };

  return (
    <div className="collection-page">
      <div className="collection-hero">
        <div className="collection-hero-content">
          <div className="eyebrow">Collection</div>
          <h1 className="serif">{collection.name}</h1>
          <p>{collection.description}</p>
          <div className="collection-count">{collectionProducts.length} Fragrances</div>
        </div>
      </div>

      <section className="collection-products">
        <div className="products-grid">
          {collectionProducts.map(product => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`} className="product-image">
                <img src={product.image} alt={product.name} />
                {product.badge && <div className="product-badge">{product.badge}</div>}
              </Link>
              <button 
                className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={() => handleWishlist(product)}
              >
                {isInWishlist(product.id) ? '♥' : '♡'}
              </button>
              <div className="product-info">
                <div className="product-brand">{product.brand}</div>
                <Link to={`/product/${product.id}`}>
                  <h3 className="product-name serif">{product.name}</h3>
                </Link>
                <div className="product-notes">{product.notes}</div>
                <div className="product-footer">
                  <div className="product-price serif">${product.price}</div>
                  <div className="product-rating">{'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}</div>
                </div>
              </div>
              <div className="add-to-cart-bar" onClick={() => handleAddToCart(product)}>
                Add to Cart
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default CollectionPage;
