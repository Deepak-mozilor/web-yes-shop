import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const DummyMenPage = () => <div>Men's Clothing Content</div>;

test('navigates to the Men page when the link is clicked', async () => {
  const user = userEvent.setup();

  // 1. Mock CartContext (Crucial: cartItems MUST be an array so .reduce() doesn't crash)
  const mockCartContextValue = { 
    cartItems: [], 
    setIsCartOpen: () => {} 
  };
  
  // 2. Mock AuthContext (Simulating a logged-out state)
  const mockAuthContextValue = { 
    user: null, 
    logout: () => {} 
  };

  render(
    <AuthContext.Provider value={mockAuthContextValue}>
      <CartContext.Provider value={mockCartContextValue}>
        <MemoryRouter initialEntries={['/']}>
          <Navbar />
          <Routes>
            <Route path="/men" element={<DummyMenPage />} />
          </Routes>
        </MemoryRouter>
      </CartContext.Provider>
    </AuthContext.Provider>
  );

  // 3. Find the exact link using the text that appears in your JSX
  const menLink = screen.getByRole('link', { name: 'Men' });
  
  // 4. Simulate the user click
  await user.click(menLink);

  // 5. Assert that the navigation worked
  expect(screen.getByText("Men's Clothing Content")).toBeInTheDocument();
});