import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, XCircle, Package, ArrowRight, Download, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/PaymentStatus.css';

export const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const orderId = queryParams.get('orderId');

  return (
    <div className="payment-status-page">
      <motion.div 
        className="status-card card success"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="status-icon success">
          <CheckCircle size={64} />
        </div>
        <h1 className="status-title">Payment Successful!</h1>
        <p className="status-desc">
          Thank you for your purchase. Your order has been placed and is being processed.
        </p>
        
        <div className="order-details-box">
          <div className="detail-row">
            <span>Order ID</span>
            <span className="value">#{orderId}</span>
          </div>
          <div className="detail-row">
            <span>Status</span>
            <span className="value status-paid">Paid</span>
          </div>
        </div>

        <div className="status-actions">
          <button className="btn-primary" onClick={() => navigate('/orders')}>
            <Package size={20} /> View Order
          </button>
          <button className="btn-secondary">
            <Download size={20} /> Invoice
          </button>
        </div>
        
        <Link to="/" className="back-home">
          Continue Shopping <ArrowRight size={16} />
        </Link>
      </motion.div>
    </div>
  );
};

export const PaymentFailed = () => {
  const navigate = useNavigate();

  return (
    <div className="payment-status-page">
      <motion.div 
        className="status-card card error"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="status-icon error">
          <XCircle size={64} />
        </div>
        <h1 className="status-title">Payment Failed</h1>
        <p className="status-desc">
          We couldn't process your payment. Please check your card details or try a different payment method.
        </p>

        <div className="status-actions">
          <button className="btn-primary" onClick={() => navigate('/checkout')}>
            <RefreshCcw size={20} /> Try Again
          </button>
          <button className="btn-secondary" onClick={() => navigate('/cart')}>
            Return to Cart
          </button>
        </div>
        
        <Link to="/" className="back-home">
          Go to Home <ArrowRight size={16} />
        </Link>
      </motion.div>
    </div>
  );
};
