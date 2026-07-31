import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  const scrollToId = (id) => {
    if (!id) return window.scrollTo({ top: 0, behavior: 'smooth' })
    const el = document.getElementById(id)
    if (el) return el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <div className='footer' id='footer'>
      <div className='footer-content'>
        <div className="footer-content-left">
            <img src={assets.logo} alt="" />
            <p>Experience the joy of quick and delicious meals with QuickBite - your go-to online food delivery service.</p>
             <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
             </div>
        </div>
        <div className='footer-content-center'>
          <h2>QuickBite</h2>
          <ul>
            <li><button className='footer-link' onClick={() => scrollToId(null)}>Home</button></li>
            <li><button className='footer-link' onClick={() => scrollToId('quickbite-info')}>About us</button></li>
            <li><button className='footer-link' onClick={() => scrollToId('explore-menu')}>Delivery</button></li>
            <li><button className='footer-link' onClick={() => scrollToId('privacy-policy')}>Privacy policy</button></li>
          </ul>
        </div>
        <div className='footer-content-right'>
            <h2>Contact us</h2>
            <ul>
                <li>+1 575 331-6276</li>
                <li>contact@quickbite.com</li>
                <li>555 Mateo St, Los Angeles, CA 90013</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className='footer-copyright'> © {new Date().getFullYear()} QuickBite. All rights reserved.</p>
    </div>
  )
}

export default Footer
