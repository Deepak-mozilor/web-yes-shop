import './Category.css';

const Category = () => {
    return (
        <div className="category-section">
            <h3 className="category-title">Shop by Category</h3>
            <p className='category-sub'>Explore our curated collections designed for every style and occasion</p>
            
            <div className="category-grid">
                
                <div className="category-card men">
                    <p className="card-title">Men's Fashion</p>
                    <p className="card-count">120 products</p>
                </div>
                
                <div className="category-card women">
                    <p className="card-title">Women's Fashion</p>
                    <p className="card-count">210 products</p>
                </div>
                
                {/* Replaced Accessories with Accessories */}
                <div className="category-card accessories">
                    <p className="card-title">Accessories</p>
                    <p className="card-count">45 products</p>
                </div>
                
                {/* Replaced Shoes with Electronics */}
                <div className="category-card electronics">
                    <p className="card-title">Electronics</p>
                    <p className="card-count">89 products</p>
                </div>
                
            </div>
        </div>
    );
}

export default Category;