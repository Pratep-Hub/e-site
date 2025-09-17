import React from 'react'
import '../Components/Hero.css'
import Hero_1 from '../assets/Hero1.jpeg'
import Hero_2 from '../assets/Hero2.jpeg'
import Hero_3 from '../assets/Hero3.jpeg'

const Hero = () => {
  return (
    <div>
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          
          <div className="carousel-item active">
            <img src={Hero_1} className="d-block w-100" alt="Hero 1" />
          </div>
          
          <div className="carousel-item">
            <img src={Hero_2} className="d-block w-100" alt="Hero 2" />
          </div>
          
          <div className="carousel-item">
            <img src={Hero_3} className="d-block w-100" alt="Hero 3" />
          </div>
        
        </div>

        
        <button 
          className="carousel-control-prev" 
          type="button" 
          data-bs-target="#carouselExample" 
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button 
          className="carousel-control-next" 
          type="button" 
          data-bs-target="#carouselExample" 
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  )
}

export default Hero
