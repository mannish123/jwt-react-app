import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../addProductCartSlice';

function ProductCard({ product }) {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.addProduct.items);

    const handleAddToCart = () => {
       dispatch(addToCart(product));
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
