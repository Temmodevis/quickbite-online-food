import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({category, searchTerm}) => {

     const {food_list} = useContext(StoreContext)

     const filteredFood = food_list.filter((item) => {
       const matchesCategory = category === "All" || category === item.category;
       const search = searchTerm.trim().toLowerCase();
       const matchesSearch = search === "" ||
         item.name.toLowerCase().includes(search) ||
         item.category.toLowerCase().includes(search) ||
         item.description.toLowerCase().includes(search);

       return matchesCategory && matchesSearch;
     })

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {filteredFood.map((item, index) => (
          <FoodItem key={index} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image} createdAt={item.createdAt} discountPercent={item.discountPercent}/>
        ))}
      </div>
    </div>
  )
}

export default FoodDisplay
