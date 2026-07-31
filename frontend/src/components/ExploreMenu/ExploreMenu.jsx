import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'
import { assets } from '../../assets/assets'

const ExploreMenu = ({ category, setCategory, searchTerm, setSearchTerm, showSearch, setShowSearch }) => {

  return (
    <div className='explore-menu' id='explore-menu'>
        <h1>Explore our menu</h1>
        <p className='explore-menu-text'>Discover our delicious menu, crafted with fresh ingredients and bursting with flavor.</p>
        <div className='explore-menu-top'>
          <div className="explore-menu-list">
            {menu_list.map((item, index) => (
              <div onClick={()=>setCategory(prev=>prev===item.menu_name ? "All" : item.menu_name)} className="explore-menu-list-item" key={index}>
                <img className={category === item.menu_name ? "active" : ""} src={item.menu_image} alt={item.menu_name} />
                <p>{item.menu_name}</p>
              </div>
            ))}
          </div>
          <div className='explore-menu-search'>
            <img src={assets.search_icon} alt='Search' onClick={() => setShowSearch(!showSearch)} />
            {showSearch && (
              <input
                type='text'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder='Search food...'
              />
            )}
          </div>
        </div>
      <hr />
    </div>
  )
}

export default ExploreMenu
