import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { cartItems, setIsCartOpen } = useContext(CartContext); 
  const { user, logout } = useContext(AuthContext);
  
  // 1. Add state for the mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // 2. Toggle function
  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="left">
        {/* 3. Hamburger Button (Shows only on mobile) */}
        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
          </svg>
        </button>

        <Link to="/">
          <h1>WebYes Shop</h1>
        </Link>

        {/* 4. Add dynamic 'active' class to links. Close menu when a link is clicked. */}
        <div className={`links ${isMobileMenuOpen ? "active" : ""}`}>
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/men" onClick={() => setIsMobileMenuOpen(false)}>Men</Link>
          <Link to="/women" onClick={() => setIsMobileMenuOpen(false)}>Women</Link>
          <Link to="/accessories" onClick={() => setIsMobileMenuOpen(false)}>Accessories</Link>
          <Link to="/electronics" onClick={() => setIsMobileMenuOpen(false)}>Electronics</Link>
          <Link to="/shoes" onClick={() => setIsMobileMenuOpen(false)}>Shoes</Link>
        </div>
      </div>

      <div className="right">
        <div className="auth-nav">
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
        <div className="searchBar">
          <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <form onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              name="search" 
              id="search" 
              placeholder="Search products..." 
            />
          </form>
        </div>

        {/* Icon Links */}
        <div className="nav-icons">
          <Link to="/profile" aria-label="Profile">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </Link>
          
          <div 
            className="cart-icon-wrapper" 
            onClick={() => setIsCartOpen(true)}
            style={{ cursor: 'pointer' }}
            >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
            
            {totalCartItems > 0 && (
                <span className="cart-badge">{totalCartItems}</span>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;