import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts'; // 1. Import your hook
import './Product_page.css';

const Men = () => {
  const navigate = useNavigate();
  
  // 2. Grab the master list and loading state from the hook
  const { products, isLoading } = useProducts();

  // 3. Show a loading screen while the hook fetches the API data
  if (isLoading) {
    return (
      <div className="page-loading">
        <h2>Loading Men's Collection...</h2>
      </div>
    );
  }

  // 4. Filter the master list (Checking for both your local category AND the API category)
  const mensProducts = products.filter(
    product => product.category === 'men' || product.category === "men's clothing"
  );

  return (
    <div className="shop-page">
      
      <div className="shop-header-gradient">
        <div className="shop-header-content">
          <button 
            className="back-btn" 
            onClick={() => navigate(-1)} 
          >
            <span>←</span> Back
          </button>
          
          <h2>Men's Fashion</h2>
          <p>{mensProducts.length} products available</p>
        </div>
      </div>

      <div className="shop-grid">
        {/* Map over the filtered mensProducts instead of the raw products array */}
        {mensProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Men;