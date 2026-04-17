import React from 'react';
import { X, ArrowRightLeft, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/CompareProducts.css';

const CompareProducts = ({ products, onRemove, isOpen, onClose }) => {
  if (products.length === 0) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="compare-bar"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
        >
          <div className="compare-bar-content">
            <div className="compare-items">
              {products.map(p => (
                <div key={p._id} className="compare-item-mini">
                  <img src={p.image} alt={p.name} />
                  <span className="name">{p.name}</span>
                  <button onClick={() => onRemove(p._id)} className="remove-mini">
                    <X size={14} />
                  </button>
                </div>
              ))}
              {products.length < 4 && (
                <div className="compare-placeholder">
                  <span>Add {4 - products.length} more to compare</span>
                </div>
              )}
            </div>
            
            <div className="compare-actions">
              <button 
                className="btn-primary" 
                disabled={products.length < 2}
                onClick={() => document.getElementById('compare-modal').showModal()}
              >
                <ArrowRightLeft size={18} /> Compare Now
              </button>
              <button className="close-bar" onClick={onClose}>Close</button>
            </div>
          </div>

          <dialog id="compare-modal" className="compare-dialog">
            <div className="dialog-content">
              <div className="dialog-header">
                <h2>Compare Products</h2>
                <button onClick={() => document.getElementById('compare-modal').close()}><X size={24} /></button>
              </div>
              
              <div className="compare-table-wrapper">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      {products.map(p => (
                        <th key={p._id}>
                          <div className="table-product-header">
                            <img src={p.image} alt={p.name} />
                            <span>{p.name}</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Price</td>
                      {products.map(p => <td key={p._id} className="price-cell">${p.price}</td>)}
                    </tr>
                    <tr>
                      <td>Rating</td>
                      {products.map(p => (
                        <td key={p._id}>
                          <div className="rating-cell">
                            <Star size={14} fill="#f59e0b" color="#f59e0b" />
                            <span>{p.rating}</span>
                          </div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td>Category</td>
                      {products.map(p => <td key={p._id}>{p.category}</td>)}
                    </tr>
                    <tr>
                      <td>Stock</td>
                      {products.map(p => <td key={p._id}>{p.stock} units</td>)}
                    </tr>
                    <tr>
                      <td>AI Match</td>
                      {products.map(p => <td key={p._id} className="ai-match-cell">{p.aiMatch}%</td>)}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CompareProducts;
