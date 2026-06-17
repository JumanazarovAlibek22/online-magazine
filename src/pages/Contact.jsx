import { useState } from 'react';
import '../styles/pages.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">
            <span className="gradient-text">Biz Bilan Bog'lanish</span>
          </h1>
          <p className="page-hero-subtitle">
            Savollaringiz bormi? Biz doim aloqadamiz!
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <div className="contact-card">
                <span className="contact-card-icon">📞</span>
                <h3>Telefon</h3>
                <p>+998 90 123 45 67</p>
                <p>+998 71 200 00 00</p>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon">📧</span>
                <h3>Email</h3>
                <p>info@techstore.uz</p>
                <p>support@techstore.uz</p>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon">📍</span>
                <h3>Manzil</h3>
                <p>Toshkent shahri</p>
                <p>Amir Temur ko'chasi, 1-uy</p>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon">🕐</span>
                <h3>Ish vaqti</h3>
                <p>Dushanba — Shanba</p>
                <p>09:00 — 21:00</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Xabar yuborish</h2>
              {sent && (
                <div className="form-success">
                  ✅ Xabaringiz yuborildi! Tez orada javob beramiz.
                </div>
              )}
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Ismingiz *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ismingizni kiriting"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                  />
                </div>
                <div className="form-group">
                  <label>Telefon *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+998 90 123 45 67"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Xabar *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Xabaringizni yozing..."
                    rows="5"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary btn-submit">
                  Yuborish →
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="map-section">
            <h2 className="section-title"><span className="gradient-text">Bizning manzil</span></h2>
            <div className="map-wrapper">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.254462677889!2d69.27923!3d41.31115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '16px' }}
                allowFullScreen=""
                loading="lazy"
                title="TechStore manzili"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
