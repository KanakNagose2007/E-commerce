import React, { useState, useEffect } from 'react';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import '../styles/Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // For demo, we'll use localStorage for cart if not integrated with backend yet
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(savedCart);
    setLoading(false);
  }, []);

  const updateQuantity = (id, delta) => {
    const updated = cartItems.map(item => {
      if (item._id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    });
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const removeItem = (id) => {
    const updated = cartItems.filter(item => item._id !== id);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.18; // 18% GST
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + shipping;

  if (loading) return <div className="page-placeholder">Loading Cart...</div>;

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="page-title">Shopping Cart</h1>
        <p className="page-subtitle">You have {cartItems.length} items in your cart</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon-wrapper">
            <ShoppingBag size={48} />
          </div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <button className="btn-primary" onClick={() => navigate('/explore')}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-list">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div 
                  key={item._id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="cart-item-card card"
                >
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <div className="item-main-info">
                      <span className="item-category">{item.category}</span>
                      <h3 className="item-name">{item.name}</h3>
                    </div>
                    <div className="item-price-info">
                      <span className="item-price">${item.price}</span>
                    </div>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item._id, -1)}><Minus size={16} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQuantity(item._id, 1)}><Plus size={16} /></button>
                    </div>
                    <div className="item-total-price">
                      ${(item.price * item.qty).toFixed(2)}
                    </div>
                    <button className="remove-item-btn" onClick={() => removeItem(item._id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <aside className="cart-summary card">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (GST 18%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free">Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="coupon-section">
              <input type="text" placeholder="Coupon Code" className="coupon-input" />
              <button className="btn-secondary">Apply</button>
            </div>

            <button className="btn-primary checkout-btn" onClick={() => navigate('/checkout')}>
              Proceed to Checkout <ArrowRight size={20} />
            </button>

            <div className="summary-trust">
              <div className="trust-item">
                <CreditCard size={16} />
                <span>Secure Payment</span>
              </div>
              <div className="trust-item">
                <MapPin size={16} />
                <span>Free Shipping over $500</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
