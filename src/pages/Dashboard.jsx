import React from 'react';
import { ShoppingCart, Heart, Package, TrendingUp, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import StatsCard from '../components/StatsCard';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import { products, categories } from '../data/mockData';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  
  const stats = [
    { title: 'Items in Cart', value: '05', icon: <ShoppingCart size={24} />, trend: { value: 12, positive: true }, color: '124, 58, 237' },
    { title: 'Wishlist items', value: '18', icon: <Heart size={24} />, trend: { value: 5, positive: true }, color: '236, 72, 153' },
    { title: 'Total Orders', value: '24', icon: <Package size={24} />, trend: { value: 2, positive: false }, color: '59, 130, 246' },
  ];

  const recommendedProducts = products.filter(p => p.isNew).slice(0, 4);
  const trendingProducts = products.slice(0, 6);
  const featuredCategories = categories.slice(0, 4);

  return (
    <div className="dashboard-page">
      <HeroBanner />

      <section className="stats-grid">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Recommended for You</h2>
          <button className="view-all" onClick={() => navigate('/explore')}>
            View All <ChevronRight size={16} />
          </button>
        </div>
        <div className="horizontal-scroll">
          {recommendedProducts.map(product => (
            <div key={product.id} className="scroll-item">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Trending Now</h2>
          <div className="trending-badge">
            <TrendingUp size={16} />
            <span>Top Picks</span>
          </div>
        </div>
        <div className="products-grid">
          {trendingProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Explore Categories</h2>
          <button className="view-all" onClick={() => navigate('/categories')}>
            All Categories <ChevronRight size={16} />
          </button>
        </div>
        <div className="categories-grid">
          {featuredCategories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
