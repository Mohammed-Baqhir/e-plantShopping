import { Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';
import AboutUs from './components/AboutUs.jsx';

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <h1>Paradise Nursery</h1>
        <p>
          Paradise Nursery brings nature closer to your home with beautiful indoor plants,
          air-purifying houseplants, and decorative greenery. Our mission is to make every
          home feel fresh, peaceful, and alive with carefully selected plants.
        </p>
        <Link to="/products" className="get-started-btn">Get Started</Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
      <Route path="/about" element={<AboutUs />} />
    </Routes>
  );
}
export default App;
