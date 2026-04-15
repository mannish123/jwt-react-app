import React, {useEffect, useState}  from 'react';
import ProductCard from './ProductCard';
function ProductList() {
   const [products, setProducts] = useState([]);

    useEffect(() => {
        // Logic to fetch products from an API would go here
        setProducts([
            { id: 1, name: 'Boat Headphone', price: 29.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
            { id: 2, name: 'Gift Pack', price: 132.54, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnGJwLY_il0PDrrd7STA5l1RTEgKddzmFoyYFskgtvN-ca1xCyyugShlggTjjaRkVFNr99jWSxopKpRSekJFU3s4o&s&ec=121630540' },
            { id: 3, name: 'Ladies Bag', price: 132.54, image: 'https://plus.unsplash.com/premium_photo-1664392147011-2a720f214e01?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D' },
            { id: 4, name: 'Perfume', price: 132.54, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdK2LeZoNyteoIXcBWNmnxyql00-j3pfzrCRh8IeHkEjLOXwA-X1J5fALS3Sv9RG6_88e_sctFZvGa_fMJYz56Ng8&s&ec=121630540' },
            { id: 5, name: 'Soft Drink', price: 132.54, image: 'https://cdn.prod.website-files.com/5ee0a01b09389eebf4c09b45/667c516ff83a3c815973676e_1-Before-Mobile.webp' }
        ]);
    }, []);

    
    function handleBuyNow() {   
        alert("Buy Now Clicked");
    }
    return (
        <div className="product-grid">
        {products.map(item => (
            <ProductCard key={item.id} product={item} />
        ))}
        <div className="cart-summary">
            <button className='cart-btn' onClick={handleBuyNow}>Buy Now</button>
        </div>
        </div>
    );
}

export default ProductList
