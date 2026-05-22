import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import CategoryPill from '../components/CategoryPill';
import { getAllProducts } from '../api/products';
import './Products.css';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const categories = ['All', 'Shoes', 'Sandals', 'Flip Flops', 'T-Shirts', 'Night Pants'];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data } = await getAllProducts();
      if (data) {
        // Sort newest first as default requested
        const sortedData = [...data].sort((a, b) => (b.isNew === a.isNew ? 0 : b.isNew ? 1 : -1));
        setProducts(sortedData);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="products-page page-enter container">
      <div className="products-header">
        <h1 className="font-display" style={{ fontSize: '40px' }}>All Products</h1>
        <p className="font-ui text-muted">Explore our premium collection</p>
      </div>

      <div className="filter-bar">
        <div className="filter-icon mobile-only">
          <FiFilter /> Filters
        </div>
        <div className="category-pills-scroll">
          {categories.map((cat) => (
            <CategoryPill 
              key={cat} 
              category={cat} 
              isActive={activeCategory === cat} 
              onClick={handleCategoryChange} 
            />
          ))}
        </div>
      </div>

      {loading ? (
        <div className="masonry-grid">
          {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="masonry-grid">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div style={{ fontSize: '64px', marginBottom: '16px', opacity: 0.5 }}>📦</div>
          <h3 className="font-display" style={{ fontSize: '24px', marginBottom: '8px' }}>No products found</h3>
          <p className="font-ui text-muted" style={{ marginBottom: '24px' }}>We couldn't find any products in this category.</p>
          <button className="btn-outline" onClick={() => handleCategoryChange('All')}>Clear Filter</button>
        </div>
      )}
    </div>
  );
};

export default Products;
