import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { remove, clearAllItems } from '../Redux/Cartslice';
import { useNavigate } from 'react-router';


const Cart = () => {
    const dispatch =useDispatch();
    const navigate=useNavigate()
    const cartitems = useSelector((state)=>state.cart.items);
    const handleremove =(id)=>{
        dispatch(remove(id))
    }

    const handlePlaceOrder=()=>{
        localStorage.clear();
        dispatch(clearAllItems());
        alert("Order placed")
        navigate("/")
    }
  return (
    <div>
        <h3>Cart Page</h3>
        <div className='cartWrapper'>
            {cartitems.map((item, key)=>(
                <div className='cartCard' key={key}>
                <img src={item.image} alt="img"/>
                <h5>{item.title}</h5>
                <h5>{item.price}</h5>
                <button className='btn' onClick={()=>handleremove(item.id)}>Remove</button>
                </div>
            ))}
        </div>
        <button onClick={handlePlaceOrder} className="btn">Place Order</button>
    </div>
  )
}

export default Cart