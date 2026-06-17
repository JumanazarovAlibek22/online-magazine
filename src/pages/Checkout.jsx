import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import '../styles/checkout.css';

export default function Checkout() {
  const { cartItems, getCartTotal, getCartCount, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '+998 ',
    address: '',
    city: 'Toshkent',
    paymentMethod: 'cash'
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const subtotal = getCartTotal();
  const delivery = subtotal >= 500000 ? 0 : 50000;
  const total = subtotal + delivery;

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = 'TS-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    setOrderNumber(num);
    setOrderPlaced(true);
    clearCart();
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="empty-cart">
            <span className="empty-cart-icon">🛒</span>
            <h2>Savatingiz bo'sh</h2>
            <p>Avval mahsulot tanlang</p>
            <Link to="/catalog" className="btn-primary">Xarid qilish →</Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="order-success">
            <div className="success-icon">✅</div>
            <h2>Buyurtmangiz qabul qilindi!</h2>
            <p className="order-number">Buyurtma raqami: <strong>{orderNumber}</strong></p>
            <p>Tez orada operatorimiz siz bilan bog'lanadi</p>
            <div className="success-details">
              <div className="success-detail">
                <span>📞</span>
                <p>Telefon orqali tasdiqlash</p>
              </div>
              <div className="success-detail">
                <span>🚚</span>
                <p>1-3 ish kunida yetkazish</p>
              </div>
              <div className="success-detail">
                <span>💳</span>
                <p>{formData.paymentMethod === 'cash' ? 'Naqd pul' : formData.paymentMethod === 'card' ? 'Karta' : 'Click/Payme'} orqali to'lov</p>
              </div>
            </div>
            <Link to="/" className="btn-primary">Bosh sahifaga →</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-title">
          <span className="gradient-text">Buyurtma berish</span>
        </h1>

        <div className="checkout-layout">
          {/* Form */}
          <form className="checkout-form" onSubmit={handleSubmit}>
            {/* Personal Info */}
            <div className="form-section">
              <h3 className="form-section-title">👤 Shaxsiy ma'lumotlar</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Ism *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Ismingiz"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Familiya *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Familiyangiz"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Telefon raqam *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+998 90 123 45 67"
                  required
                />
              </div>
            </div>

            {/* Delivery */}
            <div className="form-section">
              <h3 className="form-section-title">🚚 Yetkazib berish</h3>
              <div className="form-group">
                <label>Shahar *</label>
                <select name="city" value={formData.city} onChange={handleChange} required>
                  <option value="Toshkent">Toshkent</option>
                  <option value="Samarqand">Samarqand</option>
                  <option value="Buxoro">Buxoro</option>
                  <option value="Namangan">Namangan</option>
                  <option value="Andijon">Andijon</option>
                  <option value="Farg'ona">Farg'ona</option>
                  <option value="Nukus">Nukus</option>
                  <option value="Qarshi">Qarshi</option>
                  <option value="Jizzax">Jizzax</option>
                  <option value="Navoiy">Navoiy</option>
                </select>
              </div>
              <div className="form-group">
                <label>Manzil *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Ko'cha, uy, xonadon raqami"
                  required
                />
              </div>
            </div>

            {/* Payment */}
            <div className="form-section">
              <h3 className="form-section-title">💳 To'lov usuli</h3>
              <div className="payment-methods">
                <label className={`payment-option ${formData.paymentMethod === 'cash' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={formData.paymentMethod === 'cash'}
                    onChange={handleChange}
                  />
                  <span className="payment-icon">💵</span>
                  <span className="payment-label">Naqd pul</span>
                  <span className="payment-desc">Yetkazib berishda to'lang</span>
                </label>
                <label className={`payment-option ${formData.paymentMethod === 'card' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  <span className="payment-icon">💳</span>
                  <span className="payment-label">Plastik karta</span>
                  <span className="payment-desc">UzCard / Humo</span>
                </label>
                <label className={`payment-option ${formData.paymentMethod === 'click' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="click"
                    checked={formData.paymentMethod === 'click'}
                    onChange={handleChange}
                  />
                  <span className="payment-icon">📱</span>
                  <span className="payment-label">Click / Payme</span>
                  <span className="payment-desc">Onlayn to'lov</span>
                </label>
              </div>
            </div>

            <button type="submit" className="btn-place-order">
              Buyurtmani tasdiqlash — {formatPrice(total)}
            </button>
          </form>

          {/* Order Summary */}
          <div className="order-summary">
            <h3 className="summary-title">Buyurtma xulosasi</h3>
            <div className="summary-items">
              {cartItems.map(item => (
                <div className="summary-item" key={item.id}>
                  <img src={item.image} alt={item.name} className="summary-item-image" />
                  <div className="summary-item-info">
                    <span className="summary-item-name">{item.name}</span>
                    <span className="summary-item-qty">{item.quantity} dona</span>
                  </div>
                  <span className="summary-item-price">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row">
              <span>Mahsulotlar</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Yetkazib berish</span>
              <span className={delivery === 0 ? 'free-delivery' : ''}>
                {delivery === 0 ? 'Bepul ✓' : formatPrice(delivery)}
              </span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Jami</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
