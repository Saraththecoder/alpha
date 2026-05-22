import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTruck, FiRefreshCw, FiStar } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../api/products';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await getAllProducts();
      if (data) {
        setFeaturedProducts(data.slice(0, 4));
      }
    };
    fetchProducts();
  }, []);

  const categories = [
    { name: 'Sandals', count: 24, icon: '👡' },
    { name: 'Shoes', count: 45, icon: '👟' },
    { name: 'Flip Flops', count: 18, icon: '🩴' },
    { name: 'T-Shirts', count: 32, icon: '👕' },
    { name: 'Night Pants', count: 15, icon: '👖' },
  ];

  return (
    <div className="home-page page-enter">
      {/* SECTION 1: HERO BENTO */}
      <section className="hero-section container">
        <div className="hero-bento-grid">
          {/* Left Block */}
          <div className="hero-left-block bg-surface">
            <span className="hero-label font-ui">NEW COLLECTION 2026</span>
            <h1 className="hero-headline font-display">Wear Bold.<br/>Live Alpha.</h1>
            <p className="hero-subtext font-ui">
              Discover the new standard of premium Indian fashion. Engineered for comfort, designed for impact.
            </p>
            <div className="hero-ctas">
              <Link to="/products" className="btn-primary">Shop Now</Link>
              <Link to="/products?sort=new" className="btn-outline">View All</Link>
            </div>
            <div className="hero-features font-ui">
              <div className="feature-item"><FiTruck /> Free Delivery ₹499+</div>
              <div className="feature-item"><FiRefreshCw /> Easy Returns</div>
              <div className="feature-item"><FiStar /> Premium Quality</div>
            </div>
          </div>

          {/* Right Block */}
          <div className="hero-right-block">
            <div className="bento-item bento-large-1 bg-surface" onClick={() => navigate('/products/1')}>
              <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop" alt="Featured Shoe" className="bento-bg-img" />
              <div className="bento-overlay">
                <span className="bento-title font-display">Alpha Runner X1</span>
              </div>
            </div>
            <div className="bento-item bento-small-1 bg-surface">
              <div className="stat-content">
                <FiStar className="text-accent" size={24} />
                <span className="font-display" style={{fontSize: '24px', marginTop: '8px'}}>2000+</span>
                <span className="font-ui text-muted" style={{fontSize: '12px'}}>Happy Customers</span>
              </div>
            </div>
            <div className="bento-item bento-small-2 bg-surface" onClick={() => navigate('/products/4')}>
              <span className="bento-badge">NEW ARRIVAL</span>
              <img src="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop" alt="New Arrival" className="bento-bg-img" />
            </div>
            <div className="bento-item bento-large-2">
              <div className="promo-content">
                <span className="font-display" style={{fontSize: '32px'}}>₹299</span>
                <span className="font-ui" style={{fontSize: '16px', opacity: 0.9}}>Onwards</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CATEGORIES */}
      <section className="categories-section container">
        <h2 className="section-title font-display">Shop by Category</h2>
        <div className="categories-scroll">
          {categories.map((cat, index) => (
            <Link to={`/products?category=${cat.name}`} key={index} className="category-card">
              <div className="category-icon">{cat.icon}</div>
              <h3 className="category-name font-ui">{cat.name}</h3>
              <span className="category-count font-ui">{cat.count} Products</span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 3: FEATURED */}
      <section className="featured-section container">
        <div className="section-header">
          <div>
            <h2 className="section-title font-display">Most Loved</h2>
            <p className="section-subtitle font-ui text-muted">Picked for you</p>
          </div>
        </div>
        
        <div className="products-grid">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="view-all-container">
          <Link to="/products" className="btn-outline">View All Products</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
