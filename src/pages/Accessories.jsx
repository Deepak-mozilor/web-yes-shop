import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import './Product_page.css';

const Accessories = () => {
  
  const navigate = useNavigate();
  const { products, isLoading } = useProducts();

  if (isLoading) {
    return (
      <div className="page-loading">
        <h2>Loading Accessories Collection...</h2>
      </div>
    );
  }

  const accessoriesProducts = products.filter(
    product => product.category === 'jewelery'
   );

  return (
    <div className="shop-page">
      
      <div className="shop-header-gradient">
        <div className="shop-header-content">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <span>←</span> Back
            </button>
          
          <h2>Accessories
          </h2>
          <p>{accessoriesProducts.length} products available</p>
        </div>
      </div>

      <div className="shop-grid">
        {accessoriesProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Accessories;