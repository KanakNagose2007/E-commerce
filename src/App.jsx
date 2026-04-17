import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Categories from './pages/Categories';
import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist';
import Toast from './components/Toast';
import LandingPage from './pages/LandingPage';
import Login, { Signup } from './pages/Auth';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { PaymentSuccess, PaymentFailed } from './pages/PaymentStatus';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/landing" />;
  return children;
};

function App() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null);

  // Initialize theme and user
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Update theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/landing';
  };

  return (
    <Router>
      <Routes>
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="*" element={
          <ProtectedRoute>
            <div className="app-container">
              <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} handleLogout={handleLogout} />
              
              <main className={`main-content ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
                <Navbar 
                  isDarkMode={isDarkMode} 
                  setIsDarkMode={setIsDarkMode} 
                  isCollapsed={isCollapsed} 
                  user={user}
                />
                
                <div className="page-container">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/explore" element={<Explore />} />
                    <Route path="/categories" element={<Categories />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/payment-success" element={<PaymentSuccess />} />
                    <Route path="/payment-failed" element={<PaymentFailed />} />
                    <Route path="/profile" element={<div className="page-placeholder">Profile Page</div>} />
                    <Route path="/settings" element={<div className="page-placeholder">Settings Page</div>} />
                  </Routes>
                </div>
              </main>
            </div>
          </ProtectedRoute>
        } />
      </Routes>

      <AnimatePresence>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}
      </AnimatePresence>
    </Router>
  );
}

export default App;
