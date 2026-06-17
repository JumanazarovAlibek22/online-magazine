import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import products, { categories, formatPrice } from '../data/products';
import '../styles/product.css';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <span className="not-found-icon">😕</span>
        <h2>Mahsulot topilmadi</h2>
        <p>Bu mahsulot mavjud emas yoki o'chirilgan</p>
        <Link to="/catalog" className="btn-primary">Katalogga qaytish</Link>
      </div>
    );
  }

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 600);
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Bosh sahifa</Link>
          <span>/</span>
          <Link to="/catalog">Katalog</Link>
          <span>/</span>
          <Link to={`/catalog?category=${product.category}`}>
            {categories.find(c => c.id === product.category)?.name}
          </Link>
          <span>/</span>
          <span className="current">{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          {/* Image */}
          <div className="product-image-section">
            <div className="product-main-image">
              {product.isNew && <span className="badge-new">Yangi</span>}
              {discount > 0 && <span className="badge-sale">-{discount}%</span>}
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          {/* Info */}
          <div className="product-info-section">
            <span className="product-brand">{product.brand}</span>
            <h1 className="product-name">{product.name}</h1>

            <div className="product-rating">
              <div className="stars">
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
              </div>
              <span className="rating-value">{product.rating}</span>
              <span className="rating-count">({product.reviews} ta sharh)</span>
            </div>

            <div className="product-pricing">
              <span className="product-current-price">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <>
                  <span className="product-old-price">{formatPrice(product.oldPrice)}</span>
                  <span className="product-discount">-{discount}%</span>
                </>
              )}
            </div>

            <p className="product-description">{product.description}</p>

            {/* Specs */}
            <div className="product-specs">
              <h3>Xususiyatlar</h3>
              <table className="specs-table">
                <tbody>
                  {Object.entries(product.specs).map(([key, value]) => (
                    <tr key={key}>
                      <td className="spec-key">{key}</td>
                      <td className="spec-value">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add to cart */}
            <div className="product-actions">
              <div className="quantity-selector">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                >−</button>
                <span className="qty-value">{quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(q => q + 1)}
                >+</button>
              </div>
              <button
                className={`btn-add-to-cart ${addedAnimation ? 'added' : ''}`}
                onClick={handleAddToCart}
              >
                🛒 Savatga qo'shish
              </button>
            </div>

            <div className="product-guarantees">
              <div className="guarantee-item">
                <span>🚚</span> Bepul yetkazish
              </div>
              <div className="guarantee-item">
                <span>🛡️</span> 1 yil kafolat
              </div>
              <div className="guarantee-item">
                <span>🔄</span> 14 kun qaytarish
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="related-section">
            <h2 className="section-title"><span className="gradient-text">O'xshash mahsulotlar</span></h2>
            <div className="related-grid">
              {related.map(p => (
                <Link to={`/product/${p.id}`} className="related-card" key={p.id}>
                  <div className="related-card-image">
                    <img src={p.image} alt={p.name} loading="lazy" />
                  </div>
                  <div className="related-card-info">
                    <h4>{p.name}</h4>
                    <span className="related-card-price">{formatPrice(p.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
