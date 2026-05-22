import axios from 'axios';

// For local development mockup without an actual backend
const MOCK_PRODUCTS = [
  { id: '1', name: 'Alpha Runner X1', price: 2999, originalPrice: 4999, category: 'Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop', isNew: true },
  { id: '2', name: 'Crimson Night Pants', price: 999, originalPrice: 1499, category: 'Night Pants', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop', isNew: false },
  { id: '3', name: 'Urban Comfort Sandals', price: 799, originalPrice: 1299, category: 'Sandals', image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&h=800&fit=crop', isNew: false },
  { id: '4', name: 'Midnight Logo T-Shirt', price: 599, originalPrice: 899, category: 'T-Shirts', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop', isNew: true },
  { id: '5', name: 'Stealth Flip Flops', price: 299, originalPrice: 499, category: 'Flip Flops', image: 'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=600&h=800&fit=crop', isNew: false },
  { id: '6', name: 'Alpha Elite Sneakers', price: 3499, originalPrice: 5999, category: 'Shoes', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=800&fit=crop', isNew: false },
  { id: '7', name: 'Lounge Sweatpants', price: 1199, originalPrice: 1999, category: 'Night Pants', image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&h=800&fit=crop', isNew: false },
  { id: '8', name: 'Essential Graphic Tee', price: 699, originalPrice: 999, category: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop', isNew: false }
];

// We simulate API latency
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
});

export const getAllProducts = async () => {
  try {
    // Simulated API call
    await delay(600);
    return { data: MOCK_PRODUCTS, loading: false, error: null };
    
    // Real implementation:
    // const response = await apiClient.get('/products');
    // return { data: response.data, loading: false, error: null };
  } catch (error) {
    return { data: null, loading: false, error: error.message };
  }
};

export const getProductById = async (id) => {
  try {
    await delay(400);
    const product = MOCK_PRODUCTS.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return { data: product, loading: false, error: null };
  } catch (error) {
    return { data: null, loading: false, error: error.message };
  }
};

export const getProductsByCategory = async (category) => {
  try {
    await delay(500);
    const products = MOCK_PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());
    return { data: products, loading: false, error: null };
  } catch (error) {
    return { data: null, loading: false, error: error.message };
  }
};
