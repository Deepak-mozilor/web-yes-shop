import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts'; // 1. Import your hook
import './Product_page.css'; // You can keep sharing Men.css for the layout!

const Shoes = () => {
  const navigate = useNavigate();
  
  // 2. Grab the master list from your hook instead of fetching!
  const { products, isLoading } = useProducts();

  if (isLoading) {
    return (
      <div className="page-loading">
        <h2>Loading Shoe Collection...</h2>
      </div>
    );
  }

  // 3. Filter the master list
  const shoeProducts = products.filter(
    product => product.category === 'shoes' || product.category === "shoes"
  );

  return (
    <div className="shop-page">
      
      {/* Feel free to change the background colors in your CSS later! */}
      <div className="shop-header-gradient">
        <div className="shop-header-content">
          <button 
            className="back-btn" 
            onClick={() => navigate(-1)} 
            style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1rem', padding: 0, textAlign: 'left' }}
          >
            <span>←</span> Back
          </button>
          
          <h2>Shoes</h2>
          <p>{shoeProducts.length} products available</p>
        </div>
      </div>

      <div className="shop-grid">
        {shoeProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Shoes;