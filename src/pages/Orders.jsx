import React, { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle, Clock, ExternalLink, ChevronRight, ShoppingBag, CreditCard } from 'lucide-react';
import API from '../api';
import '../styles/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders/myorders');
        setOrders(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return <CheckCircle size={18} />;
      case 'Shipped': return <Truck size={18} />;
      case 'Pending': return <Clock size={18} />;
      default: return <Package size={18} />;
    }
  };

  const getStatusClass = (status) => {
    return status.toLowerCase();
  };

  if (loading) return <div className="page-placeholder">Loading your orders...</div>;

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1 className="page-title">My Orders</h1>
        <p className="page-subtitle">Track, manage, and view your order history</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <div className="empty-icon-wrapper">
            <ShoppingBag size={48} />
          </div>
          <h2>No orders yet</h2>
          <p>You haven't placed any orders yet. Start shopping to see your orders here!</p>
          <button className="btn-primary" onClick={() => window.location.href = '/explore'}>Go to Explore</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card card">
              <div className="order-card-header">
                <div className="order-id-section">
                  <span className="order-label">Order ID</span>
                  <span className="order-id">#{order._id.slice(-8).toUpperCase()}</span>
                </div>
                <div className="header-badges">
                  <div className={`order-status-badge ${getStatusClass(order.status)}`}>
                    {getStatusIcon(order.status)}
                    <span>{order.status}</span>
                  </div>
                  <div className={`payment-status-badge ${order.isPaid ? 'paid' : 'unpaid'}`}>
                    <CreditCard size={14} />
                    <span>{order.isPaid ? 'Paid' : 'Unpaid'}</span>
                  </div>
                </div>
              </div>

              <div className="order-card-body">
                <div className="order-items-preview">
                  {order.orderItems.map((item, idx) => (
                    <div key={idx} className="order-item">
                      <div className="item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="item-details">
                        <span className="item-name">{item.name}</span>
                        <span className="item-price">${item.price} × {item.qty}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-summary-section">
                  <div className="summary-row">
                    <span className="summary-label">Date Placed</span>
                    <span className="summary-value">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Payment Method</span>
                    <span className="summary-value">{order.paymentMethod}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Total Amount</span>
                    <span className="summary-value total">${order.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="order-actions">
                    <button className="btn-secondary track-btn">
                      Track Order <Truck size={16} />
                    </button>
                    <button className="btn-primary details-btn">
                      Order Details <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="orders-help-section card">
        <div className="help-icon">
          <Package size={24} />
        </div>
        <div className="help-text">
          <h3>Need help with an order?</h3>
          <p>Our support team is available 24/7 to help you with any issues regarding your orders, shipping, or returns.</p>
        </div>
        <button className="btn-secondary">Contact Support</button>
      </div>
    </div>
  );
};

export default Orders;
