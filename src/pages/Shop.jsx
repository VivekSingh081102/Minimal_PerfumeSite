import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

function Shop({ showToast }) {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('featured');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  useEffect(() => {
    let result = [...products];

    // Filter
    if (filter !== 'all') {
      result = result.filter(p => p.category === filter || p.gender === filter);
    }

    // Sort
    switch (sort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [filter, sort]);

  const handleWishlist = (product) => {
    toggleWishlist(product);
    showToast(isInWishlist(product.id) ? 'Removed from wishlist' : 'Saved to wishlist ♡');
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast('Added to cart ✓');
  };

  return (
    <div className="shop-page">
      <div className="shop-header">
        <div className="shop-header-content">
          <h1 className="serif">Shop All Fragrances</h1>
          <p>Discover our complete collection of luxury perfumes</p>
        </div>
      </div>

      <div className="shop-container">
        <aside className="shop-sidebar">
          <div className="filter-group">
            <h3>Filter By</h3>
            <div className="filter-options">
              <button 
                className={filter === 'all' ? 'active' : ''} 
                onClick={() => setFilter('all')}
              >
                All Products
              </button>
              <button 
                className={filter === 'men' ? 'active' : ''} 
                onClick={() => setFilter('men')}
              >
                Men
              </button>
              <button 
                className={filter === 'women' ? 'active' : ''} 
                onClick={() => setFilter('women')}
              >
                Women
              </button>
              <button 
                className={filter === 'unisex' ? 'active' : ''} 
                onClick={() => setFilter('unisex')}
              >
                Unisex
              </button>
            </div>
          </div>

          <div className="filter-group">
            <h3>Collections</h3>
            <div className="filter-options">
              <button 
                className={filter === 'woody' ? 'active' : ''} 
                onClick={() => setFilter('woody')}
              >
                Woody
              </button>
              <button 
                className={filter === 'floral' ? 'active' : ''} 
                onClick={() => setFilter('floral')}
              >
                Floral
              </button>
              <button 
                className={filter === 'citrus' ? 'active' : ''} 
                onClick={() => setFilter('citrus')}
              >
                Citrus
              </button>
              <button 
                className={filter === 'oriental' ? 'active' : ''} 
                onClick={() => setFilter('oriental')}
              >
                Oriental
              </button>
            </div>
          </div>
        </aside>

        <div className="shop-main">
          <div className="shop-controls">
            <div className="product-count">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </div>
            <select 
              className="sort-select" 
              value={sort} 
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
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
        </div>
      </div>
    </div>
  );
}

export default Shop;
