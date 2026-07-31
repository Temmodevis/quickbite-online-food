import React, { useEffect, useRef, useState } from 'react'
import './BannerSlider.css'
import banner01 from '../../assets/banner01.png'
import banner02 from '../../assets/banner02.png'
import banner03 from '../../assets/banner03.png'
import header_img from '../../assets/header_img.png'

const slides = [header_img, banner01, banner02, banner03]

const BannerSlider = ({ interval = 3000 }) => {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    // clear any existing timer then set a new one when not paused
    if (timerRef.current) clearInterval(timerRef.current)
    if (!paused) {
      timerRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % slides.length)
      }, interval)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [interval, paused])

  const goTo = (i) => setIndex(i)
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)
  const next = () => setIndex((i) => (i + 1) % slides.length)

  return (
    <div
      className="banner-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="banner-slides" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((src, i) => (
          <div key={i} className={`banner-slide`} aria-hidden={i===index ? 'false' : 'true'}>
            <img src={src} alt={`banner-${i + 1}`} />
          </div>
        ))}
      </div>

      <button className="banner-prev" onClick={prev} aria-label="Previous">‹</button>
      <button className="banner-next" onClick={next} aria-label="Next">›</button>

      <div className="banner-indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`indicator ${i === index ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default BannerSlider
