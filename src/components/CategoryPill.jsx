import React from 'react';
import './CategoryPill.css';

const CategoryPill = ({ category, isActive, onClick }) => {
  return (
    <button 
      className={`category-pill font-ui ${isActive ? 'active' : ''}`}
      onClick={() => onClick(category)}
    >
      {category}
    </button>
  );
};

export default CategoryPill;
