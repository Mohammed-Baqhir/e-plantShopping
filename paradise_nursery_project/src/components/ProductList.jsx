import { useDispatch, useSelector } from 'react-redux';
import Header from './Header.jsx';
import { addItem } from '../features/CartSlice.jsx';

const plants = [
  { category:'Air Purifying Plants', items:[
    {id:1,name:'Snake Plant',price:15,image:'https://images.unsplash.com/photo-1593482892290-f54927ae2b9c?auto=format&fit=crop&w=700&q=80'},
    {id:2,name:'Peace Lily',price:18,image:'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=700&q=80'},
    {id:3,name:'Spider Plant',price:14,image:'https://images.unsplash.com/photo-1620127682229-33388276e540?auto=format&fit=crop&w=700&q=80'},
    {id:4,name:'Areca Palm',price:28,image:'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=700&q=80'},
    {id:5,name:'Boston Fern',price:16,image:'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=700&q=80'},
    {id:6,name:'Rubber Plant',price:24,image:'https://images.unsplash.com/photo-1601985705806-5b9a71f6004f?auto=format&fit=crop&w=700&q=80'}
  ]},
  { category:'Succulents', items:[
    {id:7,name:'Aloe Vera',price:12,image:'https://images.unsplash.com/photo-1596547609652-9cf5d8c86228?auto=format&fit=crop&w=700&q=80'},
    {id:8,name:'Echeveria',price:10,image:'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=700&q=80'},
    {id:9,name:'Jade Plant',price:13,image:'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=700&q=80'},
    {id:10,name:'Zebra Haworthia',price:11,image:'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=700&q=80'},
    {id:11,name:'Burro Tail',price:15,image:'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80'},
    {id:12,name:'String of Pearls',price:19,image:'https://images.unsplash.com/photo-1567016526105-22da7c13161a?auto=format&fit=crop&w=700&q=80'}
  ]},
  { category:'Flowering Plants', items:[
    {id:13,name:'Orchid',price:30,image:'https://images.unsplash.com/photo-1524598171353-ce84a7be2ca8?auto=format&fit=crop&w=700&q=80'},
    {id:14,name:'Anthurium',price:22,image:'https://images.unsplash.com/photo-1601935080058-4f75544c87a1?auto=format&fit=crop&w=700&q=80'},
    {id:15,name:'African Violet',price:17,image:'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=700&q=80'},
    {id:16,name:'Kalanchoe',price:14,image:'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=700&q=80'},
    {id:17,name:'Begonia',price:16,image:'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=80'},
    {id:18,name:'Bromeliad',price:25,image:'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=700&q=80'}
  ]}
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const isAdded = plantId => cartItems.some(item => item.id === plantId);
  return (
    <>
      <Header />
      <main className="page-container">
        {plants.map(category => (
          <section className="category-section" key={category.category}>
            <h2>{category.category}</h2>
            <div className="product-grid">
              {category.items.map(plant => (
                <div className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />
                  <h3>{plant.name}</h3>
                  <p>${plant.price}</p>
                  <button disabled={isAdded(plant.id)} onClick={() => dispatch(addItem(plant))}>
                    {isAdded(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
export default ProductList;
