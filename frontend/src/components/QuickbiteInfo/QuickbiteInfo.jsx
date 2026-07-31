import React from 'react'
import './QuickbiteInfo.css'
import { Link } from 'react-router-dom'

function QuickbiteInfo() {
  return (
    <section id='quickbite-info' className='quickbite-info'>
      <div className='quickbite-info-inner'>
        <div className='quickbite-info-content'>
          <h2>Welcome to QuickBite</h2>
          <p>
            QuickBite makes food delivery simple, fast, and delicious. From your favorite local meals to fresh daily specials, we bring great taste right to your doorstep with easy ordering and trusted service.
          </p>
          <p>
            Enjoy exciting discounts, low minimum delivery fees, and a smooth experience designed for busy customers who want food fast without the stress.
          </p>

          <div className='quickbite-info-faq'>
            <div className='quickbite-info-faq-item'>
              <strong>How do I place an order?</strong>
              <span>Browse the menu, add your favorite meals to the cart, and proceed to checkout in just a few clicks.</span>
            </div>
            <div className='quickbite-info-faq-item'>
              <strong>Do you offer discounts?</strong>
              <span>Yes! QuickBite regularly features special offers, promo meals, and savings on popular dishes.</span>
            </div>
            <div className='quickbite-info-faq-item'>
              <strong>Is delivery affordable?</strong>
              <span>We keep delivery costs low and transparent so your food order stays budget-friendly.</span>
            </div>
          </div>
        </div>

        <div className='quickbite-info-highlights'>
          <div className='quickbite-info-card'>
            <h3>Fast Delivery</h3>
            <p>Fresh food delivered quickly to your home or office.</p>
          </div>
          <div className='quickbite-info-card'>
            <h3>Great Discounts</h3>
            <p>Enjoy regular deals, bundle offers, and wallet-friendly pricing.</p>
          </div>
          <div className='quickbite-info-card'>
            <h3>Easy Ordering</h3>
            <p>Simple checkout, clear totals, and a smooth ordering journey.</p>
          </div>
        </div>

        <div className='quickbite-info-help'>
          <h3 id='help-section'>Need help?</h3>

          <div id='return-refund' className='quickbite-info-faq-item'>
            <strong>Return & Refund</strong>
            <span>
              If your meal arrives incorrect, cold, or damaged we'll try to make it right. Depending on the issue, you may be offered a full refund, partial refund, or a replacement order. To request a return or refund, open the order in your profile and choose the order problem. Our support team will review and respond within 24–48 hours.
            </span>
          </div>

          <div id='help-center' className='quickbite-info-faq-item'>
            <strong>Help Center</strong>
            <span>
              For additional assistance you can email us directly: <a href='mailto:Quickbite01@gmail.com'>Quickbite01@gmail.com</a>.Click the email to open your mail client and send details about your issue.
            </span>
          </div>

          <div id='track-order' className='quickbite-info-faq-item'>
            <strong>Track Your Order</strong>
            <span>
              To track your order, open your profile and go to Orders. On order section, there you'll see live status updates for each order. You can also visit your orders page directly: <Link to='/myorders'>Click here to track your order</Link>.
            </span>
          </div>

          <div id='warranty' className='quickbite-info-faq-item'>
            <strong>Warranty</strong>
            <span>
              We guarantee the quality of the food we deliver. If a problem is caused by the restaurant or delivery, we'll work with you to provide a refund or replacement. Warranty claims are reviewed case-by-case. Please include photos and order details when you contact support.
            </span>
          </div>

          <div id='contact-support' className='quickbite-info-faq-item'>
            <strong>Contact Support</strong>
            <span>
              For urgent issues you can email <a href='mailto:Quickbite01@gmail.com'>Quickbite01@gmail.com</a> or use the in-app support form on the Orders page.
            </span>
          </div>

          <div id='privacy-policy' className='quickbite-info-faq-item'>
            <strong>Privacy Policy</strong>
            <span>
              QuickBite respects your privacy. We collect only the information needed to process orders and improve service. We never share your payment details. For full details, contact us at <a href='mailto:Quickbite01@gmail.com'>Quickbite01@gmail.com</a>.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuickbiteInfo
