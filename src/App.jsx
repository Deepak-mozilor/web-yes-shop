// 1. Import React Router tools
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartPanel from './components/CartPanel';

import Home from './pages/Home/Home';
import Men from './pages/Men';
import Women from './pages/Women';
import Accessories from './pages/Accessories';
import Electronics from './pages/Electronics';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import Shoes from './pages/Shoes';

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <CartPanel />

      <Routes>
        <Route path="/login"  element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/"            element={<Home />} />
          <Route path="/men"         element={<Men />} />
          <Route path="/women"       element={<Women />} />
          <Route path="/accessories"    element={<Accessories />} />
          <Route path="/electronics" element={<Electronics />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout"    element={<Checkout />} />
          <Route path="/shoes" element={<Shoes />} />
        </Route>

        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;