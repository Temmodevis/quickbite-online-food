import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import LoginPopup from './components/LoginPopup/LoginPopup'
import Verify from './pages/Verify/Verify'
import MyOrders from './pages/MyOrders/MyOrders'
import QuickbiteInfo from './components/QuickbiteInfo/QuickbiteInfo'

const ScrollToHash = () => {
  const { pathname, hash } = useLocation()

  React.useEffect(() => { 
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const id = hash.replace('#', '')

    const scrollToSection = () => {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return true
      }
      return false
    }

    if (scrollToSection()) return

    const timeoutId = window.setTimeout(scrollToSection, 120)
    return () => window.clearTimeout(timeoutId)
  }, [pathname, hash])

  return null
}

const App = () => {

    const [showLogin, setShowLogin] = React.useState(false)

  return (
    <>
    <ScrollToHash/>
    {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:<></>}
     <div className='app'>
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart setShowLogin={setShowLogin}/>}/>
        <Route path='/order' element={<PlaceOrder setShowLogin={setShowLogin}/>}/>
        <Route path='/verify' element={<Verify/>}/>
        <Route path='/myorders' element={<MyOrders/>}/>
      </Routes>
    </div>
    <QuickbiteInfo />
    <Footer/>
      </>
  )
}

export default App
