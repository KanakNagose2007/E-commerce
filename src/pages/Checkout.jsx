import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck, ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import API from '../api';
import '../styles/Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    paymentMethod: 'UPI'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (savedCart.length === 0) {
      navigate('/cart');
    }
    setCartItems(savedCart);
    
    // Auto-fill user details if available
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.address) {
      setFormData(prev => ({ ...prev, ...user.address }));
    }
  }, [navigate]);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.18;
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + shipping;

  const handlePayment = async () => {
    setLoading(true);
    try {
      if (formData.paymentMethod === 'COD') {
        const orderData = {
          orderItems: cartItems.map(item => ({
            name: item.name,
            qty: item.qty,
            image: item.image,
            price: item.price,
            product: item._id
          })),
          shippingAddress: {
            street: formData.street,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            country: formData.country
          },
          paymentMethod: 'COD',
          taxPrice: tax,
          shippingPrice: shipping,
          totalPrice: total
        };
        const { data } = await API.post('/orders', orderData);
        localStorage.removeItem('cart');
        window.dispatchEvent(new Event('cartUpdated'));
        navigate(`/payment-success?orderId=${data.data._id}`);
      } else {
        // Razorpay Integration
        const { data: orderResponse } = await API.post('/orders/razorpay', { amount: total });
        
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_your_key_here",
          amount: orderResponse.data.amount,
          currency: "INR",
          name: "AI-COM",
          description: "Premium Order Payment",
          order_id: orderResponse.data.id,
          handler: async (response) => {
            try {
              const orderData = {
                orderItems: cartItems.map(item => ({
                  name: item.name,
                  qty: item.qty,
                  image: item.image,
                  price: item.price,
                  product: item._id
                })),
                shippingAddress: {
                  street: formData.street,
                  city: formData.city,
                  state: formData.state,
                  zipCode: formData.zipCode,
                  country: formData.country
                },
                paymentMethod: formData.paymentMethod,
                taxPrice: tax,
                shippingPrice: shipping,
                totalPrice: total,
                paymentResult: {
                  id: response.razorpay_payment_id,
                  status: 'paid',
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_signature: response.razorpay_signature
                },
                isPaid: true,
                paidAt: new Date()
              };
              const { data } = await API.post('/orders', orderData);
              localStorage.removeItem('cart');
              window.dispatchEvent(new Event('cartUpdated'));
              navigate(`/payment-success?orderId=${data.data._id}`);
            } catch (err) {
              console.error('Order creation failed:', err);
              navigate('/payment-failed');
            }
          },
          prefill: {
            name: JSON.parse(localStorage.getItem('user') || '{}').name,
            email: JSON.parse(localStorage.getItem('user') || '{}').email
          },
          theme: { color: "#7c3aed" },
          modal: {
            ondismiss: function() {
              setLoading(false);
            }
          }
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (response) => {
          console.error(response.error);
          navigate('/payment-failed');
        });
        rzp.open();
      }
    } catch (err) {
      console.error('Payment initialization failed:', err);
      alert('Payment initialization failed. Please check console for details.');
    } finally {
      // Don't set loading false here if Razorpay is open, handle in modal.ondismiss
      if (formData.paymentMethod === 'COD') setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <button className="back-btn" onClick={() => navigate('/cart')}>
          <ArrowLeft size={20} /> Back to Cart
        </button>
        <h1 className="page-title">Checkout</h1>
      </div>

      <div className="checkout-container">
        <div className="checkout-main">
          <section className="checkout-section card">
            <div className="section-header">
              <div className="section-icon"><Truck size={20} /></div>
              <h3>Shipping Information</h3>
            </div>
            <div className="address-form">
              <div className="form-group full">
                <label>Street Address</label>
                <input 
                  type="text" 
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  placeholder="123 AI Street"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input 
                    type="text" 
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="New Delhi"
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input 
                    type="text" 
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    placeholder="Delhi"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Zip Code</label>
                  <input 
                    type="text" 
                    value={formData.zipCode}
                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    placeholder="110001"
                  />
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input type="text" value={formData.country} disabled />
                </div>
              </div>
            </div>
          </section>

          <section className="checkout-section card">
            <div className="section-header">
              <div className="section-icon"><CreditCard size={20} /></div>
              <h3>Payment Method</h3>
            </div>
            <div className="payment-options">
              {['UPI', 'Card', 'COD'].map(method => (
                <label key={method} className={`payment-option ${formData.paymentMethod === method ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value={method}
                    checked={formData.paymentMethod === method}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  />
                  <div className="radio-circle"></div>
                  <div className="payment-info">
                    <span className="payment-name">{method === 'COD' ? 'Cash on Delivery' : method}</span>
                    <span className="payment-desc">
                      {method === 'UPI' && 'Google Pay, PhonePe, etc.'}
                      {method === 'Card' && 'Debit or Credit Card'}
                      {method === 'COD' && 'Pay when you receive'}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="checkout-sidebar card">
          <h3 className="summary-title">Order Review</h3>
          <div className="order-items-mini">
            {cartItems.map(item => (
              <div key={item._id} className="mini-item">
                <img src={item.image} alt={item.name} />
                <div className="mini-item-info">
                  <span className="name">{item.name}</span>
                  <span className="qty">Qty: {item.qty}</span>
                </div>
                <span className="price">${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="summary-divider"></div>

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
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row total">
              <span>Total Payable</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button 
            className="btn-primary checkout-btn" 
            onClick={handlePayment}
            disabled={loading || !formData.street || !formData.city}
          >
            {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
          </button>

          <div className="trust-badge">
            <ShieldCheck size={18} />
            <span>Secure 256-bit SSL Encrypted Payment</span>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
