import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import products, { categories, brands, formatPrice } from '../data/products';
import '../styles/catalog.css';

export default function Catalog() {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl || '');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (priceMin) {
      result = result.filter(p => p.price >= Number(priceMin));
    }
    if (priceMax) {
      result = result.filter(p => p.price <= Number(priceMax));
    }

    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, priceMin, priceMax, selectedBrands, sortBy]);

  const clearFilters = () => {
    setSelectedCategory('');
    setPriceMin('');
    setPriceMax('');
    setSelectedBrands([]);
    setSearchQuery('');
    setSortBy('default');
  };

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <div className="container">
          <h1 className="catalog-title">
            <span className="gradient-text">
              {selectedCategory
                ? categories.find(c => c.id === selectedCategory)?.name || 'Katalog'
                : 'Barcha Mahsulotlar'}
            </span>
          </h1>
          <div className="catalog-search">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Mahsulot qidirish..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="catalog-layout">
          {/* Mobile filter toggle */}
          <button className="mobile-filter-toggle" onClick={() => setMobileFilterOpen(!mobileFilterOpen)}>
            ⚙️ Filtrlar
          </button>

          {/* Filter Panel */}
          <aside className={`filter-panel reveal reveal-left ${mobileFilterOpen ? 'open' : ''}`}>
            <div className="filter-header">
              <h3>Filtrlar</h3>
              <button className="clear-filters" onClick={clearFilters}>Tozalash</button>
            </div>

            {/* Category Filter */}
            <div className="filter-section">
              <h4 className="filter-section-title">Kategoriya</h4>
              <div className="filter-options">
                <label className={`filter-option ${selectedCategory === '' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === ''}
                    onChange={() => setSelectedCategory('')}
                  />
                  <span>Barchasi</span>
                </label>
                {categories.map(cat => (
                  <label key={cat.id} className={`filter-option ${selectedCategory === cat.id ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat.id}
                      onChange={() => setSelectedCategory(cat.id)}
                    />
                    <span>{cat.icon} {cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="filter-section">
              <h4 className="filter-section-title">Narx (so'm)</h4>
              <div className="price-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceMin}
                  onChange={e => setPriceMin(e.target.value)}
                  className="price-input"
                />
                <span className="price-separator">—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceMax}
                  onChange={e => setPriceMax(e.target.value)}
                  className="price-input"
                />
              </div>
            </div>

            {/* Brand Filter */}
            <div className="filter-section">
              <h4 className="filter-section-title">Brend</h4>
              <div className="filter-options">
                {brands.map(brand => (
                  <label key={brand} className={`filter-option ${selectedBrands.includes(brand) ? 'active' : ''}`}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <button className="mobile-filter-close" onClick={() => setMobileFilterOpen(false)}>
              Qo'llash ✓
            </button>
          </aside>

          {/* Products */}
          <main className="catalog-main reveal reveal-right">
            <div className="catalog-toolbar">
              <span className="results-count">{filteredProducts.length} ta mahsulot topildi</span>
              <select
                className="sort-select"
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="default">Standart</option>
                <option value="price-asc">Narx: Arzon → Qimmat</option>
                <option value="price-desc">Narx: Qimmat → Arzon</option>
                <option value="name">Nomi: A → Z</option>
                <option value="rating">Reyting bo'yicha</option>
              </select>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="no-results">
                <span className="no-results-icon">😕</span>
                <h3>Mahsulot topilmadi</h3>
                <p>Filtrlarni o'zgartiring yoki qidiruv so'zini tekshiring</p>
                <button className="btn-primary" onClick={clearFilters}>Filtrlarni tozalash</button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product, idx) => (
                  <div 
                    className="product-card" 
                    key={product.id}
                    style={{ animation: `slideUp 0.4s ease forwards ${(idx % 3) * 0.05}s`, opacity: 0 }}
                  >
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
                      <button className="btn-add-cart" onClick={() => addToCart(product)}>
                        🛒 Savatga qo'shish
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
