import { Link } from 'react-router-dom';
import '../styles/pages.css';

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">
            <span className="gradient-text">TechStore Haqida</span>
          </h1>
          <p className="page-hero-subtitle">
            O'zbekistonning ishonchli elektronika do'koni
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Bizning Tarix</h2>
              <p>
                TechStore 2020-yildan buyon O'zbekiston bo'ylab eng sifatli elektronika 
                mahsulotlarini yetkazib bermoqda. Biz Apple, Samsung, Xiaomi, Sony va 
                boshqa dunyoga mashhur brendlarning rasmiy mahsulotlarini taqdim etamiz.
              </p>
              <p>
                Bizning maqsadimiz — har bir mijozga eng yangi texnologiyalarni qulay 
                narxlarda va mukammal xizmat bilan taqdim etish. Biz har doim sifat va 
                ishonchlilikni birinchi o'ringa qo'yamiz.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon">👥</span>
              <span className="stat-number">10,000+</span>
              <span className="stat-label">Mamnun mijozlar</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📦</span>
              <span className="stat-number">500+</span>
              <span className="stat-label">Mahsulotlar</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🏆</span>
              <span className="stat-number">24/7</span>
              <span className="stat-label">Qo'llab-quvvatlash</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📅</span>
              <span className="stat-number">5+</span>
              <span className="stat-label">Yillik tajriba</span>
            </div>
          </div>

          {/* Values */}
          <div className="values-section">
            <h2 className="section-title"><span className="gradient-text">Bizning qadriyatlar</span></h2>
            <div className="values-grid">
              <div className="value-card">
                <span className="value-icon">🛡️</span>
                <h3>Sifat kafolati</h3>
                <p>Barcha mahsulotlarimiz original va rasmiy kafolatga ega. Har bir mahsulot sinchkovlik bilan tekshiriladi.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">🚚</span>
                <h3>Tez yetkazib berish</h3>
                <p>Toshkent bo'ylab 24 soat ichida, viloyatlarga 1-3 ish kunida yetkazib beramiz.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">💰</span>
                <h3>Qulay narxlar</h3>
                <p>Eng raqobatbardosh narxlar va doimiy aksiyalar. Narx farqini qaytarib beramiz.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">🤝</span>
                <h3>Ishonchli xizmat</h3>
                <p>Professional maslahatchilar jamoasi 24/7 sizga yordam berishga tayyor.</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="about-cta">
            <h2>Xarid qilishga tayyormisiz?</h2>
            <p>Eng yangi elektronika mahsulotlarini ko'ring va bugun buyurtma bering!</p>
            <Link to="/catalog" className="btn-primary">Katalogni ko'rish →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
