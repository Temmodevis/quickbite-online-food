import React from 'react'
import './Orders.css'
import axios from 'axios'
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { assets } from '../../assets/assets';

const Order = ({url}) => {

  const [orders, setOrders] = React.useState([]);

  const fetchAllOrders = async () => {
    const response = await axios.get(url + "/api/order/list");
    if (response.data.success) {
      setOrders(response.data.data);
      console.log(response.data.data);
    }
    else {
      toast.error("Failed to fetch orders");
    }
  };

  const statusHandler = async (event, orderId) => {
     const response = await axios.post(url + "/api/order/status", {orderId: orderId, status: event.target.value});
      if (response.data.success) {
        await fetchAllOrders();
      }
    };

  React.useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
       {orders.map((order, index) => {
         const phone = order.address?.phone || order.address?.phoneNumber || 'No phone number';
         return (
         <div key={index} className="order-item">
           <img src={assets.parcel_icon} alt="Order" />
           <div>
            <p className='order-item-food'>
              {order.items.map((item, index) => {
                if (index === order.items.length - 1) {
                  return item.name + " x " + item.quantity;
                } 
                else {
                  return item.name + " x " + item.quantity + ", ";
                }
              })}
            </p>
            <p className='order-item-name'>{order.address.firstName + " " + order.address.lastName}</p>
            <div className='order-item-address'>
            <p>{order.address.street+", "}</p>
            <p>{order.address.city+", "+order.address.state+", "+order.address.country+", "+order.address.zipCode}</p>
            </div>
            <p className='order-item-phone'>{order.address.phoneNumber}</p>
           </div>
           <p>items : {order.items.length}</p>
           <p>Total: ${order.amount}</p>
           <select onChange={(event) => statusHandler(event, order._id)} value={order.status}>
            <option value="pending">Pending</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
           </select>
         </div>
         );
       })}
      </div>
      
    </div>
  )
}

export default Order
