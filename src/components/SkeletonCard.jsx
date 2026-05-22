import React from 'react';

const SkeletonCard = () => {
  return (
    <div style={{
      width: '100%',
      backgroundColor: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden'
    }}>
      <div className="shimmer" style={{
        aspectRatio: '3/4',
        width: '100%',
      }}></div>
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="shimmer" style={{ height: '20px', width: '80%', borderRadius: '4px' }}></div>
        <div className="shimmer" style={{ height: '14px', width: '40%', borderRadius: '4px' }}></div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
          <div className="shimmer" style={{ height: '24px', width: '30%', borderRadius: '4px' }}></div>
          <div className="shimmer" style={{ height: '24px', width: '20%', borderRadius: '4px' }}></div>
        </div>
        <div className="shimmer" style={{ height: '44px', width: '100%', borderRadius: 'var(--radius-pill)', marginTop: '8px' }}></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
