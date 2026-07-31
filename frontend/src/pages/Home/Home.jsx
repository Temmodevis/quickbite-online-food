import React from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'


const Home = () => {


const [category, setCategory] = React.useState('All')
const [searchTerm, setSearchTerm] = React.useState('')
const [showSearch, setShowSearch] = React.useState(false)


  return (
    <div>
      <Header/>
      <ExploreMenu category={category} setCategory={setCategory} searchTerm={searchTerm} setSearchTerm={setSearchTerm} showSearch={showSearch} setShowSearch={setShowSearch}/>
      <FoodDisplay category={category} searchTerm={searchTerm}/>
      <AppDownload/>
    </div>
  )
}

export default Home
