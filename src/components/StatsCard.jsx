import React from 'react';
import { motion } from 'framer-motion';
import '../styles/StatsCard.css';

const StatsCard = ({ title, value, icon, trend, color }) => {
  return (
    <motion.div 
      className="stats-card"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      style={{ '--accent-color': color }}
    >
      <div className="stats-icon-wrapper">
        {icon}
      </div>
      <div className="stats-info">
        <h4 className="stats-title">{title}</h4>
        <div className="stats-value-row">
          <span className="stats-value">{value}</span>
          {trend && (
            <span className={`stats-trend ${trend.positive ? 'up' : 'down'}`}>
              {trend.positive ? '+' : '-'}{trend.value}%
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
