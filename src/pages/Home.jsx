import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import products, { categories, formatPrice } from '../data/products';
import '../styles/home.css';

export default function Home() {
  const { addToCart } = useCart();
  const featured = products.filter(p => p.featured);

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-bg-animation"></div>
        <div className="hero-content">
          <span className="hero-badge">🚀 Yangi kolleksiya yetib keldi</span>
          <h1 className="hero-title">
            Eng Yangi<br />
            <span className="gradient-text">Texnologiyalar</span><br />
            Dunyosi
          </h1>
          <p className="hero-subtitle">
            Premium elektronika mahsulotlari eng yaxshi narxlarda. 
            Bepul yetkazib berish va 1 yillik kafolat.
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn-primary hero-cta">
              Xarid qilish <span>→</span>
            </Link>
            <Link to="/about" className="btn-outline hero-cta-secondary">
              Batafsil
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">500+</span>
              <span className="hero-stat-label">Mahsulotlar</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">10K+</span>
              <span className="hero-stat-label">Mijozlar</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">24/7</span>
              <span className="hero-stat-label">Qo'llab-quvvatlash</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-glow"></div>
          <img src="/images/hero-tech.jpg" alt="TechStore Hero" className="hero-img" />
        </div>
      </section>

      {/* Categories */}
      <section className="section categories-section reveal reveal-scale">
        <div className="container">
          <h2 className="section-title">
            <span className="gradient-text">Kategoriyalar</span>
          </h2>
          <p className="section-subtitle">Barcha turdagi elektronika mahsulotlari bir joyda</p>
          <div className="categories-grid">
            {categories.map((cat, idx) => (
              <Link to={`/catalog?category=${cat.id}`} className={`category-card reveal reveal-up reveal-delay-${(idx % 3) * 150}`} key={cat.id}>
                <span className="category-icon">{cat.icon}</span>
                <h3 className="category-name">{cat.name}</h3>
                <span className="category-count">{cat.count} ta mahsulot</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-section reveal reveal-scale">
        <div className="container">
          <h2 className="section-title">
            <span className="gradient-text">Mashhur Mahsulotlar</span>
          </h2>
          <p className="section-subtitle">Eng ko'p sotilayotgan mahsulotlar</p>
          <div className="featured-grid">
            {featured.map((product, idx) => (
              <div className={`product-card reveal reveal-up reveal-delay-${(idx % 4) * 150}`} key={product.id}>
                {product.isNew && <span className="badge-new">Yangi</span>}
                {product.oldPrice && (
                  <span className="badge-sale">
                    -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                  </span>
                )}
                <Link to={`/product/${product.id}`} className="product-card-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </Link>
                <div className="product-card-info">
                  <span className="product-card-category">
                    {categories.find(c => c.id === product.category)?.name}
                  </span>
                  <Link to={`/product/${product.id}`} className="product-card-name">
                    {product.name}
                  </Link>
                  <div className="product-card-rating">
                    {'★'.repeat(Math.floor(product.rating))}
                    {'☆'.repeat(5 - Math.floor(product.rating))}
                    <span>({product.reviews})</span>
                  </div>
                  <div className="product-card-pricing">
                    <span className="product-card-price">{formatPrice(product.price)}</span>
                    {product.oldPrice && (
                      <span className="product-card-old-price">{formatPrice(product.oldPrice)}</span>
                    )}
                  </div>
                  <div className="product-card-actions">
                    <Link to={`/product/${product.id}`} className="btn-outline-sm">Ko'rish</Link>
                    <button className="btn-primary-sm" onClick={() => addToCart(product)}>
                      🛒 Savatga
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-section reveal reveal-scale">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-content">
              <span className="promo-badge">🔥 Maxsus taklif</span>
              <h2 className="promo-title">Yozgi AKSIYA!</h2>
              <p className="promo-text">Barcha mahsulotlarga 30% gacha chegirma. Fursatni qo'ldan boy bermang!</p>
              <Link to="/catalog" className="btn-primary promo-cta">
                Hozir xarid qiling →
              </Link>
            </div>
            <div className="promo-decoration">
              <span className="promo-percent">30%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="section advantages-section reveal reveal-scale">
        <div className="container">
          <div className="advantages-grid">
            <div className="advantage-card reveal reveal-up reveal-delay-100">
              <span className="advantage-icon">🚚</span>
              <h3>Bepul yetkazish</h3>
              <p>500 000 so'mdan ortiq buyurtmalarga bepul yetkazib berish</p>
            </div>
            <div className="advantage-card reveal reveal-up reveal-delay-250">
              <span className="advantage-icon">🛡️</span>
              <h3>Kafolat</h3>
              <p>Barcha mahsulotlarga 1 yillik rasmiy kafolat</p>
            </div>
            <div className="advantage-card reveal reveal-up reveal-delay-400">
              <span className="advantage-icon">💳</span>
              <h3>Qulay to'lov</h3>
              <p>Naqd, karta, Click va Payme orqali to'lang</p>
            </div>
            <div className="advantage-card reveal reveal-up reveal-delay-550">
              <span className="advantage-icon">🔄</span>
              <h3>14 kun qaytarish</h3>
              <p>Mahsulot yoqmasa 14 kun ichida qaytarib bering</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
