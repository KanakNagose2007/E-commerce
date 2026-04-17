import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronDown, Grid, List, X, Eye, ArrowRightLeft, Sparkles, TrendingUp, History } from 'lucide-react';
import API from '../api';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/Skeleton';
import QuickView from '../components/QuickView';
import CompareProducts from '../components/CompareProducts';
import '../styles/Explore.css';

const Explore = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'All';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState(2000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  // New features state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [compareItems, setCompareItems] = useState([]);
  const [showCompareBar, setShowCompareBar] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data } = await API.get('/products');
        setProducts(data.data);
        const cats = ['All', ...new Set(data.data.map(p => p.category))];
        setCategories(cats.map((c, i) => ({ id: i, name: c })));
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    loadData();

    // Load recently viewed from local storage
    const saved = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    setRecentlyViewed(saved);

    const category = queryParams.get('category');
    if (category) {
      setSelectedCategory(category);
      setShowFilters(true);
    }
  }, [location.search]);

  // Handle auto-suggestions
  useEffect(() => {
    if (searchQuery.length > 1) {
      const filtered = products
        .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
        .slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery, products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesPrice = product.price <= priceRange;
        const matchesRating = product.rating >= minRating;
        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return b.id - a.id;
      });
  }, [searchQuery, selectedCategory, priceRange, minRating, sortBy, products]);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    // Add to recently viewed
    const updated = [product, ...recentlyViewed.filter(p => p._id !== product._id)].slice(0, 4);
    setRecentlyViewed(updated);
    localStorage.setItem('recentlyViewed', JSON.stringify(updated));
  };

  const toggleCompare = (product) => {
    if (compareItems.find(p => p._id === product._id)) {
      setCompareItems(compareItems.filter(p => p._id !== product._id));
    } else if (compareItems.length < 4) {
      setCompareItems([...compareItems, product]);
      setShowCompareBar(true);
    }
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item._id === product._id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setPriceRange(2000);
    setMinRating(0);
    setSortBy('newest');
    setSearchQuery('');
  };

  return (
    <div className="explore-page">
      <div className="explore-header">
        <div className="explore-title-section">
          <h1 className="page-title">Smart Explore</h1>
          <p className="page-subtitle">AI-curated products matching your unique style</p>
        </div>
        
        <div className="explore-controls">
          <div className="search-bar-wrapper">
            <Search size={20} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="explore-search-input"
            />
            {suggestions.length > 0 && (
              <div className="search-suggestions">
                {suggestions.map(p => (
                  <div key={p._id} className="suggestion-item" onClick={() => setSearchQuery(p.name)}>
                    <img src={p.image} alt="" />
                    <span>{p.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <button 
            className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={20} />
            <span>Filters</span>
          </button>

          <div className="sort-wrapper">
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ChevronDown size={16} className="select-arrow" />
          </div>
        </div>
      </div>

      {/* Unique Sections */}
      {!searchQuery && selectedCategory === 'All' && (
        <div className="explore-insights">
          {recentlyViewed.length > 0 && (
            <section className="insight-section">
              <div className="section-header">
                <History size={18} />
                <h3>Recently Viewed</h3>
              </div>
              <div className="insight-grid">
                {recentlyViewed.map(p => (
                  <div key={p._id} className="mini-p-card" onClick={() => setSelectedProduct(p)}>
                    <img src={p.image} alt="" />
                    <div className="mini-info">
                      <span>{p.name}</span>
                      <strong>${p.price}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="insight-section">
            <div className="section-header">
              <Sparkles size={18} />
              <h3>AI Recommendations</h3>
            </div>
            <div className="insight-grid">
              {products.filter(p => p.aiMatch > 95).slice(0, 4).map(p => (
                <div key={p._id} className="mini-p-card ai" onClick={() => setSelectedProduct(p)}>
                  <div className="ai-tag">{p.aiMatch}% Match</div>
                  <img src={p.image} alt="" />
                  <div className="mini-info">
                    <span>{p.name}</span>
                    <strong>${p.price}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      <div className={`explore-container ${showFilters ? 'with-filters' : ''}`}>
        {showFilters && (
          <aside className="filters-sidebar card">
            <div className="filters-header">
              <h3>Filters</h3>
              <button onClick={clearFilters} className="clear-btn">Clear All</button>
            </div>

            <div className="filter-group">
              <label>Category</label>
              <div className="category-filters">
                <button 
                  className={`cat-btn ${selectedCategory === 'All' ? 'active' : ''}`}
                  onClick={() => setSelectedCategory('All')}
                >
                  All Categories
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat.id}
                    className={`cat-btn ${selectedCategory === cat.name ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.name)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-label-row">
                <label>Price Range</label>
                <span>Up to ${priceRange}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="2000" 
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="range-slider"
              />
            </div>

            <div className="filter-group">
              <label>Minimum Rating</label>
              <div className="rating-filters">
                {[4, 3, 2].map(rating => (
                  <button 
                    key={rating}
                    className={`rating-btn ${minRating === rating ? 'active' : ''}`}
                    onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                  >
                    {rating}+ Stars
                  </button>
                ))}
              </div>
            </div>
          </aside>
        )}

        <div className="products-content">
          <div className="results-info">
            <div className="results-header">
              <span>Showing {filteredProducts.length} results</span>
              <div className="view-mode">
                <TrendingUp size={16} /> <span>Trending items highlighted</span>
              </div>
            </div>
            
            {loading ? (
              <div className="explore-grid">
                {[...Array(6)].map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <Search size={48} />
                </div>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search query to find what you're looking for.</p>
                <button className="btn-primary" onClick={clearFilters}>Reset All Filters</button>
              </div>
            ) : (
              <div className="explore-grid">
                {filteredProducts.map(product => (
                  <div key={product._id} className="product-card-wrapper">
                    <ProductCard product={product} />
                    <div className="card-quick-actions">
                      <button className="quick-action-btn" onClick={() => handleProductClick(product)}>
                        <Eye size={16} /> Quick View
                      </button>
                      <button 
                        className={`quick-action-btn ${compareItems.find(p => p._id === product._id) ? 'active' : ''}`}
                        onClick={() => toggleCompare(product)}
                      >
                        <ArrowRightLeft size={16} /> Compare
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <QuickView 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={addToCart}
      />

      <CompareProducts 
        products={compareItems} 
        onRemove={(id) => setCompareItems(compareItems.filter(p => p._id !== id))}
        isOpen={showCompareBar}
        onClose={() => setShowCompareBar(false)}
      />
    </div>
  );
};

export default Explore;
