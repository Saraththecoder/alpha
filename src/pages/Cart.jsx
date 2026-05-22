import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 499 || subtotal === 0 ? 0 : 49;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="cart-page page-enter container empty-cart-state">
        <FiShoppingBag size={80} style={{ opacity: 0.2, marginBottom: '24px' }} />
        <h2 className="font-display" style={{ fontSize: '32px', marginBottom: '16px' }}>Your cart is empty</h2>
        <p className="font-ui text-muted" style={{ marginBottom: '32px' }}>Looks like you haven't made your choice yet.</p>
        <Link to="/products" className="btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page page-enter container">
      <h1 className="font-display cart-page-title">Shopping Cart</h1>

      <div className="cart-layout">
        {/* Left: Cart Items */}
        <div className="cart-items">
          {items.map((item) => (
            <div key={`${item.id}-${item.size}`} className="cart-item bg-surface">
              <div className="cart-item-img-container">
                <img src={item.image} alt={item.name} className="cart-item-img" />
              </div>
              
              <div className="cart-item-details font-ui">
                <h3 className="cart-item-name">{item.name}</h3>
                <span className="cart-item-meta text-muted">Size: {item.size} | {item.category}</span>
                <span className="cart-item-price text-accent">₹{item.price}</span>
              </div>

              <div className="cart-item-actions font-ui">
                <div className="quantity-stepper compact">
                  <button onClick={() => updateQuantity(item.id, item.size, -1)}><FiMinus size={14}/></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.size, 1)}><FiPlus size={14}/></button>
                </div>
                
                <button 
                  className="btn-remove"
                  onClick={() => removeFromCart(item.id, item.size)}
                  title="Remove item"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary */}
        <div className="order-summary-container">
          <div className="order-summary bg-surface font-ui">
            <h2 className="font-display summary-title">Order Summary</h2>
            
            <div className="summary-row">
              <span className="text-muted">Subtotal ({items.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
              <span>₹{subtotal}</span>
            </div>
            
            <div className="summary-row">
              <span className="text-muted">Delivery Fee</span>
              {deliveryFee === 0 ? (
                <span style={{ color: 'var(--success)', fontWeight: '600' }}>FREE</span>
              ) : (
                <span>₹{deliveryFee}</span>
              )}
            </div>
            
            {deliveryFee > 0 && (
              <div className="delivery-notice text-muted" style={{ fontSize: '12px', marginTop: '-8px', marginBottom: '16px' }}>
                Add ₹{500 - subtotal} more to get free delivery.
              </div>
            )}
            
            <hr className="divider" />
            
            <div className="summary-row total-row">
              <span>Total Amount</span>
              <span className="text-accent">₹{total}</span>
            </div>
            
            <button className="btn-primary btn-checkout">
              Proceed to Checkout
            </button>
            
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <Link to="/products" className="continue-shopping-link text-muted">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
