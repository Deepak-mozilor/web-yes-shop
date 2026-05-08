import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { useProducts } from '../hooks/useProducts'; // 1. Import the hook!
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // 2. Grab the combined master list and loading state from your hook
  const { products, isLoading } = useProducts();

  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  // 3. Find the product from the combined list
  useEffect(() => {
    // Only search after the hook finishes fetching and merging the data
    if (!isLoading && products.length > 0) {
      const foundProduct = products.find((item) => item.id === id);
      
      if (foundProduct) {
        setProduct(foundProduct);
        // Automatically select the first color and size if they exist
        if (foundProduct.colors?.length > 0) setSelectedColor(foundProduct.colors[0]);
        if (foundProduct.sizes?.length > 0) setSelectedSize(foundProduct.sizes[0]);
      }
    }
  }, [id, products, isLoading]);

  // 4. Handle the Loading State from the hook
  if (isLoading) return <div className="page-loading"><h2>Loading details...</h2></div>;
  if (!product) return <div className="page-loading"><h2>Product not found</h2></div>;

  const oldPrice = (product.price * 1.3).toFixed(2);

  const handleAddToCart = () => {
    const productWithOptions = { 
      ...product, 
      ...(selectedSize && { size: selectedSize }), 
      ...(selectedColor && { color: selectedColor }) 
    };
    addToCart(productWithOptions);
  };

  return (
    <div className="product-detail-page">
      <button className="back-button" onClick={() => navigate(-1)}>&larr; Back</button>

      <div className="product-detail-layout">
        {/* LEFT COLUMN: Image */}
        <div className="detail-image-section">
          {/* Automatically show discount badge if the hook assigned one! */}
          {product.discount && (
            <span className="detail-discount-badge">{product.discount}</span>
          )}
          <div className="detail-image-wrapper">
            <img src={product.image} alt={product.title} />
          </div>
        </div>

        {/* RIGHT COLUMN: Details */}
        <div className="detail-info-section">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          
          <div className="detail-pricing">
            <span className="detail-current-price">${product.price.toFixed(2)}</span>
            <span className="detail-old-price">${oldPrice}</span>
          </div>
          
          <p className="detail-description">{product.description}</p>
          <hr className="divider" />

          {/* DYNAMIC COLOR SELECTOR */}
          {product.colors && product.colors.length > 0 && (
            <div className="selector-group">
              <p className="selector-label">Color:</p>
              <div className="options-container">
                {product.colors.map(color => (
                  <button 
                    key={color} 
                    className={`option-btn ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DYNAMIC SIZE SELECTOR */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="selector-group">
              <p className="selector-label">Size:</p>
              <div className="options-container">
                {product.sizes.map(size => (
                  <button 
                    key={size} 
                    className={`option-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <hr className="divider" />

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="add-to-cart-large" onClick={handleAddToCart}>
               Add to Cart
            </button>
          </div>

          {/* DYNAMIC FEATURES LIST */}
          {product.features && product.features.length > 0 && (
            <div className="features-section">
              <h4>Product Features</h4>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>
                    <svg className="check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;