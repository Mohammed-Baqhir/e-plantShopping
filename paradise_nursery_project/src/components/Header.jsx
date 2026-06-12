import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const totalQuantity = useSelector(state => state.cart.items.reduce((total, item) => total + item.quantity, 0));
  return (
    <header className="header">
      <h2>Paradise Nursery</h2>
      <nav>
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/products">Plants</Link>
        <Link className="nav-link" to="/about">About</Link>
        <Link className="cart-icon" to="/cart">🛒<span className="cart-count">{totalQuantity}</span></Link>
      </nav>
    </header>
  );
}
export default Header;
