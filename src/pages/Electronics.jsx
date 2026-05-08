import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts'; // 1. Import your hook
import './Product_page.css';

const Electronics = () => {
    const navigate = useNavigate();
  

  const { products, isLoading } = useProducts();

  if (isLoading) {
    return (
      <div className="page-loading">
        <h2>Loading Electronics Collection...</h2>
      </div>
    );
  }

  const electronicsProducts = products.filter(
    product => product.category === 'women' || product.category === "electronics"
  );

  return (
    <div className="shop-page">
      
      <div className="shop-header-gradient">
        <div className="shop-header-content">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <span>←</span> Back
            </button>
          
          <h2>Electronics
          </h2>
          <p>{electronicsProducts.length} products available</p>
        </div>
      </div>

      <div className="shop-grid">
        {electronicsProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Electronics;