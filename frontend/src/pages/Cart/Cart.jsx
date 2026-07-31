import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom';

const Cart = ({ setShowLogin }) => {

    const {cartItems, food_list, removeFromCart, getTotalCartAmount, url, token}= useContext(StoreContext);
    
    const navigate = useNavigate();

    const handleProceedCheckout = () => {
        if (!token) {
            setShowLogin(true);
            return;
        }
        navigate('/order');
    }    

  return (
    <div className='cart-page'>
        <div className="cart-items">
            <div className="cart-items-title">
                <p>Items</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <br/>
            <hr/>
            {food_list.map((item)=>{
                if(cartItems[item._id]>0){
                    return (
                        <div key={item._id}>
                            <div className="cart-items-title cart-items-item">
                                <img src={url+"/images/"+item.image} alt="" />
                                <p>{item.name}</p>
                                <p>${item.price}</p>
                                <p>{cartItems[item._id]}</p>
                                <p>${(cartItems[item._id]*item.price).toFixed(2)}</p>
                                <button className="remove-button" onClick={()=>removeFromCart(item._id)}>Remove</button>
                            </div>
                            <hr/>
                        </div>
                    )
                }
            })}
        </div>
         <div className='cart-bottom'>
            <div className='cart-total'> 
                <h2>Cart Totals</h2>
                <div> 
                    <div className='cart-total-details'>
                        <p>Subtotal</p>
                        <p>${getTotalCartAmount().toFixed(2)}</p>
                    </div>
                    <hr />
                    <div className='cart-total-details'>
                        <p>Delivery Fee</p>
                        <p>${getTotalCartAmount()===0 ? 0 : 2.00}</p>
                    </div>
                    <hr />
                    <div className='cart-total-details'>
                        <p><strong>Total</strong></p>
                        <b>${(getTotalCartAmount()===0?0:getTotalCartAmount() + 2 ).toFixed(2)}</b>
                    </div>
                    <div className='cart-total-details'>
                        <button onClick={handleProceedCheckout}>PROCEED TO CHECKOUT</button>
                    </div>
                </div>
            </div>
            <div className="cart-promocode">
                <h2>Have a promocode?</h2>
                <p>Enter your promocode here</p>
                <div className='cart-promocode-input'>
                 <input type='text' placeholder='Promocode'/>
                 <button>Apply</button>
                </div>
            </div>

         </div>

    </div>
  )
}

export default Cart
