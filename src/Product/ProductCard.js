import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../addProductCartSlice' ;

function ProductCard({ product }) {
    let cartItems = useSelector(state => state.addToCart.items);
    alert(`Current Cart Items: ${JSON.stringify(cartItems)}`);
    const dispatch = useDispatch();

    const handleAddToCart = () => {
       alert(`Current Cart Items: ${JSON.stringify(cartItems)}`);
       
       dispatch(addToCart(product));

       alert(`Added ${product.name} to cart!`);
    }

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <div><button className='add-to-cart-btn' onClick={handleAddToCart}>Add to Cart</button></div>
    </div>
  )
}

export default ProductCard
