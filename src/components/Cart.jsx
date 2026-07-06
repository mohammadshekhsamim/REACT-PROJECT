import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CreditCard } from 'lucide-react';

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onShowToast
}) {
  const [promoCode, setPromoCode] = useState('');
  const [isApplied, setIsApplied] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = isApplied ? subtotal * 0.1 : 0; // 10% discount
  const total = subtotal - discount;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'VOGUE10') {
      setIsApplied(true);
      onShowToast('10% Discount Applied!');
    } else {
      onShowToast('Invalid Promo Code');
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate API request
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      onClearCart();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="cart-backdrop">
      <div className="cart-backdrop-clickable" onClick={onClose}></div>
      
      <div className="cart-drawer">
        <div className="cart-drawer-header">
          <h2>Shopping Bag <span>({cartItems.length})</span></h2>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        {orderComplete ? (
          <div className="order-complete-container">
            <div className="order-complete-check">✓</div>
            <h3>Thank You!</h3>
            <p>Your order has been placed successfully. A confirmation email and tracking number have been sent to you.</p>
            <button 
              className="btn-primary" 
              onClick={() => {
                setOrderComplete(false);
                onClose();
              }}
            >
              Continue Shopping
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="empty-cart-container">
            <ShoppingBag size={48} className="empty-cart-icon" />
            <h3>Your bag is empty</h3>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <button className="btn-primary" onClick={onClose}>
              Shop Now
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img-box">
                    <img src={item.image} alt={item.name} />
                  </div>
                  
                  <div className="cart-item-details">
                    <span className="cart-item-cat">{item.category}</span>
                    <h4 className="cart-item-title">{item.name}</h4>
                    <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    
                    <div className="cart-item-actions">
                      <div className="quantity-selector">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button 
                        className="cart-remove-btn" 
                        onClick={() => {
                          onRemoveItem(item.id);
                          onShowToast('Item removed from cart');
                        }}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Checkout Panel */}
            <div className="cart-checkout-panel">
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="promo-form">
                <input
                  type="text"
                  placeholder="Promo: VOGUE10 (10% off)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={isApplied}
                />
                <button type="submit" disabled={isApplied || !promoCode}>
                  {isApplied ? 'Applied' : 'Apply'}
                </button>
              </form>

              {/* Pricing breakdown */}
              <div className="cart-pricing">
                <div className="pricing-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {isApplied && (
                  <div className="pricing-row discount-row">
                    <span>Discount (10%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="pricing-row">
                  <span>Shipping</span>
                  <span className="shipping-tag">FREE</span>
                </div>
                <div className="pricing-row total-row">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button 
                className={`checkout-btn ${isCheckingOut ? 'loading' : ''}`}
                onClick={handleCheckout}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? (
                  <>
                    <span className="spinner"></span> Processing...
                  </>
                ) : (
                  <>
                    <CreditCard size={18} /> Place Order
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
