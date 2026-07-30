import React from 'react'
import './Menu.css'
import espresso from '../../assets/espresso.png'
import blackcoffee from '../../assets/black coffee.png'
import mocha from '../../assets/mocha.png'
import Americcano from '../../assets/Americcano.png'
import Cappuccino from '../../assets/Cappuccino.png'
import Macchiato from '../../assets/Macchiato.png'

const Menu = () => {
  return (
    <div className='menu-page' id='menu'>
      <h1 className='menu'>OUR <span className='menu-only'>MENU</span></h1>

      <div className='container'>
        <div className="row">
          <div className="col-md-4">
            <div className='menu-cart'>
              <img src={espresso} alt="" className='menu-image' />
              <h2>Espresso</h2>
              <p>$15.99 <span className='menu-span'>20.99</span></p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div className="col-md-4">
            <div className='menu-cart' >
              <img src={blackcoffee} alt="" className='menu-image' />
              <h2>Black Coffee</h2>
              <p>$15.99 <span className='menu-span'>20.99</span></p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div className="col-md-4">
            <div className='menu-cart'>
              <img src={mocha} alt="" className='menu-image' />
              <h2>Mocha</h2>
              <p>$15.99 <span className='menu-span'>20.99</span></p>
              <button>Add to Cart</button>
            </div>
          </div>
        </div>
      </div>

      <div className='container mt-4'>
        <div className="row">
          <div className="col-md-4">
            <div className='menu-cart'>
              <img src={Americcano} alt="" className='menu-image' />
              <h2>Americcano</h2>
              <p>$15.99 <span className='menu-span'>20.99</span></p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div className="col-md-4">
            <div className='menu-cart' >
              <img src={Cappuccino} alt="" className='menu-image' />
              <h2>Cappuccino</h2>
              <p>$15.99 <span className='menu-span'>20.99</span></p>
              <button>Add to Cart</button>
            </div>
          </div>
          <div className="col-md-4">
            <div className='menu-cart'>
              <img src={Macchiato} alt="" className='menu-image' />
              <h2>Macchiato</h2>
              <p>$15.99 <span className='menu-span'>20.99</span></p>
              <button>Add to Cart</button>
            </div>
          </div>
        </div>
      </div>




    </div>
  )
}

export default Menu