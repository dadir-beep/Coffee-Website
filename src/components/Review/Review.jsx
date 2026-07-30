import React from 'react'
import './Review.css'
import review from '../../assets/review.png'
import JohnDeo from '../../assets/JohnDeo.png'
import JohnS from '../../assets/JohnS.png'
import EmilyP from '../../assets/Emily.png' 
import { Star } from 'lucide-react';


const Review = () => {
  return (
    <div className='review-page' id='review'>
      <h1 className='review-title'>CUSTOMER'S <span className='review-only'>REVIEW</span></h1>

      <div className='container'>
        <div className="row">
          <div className="col-md-4">


            <div className='review-first'>
              <img src={review} alt="" className='review-main-image' />
              <p>I've been a loyal customer of this website for years and have never had a bad experience. Their coffee is consistently excellent and their customer service is always friendly and helpful. I highly recommend them to anyone who loves great coffee.</p>
              <div className='img-2'><img src={JohnDeo} alt="" className='review-avatar' /></div>
              <h2>John Deo</h2>
              <div className='review-icons'>
                <Star size={24} />
                <Star size={24} />
                <Star size={24} />
                <Star size={24} />
                {/* <i class="fa-solid fa-star-half-stroke"></i> */}
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className='review-first'>
              <img src={review} alt="" className='review-main-image' />
              <p>I have been a coffee lover for years and have tried many different brands, but none have come close to the quality and flavor of the coffee I've had from this website. I highly recommend it to anyone who is serious about their coffee</p>
              <div className='img-2'><img src={JohnS} alt="" className='review-avatar' /></div>
              <h2>John. S.</h2>
              <div className='review-icons'>
                <Star size={24} />
                <Star size={24} />
                <Star size={24} />
                <Star size={24} />
                {/* <i class="fa-solid fa-star-half-stroke"></i> */}
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className='review-first'>
              <img src={review} alt="" className='review-main-image' />
              <p>I recently tried the Ethiopian Yirgacheffe coffee from this website and it was a game-changer. The flavor was so complex and delicious, it completely exceeded my expectations. I can't wait to try more of their blends.</p>
              <div className='img-2'><img src={EmilyP} alt="" className='review-avatar' /></div>
              <h2>Emily P.</h2>
              <div className='review-icons'>
                <Star size={24} />
                <Star size={24} />
                <Star size={24} />
                <Star size={24} />
                {/* <i class="fa-solid fa-star-half-stroke"></i> */}
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Review