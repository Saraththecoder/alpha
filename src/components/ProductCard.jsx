import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from './Toast';
import './ProductCard.css';

const ProductCard = ({ product, index }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  // Determine stagger class based on index (1 to 6)
  const staggerClass = `stagger-${(index % 6) + 1}`;

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to detail page if clicked on button
    
    // Default size for quick add
    const defaultSize = product.category === 'Shoes' || product.category === 'Sandals' || product.category === 'Flip Flops' ? '8' : 'M';
    
    addToCart(product, defaultSize);
    
    setIsAdding(true);
    toast.success(`Added ${product.name} to cart`);
    
    setTimeout(() => {
      setIsAdding(false);
    }, 1500);
  };

  return (
    <Link to={`/products/${product.id}`} className={`product-card page-enter ${staggerClass}`}>
      <div className="product-image-container">
        {product.isNew && <span className="product-badge font-ui">NEW</span>}
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
      </div>
      <div className="product-info">
        <h3 className="product-name font-ui">{product.name}</h3>
        <span className="product-category font-ui">{product.category}</span>
        
        <div className="product-price-row">
          <span className="product-price font-ui">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="product-original-price font-ui">₹{product.originalPrice}</span>
          )}
        </div>
        
        <button 
          className={`btn-add-cart ${isAdding ? 'added' : ''}`}
          onClick={handleAddToCart}
          disabled={isAdding}
        >
          {isAdding ? 'Added ✓' : 'Add to Cart'}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
