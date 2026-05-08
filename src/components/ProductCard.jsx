import { useContext } from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link from React Router
import { CartContext } from '../context/CartContext';
import './ProductCard.css'; 

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="shop-card">
      <div className="shop-image-wrapper">
        
        {/* 2. Add the dynamic discount badge */}
        {product.discount && (
          <span className="discount-badge">{product.discount}</span>
        )}

        <button className="like-btn" aria-label="Like">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
          </svg>
        </button>

        {/* 3. Wrap the image in a Link so it is clickable! */}
        <Link 
          to={`/product/${product.id}`} 
          style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center' }}
        >
          <img src={product.image} alt={product.title} />
        </Link>

        <button 
          className="add-to-cart-overlay-btn" 
          onClick={() => addToCart(product)}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          Add to Cart
        </button>
      </div>

      <div className="shop-info">
        <span className="shop-label">{product.category}</span>
        
        {/* 4. Wrap the title in a Link so it is clickable! */}
        <Link 
          to={`/product/${product.id}`} 
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <h4 className="shop-title">
            {product.title.length > 30 ? `${product.title.slice(0, 30)}...` : product.title}
          </h4>
        </Link>
        
        <div className="shop-pricing">
          <span className="shop-price">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;