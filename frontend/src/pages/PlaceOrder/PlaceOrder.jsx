import React, { useContext, useState, useEffect } from 'react'
import axios from 'axios'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = ({ setShowLogin }) => {
  const { getTotalCartAmount,token,food_list,cartItems,url } = useContext(StoreContext)
    const navigate = useNavigate()

    const [data, setData] = React.useState({
        firstName: '',
        lastName: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        phoneNumber: ''
    }); // State to hold form data

    const onChangeHandler = (event) => {
        const name=event.target.name;
        const value=event.target.value;
        setData((data)=>({...data,[name]:value}))
    }

    const placeOrder = async (event) => {
        event.preventDefault();
        let orderItems = [];

        food_list.forEach((item) => {
            if (cartItems[item._id] > 0) {
                const itemInfo = { ...item, quantity: cartItems[item._id] };
                orderItems.push(itemInfo);
            }
        });

        let orderData = {
            address: data,
            items: orderItems,
            amount: getTotalCartAmount() + (getTotalCartAmount() === 0 ? 0 : 2), // Adding delivery fee if applicable
            userId: token ? JSON.parse(atob(token.split('.')[1])).id : null // Extracting userId from token
        }
        try {
            const response = await axios.post(url + "/api/order/place", orderData, { headers: { token, Authorization: `Bearer ${token}` } });
            if (response.data.success) {
                const sessionUrl = response.data.session_url;
                window.location.replace(sessionUrl);
            } else {
                alert("Error placing order: " + response.data.message);
            }
        } catch (error) {
            console.error(error);
            alert("Could not start Stripe checkout. Please try again.");
        }
    };


    useEffect(() => {
    if (!token) {
        setShowLogin(true)
        navigate('/cart')
    }
    else if (getTotalCartAmount() === 0) {
        alert("Your cart is empty! Add some items first.")
        navigate('/cart')
    }
}, [token])

  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className='place-order-left'>
        <p className='title'>Delivery Information</p>
        <div className='multi-fields'>
            <input required name='firstName' value={data.firstName} type='text' placeholder='First Name' onChange={onChangeHandler} />
            <input required name='lastName' value={data.lastName} type='text' placeholder='Last Name' onChange={onChangeHandler} />
        </div>
        <input required name='email' value={data.email} type='email' placeholder='Email' onChange={onChangeHandler} />
        <input required name='street' value={data.street} type='text' placeholder='Street' onChange={onChangeHandler} />
        <div className='multi-fields'>
            <input required name='city' value={data.city} type='text' placeholder='City' onChange={onChangeHandler} />
            <input required name='state' value={data.state} type='text' placeholder='State' onChange={onChangeHandler} />
        </div>
        <div className='multi-fields'>
            <input required name='zipCode' value={data.zipCode} type='text' placeholder='Zip Code' onChange={onChangeHandler} />
            <input required name='country' value={data.country} type='text' placeholder='Country' onChange={onChangeHandler} />
        </div>
        <input required name='phoneNumber' value={data.phoneNumber} type='text' placeholder='Phone Number' onChange={onChangeHandler} />
      </div>
      <div className='place-order-right'>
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
                    <button type='submit'>PROCEED TO PAYMENT</button>
                </div>
            </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
