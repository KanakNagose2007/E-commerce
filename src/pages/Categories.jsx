import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { categories } from '../data/mockData';
import '../styles/Categories.css';

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/explore?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="categories-page">
      <div className="categories-header">
        <div className="header-content">
          <h1 className="page-title">Shop by Category</h1>
          <p className="page-subtitle">Find exactly what you're looking for across our curated departments</p>
        </div>
      </div>

      <div className="categories-grid-large">
        {categories.map((category) => (
          <div 
            key={category.id} 
            className="category-card-large"
            onClick={() => handleCategoryClick(category.name)}
          >
            <div className="category-image-wrapper">
              <img src={category.image} alt={category.name} />
              <div className="category-overlay-large">
                <div className="category-info-large">
                  <span className="product-count">{category.count} Products</span>
                  <h2 className="category-name-large">{category.name}</h2>
                  <p className="category-desc">{category.description}</p>
                  <button className="shop-now-btn">
                    Shop Now <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="featured-promo card">
        <div className="promo-content">
          <span className="promo-badge">Limited Time Offer</span>
          <h2>Spring Collection 2026</h2>
          <p>Get up to 40% off on all items in the Fashion category. Don't miss out on our latest trends.</p>
          <button className="btn-primary" onClick={() => handleCategoryClick('Fashion')}>
            View Collection
          </button>
        </div>
        <div className="promo-image">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" alt="Promo" />
        </div>
      </section>
    </div>
  );
};

export default Categories;
