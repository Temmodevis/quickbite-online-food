import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const Navbar = ({setShowLogin}) => {

       const [menu, setMenu]=useState("menu")
       const [showSearch, setShowSearch] = useState(false)
       const [searchText, setSearchText] = useState("")
       const [showHelp, setShowHelp] = useState(false)

       const {getTotalCartAmount,token,setToken}=React.useContext(StoreContext)
       const profileName = token ? (localStorage.getItem('userName') || localStorage.getItem('firstName') || 'there') : '';
        
      const navigate = useNavigate();

       const scrollToId = (id) => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          setShowHelp(false)
        } else {
          navigate('/')
          setShowHelp(false)
          setTimeout(() => {
            const el2 = document.getElementById(id)
            if (el2) el2.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 300)
        }
       }

       const handleHelpClick = (id) => {
        scrollToId(id)
       }


       const logout = () => {
        localStorage.removeItem("token")
        setToken("");
        navigate("/")
       }


  return (
    <div className='navbar'>
      <Link to='/' onClick={()=>setMenu("home")}>
        <img src={assets.logo} alt='Logo' className='logo'/>
      </Link>
      <ul className="navbar-menu">
        <Link to='/' className={menu==="home" ? "active" : ""} onClick={()=>setMenu("home")}>Home</Link>
        <a href='#explore-menu' className={menu==="menu" ? "active" : ""} onClick={(e)=>{e.preventDefault(); setMenu("menu"); scrollToId('explore-menu')}}>Menu</a>
        <a href='#app-download' className={menu==="mobile-app" ? "active" : ""} onClick={(e)=>{e.preventDefault(); setMenu("mobile-app"); scrollToId('app-download')}}>mobile-app</a>
        <a href='#footer' className={menu==="about-us" ? "active" : ""} onClick={(e)=>{e.preventDefault(); setMenu("about-us"); scrollToId('footer')}}>About us</a>
      </ul>
      <div className="navbar-right">
        <div className='navbar-search-box'>
          <img src={assets.search_icon} alt='Search' className='cart' onClick={() => setShowSearch(!showSearch)}/>
          {showSearch && (
            <input
              type='text'
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder='Search food...'
            />
          )}
        </div>
        <div className="navbar-search-icon">
          <Link to='/cart' className='navbar-cart-link'>
            <img src={assets.basket_icon} alt='Cart' className='cart'/>
            <span className='navbar-cart-label'>Cart</span>
          </Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        <div className='navbar-help-wrap'>
          <button type='button' className='navbar-help-icon' onClick={() => setShowHelp(!showHelp)} aria-label='Help'>?<span>Help</span></button>
          {showHelp && (
            <div className='navbar-help-box'>
              <p className='navbar-help-title'>Need help?</p>
              <ul>
                <li onClick={()=>handleHelpClick('return-refund')}>Return & Refund</li>
                <li onClick={()=>handleHelpClick('help-center')}>Help Center</li>
                <li onClick={()=>handleHelpClick('track-order')}>Track Your Order</li>
                <li onClick={()=>handleHelpClick('warranty')}>Warranty</li>
                <li onClick={()=>handleHelpClick('contact-support')}>Contact Support</li>
              </ul>
            </div>
          )}
          <div>
            {!token ? <button onClick={()=>setShowLogin(true)}>sign in</button>
            :<div className='navbar-profile'>
              <div className='navbar-profile-main'>
                <img src={assets.profile_icon} alt=""/>
                {profileName && <span className='navbar-profile-greeting'>Hi, {profileName}</span>}
              </div>
              <ul className='nav-profile-dropdown'>
                <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt=""/><p>Orders</p></li>
                <hr />
                <li onClick={logout}><img src={assets.logout_icon} alt="Logout"/><p>Logout</p></li>
                </ul>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
