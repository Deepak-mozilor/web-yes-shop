import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems } = useContext(CartContext);

  // Calculate totals
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const taxRate = 0.08; // Assuming 8% tax
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <div className="checkout-page">
      {/* Header */}
      <div className="checkout-header-wrapper">
        <button className="checkout-back-btn" onClick={() => navigate(-1)}>
          <span>&larr;</span> Back
        </button>
        <h1 className="checkout-title">Checkout</h1>
      </div>

      <div className="checkout-container">
        
        {/* LEFT COLUMN: Forms */}
        <div className="checkout-left">
          
          {/* Shipping Information */}
          <div className="checkout-card">
            <h2>Shipping Information</h2>
            <form className="checkout-form">
              <div className="form-row split">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" />
                </div>
              </div>
              
              <div className="form-group">
                <label>Email</label>
                <input type="email" />
              </div>
              
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" />
              </div>

              <div className="form-group">
                <label>Street Address</label>
                <input type="text" />
              </div>

              <div className="form-row three-cols">
                <div className="form-group">
                  <label>City</label>
                  <input type="text" />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input type="text" />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input type="text" />
                </div>
              </div>
            </form>
          </div>

          {/* Payment Information */}
          <div className="checkout-card">
            <h2>Payment Information</h2>
            <form className="checkout-form">
              <div className="form-group">
                <label>Card Number</label>
                <input type="text" placeholder="1234 5678 9012 3456" />
              </div>
              
              <div className="form-row split">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input type="text" placeholder="MM/YY" />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="text" placeholder="123" />
                </div>
              </div>

              <div className="form-group">
                <label>Cardholder Name</label>
                <input type="text" />
              </div>
            </form>
          </div>

          {/* Trust Badges */}
          <div className="checkout-trust-badges">
            <div className="trust-card">
              <svg fill="none" stroke="#3b82f6" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
              <span>Secure Payment</span>
            </div>
            <div className="trust-card">
              <svg fill="none" stroke="#3b82f6" viewBox="0 0 24 24"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path></svg>
              <span>Fast Delivery</span>
            </div>
            <div className="trust-card">
              <svg fill="none" stroke="#3b82f6" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              <span>Money Back</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Order Summary */}
        <div className="checkout-right">
          <div className="order-summary-card">
            <h2>Order Summary</h2>
            
            <div className="summary-items">
              {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                cartItems.map((item) => (
                  <div className="summary-item" key={item.id}>
                    <div className="summary-item-img">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="summary-item-info">
                      <p className="summary-item-title">{item.title}</p>
                      {item.size && <p className="summary-item-meta">Size: {item.size}</p>}
                      <p className="summary-item-price">${item.price.toFixed(2)} &times; {item.quantity}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <hr className="summary-divider" />

            <div className="summary-totals">
              <div className="totals-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="totals-row">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className="totals-row">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <hr className="summary-divider" />

            <div className="totals-row grand-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button className="place-order-btn">Place Order</button>
            <p className="terms-text">By placing your order, you agree to our Terms & Conditions</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;