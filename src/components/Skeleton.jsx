import React from 'react';
import '../styles/Skeleton.css';

export const Skeleton = ({ width, height, borderRadius = '8px', className = '' }) => {
  return (
    <div 
      className={`skeleton-pulse ${className}`}
      style={{ width, height, borderRadius }}
    />
  );
};

export const ProductSkeleton = () => (
  <div className="product-skeleton card">
    <Skeleton height="220px" borderRadius="20px 20px 0 0" />
    <div style={{ padding: '1.25rem' }}>
      <Skeleton width="40%" height="12px" />
      <Skeleton width="80%" height="20px" style={{ margin: '0.75rem 0' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <Skeleton width="30%" height="24px" />
        <Skeleton width="20%" height="24px" />
      </div>
      <Skeleton width="100%" height="44px" borderRadius="12px" />
    </div>
  </div>
);
