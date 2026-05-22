import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiStar, FiCheck, FiMinus, FiPlus } from 'react-icons/fi';
import { getProductById } from '../api/products';
import { useCart } from '../context/CartContext';
import { toast } from '../components/Toast';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data } = await getProductById(id);
      if (data) {
        setProduct(data);
        // Set default size options based on category
        const sizes = data.category === 'Shoes' || data.category === 'Sandals' || data.category === 'Flip Flops' 
          ? ['6', '7', '8', '9', '10'] 
          : ['S', 'M', 'L', 'XL'];
        setSelectedSize(sizes[1]); // Default to second size
      } else {
        navigate('/not-found');
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id, navigate]);

  const handleQuantity = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    
    addToCart(product, selectedSize, quantity);
    setIsAdding(true);
    toast.success(`Added ${quantity} ${product.name} to cart`);
    
    setTimeout(() => {
      setIsAdding(false);
    }, 1500);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => {
      navigate('/cart');
    }, 500);
  };

  if (loading || !product) {
    return (
      <div className="container page-enter" style={{ padding: '40px 0' }}>
        <div className="shimmer" style={{ height: '40px', width: '200px', marginBottom: '20px' }}></div>
        <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: '40px' }}>
          <div className="shimmer" style={{ aspectRatio: '1', borderRadius: 'var(--radius-lg)' }}></div>
          <div>
            <div className="shimmer" style={{ height: '40px', width: '80%', marginBottom: '20px' }}></div>
            <div className="shimmer" style={{ height: '24px', width: '40%', marginBottom: '40px' }}></div>
            <div className="shimmer" style={{ height: '200px', width: '100%', marginBottom: '20px' }}></div>
          </div>
        </div>
      </div>
    );
  }

  const sizes = product.category === 'Shoes' || product.category === 'Sandals' || product.category === 'Flip Flops' 
    ? ['6', '7', '8', '9', '10'] 
    : ['S', 'M', 'L', 'XL'];

  return (
    <div className="product-detail-page page-enter container">
      <div className="breadcrumb font-ui">
        <Link to="/">Home</Link> <span className="separator">/</span> 
        <Link to="/products">Products</Link> <span className="separator">/</span> 
        <Link to={`/products?category=${product.category}`}>{product.category}</Link> <span className="separator">/</span> 
        <span className="current">{product.name}</span>
      </div>

      <div className="detail-grid">
        {/* Left: Images */}
        <div className="detail-images">
          <div className="main-image-container bg-surface">
            <img src={product.image} alt={product.name} className="main-image" />
          </div>
          <div className="thumbnail-row">
            <div className="thumbnail active bg-surface"><img src={product.image} alt="Thumb 1" /></div>
            <div className="thumbnail bg-surface"><img src={product.image} alt="Thumb 2" style={{filter: 'grayscale(100%) opacity(0.5)'}} /></div>
            <div className="thumbnail bg-surface"><img src={product.image} alt="Thumb 3" style={{filter: 'grayscale(100%) opacity(0.5)'}} /></div>
          </div>
        </div>

        {/* Right: Info */}
        <div className="detail-info">
          <span className="detail-badge font-ui">{product.category}</span>
          <h1 className="detail-title font-display">{product.name}</h1>
          
          <div className="detail-rating font-ui">
            <div className="stars text-accent">
              <FiStar fill="currentColor" /> <FiStar fill="currentColor" /> <FiStar fill="currentColor" /> <FiStar fill="currentColor" /> <FiStar fill="currentColor" />
            </div>
            <span className="text-muted">(128 Reviews)</span>
          </div>

          <div className="detail-price-row font-ui">
            <span className="price text-accent">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="original-price text-muted">₹{product.originalPrice}</span>
            )}
          </div>

          <hr className="divider" />

          <div className="size-selector font-ui">
            <label>Select Size</label>
            <div className="size-pills">
              {sizes.map(size => (
                <button 
                  key={size}
                  className={`size-pill ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="action-row font-ui">
            <div className="quantity-stepper">
              <button onClick={() => handleQuantity(-1)}><FiMinus /></button>
              <span>{quantity}</span>
              <button onClick={() => handleQuantity(1)}><FiPlus /></button>
            </div>
            <button 
              className={`btn-primary add-to-cart-btn ${isAdding ? 'added' : ''}`}
              onClick={handleAddToCart}
            >
              {isAdding ? 'Added ✓' : 'Add to Cart'}
            </button>
          </div>

          <button className="btn-buy-now font-ui" onClick={handleBuyNow}>
            Buy Now
          </button>

          <hr className="divider" />

          <div className="detail-description font-ui">
            <p>
              Experience the perfect blend of style and comfort with the {product.name}. 
              Crafted using premium materials, it’s designed to elevate your everyday look while providing unparalleled support.
            </p>
            <ul className="features-list">
              <li><FiCheck className="text-accent" /> Premium build quality</li>
              <li><FiCheck className="text-accent" /> Ergonomic design for all-day comfort</li>
              <li><FiCheck className="text-accent" /> Exclusive AlphaZone aesthetic</li>
              <li><FiCheck className="text-accent" /> Easy care and maintenance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
