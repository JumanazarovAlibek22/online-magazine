import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { useState, useEffect } from 'react';

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import CanvasBackground from './components/CanvasBackground';

import './styles/index.css';
import './styles/header.css';
import './styles/pages.css';

/* ===== Scroll to top on route change ===== */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* ===== Toast Notification ===== */
function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className={`toast toast-${toast.type}`}>
      {toast.message}
    </div>
  );
}

/* ===== Header ===== */
function Header() {
  const { getCartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const cartCount = getCartCount();

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Tech<span className="logo-accent">Store</span></span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} end>
            Bosh sahifa
          </NavLink>
          <NavLink to="/catalog" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
            Katalog
          </NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
            Biz haqimizda
          </NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
            Bog'lanish
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="cart-link">
            <span className="cart-icon">🛒</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span className={`hamburger ${menuOpen ? 'open' : ''}`}>
              <span></span><span></span><span></span>
            </span>
          </button>
        </div>
      </div>
      {menuOpen && <div className="nav-overlay" onClick={() => setMenuOpen(false)}></div>}
    </header>
  );
}

/* ===== Footer ===== */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">⚡</span>
              <span className="logo-text">Tech<span className="logo-accent">Store</span></span>
            </Link>
            <p className="footer-about">
              O'zbekistonning ishonchli elektronika do'koni. Eng sifatli mahsulotlar eng yaxshi narxlarda.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Telegram">📱</a>
              <a href="#" className="social-link" aria-label="Instagram">📸</a>
              <a href="#" className="social-link" aria-label="Facebook">👤</a>
              <a href="#" className="social-link" aria-label="YouTube">🎬</a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Havolalar</h4>
            <Link to="/" className="footer-link">Bosh sahifa</Link>
            <Link to="/catalog" className="footer-link">Katalog</Link>
            <Link to="/about" className="footer-link">Biz haqimizda</Link>
            <Link to="/contact" className="footer-link">Bog'lanish</Link>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Kategoriyalar</h4>
            <Link to="/catalog?category=smartphones" className="footer-link">Smartfonlar</Link>
            <Link to="/catalog?category=laptops" className="footer-link">Noutbuklar</Link>
            <Link to="/catalog?category=headphones" className="footer-link">Quloqchinlar</Link>
            <Link to="/catalog?category=accessories" className="footer-link">Aksessuarlar</Link>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Aloqa</h4>
            <p className="footer-contact">📞 +998 90 123 45 67</p>
            <p className="footer-contact">📧 info@techstore.uz</p>
            <p className="footer-contact">📍 Toshkent, Amir Temur ko'chasi</p>
            <p className="footer-contact">🕐 09:00 — 21:00</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 TechStore. Barcha huquqlar himoyalangan.</p>
          <div className="footer-payments">
            <span>💳 UzCard</span>
            <span>💳 Humo</span>
            <span>📱 Click</span>
            <span>📱 Payme</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ===== Main App ===== */
function AppContent() {
  const location = useLocation();

  useEffect(() => {
    let observer;
    const timer = setTimeout(() => {
      const revealElements = document.querySelectorAll('.reveal');
      
      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
      });

      revealElements.forEach(el => observer.observe(el));
    }, 150);

    return () => {
      clearTimeout(timer);
      if (observer) {
        observer.disconnect();
      }
    };
  }, [location.pathname]);

  return (
    <>
      <CanvasBackground />
      <ScrollToTop />
      <Header />
      <Toast />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </Router>
  );
}
