import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import CartModal from './components/CartModal';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import CollectionPage from './pages/CollectionPage';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';

function App() {
  const [toast, setToast] = useState({ show: false, message: '' });
  const [showCart, setShowCart] = useState(false);

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 2000);
  };

  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar onCartClick={() => setShowCart(true)} />
        <Routes>
          <Route path="/" element={<Home showToast={showToast} />} />
          <Route path="/shop" element={<Shop showToast={showToast} />} />
          <Route path="/product/:id" element={<ProductDetail showToast={showToast} />} />
          <Route path="/collection/:name" element={<CollectionPage showToast={showToast} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact showToast={showToast} />} />
          <Route path="/checkout" element={<Checkout showToast={showToast} />} />
        </Routes>
        <Footer />
        <Toast show={toast.show} message={toast.message} />
        <CartModal show={showCart} onClose={() => setShowCart(false)} showToast={showToast} />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
