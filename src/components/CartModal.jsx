import { useCart } from '../context/CartContext';

function CartModal({ show, onClose, showToast }) {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (!show) return null;

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast('Your cart is empty');
      return;
    }
    showToast('Proceeding to checkout...');
    // In a real app, this would navigate to checkout
  };

  const handleClearCart = () => {
    clearCart();
    showToast('Cart cleared');
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="cart-modal">
        <div className="cart-header">
          <h2 className="serif">Shopping Cart</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty</p>
              <button className="btn-primary" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-details">
                      <h3 className="serif">{item.name}</h3>
                      <p className="cart-item-size">{item.size}</p>
                      <p className="cart-item-notes">{item.notes}</p>
                    </div>
                    <div className="cart-item-quantity">
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="qty-btn"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="qty-btn"
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-item-price serif">${item.price * item.quantity}</div>
                    <button 
                      className="cart-item-remove"
                      onClick={() => {
                        removeFromCart(item.id, item.size);
                        showToast('Removed from cart');
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="cart-footer">
                <div className="cart-summary">
                  <div className="cart-summary-row">
                    <span>Subtotal</span>
                    <span className="serif">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="cart-summary-row">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="cart-summary-row cart-total">
                    <span>Total</span>
                    <span className="serif">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                <div className="cart-actions">
                  <button className="btn-outline" onClick={handleClearCart}>Clear Cart</button>
                  <button className="btn-primary" onClick={handleCheckout}>
                    Checkout — ${cartTotal.toFixed(2)}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default CartModal;
