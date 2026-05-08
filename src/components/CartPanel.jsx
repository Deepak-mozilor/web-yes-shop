import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './CartPanel.css';

const CartPanel = () => {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();
  // Calculate totals
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleCheckoutClick = () => {
    setIsCartOpen(false); // Close the sliding side panel
    navigate('/checkout'); // Take them to the new page!
  };

  return (
    <>
      {/* 1. The dark overlay behind the cart */}
      <div 
        className={`cart-overlay ${isCartOpen ? 'open' : ''}`} 
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* 2. The sliding side panel */}
      <div className={`cart-panel ${isCartOpen ? 'open' : ''}`}>
        
        {/* Header */}
        <div className="cart-header">
          <h3>Shopping Cart ({totalItems})</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>&times;</button>
        </div>

        {/* Item List */}
        <div className="cart-items-container">
          {cartItems.length === 0 ? (
            <p className="empty-cart-msg">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} className="cart-item-image" />
                
                <div className="cart-item-details">
                  <div className="cart-item-title-row">
                    <p className="cart-item-title">{item.title}</p>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>&times;</button>
                  </div>
                  
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="cart-footer">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row shipping-note">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          
          <button className="checkout-btn" onClick={handleCheckoutClick}>Proceed to Checkout</button>
          <button className="continue-btn" onClick={() => setIsCartOpen(false)}>Continue Shopping</button>
        </div>

      </div>
    </>
  );
};

export default CartPanel;