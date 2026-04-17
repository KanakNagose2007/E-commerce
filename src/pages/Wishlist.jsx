import React, { useState, useEffect } from 'react';
import { Heart, ShoppingCart, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../api';
import '../styles/Wishlist.css';

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data } = await API.get('/auth/me');
        // Assuming wishlist is populated in user model or separate endpoint
        // For now, let's use the wishlist field from user data if it's there
        // If not, fallback to local or empty
        setItems(data.data.wishlist || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  const removeItem = async (id) => {
    try {
      // API call to remove from wishlist would go here
      // For now, local update
      setItems(items.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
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
    // Optionally remove from wishlist after moving to cart
    removeItem(product._id);
  };

  if (loading) return <div className="page-placeholder">Loading your wishlist...</div>;

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h1 className="page-title">My Wishlist</h1>
        <p className="page-subtitle">Save your favorite items for later or move them to your cart</p>
      </div>

      <AnimatePresence mode='popLayout'>
        {items.length === 0 ? (
          <motion.div 
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="empty-wishlist"
          >
            <div className="empty-icon-wrapper">
              <Heart size={48} />
            </div>
            <h2>Your wishlist is empty</h2>
            <p>Looks like you haven't added anything to your wishlist yet. Explore our products and save what you love!</p>
            <button className="btn-primary">Start Shopping</button>
          </motion.div>
        ) : (
          <div className="wishlist-grid">
            {items.map((item) => (
              <motion.div 
                key={item._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="wishlist-item card"
              >
                <div className="wishlist-image">
                  <img src={item.image} alt={item.name} />
                  <button 
                    className="remove-btn" 
                    onClick={() => removeItem(item._id)}
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="wishlist-info">
                  <div className="wishlist-item-header">
                    <span className="item-category">{item.category}</span>
                    <h3 className="item-name">{item.name}</h3>
                  </div>
                  
                  <div className="wishlist-item-footer">
                    <div className="item-price-section">
                      <span className="price">${item.price}</span>
                    </div>
                    <button className="move-to-cart-btn" onClick={() => addToCart(item)}>
                      <ShoppingCart size={18} />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {items.length > 0 && (
        <div className="wishlist-actions-footer">
          <p>Showing {items.length} items in your wishlist</p>
          <button className="btn-secondary">
            Move All to Cart <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
