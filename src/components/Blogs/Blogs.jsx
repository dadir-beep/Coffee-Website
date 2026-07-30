import React from 'react'
import './Blogs.css'
import blogs from '../../assets/blogs.png'
import { Facebook } from 'lucide-react';
import { Twitter } from 'lucide-react';
import { Instagram } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { MessageCircleHeart } from 'lucide-react';

const Blogs = () => {
  return (
    <div className='blogs-page' id='blogs'>
      <h1 className='blogs'>OUR <span className='blogs-only'>BLOGS</span></h1>

      <div className='blogs-all'>
        <div className="row">
          <div className="col-md-4 pl-5">
            <div className='blogs-cart'>
              <img src={blogs} alt="" className='blogs-image' />
              <h2>Wake Up Your Taste Buds with Our Tasty and Refreshing Coffee Blends</h2>
              <p className='blog-p'>By Admin / 21st May, 2021</p>
              <p>Revitalize your senses with our delicious coffee blends</p>
              <button>Read More</button>
            </div>
          </div>

          <div className="col-md-4">
            <div className='blogs-cart'>
              <img src={blogs} alt="" className='blogs-image' />
              <h2>Start Your Day Right with a Cup of Our Tasty and Refreshing Coffee</h2>
              <p className='blog-p'>By Admin / 21st May, 2021</p>
              <p>"Kickstart your morning with our delicious, refreshing coffee blends."</p>
              <button>Read More</button>

            </div>
          </div>

          <div className="col-md-4">
            <div className='blogs-cart'>
              <img src={blogs} alt="" className='blogs-image' />
              <h2>Experience the Ultimate Coffee Refreshment</h2>
              <p className='blog-p'>By Admin / 21st May, 2021</p>
              <p>Indulge in the ultimate coffee refreshment, anytime, anywhere.</p>
              <button>Read More</button>
            </div>
          </div>
        </div>

      </div>

      <footer className='footer'>
        <div className="row" >
          <div className="col-md-6" class="text-center" >

            <div className='blogs-ficons' >

              <div className='icons'><Facebook size={24} /></div>
              <div className='icons' ><Twitter size={24} /></div>
              <div className='icons'><Instagram size={30} /></div>
              <div className='icons'><Linkedin size={30} /></div>
              <div className='icons'><MessageCircleHeart size={30} /></div>
            </div>
          </div>
          <div className="col-md-6" class="text-center"  >
            <ul className='blogs-fnav'>
              <li className='nav-all'><a href="#home">Home</a></li>
              <li className='nav-all'><a href="#about">About</a></li>
              <li className='nav-all'><a href="#product">Product</a></li>
              <li className='nav-all'><a href="#review">Review</a></li>
              <li className='nav-all'><a href="#contact">Contact</a></li>
              <li className='nav-all'><a href="#blogs">Blogs</a></li>
            </ul>
          </div>
          <p className='last'>Created By <span className='last-only'>Abdikadir Nasir</span> | All Rights Reserved</p>

        </div>

      </footer>




    </div>
  )
}

export default Blogs