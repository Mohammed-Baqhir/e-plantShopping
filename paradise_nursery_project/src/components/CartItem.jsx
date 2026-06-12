import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Header from './Header.jsx';
import { increaseQuantity, decreaseQuantity, deleteItem } from '../features/CartSlice.jsx';

function CartItem() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const totalPlants = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const handleCheckout = () => alert('Coming Soon');

  return (
    <>
      <Header />
      <main className="page-container cart-page">
        <h1>Shopping Cart</h1>
        <div className="cart-summary">
          <h2>Total Plants: {totalPlants}</h2>
          <h2>Total Cost: ${totalAmount}</h2>
        </div>
        {cartItems.length === 0 ? <p>Your cart is empty. Start adding beautiful plants.</p> : cartItems.map(item => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p>Unit Price: ${item.price}</p>
              <p>Total Cost: ${item.price * item.quantity}</p>
              <div className="quantity-controls">
                <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                <span>Quantity: {item.quantity}</span>
                <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
              </div>
              <button className="delete-btn" onClick={() => dispatch(deleteItem(item.id))}>Delete</button>
            </div>
          </div>
        ))}
        <div className="cart-actions">
          <Link className="continue-btn" to="/products">Continue Shopping</Link>
          <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
        </div>
      </main>
    </>
  );
}
export default CartItem;
