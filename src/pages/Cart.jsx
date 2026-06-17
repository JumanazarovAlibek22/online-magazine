import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import '../styles/cart.css';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();

  const subtotal = getCartTotal();
  const delivery = subtotal >= 500000 ? 0 : 50000;
  const total = subtotal + delivery;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <span className="empty-cart-icon">🛒</span>
            <h2>Savatingiz bo'sh</h2>
            <p>Hali hech narsa tanlamadingiz. Keling, xarid qilamiz!</p>
            <Link to="/catalog" className="btn-primary">
              Xarid qilish →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-title">
          <span className="gradient-text">Savat</span>
          <span className="cart-count">{getCartCount()} ta mahsulot</span>
        </h1>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map(item => (
              <div className="cart-item" key={item.id}>
                <Link to={`/product/${item.id}`} className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  <Link to={`/product/${item.id}`} className="cart-item-name">
                    {item.name}
                  </Link>
                  <span className="cart-item-brand">{item.brand}</span>
                  <span className="cart-item-price-mobile">{formatPrice(item.price)}</span>
                </div>
                <div className="cart-item-quantity">
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >−</button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >+</button>
                </div>
                <div className="cart-item-total">
                  {formatPrice(item.price * item.quantity)}
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id)}
                  title="O'chirish"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h3 className="summary-title">Buyurtma xulosasi</h3>
            <div className="summary-row">
              <span>Mahsulotlar ({getCartCount()} ta)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Yetkazib berish</span>
              <span className={delivery === 0 ? 'free-delivery' : ''}>
                {delivery === 0 ? 'Bepul ✓' : formatPrice(delivery)}
              </span>
            </div>
            {delivery > 0 && (
              <p className="delivery-hint">
                500 000 so'mdan ortiq buyurtmalarga bepul yetkazish
              </p>
            )}
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Jami</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link to="/checkout" className="btn-checkout">
              Buyurtma berish →
            </Link>
            <Link to="/catalog" className="btn-continue-shopping">
              ← Xaridni davom ettirish
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
