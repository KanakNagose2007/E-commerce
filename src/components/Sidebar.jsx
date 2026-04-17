import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Compass, 
  Grid, 
  ShoppingBag, 
  Heart, 
  User, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  Settings
} from 'lucide-react';
import '../styles/Sidebar.css';

const Sidebar = ({ isCollapsed, setIsCollapsed, handleLogout }) => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={22} />, path: '/' },
    { name: 'Explore', icon: <Compass size={22} />, path: '/explore' },
    { name: 'Categories', icon: <Grid size={22} />, path: '/categories' },
    { name: 'Orders', icon: <ShoppingBag size={22} />, path: '/orders' },
    { name: 'Wishlist', icon: <Heart size={22} />, path: '/wishlist' },
    { name: 'Profile', icon: <User size={22} />, path: '/profile' },
  ];

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!isCollapsed && <span className="logo-text">AI-COM</span>}
        <button 
          className="collapse-btn" 
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menuItems.map((item) => (
            <li key={item.name} className="nav-item">
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                {!isCollapsed && <span className="nav-name">{item.name}</span>}
                {isCollapsed && <span className="tooltip">{item.name}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <ul className="nav-list">
          <li className="nav-item">
            <NavLink to="/settings" className="nav-link">
              <span className="nav-icon"><Settings size={22} /></span>
              {!isCollapsed && <span className="nav-name">Settings</span>}
            </NavLink>
          </li>
          <li className="nav-item">
            <button className="nav-link logout-btn" onClick={handleLogout}>
              <span className="nav-icon"><LogOut size={22} /></span>
              {!isCollapsed && <span className="nav-name">Logout</span>}
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
