import { createContext, useState, useEffect } from 'react';
import { productsData as localProducts } from '../data/products';

// 1. Create the Context (The new invisible bubble)
export const ProductContext = createContext();

// 2. Create the Provider (The manager)
export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // This useEffect will now only run ONCE when the app first loads!
  useEffect(() => {
    const fetchAndCombineProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const apiProducts = await response.json();

        const enhanceProduct = (product) => {
          let defaultSizes = [];
          let defaultColors = [];
          let defaultFeatures = [];
          let assignedDiscount = null;

          const cat = product.category.toLowerCase();

          if (cat.includes("men") || cat.includes("women")) {
            defaultSizes = ['S', 'M', 'L', 'XL'];
            defaultColors = ['Black', 'White', 'Navy'];
            defaultFeatures = ['Machine washable', 'Premium fabric blend', 'Comfortable fit'];
          } else if (cat.includes("accessories")) {
            defaultSizes = ['One Size'];
            defaultColors = ['Gold', 'Silver'];
            defaultFeatures = ['Hypoallergenic', 'Elegant design', 'Includes gift box'];
          } else if (cat.includes("electronics")) {
            defaultSizes = []; 
            defaultColors = ['Black', 'Silver'];
            defaultFeatures = ['1 year warranty', 'High performance', 'Battery included'];
          }

          if (Number(product.id) % 2 === 0) {
            assignedDiscount = "-20%";
          } else if (Number(product.id) % 5 === 0) {
            assignedDiscount = "-15%";
          }

          return {
            ...product,
            id: String(product.id), 
            sizes: product.sizes || defaultSizes,
            colors: product.colors || defaultColors,
            features: product.features || defaultFeatures,
            discount: product.discount || assignedDiscount
          };
        };

        const enhancedApi = apiProducts.map(enhanceProduct);
        const enhancedLocal = localProducts.map(enhanceProduct);
        const combinedProducts = [...enhancedLocal, ...enhancedApi];

        setProducts(combinedProducts);
        setIsLoading(false);
      } catch (error) {
        console.error("Error combining products:", error);
        setIsLoading(false);
      }
    };

    fetchAndCombineProducts();
  }, []); 

  return (
    // 3. We pass the master list down to the rest of the app
    <ProductContext.Provider value={{ products, isLoading }}>
      {children}
    </ProductContext.Provider>
  );
};