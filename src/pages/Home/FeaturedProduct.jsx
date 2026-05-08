import { useState } from 'react'; 
import ProductCard from '../../components/ProductCard';
import { useProducts } from '../../hooks/useProducts'; // 1. Import your custom hook!
import './FeaturedProduct.css';

const FeaturedProducts = () => {
  // We no longer need useState for products or the useEffect fetch!
  const [activeFilter, setActiveFilter] = useState('All');
  
  // 2. Grab the master list and loading state from your hook
  const { products, isLoading } = useProducts(); 

  const categories = ['All', "men's clothing", "women's clothing", "jewelery","electronics","shoes"];

  // 3. FIRST FILTER: Grab ONLY the products that have a discount assigned to them
  const discountedProducts = products.filter(product => product.discount);

  // 4. SECOND FILTER: Take those discounted items and apply the category button filter
  const filteredProducts = activeFilter === 'All' 
    ? discountedProducts 
    : discountedProducts.filter(product => product.category === activeFilter);

  // Show a loading message while the hook is doing its job
  if (isLoading) {
    return <h2 style={{ textAlign: 'center', padding: '5rem' }}>Loading amazing products...</h2>;
  }

  return (
    <div className="featured-section">
      <h2>Featured Products</h2>
      <p className="subtitle">Discover our handpicked selection of premium discounted items</p>

      {/* Filter Bar */}
      <div className="filter-bar-container">
        <div className="filter-bar">
          {categories.map((category) => {
            
            // MAGIC TRICK: If the API category is 'jewelery', display 'accessories' instead!
            const displayWord = category === 'jewelery' ? 'accessories' : category;

            return (
              <button 
                key={category}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                // We still set the active filter to the API's actual spelling ('jewelery')
                onClick={() => setActiveFilter(category)}
                style={{ textTransform: 'capitalize' }} 
              >
                {/* But we print our new word to the screen! */}
                {displayWord}
              </button>
            );
          })}
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        
        {/* Optional: Show a message if a category has no discounted items */}
        {filteredProducts.length === 0 && (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#888' }}>
            No discounted products found in this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default FeaturedProducts;