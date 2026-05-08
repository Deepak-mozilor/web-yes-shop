import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProductDetail from './ProductDetail';
import { CartContext } from '../context/CartContext';
import { vi } from 'vitest'; // Import Vitest's mocking utility

// 1. Tell Vitest to mock your custom hook file
vi.mock('../hooks/useProducts', () => ({
  useProducts: vi.fn()
}));

// We need to import the mocked hook so we can control it inside the test
import { useProducts } from '../hooks/useProducts';

test('renders correct product details based on the URL parameter', () => {
  
  // 2. Control exactly what the custom hook returns for this test
  useProducts.mockReturnValue({
    isLoading: false,
    products: [
      {
        id: '42',
        title: 'Awesome Blue Sneakers',
        price: 59.99,
        category: 'Men',
        description: 'The most comfortable sneakers ever made.',
        image: 'fake-image.jpg',
        colors: ['Blue', 'Red'],
        sizes: ['10', '11']
      }
    ]
  });

  const mockCartContextValue = {
    addToCart: () => {}, 
    cartItems: []
  };

  render(
    <CartContext.Provider value={mockCartContextValue}>
      <MemoryRouter initialEntries={['/product/42']}>
        <Routes>
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </MemoryRouter>
    </CartContext.Provider>
  );

  // 3. Assert that your UI successfully grabbed the mock data and rendered it!
  expect(screen.getByText('Awesome Blue Sneakers')).toBeInTheDocument();
  expect(screen.getByText('$59.99')).toBeInTheDocument();
  expect(screen.getByText('The most comfortable sneakers ever made.')).toBeInTheDocument();
  
  // Verify the color and size buttons rendered
  expect(screen.getByRole('button', { name: 'Blue' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '10' })).toBeInTheDocument();
});