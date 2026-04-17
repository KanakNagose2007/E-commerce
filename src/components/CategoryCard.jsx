import React from 'react';
import { motion } from 'framer-motion';
import '../styles/CategoryCard.css';

const CategoryCard = ({ category }) => {
  return (
    <motion.div 
      className="category-card"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <img src={category.image} alt={category.name} className="category-image" />
      <div className="category-overlay">
        <h3 className="category-name">{category.name}</h3>
        <span className="category-count">{category.count} Products</span>
      </div>
    </motion.div>
  );
};

export default CategoryCard;
