import Navbar from '../../components/Navbar';
import Hero from './Hero'
import Category from '../../components/Category';
import FeaturedProducts from './FeaturedProduct';
import Footer from '../../components/Footer';
import { AuthContext } from '../../context/AuthContext';

function Home() {
  return (
    <div>
      <Hero />
      <Category />
      <FeaturedProducts />
    </div>
  )
}

export default Home
