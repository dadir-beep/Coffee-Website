import React from 'react'
import './Products.css'
import { Heart } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { Eye } from 'lucide-react';
import CalumbiaFreshCoffee from '../../assets/CalumbiaFreshCoffee.png'
import { Star } from 'lucide-react';
import PeruFreshCoffee from '../../assets/PeruFreshCoffee.png'
import NicaraguaFreshCoffee from '../../assets/NicaraguaFreshCoffee.png'

const Products = () => {
  return (
    <div className='products-page' id='product'>

      <h1 className='products' >OUR <span className='product-only'>PRODUCTS</span></h1>

      <div className='container'>
        <div className="row" >
          <div className="col-md-4">
            <div className='product-first' width='100%' >
              <div className='products-firsticons' >
                <Heart size={35} />
                <ShoppingCart size={35} />
                <Eye size={35} />
              </div>
              <img src={CalumbiaFreshCoffee} alt="" className='product-image' />
              <div className='product-i'>
                <Star size={35} className='product-iconstar' />
                <Star size={35} />
                <Star size={35} />
                <Star size={35} />
                {/* <i class="fa-solid fa-star-half-stroke"></i  > */}
                <div className='product-pg'><p>$15.99 <span className='product-span'>$20.99</span></p></div>
              </div>
            </div>

          </div>
<div className="col-md-4">
          <div className='product-first'>
            <div className='products-firsticons'>
              <Heart size={35} />
              <ShoppingCart size={35} />
              <Eye size={35} />
            </div>
            <img src={PeruFreshCoffee} alt="" className='product-image' />
            <div className='product-i'>
              <Star size={35} />
              <Star size={35} />
              <Star size={35} />
              <Star size={35} />
              {/* <i class="fa-solid fa-star-half-stroke"></i> */}
              <div className='product-pg'><p>$11.99 <span className='product-span'>$20.99</span></p></div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className='product-first'>
            <div className='products-firsticons'>
              <Heart size={35} />
              <ShoppingCart size={35} />
              <Eye size={35} />
            </div>
            <img src={NicaraguaFreshCoffee} alt="" className='product-image' />
            <div className='product-i'>
              <Star size={35} />
              <Star size={35} />
              <Star size={35} />
              <Star size={35} />
              {/* <i class="fa-solid fa-star-half-stroke"></i> */}
            </div>
            <div className='product-pg'><p>$16.00 <span className='product-span'>$20.99</span></p></div>
          </div>
        </div>
        </div>

        

      </div>
    </div>
  )
}

export default Products