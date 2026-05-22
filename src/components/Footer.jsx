import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: 'var(--space-xl) 0', marginTop: 'auto', backgroundColor: 'var(--bg-base)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-lg)' }}>
        <div>
          <h2 className="font-display" style={{ fontSize: '24px', marginBottom: 'var(--space-sm)' }}>
            The<span className="text-accent">Alpha</span>Zone
          </h2>
          <p className="font-ui text-muted" style={{ marginBottom: 'var(--space-md)' }}>
            Wear Bold. Live Alpha. Premium fashion for the modern era.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
            <a href="#" style={{ color: 'var(--text-muted)', padding: '8px' }}><FiInstagram size={20} /></a>
            <a href="#" style={{ color: 'var(--text-muted)', padding: '8px' }}><FiTwitter size={20} /></a>
            <a href="#" style={{ color: 'var(--text-muted)', padding: '8px' }}><FiFacebook size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="font-display" style={{ fontSize: '18px', marginBottom: 'var(--space-md)' }}>Shop</h3>
          <ul className="font-ui text-muted" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><Link to="/products?category=Shoes" style={{ transition: 'color var(--transition)' }}>Shoes</Link></li>
            <li><Link to="/products?category=Sandals" style={{ transition: 'color var(--transition)' }}>Sandals</Link></li>
            <li><Link to="/products?category=T-Shirts" style={{ transition: 'color var(--transition)' }}>T-Shirts</Link></li>
            <li><Link to="/products?category=Night Pants" style={{ transition: 'color var(--transition)' }}>Night Pants</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display" style={{ fontSize: '18px', marginBottom: 'var(--space-md)' }}>Help</h3>
          <ul className="font-ui text-muted" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Shipping & Returns</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>
      <div className="container" style={{ marginTop: 'var(--space-xl)', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-disabled)', fontSize: '14px' }}>
        &copy; {new Date().getFullYear()} TheAlphaZone. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
