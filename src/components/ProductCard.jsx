import React from 'react';
import { Star, Heart, ShoppingCart, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { name, price, rating, image, category, isNew } = product;
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item._id === product._id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    // Trigger toast in parent if needed
  };

  return (
    <motion.div 
      className="product-card"
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="product-image-container">
        {isNew && <span className="new-badge">New</span>}
        <img src={image} alt={name} className="product-image" />
        <div className="product-overlay">
          <button 
            className={`overlay-btn wishlist ${isWishlisted ? 'active' : ''}`} 
            onClick={() => setIsWishlisted(!isWishlisted)}
            title="Add to Wishlist"
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
          <button className="overlay-btn cart" title="Quick Add" onClick={addToCart}>
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>

      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-name">{name}</h3>
        <div className="product-footer">
          <div className="product-price-section">
            <span className="currency">$</span>
            <span className="price">{price}</span>
          </div>
          <div className="product-rating">
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <span>{rating}</span>
          </div>
        </div>
        <button className="add-to-cart-btn" onClick={addToCart}>
          <Plus size={18} />
          <span>Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
