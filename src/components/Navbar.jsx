import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './Navbar.css'; // Let's define component specific css or inline

const Navbar = () => {
  const { getTotalItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = getTotalItems();

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo font-display" onClick={() => setIsMobileMenuOpen(false)}>
            The<span className="text-accent">Alpha</span>Zone
          </Link>

          {/* Desktop Center Links */}
          <div className="navbar-links desktop-only">
            <NavLink to="/" className={({ isActive }) => `nav-link font-ui ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => `nav-link font-ui ${isActive ? 'active' : ''}`}>
              Shop
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link font-ui ${isActive ? 'active' : ''}`}>
              About
            </NavLink>
          </div>

          {/* Right Icons */}
          <div className="navbar-actions">
            <button className="icon-btn">
              <FiSearch size={22} />
            </button>
            <Link to="/cart" className="icon-btn cart-btn">
              <FiShoppingBag size={22} />
              {totalItems > 0 && (
                <span className={`cart-badge font-ui ${totalItems > 0 ? 'badge-pulse' : ''}`}>
                  {totalItems}
                </span>
              )}
            </Link>
            <button className="icon-btn mobile-only" onClick={() => setIsMobileMenuOpen(true)}>
              <FiMenu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>
      <div className={`mobile-drawer bg-surface ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <span className="font-display" style={{ fontSize: '24px' }}>The<span className="text-accent">Alpha</span>Zone</span>
          <button className="icon-btn" onClick={() => setIsMobileMenuOpen(false)}>
            <FiX size={24} />
          </button>
        </div>
        <div className="drawer-links">
          <Link to="/" className="drawer-link font-ui" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/products" className="drawer-link font-ui" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
          <Link to="/about" className="drawer-link font-ui" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
