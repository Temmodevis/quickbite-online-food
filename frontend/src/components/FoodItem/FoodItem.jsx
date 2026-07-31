import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'


const FoodItem = ({id, name, price, description, image, createdAt, discountPercent}) => {

    const {cartItems, addToCart, removeFromCart, url} = useContext(StoreContext);
    const isNew = createdAt && (Date.now() - new Date(createdAt).getTime()) <= 7 * 24 * 60 * 60 * 1000;
    const safeDiscount = Math.max(0, Math.min(100, Number(discountPercent) || 0));
    const hasDiscount = safeDiscount > 0;
    const finalPrice = hasDiscount ? (Number(price) * (100 - safeDiscount) / 100).toFixed(2) : Number(price).toFixed(2);

  return (
    <div className='food-item'>
      <div className="food-item-container">
        {isNew && <span className='food-item-new-badge'>NEW</span>}
        {hasDiscount && <span className='food-item-discount-badge'>-{safeDiscount}%</span>}
        <img className='fooditem-image' src={url+"/images/"+image} alt=""/>
        {!cartItems[id]
              ?<img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt="" />
              :<div className='food-item-counter'>
                    <img onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt="" />
                    <p>{cartItems[id]}</p>
                    <img onClick={()=>addToCart(id)} src={assets.add_icon_green} alt="" />
              </div>
        }

    </div>
    <div className="food-item-info">
        <div className="food-item-rating">
            <p>{name}</p>
            <img src={assets.rating_starts} alt="" />
        </div>
        <p className='food-item-description'>{description}</p>
        <div className='food-item-price-wrap'>
          {hasDiscount ? (
            <>
              <p className='food-item-price-old'>${Number(price).toFixed(2)}</p>
              <div className='food-item-price-row'>
                <p className='food-item-price'>${finalPrice}</p>
              </div>
            </>
          ) : (
            <p className='food-item-price'>${Number(price).toFixed(2)}</p>
          )}
        </div>
        </div>
    </div>
  )
}

export default FoodItem
