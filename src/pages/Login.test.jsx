import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import { AuthContext } from '../context/AuthContext';
import { vi } from 'vitest';

const DummyDashboard = () => <div>Welcome to your Dashboard</div>;

test('redirects to dashboard on successful login', async () => {
  const user = userEvent.setup();

  // 1. Mock the login function to return the exact object your component expects
  const mockLogin = vi.fn().mockReturnValue({ success: true });
  
  const mockAuthContextValue = {
    login: mockLogin, 
    user: null 
  };

  render(
    <AuthContext.Provider value={mockAuthContextValue}>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<DummyDashboard />} /> 
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );

  // 2. Fill out the form
  await user.type(screen.getByPlaceholderText('you@example.com'), 'admin@webyes.com');
  await user.type(screen.getByPlaceholderText('Enter your password'), 'password123');
  
  // 3. Click the submit button
  await user.click(screen.getByRole('button', { name: /sign in/i }));

  // 4. Use waitFor to pause the test until the 600ms setTimeout finishes
  await waitFor(() => {
    expect(screen.getByText('Welcome to your Dashboard')).toBeInTheDocument();
  }, { timeout: 1000 }); // Sets a maximum wait time of 1 second

  // Optional: Prove that your login function was actually called with the typed data!
  expect(mockLogin).toHaveBeenCalledWith('admin@webyes.com', 'password123');
});