import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Mic, 
  ShoppingCart, 
  Bell, 
  Sun, 
  Moon,
  ChevronDown
} from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = ({ isDarkMode, setIsDarkMode, isCollapsed, user }) => {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const count = cart.reduce((acc, item) => acc + item.qty, 0);
      setCartCount(count);
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);
  return (
    <nav className={`navbar ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="nav-left">
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search products, brands, or categories..." 
            className="search-input"
          />
          <button className="voice-btn">
            <Mic size={18} />
          </button>
        </div>
      </div>

      <div className="nav-right">
        <button 
          className="nav-action-btn theme-toggle" 
          onClick={() => setIsDarkMode(!isDarkMode)}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="nav-action-btn" onClick={() => navigate('/orders')}>
          <Bell size={20} />
          <span className="badge">3</span>
        </button>

        <button className="nav-action-btn cart-btn" onClick={() => navigate('/cart')}>
          <ShoppingCart size={20} />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>

        <div className="divider"></div>

        <div className="user-profile" onClick={() => navigate('/profile')}>
          <div className="avatar">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" alt="Profile" />
          </div>
          <div className="user-info">
            <span className="user-name">{user?.name || 'User'}</span>
            <span className="user-role">{user?.role === 'admin' ? 'Administrator' : 'Premium Member'}</span>
          </div>
          <ChevronDown size={16} className="chevron" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
