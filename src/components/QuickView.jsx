import React from 'react';
import { X, Star, ShoppingCart, Heart, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/QuickView.css';

const QuickView = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="quickview-overlay" onClick={onClose}>
          <motion.div 
            className="quickview-modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-modal" onClick={onClose}>
              <X size={24} />
            </button>

            <div className="quickview-content">
              <div className="quickview-image">
                <img src={product.image} alt={product.name} />
                {product.isNew && <span className="new-tag">New Arrival</span>}
              </div>

              <div className="quickview-details">
                <div className="details-header">
                  <span className="category">{product.category}</span>
                  <h2 className="title">{product.name}</h2>
                  <div className="rating-row">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          fill={i < Math.floor(product.rating) ? "#f59e0b" : "none"} 
                          color="#f59e0b" 
                        />
                      ))}
                    </div>
                    <span className="rating-val">{product.rating} (120+ Reviews)</span>
                  </div>
                </div>

                <div className="price-row">
                  <span className="price">${product.price}</span>
                  <span className="stock-status">
                    <span className="dot"></span> In Stock ({product.stock} units)
                  </span>
                </div>

                <p className="description">
                  {product.description || "Experience premium quality with this top-rated product. Designed for durability and performance, it combines style with functionality for the ultimate user experience."}
                </p>

                <div className="features-grid">
                  <div className="feature">
                    <ShieldCheck size={18} />
                    <span>2 Year Warranty</span>
                  </div>
                  <div className="feature">
                    <Truck size={18} />
                    <span>Free Delivery</span>
                  </div>
                  <div className="feature">
                    <RefreshCcw size={18} />
                    <span>30 Day Returns</span>
                  </div>
                </div>

                <div className="actions-row">
                  <button className="btn-primary add-cart-btn" onClick={() => { onAddToCart(product); onClose(); }}>
                    <ShoppingCart size={20} /> Add to Cart
                  </button>
                  <button className="btn-secondary wishlist-btn">
                    <Heart size={20} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickView;
